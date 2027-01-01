import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  FileSearch,
  FileText,
  FolderOpen,
  Layers,
  Search,
} from 'lucide-react';
import ContentStatusBadge from '../learning/ContentStatusBadge.jsx';
import StudyDoneCheckbox from '../StudyDoneCheckbox.jsx';
import { useStudy } from '../../context/StudyContext.jsx';
import { moduleColor, moduleIcon } from '../../config/modulePalette.js';
import {
  descendantsOf,
  isMarkableTopic,
  matchesEntityQuery,
  moduleArticles,
  visibleArticlesForQuery,
  visibleChildrenForQuery,
} from '../../utilities/contentTree.js';

const byOrder = (left, right) =>
  (left.order ?? 0) - (right.order ?? 0) || String(left.id).localeCompare(String(right.id));

function expandAncestorsOfArticle(articleId, byId) {
  const chain = [];
  const visited = new Set();
  let current = byId.get(articleId);
  while (current?.parentRef && !visited.has(current.parentRef)) {
    visited.add(current.parentRef);
    chain.push(current.parentRef);
    current = byId.get(current.parentRef);
  }
  return chain;
}

function ModuleProgress({ entry }) {
  if (!entry || !entry.total) return null;
  const percent = Math.max(0, Math.min(100, entry.percent));
  return (
    <span className="flex min-w-0 flex-1 items-center gap-2">
      <span className="h-1.5 min-w-[2rem] flex-1 overflow-hidden rounded-full bg-surface-2">
        <span
          className="ctx-strip block h-full rounded-full transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </span>
      <span className="shrink-0 text-[10px] tabular-nums text-muted">
        {entry.done}/{entry.total}
      </span>
    </span>
  );
}

export default function CourseSyllabus({
  all,
  courseId,
  articleId,
  progress,
  className = '',
}) {
  const [query, setQuery] = useState('');
  const { canTrack, trackingReason, toggleDone, toggleManyDone } = useStudy();

  const { byId, childrenByParent } = useMemo(() => {
    const map = new Map(all.map((entity) => [entity.id, entity]));
    const children = new Map();
    for (const entity of all) {
      if (!entity.parentRef) continue;
      const list = children.get(entity.parentRef) ?? [];
      list.push(entity);
      children.set(entity.parentRef, list);
    }
    for (const list of children.values()) list.sort(byOrder);
    return { byId: map, childrenByParent: children };
  }, [all]);

  // Deep links start expanded before the first paint, so opening the ancestor
  // chain does not grow the syllabus panel after the article has rendered.
  const [expanded, setExpanded] = useState(
    () => new Set(expandAncestorsOfArticle(articleId, new Map(all.map((entity) => [entity.id, entity])))),
  );

  const doneIds = useMemo(
    () =>
      new Set([
        ...(progress?.doneContentIds ?? []),
        ...(progress?.doneQuestionIds ?? []),
      ]),
    [progress],
  );

  const progressById = useMemo(() => {
    const map = new Map();
    for (const entry of [
      ...(progress?.courses ?? []),
      ...(progress?.parts ?? []),
      ...(progress?.contentModules ?? []),
      ...(progress?.modules ?? []),
      ...(progress?.skills ?? []),
    ]) {
      if (entry?.id) map.set(entry.id, entry);
    }
    return map;
  }, [progress]);

  // Open every ancestor of the active article so deep links land on the lesson.
  useEffect(() => {
    if (!articleId) return;
    const chain = expandAncestorsOfArticle(articleId, byId);
    if (!chain.length) return;
    setExpanded((previous) => {
      if (chain.every((id) => previous.has(id))) return previous;
      const next = new Set(previous);
      for (const id of chain) next.add(id);
      return next;
    });
  }, [articleId, byId]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtering = normalizedQuery.length > 0;
  const matches = (entity) => matchesEntityQuery(entity, normalizedQuery);

  const toggle = (id) =>
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const markableIdsFor = (id) =>
    descendantsOf(id, childrenByParent).filter(isMarkableTopic).map((entity) => entity.id);

  const checkboxState = (ids) => {
    const doneCount = ids.reduce((count, id) => count + (doneIds.has(id) ? 1 : 0), 0);
    return {
      allDone: ids.length > 0 && doneCount === ids.length,
      someDone: doneCount > 0 && doneCount < ids.length,
    };
  };

  const articleHref = (entity) =>
    entity.source === 'file'
      ? `/courses/${encodeURIComponent(courseId)}/articles/${encodeURIComponent(entity.id)}`
      : `/questions/${entity.id}`;

  const renderArticle = (entity) => {
    const active = entity.id === articleId;
    const done = doneIds.has(entity.id);
    const markable = isMarkableTopic(entity);
    const Icon = entity.role === 'reference' ? FileSearch : FileText;
    return (
      <li key={entity.id} className="flex items-center gap-0.5">
        {markable && (
          <StudyDoneCheckbox
            className="ml-0.5"
            checked={done}
            disabled={!canTrack}
            disabledReason={trackingReason}
            label={done ? `Mark ${entity.title} as not done` : `Mark ${entity.title} as done`}
            onToggle={(next) => toggleDone(entity.id, next)}
          />
        )}
        <Link
          to={articleHref(entity)}
          aria-current={active ? 'page' : undefined}
          className="syllabus-link min-w-0 flex-1"
        >
          <span className="mt-0.5 shrink-0 text-muted" aria-hidden="true">
            <Icon size={14} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block break-words">{entity.title}</span>
            {entity.contentStatus && entity.contentStatus !== 'published' && (
              <span className="mt-1 inline-flex">
                <ContentStatusBadge status={entity.contentStatus} />
              </span>
            )}
          </span>
        </Link>
      </li>
    );
  };

  const renderModule = (module) => {
    const visible = visibleChildrenForQuery(module, childrenByParent, normalizedQuery);
    const moduleMatches = !filtering || matches(module);
    const lessons = visible.filter((child) => child.kind === 'article' && child.role !== 'reference');
    const references = visible.filter((child) => child.kind === 'article' && child.role === 'reference');
    const otherContainers = visible.filter((child) => child.kind !== 'article');
    const lessonCount = (moduleMatches
      ? moduleArticles(module.id, childrenByParent)
      : visibleArticlesForQuery(module, childrenByParent, normalizedQuery)
    ).filter((entity) => entity.role !== 'reference').length;

    const groups = [];
    for (const article of lessons) {
      const label = article.topicGroup ?? '';
      if (!groups.length || groups[groups.length - 1].label !== label) {
        groups.push({ label, items: [] });
      }
      groups[groups.length - 1].items.push(article);
    }
    const showGroupLabels = groups.length > 1 || (groups[0]?.label && groups[0].label !== module.title);
    const isOpen = filtering || expanded.has(module.id);
    const color = moduleColor(module);
    const ModuleIcon = moduleIcon(module.title, module.topic);
    const markableIds = markableIdsFor(module.id);
    const { allDone, someDone } = checkboxState(markableIds);

    return (
      <li key={module.id} data-module={color} className="rounded-xl border border-line/80 bg-surface">
        <div className="flex items-start gap-1.5 rounded-xl px-3 py-2.5 transition hover:bg-surface-2/70">
          {markableIds.length > 0 && (
            <StudyDoneCheckbox
              className="-ml-2 -mt-1.5"
              checked={allDone}
              indeterminate={someDone}
              disabled={!canTrack}
              disabledReason={trackingReason}
              label={allDone ? `Mark ${module.title} as not done` : `Mark ${module.title} as done`}
              onToggle={(next) => toggleManyDone(markableIds, next)}
            />
          )}
          <button
            type="button"
            onClick={() => toggle(module.id)}
            aria-expanded={isOpen}
            className="flex min-w-0 flex-1 items-start gap-2 text-left"
          >
            <span className="mt-0.5 shrink-0 text-muted" aria-hidden="true">
              {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            </span>
            <span className="ctx-bg ctx-text mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md" aria-hidden="true">
              <ModuleIcon size={13} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="syllabus-module-title block min-w-0 break-words text-sm font-semibold leading-snug text-ink">
                {module.title}
              </span>
              <span className="syllabus-module-meta mt-1.5 flex min-w-0 items-center gap-2">
                <span className="ctx-bg ctx-text shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums">
                  {lessonCount}
                </span>
                <ModuleProgress entry={progressById.get(module.id)} />
              </span>
            </span>
          </button>
        </div>

        {isOpen && (
          <div className="space-y-3 border-t border-line/70 px-2 pb-3 pt-2">
            {groups.map((group, index) => (
              <div key={`${group.label || 'topics'}-${index}`}>
                {showGroupLabels && group.label && (
                  <p className="mb-1 px-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                    {group.label}
                  </p>
                )}
                <ul className="space-y-0.5">{group.items.map(renderArticle)}</ul>
              </div>
            ))}

            {otherContainers.length > 0 && (
              <ul className="space-y-2">
                {otherContainers.map((child) =>
                  child.kind === 'module' ? renderModule(child) : renderPart(child),
                )}
              </ul>
            )}

            {references.length > 0 && (
              <details
                open={references.some((entry) => entry.id === articleId) || Boolean(filtering)}
                className="rounded-lg border border-line/70 bg-bg/60 px-2 py-1.5"
              >
                <summary className="cursor-pointer px-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Source references ({references.length})
                </summary>
                <ul className="mt-1.5 space-y-0.5">{references.map(renderArticle)}</ul>
              </details>
            )}

            {lessons.length === 0 && references.length === 0 && otherContainers.length === 0 && (
              <p className="px-2 py-1 text-xs leading-relaxed text-muted">
                {filtering && !moduleMatches
                  ? 'No topics in this module match your filter.'
                  : 'This module’s material has not been supplied yet.'}
              </p>
            )}
          </div>
        )}
      </li>
    );
  };

  const renderPart = (part) => {
    const visible = visibleChildrenForQuery(part, childrenByParent, normalizedQuery);
    const partMatches = !filtering || matches(part);
    const isGroup = part.kind === 'group';
    const isOpen = filtering || expanded.has(part.id);
    const entry = progressById.get(part.id);
    const markableIds = markableIdsFor(part.id);
    const { allDone, someDone } = checkboxState(markableIds);
    return (
      <li key={part.id} data-topic={part.topic ?? undefined} className="space-y-2">
        <div className="flex items-start gap-1.5">
          {markableIds.length > 0 && (
            <StudyDoneCheckbox
              className="-ml-2 -mt-1"
              checked={allDone}
              indeterminate={someDone}
              disabled={!canTrack}
              disabledReason={trackingReason}
              label={allDone ? `Mark ${part.title} as not done` : `Mark ${part.title} as done`}
              onToggle={(next) => toggleManyDone(markableIds, next)}
            />
          )}
          <button
            type="button"
            onClick={() => toggle(part.id)}
            aria-expanded={isOpen}
            className="ctx-bg flex min-w-0 flex-1 items-start gap-2 rounded-lg px-2 py-1.5 text-left transition hover:opacity-90"
          >
            <span className="mt-0.5 shrink-0 text-muted" aria-hidden="true">
              {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-start gap-2">
                <FolderOpen size={14} className="ctx-text mt-0.5 shrink-0" aria-hidden="true" />
                <span className="syllabus-part-title min-w-0 flex-1 break-words text-xs font-bold uppercase tracking-wide text-ink">
                  {part.title}
                </span>
              </span>
              {entry?.total > 0 && (
                <span className="mt-1 block text-[10px] tabular-nums text-muted">
                  {entry.done}/{entry.total} topics done
                </span>
              )}
            </span>
          </button>
        </div>
        {isOpen && (
          <div className="border-l border-line pl-2">
            {visible.length > 0 && (
              <ul className="space-y-2">
                {visible.map((child) =>
                  child.kind === 'module'
                    ? renderModule(child)
                    : child.kind === 'group'
                      ? renderPart(child)
                      : renderArticle(child),
                )}
              </ul>
            )}
            {visible.length === 0 && (
              <p className="px-2 text-xs text-muted">
                {filtering && !partMatches
                  ? isGroup
                    ? 'No topics in this group match your filter.'
                    : 'No modules in this section match your filter.'
                  : isGroup
                    ? 'This group has no topics yet.'
                    : 'No modules in this section yet.'}
              </p>
            )}
          </div>
        )}
      </li>
    );
  };

  const visibleRoots = visibleChildrenForQuery(
    { id: courseId },
    childrenByParent,
    normalizedQuery,
  );

  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Layers size={15} className="text-accent" aria-hidden="true" />
          Course syllabus
        </h2>
        <button
          type="button"
          onClick={() => setExpanded(new Set())}
          className="text-[11px] font-medium text-muted transition hover:text-accent"
        >
          Collapse all
        </button>
      </div>

      <label className="relative block">
        <span className="sr-only">Find a topic</span>
        <Search
          size={14}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a topic, group or LC number…"
          className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-3 text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </label>

      {visibleRoots.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-line p-3 text-xs leading-relaxed text-muted">
          {filtering
            ? 'No syllabus topics match that search.'
            : 'No modules are available for this course yet.'}
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {visibleRoots.map((entity) =>
            entity.kind === 'module' ? renderModule(entity) : renderPart(entity),
          )}
        </ul>
      )}
    </div>
  );
}
