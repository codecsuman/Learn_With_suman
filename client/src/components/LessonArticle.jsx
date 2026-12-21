import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnswerRenderer from './AnswerRenderer.jsx';
import TypeBadge from './TypeBadge.jsx';
import ExportMenu from './ExportMenu.jsx';
import StudyControls from './StudyControls.jsx';
import NoteEditor from './NoteEditor.jsx';
import TopicStickyNote from './TopicStickyNote.jsx';
import { formatDate } from '../utilities/format.js';

function NavControl({ direction, id, onNavigate }) {
  const isPrevious = direction === 'previous';
  const label = isPrevious ? 'Previous' : 'Next';
  const ariaLabel = isPrevious ? 'Previous question' : 'Next question';
  const icon = isPrevious ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />;

  const classes = [
    'inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition',
    id
      ? 'border-line bg-surface text-ink hover:border-accent hover:text-accent'
      : 'pointer-events-none border-line bg-surface text-muted opacity-45',
  ].join(' ');

  const content = isPrevious ? (
    <>
      {icon}
      <span>{label}</span>
    </>
  ) : (
    <>
      <span>{label}</span>
      {icon}
    </>
  );

  if (!id) {
    return (
      <span className={classes} aria-disabled="true">
        {content}
      </span>
    );
  }

  if (onNavigate) {
    return (
      <button type="button" className={classes} aria-label={ariaLabel} onClick={() => onNavigate(id)}>
        {content}
      </button>
    );
  }

  return (
    <Link to={`/questions/${id}`} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

/**
 * Presentational lesson body. Both the module page and the direct question page
 * render this, so the answer looks identical in both places.
 */
export default function LessonArticle({ question, module, navigation, onNavigate }) {
  const articleRef = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    articleRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' });
  }, [question?.id]);

  if (!question) return null;

  const previousId = navigation?.previousId ?? null;
  const nextId = navigation?.nextId ?? null;

  return (
    <div ref={articleRef} className="topic-reader-container scroll-mt-20">
        <article className="topic-body min-w-0 rounded-card border border-line bg-surface p-5 shadow-card sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <TypeBadge type={module?.type} />
            {question.updatedAt && <span>Updated {formatDate(question.updatedAt)}</span>}
            <span className="ml-auto">
              <ExportMenu scope="question" id={question.id} />
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {question.title}
          </h1>

          {question.tags?.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
              {question.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs text-muted"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}

          <StudyControls questionId={question.id} />

          <div className="mt-6 border-t border-line pt-6">
            {question.answer ? (
              <AnswerRenderer html={question.answer} />
            ) : (
              <p className="text-sm text-muted">This item has no answer content yet.</p>
            )}
          </div>

          <NoteEditor key={question.id} questionId={question.id} />
          <div className="mt-8">
            <TopicStickyNote topicId={question.id} title={question.title} />
          </div>

          <nav aria-label="Lesson navigation" className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-5">
            <NavControl direction="previous" id={previousId} onNavigate={onNavigate} />
            <NavControl direction="next" id={nextId} onNavigate={onNavigate} />
          </nav>
        </article>
    </div>
  );
}
