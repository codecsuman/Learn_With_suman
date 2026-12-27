import { contentRegistry, sortContent } from '../content/contentRegistry.js';
import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { isPublished } from './publishService.js';

export function validateContentId(id) {
  if (!/^(file:[a-z0-9][a-z0-9-]{0,119}|[a-f\d]{24})$/.test(id)) throw invalidId();
  return id;
}

/**
 * Merged file-based + database content list.
 * `owner: true` returns every database draft (for the admin views); otherwise
 * only items whose own publish flag and every parent's flag are published.
 */
export async function getContent({ owner = false, bodies = false } = {}) {
  await contentRegistry.refresh();
  const [skills, modules, questions] = await Promise.all([
    Skill.find().lean(),
    Module.find().lean(),
    Question.find().select(bodies ? 'title answer moduleId tags order published' : 'title moduleId tags order published').lean(),
  ]);

  const skillById = new Map(skills.map((skill) => [String(skill._id), skill]));
  const moduleById = new Map(modules.map((module) => [String(module._id), module]));

  const moduleVisible = (module) =>
    isPublished(module) && isPublished(skillById.get(String(module.skillId)));
  const questionVisible = (question) => {
    if (!isPublished(question)) return false;
    const module = moduleById.get(String(question.moduleId));
    return Boolean(module) && moduleVisible(module);
  };

  const normalize = (e, kind, parentRef) => ({
    id: String(e._id),
    title: e.title ?? e.name,
    description: e.description ?? '',
    order: e.order ?? 0,
    type: e.type,
    topic: e.topic ?? null,
    tags: e.tags ?? [],
    kind,
    parentRef,
    source: 'database',
    published: isPublished(e),
    capabilities: { editContent: true, deleteContent: true },
    ...(bodies && kind === 'article' ? { answerHtml: e.answer } : {}),
  });

  const fileEntities = contentRegistry
    .list({ owner, bodies })
    .map((e) => ({ ...e, topic: contentRegistry.topicOf(e) }));

  const databaseEntities = [
    ...skills
      .filter((skill) => owner || isPublished(skill))
      .map((e) => normalize(e, 'skill')),
    ...modules
      .filter((module) => owner || moduleVisible(module))
      .map((e) => normalize(e, 'module', String(e.skillId))),
    ...questions
      .filter((question) => owner || questionVisible(question))
      .map((e) => normalize(e, 'article', String(e.moduleId))),
  ];

  return [...fileEntities, ...databaseEntities].sort(sortContent);
}

export async function getContentById(id, { owner = false } = {}) {
  validateContentId(id);
  let all;
  if (id.startsWith('file:')) {
    await contentRegistry.refresh();
    all = contentRegistry.list({ owner });
  } else all = await getContent({ owner });
  const entity = all.find((e) => e.id === id);
  if (!entity) throw notFound('Content not found.');
  // Load only the selected body. Siblings and containers need metadata alone.
  if (entity.kind === 'article') {
    if (entity.source === 'file') {
      const stored = contentRegistry.entities.get(id);
      entity.answerHtml = stored.answerHtml;
      entity.plainText = stored.plainText;
    } else {
      const question = await Question.findById(id).select('answer').lean();
      if (!question) throw notFound('Content not found.');
      entity.answerHtml = question.answer;
    }
  }
  const siblings = all.filter(
    (e) =>
      e.parentRef === entity.parentRef &&
      e.kind === entity.kind &&
      (e.role === 'reference') === (entity.role === 'reference') &&
      (e.source !== 'file' || contentRegistry.published(contentRegistry.entities.get(e.id))),
  );
  const index = siblings.findIndex((e) => e.id === id);
  return {
    ...entity,
    previousId: index >= 0 ? siblings[index - 1]?.id ?? null : null,
    nextId: index >= 0 ? siblings[index + 1]?.id ?? null : null,
  };
}
