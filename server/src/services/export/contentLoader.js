import { contentRegistry } from '../../content/contentRegistry.js';
import { validateContentId } from '../unifiedContentService.js';
import { Question } from '../../models/Question.js';
import { Module } from '../../models/Module.js';
import { Skill } from '../../models/Skill.js';
import { badRequest, invalidId, notFound } from '../../utils/httpError.js';
import { idOf, iso, isObjectId } from '../../utils/normalize.js';
import { PUBLISHED_FILTER, isOwnerView } from '../publishService.js';

const publishedOnly = (owner) => (owner ? {} : PUBLISHED_FILTER);

export const EXPORT_SCOPES = ['question', 'module', 'skill'];

const questionShape = (question) => ({
  id: idOf(question._id),
  title: question.title,
  answer: question.answer ?? '',
  tags: Array.isArray(question.tags) ? question.tags : [],
  order: question.order ?? 0,
  updatedAt: iso(question.updatedAt),
});

/**
 * One ordered content model for all three renderers.
 * Scope: question | module | skill. Never loads study data or the owner.
 */
export async function loadExportContent(scope, id, reqOrOptions = {}) {
  const owner = isOwnerView(reqOrOptions) || reqOrOptions?.owner === true;
  if (!EXPORT_SCOPES.includes(scope)) {
    throw badRequest(
      'UNSUPPORTED_SCOPE',
      `Scope must be one of: ${EXPORT_SCOPES.join(', ')}.`,
    );
  }
  if (String(id).startsWith('file:')) {
    validateContentId(id);
    await contentRegistry.refresh();
    const all = contentRegistry.list({ bodies: true });
    const root = all.find(e => e.id === id);
    const expected = { question: 'article', module: 'module', skill: 'skill' }[scope];
    if (!root || root.kind !== expected) throw notFound('Published content not found.');
    const descendants = parent => all.filter(e => e.parentRef === parent).flatMap(e => [e, ...descendants(e.id)]);
    const included = scope === 'question' ? [root] : descendants(id);
    const modules = scope === 'question' ? [all.find(e => e.id === root.parentRef)].filter(Boolean) : scope === 'module' ? [root] : included.filter(e => e.kind === 'module');
    return {
      scope, title: root.title, subtitle: root.description ?? '', generatedAt: new Date().toISOString(),
      sections: modules.map(module => ({
        id: module.id, title: scope === 'skill' ? module.title : null, type: module.type ?? 'notes',
        questions: included.filter(e => e.kind === 'article' && e.parentRef === module.id).map(e => ({ id: e.id, title: e.title, answer: e.answerHtml, tags: e.tags ?? [], order: e.order, updatedAt: e.updatedAt })),
      })),
    };
  }
  if (!isObjectId(id)) throw invalidId('id');

  if (scope === 'question') {
    const question = await Question.findOne({ _id: id, ...publishedOnly(owner) }).lean();
    if (!question) throw notFound('That question does not exist.');

    const module = await Module.findOne({ _id: question.moduleId, ...publishedOnly(owner) }).lean();
    if (!module) throw notFound('The module for that question no longer exists.');
    const skill = await Skill.findOne({ _id: module.skillId, ...publishedOnly(owner) })
      .select('name')
      .lean();
    if (!owner && !skill) throw notFound('That question does not exist.');

    return {
      scope,
      title: question.title,
      subtitle: [skill?.name, module.title].filter(Boolean).join(' — '),
      generatedAt: new Date().toISOString(),
      sections: [
        {
          id: idOf(module._id),
          title: null,
          type: module.type ?? 'qa',
          questions: [questionShape(question)],
        },
      ],
    };
  }

  if (scope === 'module') {
    const module = await Module.findOne({ _id: id, ...publishedOnly(owner) }).lean();
    if (!module) throw notFound('That module does not exist.');

    const [skill, questions] = await Promise.all([
      Skill.findOne({ _id: module.skillId, ...publishedOnly(owner) }).select('name').lean(),
      Question.find({ moduleId: module._id, ...publishedOnly(owner) })
        .select('title answer tags order updatedAt')
        .sort({ order: 1, _id: 1 })
        .lean(),
    ]);
    if (!owner && !skill) throw notFound('That module does not exist.');

    return {
      scope,
      title: module.title,
      subtitle: skill?.name ?? '',
      generatedAt: new Date().toISOString(),
      sections: [
        {
          id: idOf(module._id),
          title: null,
          type: module.type ?? 'qa',
          questions: questions.map(questionShape),
        },
      ],
    };
  }

  const skill = await Skill.findOne({ _id: id, ...publishedOnly(owner) }).lean();
  if (!skill) throw notFound('That skill does not exist.');

  const modules = await Module.find({ skillId: skill._id, ...publishedOnly(owner) })
    .select('title type order')
    .sort({ order: 1, _id: 1 })
    .lean();

  const questions = modules.length
    ? await Question.find({
        moduleId: { $in: modules.map((module) => module._id) },
        ...publishedOnly(owner),
      })
        .select('moduleId title answer tags order updatedAt')
        .sort({ moduleId: 1, order: 1, _id: 1 })
        .lean()
    : [];

  const byModule = new Map();
  for (const question of questions) {
    const key = String(question.moduleId);
    if (!byModule.has(key)) byModule.set(key, []);
    byModule.get(key).push(questionShape(question));
  }

  return {
    scope,
    title: skill.name,
    subtitle: `${modules.length} module${modules.length === 1 ? '' : 's'}`,
    generatedAt: new Date().toISOString(),
    sections: modules.map((module) => ({
      id: idOf(module._id),
      title: module.title,
      type: module.type ?? 'qa',
      questions: byModule.get(String(module._id)) ?? [],
    })),
  };
}
