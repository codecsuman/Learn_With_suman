import { contentRegistry, sortContent } from '../content/contentRegistry.js';
import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { invalidId, notFound } from '../utils/httpError.js';

export function validateContentId(id) {
  if (!/^(file:[a-z0-9][a-z0-9-]{0,119}|[a-f\d]{24})$/.test(id)) throw invalidId();
  return id;
}
export async function getContent({ owner = false, bodies = false } = {}) {
  await contentRegistry.refresh();
  const [skills, modules, questions] = await Promise.all([Skill.find().lean(), Module.find().lean(), Question.find().select(bodies ? 'title answer moduleId tags order' : 'title moduleId tags order').lean()]);
  const normalize = (e, kind, parentRef) => ({ id: String(e._id), title: e.title ?? e.name, description: e.description ?? '', order: e.order ?? 0, type: e.type, topic: e.topic ?? null, tags: e.tags ?? [], kind, parentRef, source: 'database', published: true, capabilities: { editContent: true, deleteContent: true }, ...(bodies && kind === 'article' ? { answerHtml: e.answer } : {}) });
  const fileEntities = contentRegistry.list({ owner, bodies }).map(e => ({ ...e, topic: contentRegistry.topicOf(e) }));
  return [...fileEntities, ...skills.map(e => normalize(e,'skill')), ...modules.map(e => normalize(e,'module',String(e.skillId))), ...questions.map(e => normalize(e,'article',String(e.moduleId)))].sort(sortContent);
}
export async function getContentById(id, { owner = false } = {}) {
  validateContentId(id);
  let all;
  if (id.startsWith('file:')) {
    await contentRegistry.refresh();
    all = contentRegistry.list({ owner });
  } else all = await getContent({ owner });
  const entity = all.find(e => e.id === id);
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
  const siblings = all.filter(e => e.parentRef === entity.parentRef && e.kind === entity.kind && (e.role === 'reference') === (entity.role === 'reference') && (e.source !== 'file' || contentRegistry.published(contentRegistry.entities.get(e.id))));
  const index = siblings.findIndex(e => e.id === id);
  return { ...entity, previousId: index >= 0 ? siblings[index-1]?.id ?? null : null, nextId: index >= 0 ? siblings[index+1]?.id ?? null : null };
}
