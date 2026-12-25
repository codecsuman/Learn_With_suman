import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  FileQuestion,
  Info,
  List,
  Sparkles,
} from 'lucide-react';
import AnswerRenderer from '../AnswerRenderer.jsx';
import ContentStatusBadge from '../learning/ContentStatusBadge.jsx';
import DifficultyBadge from '../ui/DifficultyBadge.jsx';
import TopicBadge from '../ui/TopicBadge.jsx';
import ExportMenu from '../ExportMenu.jsx';
import NoteEditor from '../NoteEditor.jsx';
import TopicStickyNote from '../TopicStickyNote.jsx';
import SideNotes from '../SideNotes.jsx';
import StudyControls from '../StudyControls.jsx';
import { useStudy } from '../../context/StudyContext.jsx';
import { moduleColor, moduleIcon } from '../../config/modulePalette.js';
import { difficultyFor } from '../../config/difficulty.js';

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Adds stable heading ids and builds a table of contents from the rendered HTML. */
function prepareArticle(html) {
  if (!html || typeof DOMParser === 'undefined') return { html: html ?? '', toc: [] };
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const used = new Set();
  const toc = [];
  doc.querySelectorAll('h2, h3').forEach((heading, index) => {
    const text = heading.textContent?.trim() ?? '';
    if (!text) return;
    let id = heading.id || slugify(text) || `section-${index + 1}`;
    let suffix = 2;
    while (used.has(id)) {
      id = `${slugify(text) || `section-${index + 1}`}-${suffix}`;
      suffix += 1;
    }
    used.add(id);
    heading.id = id;
    toc.push({
      id,
      text,
      depth: heading.tagName.toLowerCase() === 'h3' ? 3 : 2,
    });
  });
  return { html: doc.body.innerHTML, toc };
}

function TableOfContents({ toc }) {
  if (!toc.length) return null;
  return (
    <nav aria-label="On this page" className="space-y-0.5">
      {toc.map((item) => (
        <a key={item.id} href={`#${item.id}`} className="toc-link" data-depth={item.depth}>
          {item.text}
        </a>
      ))}
    </nav>
  );
}

export default function ArticleReader({ article, all, courseId }) {
  const { signedIn } = useStudy();
  const byId = useMemo(() => new Map(all.map((entity) => [entity.id, entity])), [all]);

  const prepared = useMemo(() => prepareArticle(article.answerHtml), [article.answerHtml]);
  const articleRef = useRef(null);
  const progressRef = useRef(null);

  // Reading progress for the article body (not the whole page).
  useEffect(() => {
    const element = articleRef.current;
    if (!element) return undefined;
    let frame = null;
    const update = () => {
      frame = null;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      const total = Math.max(rect.height - viewport * 0.35, 1);
      const passed = Math.max(0, Math.min(total, viewport * 0.3 - rect.top));
      const percent = Math.round((passed / total) * 100);
      if (progressRef.current) {
        progressRef.current.style.width = `${percent}%`;
        progressRef.current.setAttribute('aria-valuenow', String(percent));
      }
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [article.id, article.answerHtml]);

  const chain = useMemo(() => {
    const result = [];
    const visited = new Set();
    let current = byId.get(article.id);
    while (current && !visited.has(current.id)) {
      visited.add(current.id);
      result.unshift(current);
      current = current.parentRef ? byId.get(current.parentRef) : null;
    }
    return result;
  }, [article.id, byId]);

  const course = chain.find((entry) => entry.kind === 'skill') ?? null;
  const part = chain.find((entry) => entry.kind === 'part') ?? null;
  const moduleEntry = chain.find((entry) => entry.kind === 'module') ?? null;

  const contentStatus = article.contentStatus ?? 'published';
  const pending = contentStatus === 'pending';
  const draft = contentStatus === 'draft';
  const isPublished = contentStatus === 'published';
  const isReference = article.role === 'reference';

  const previous = article.previousId ? byId.get(article.previousId) : null;
  const next = article.nextId ? byId.get(article.nextId) : null;
  const contextEntity = moduleEntry ?? part ?? null;
  const contextColor = contextEntity ? moduleColor(contextEntity) : null;
  const ContextIcon = moduleEntry ? moduleIcon(moduleEntry.title, moduleEntry.topic) : BookOpen;
  const articleLink = (id) =>
    `/courses/${encodeURIComponent(courseId)}/articles/${encodeURIComponent(id)}`;

  return (
    <div className="topic-reader-container min-w-0 animate-rise" data-module={contextColor ?? undefined}>
      <div className="sticky top-14 z-10 -mx-1 mb-5 lg:top-0">
        <div className="reader-progress-track overflow-hidden rounded-full">
          <div ref={progressRef} className="reader-progress-fill" style={{ width: '0%' }}
            role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} />
        </div>
      </div>

      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link
          to="/courses"
          className="font-medium text-accent transition hover:underline"
        >
          Courses
        </Link>
        {course && (
          <>
            <span aria-hidden="true">/</span>
            <Link to={`/courses/${encodeURIComponent(course.id)}`} className="hover:text-accent">
              {course.title}
            </Link>
          </>
        )}
        {part && (
          <>
            <span aria-hidden="true">/</span>
            <span>{part.title}</span>
          </>
        )}
        {moduleEntry && (
          <>
            <span aria-hidden="true">/</span>
            <span>{moduleEntry.title}</span>
          </>
        )}
      </nav>

      <div className="topic-reader-grid">
        <div className="topic-body min-w-0">
          <header className="border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
              <span className="ctx-bg ctx-text inline-flex items-center gap-1 rounded-full px-2.5 py-1">
                <ContextIcon size={12} aria-hidden="true" />
                {article.source === 'file' ? 'Code article' : 'Library answer'}
              </span>
              {part?.topic && <TopicBadge topic={part.topic} />}
              {article.contentStatus && article.contentStatus !== 'published' && (
                <ContentStatusBadge status={article.contentStatus} />
              )}
              {isReference && (
                <span className="rounded-full bg-surface-2 px-2.5 py-1 text-muted">
                  Source reference
                </span>
              )}
              {article.difficulty &&
                (difficultyFor(article.difficulty) ? (
                  <DifficultyBadge difficulty={article.difficulty} />
                ) : (
                  <span className="rounded-full bg-surface-2 px-2.5 py-1 capitalize text-muted">
                    {article.difficulty}
                  </span>
                ))}
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock size={12} aria-hidden="true" />
                {article.readingTimeMinutes ?? 1} min read
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
              <h1 className="max-w-3xl text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                {isPublished && <ExportMenu scope="question" id={article.id} />}
                {article.source === 'database' && (
                  <Link
                    to={`/questions/${article.id}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-control bg-surface px-3 text-sm font-medium text-ink transition hover:bg-surface-2"
                  >
                    <FileQuestion size={14} aria-hidden="true" />
                    Study page
                  </Link>
                )}
              </div>
            </div>

            {Array.isArray(article.tags) && article.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                {article.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted"
                  >
                    #{tag}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {isReference && (
            <p className="mt-5 flex items-start gap-2 rounded-xl border border-line bg-surface-2/60 p-4 text-sm leading-relaxed text-muted">
              <Info size={16} className="ctx-text mt-0.5 shrink-0" aria-hidden="true" />
              This is a source reference extract. It is readable and searchable, but excluded
              from course preparation and learning progress totals.
            </p>
          )}

          {draft && (
            <p className="mt-5 flex items-start gap-2 rounded-xl border border-status-draft/40 bg-status-draft/10 p-4 text-sm leading-relaxed text-status-draft">
              <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              Owner preview: this topic is still a draft and is hidden from public readers.
            </p>
          )}

          {pending ? (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-surface-2 text-muted">
                <Sparkles size={20} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-ink">
                Learning content has not been added yet.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                This topic is part of the syllabus and keeps its permanent ID. Its lesson,
                practice questions and interview notes will appear here once supplied.
              </p>
            </div>
          ) : (
            <>
              <div ref={articleRef} className="mt-7">
                <AnswerRenderer html={prepared.html} className="max-w-reader" />
              </div>

              {isPublished && (
                <section
                  aria-label="Study tools"
                  className="mt-10 rounded-2xl border border-line bg-surface p-5 shadow-card"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-ink">Your study controls</h2>
                    <span className="text-xs text-muted">
                      {signedIn
                        ? 'Progress, favorites, notes and revision are private to your owner account.'
                        : 'Checkbox progress is saved to this browser. Sign in as owner for favorites, notes and revision.'}
                    </span>
                  </div>
                  <StudyControls questionId={article.id} showRevision />
                  <NoteEditor key={article.id} questionId={article.id} />
                </section>
              )}
            </>
          )}

          <div className="mt-8">
            <TopicStickyNote topicId={article.id} title={article.title} />
          </div>

          <nav aria-label="Article navigation" className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {previous ? (
              <Link
                to={articleLink(previous.id)}
                className="group surface-card surface-card-hover flex items-start gap-3 p-4"
              >
                <ArrowLeft
                  size={16}
                  className="mt-0.5 shrink-0 text-muted transition group-hover:-translate-x-0.5 group-hover:text-ctx"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Previous topic
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink group-hover:text-ctx">
                    {previous.title}
                  </span>
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" aria-hidden="true" />
            )}
            {next && (
              <Link
                to={articleLink(next.id)}
                className="group surface-card surface-card-hover flex items-start justify-end gap-3 p-4 text-right"
              >
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Next topic
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink group-hover:text-ctx">
                    {next.title}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  className="mt-0.5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ctx"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </div>

        <aside className="topic-tools" aria-label="Topic contents and notes">
          {!pending && prepared.toc.length > 0 && (
            <details open className="topic-contents rounded-xl border border-line bg-surface p-4">
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink">
                <List size={15} className="ctx-text" aria-hidden="true" /> On this page
              </summary>
              <div className="mt-3"><TableOfContents toc={prepared.toc} /></div>
            </details>
          )}
          <SideNotes topicId={article.id} />
        </aside>
      </div>
    </div>
  );
}
