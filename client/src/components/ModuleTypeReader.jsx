import { Link } from 'react-router-dom';
import { ExternalLink, ListOrdered, NotebookPen, Table2 } from 'lucide-react';
import { getModuleContent } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import AnswerRenderer from './AnswerRenderer.jsx';
import EmptyState from './EmptyState.jsx';
import ErrorState from './ErrorState.jsx';
import ExportMenu from './ExportMenu.jsx';
import PromptCard from './PromptCard.jsx';
import StudyDoneCheckbox from './StudyDoneCheckbox.jsx';
import TopicStickyNote from './TopicStickyNote.jsx';
import { DetailSkeleton } from './LoadingState.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { formatDate, plural } from '../utilities/format.js';

function ItemHeading({ question, index, icon: Icon }) {
  const { progress, canTrack, trackingReason, toggleDone } = useStudy();
  const done = progress?.doneQuestionIds?.includes(question.id);
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="flex items-start gap-2">
          <StudyDoneCheckbox
            className="-ml-2 -mt-1.5"
            checked={Boolean(done)}
            disabled={!canTrack}
            disabledReason={trackingReason}
            label={done ? `Mark ${question.title} as not done` : `Mark ${question.title} as done`}
            onToggle={(next) => toggleDone(question.id, next)}
          />
          <h2 className="flex min-w-0 items-start gap-2 text-lg font-semibold leading-snug text-ink">
            {typeof index === 'number' && (
              <span className="mt-0.5 text-sm font-semibold text-accent">{index + 1}.</span>
            )}
            <span className="min-w-0">{question.title}</span>
          </h2>
        </div>
        {question.tags.length > 0 && (
          <p className="mt-1 text-xs text-muted">
            {question.tags.map((tag) => `#${tag}`).join('  ')}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted">
        {Icon && <Icon size={14} aria-hidden="true" />}
        <span>{formatDate(question.updatedAt)}</span>
        <Link
          to={`/questions/${question.id}`}
          aria-label={`Open ${question.title}`}
          className="grid h-7 w-7 place-items-center rounded-md transition hover:bg-surface-2 hover:text-ink"
        >
          <ExternalLink size={14} aria-hidden="true" />
        </Link>
        <ExportMenu scope="question" id={question.id} label="" />
      </div>
    </div>
  );
}

function NotesReader({ questions }) {
  return (
    <div className="notes-layout">
      <nav
        aria-label="In this module"
        className="module-index min-w-0 rounded-card border border-line bg-surface p-3 shadow-card"
      >
        <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted">Contents</p>
        <ol className="space-y-0.5">
          {questions.map((question, index) => (
            <li key={question.id}>
              <a
                href={`#item-${question.id}`}
                className="flex gap-2 rounded-lg px-2 py-1.5 text-sm text-ink/80 transition hover:bg-surface-2 hover:text-ink"
              >
                <span className="w-4 shrink-0 text-xs text-muted">{index + 1}.</span>
                <span className="min-w-0 leading-snug">{question.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="min-w-0 space-y-4">
        {questions.map((question, index) => (
          <article
            key={question.id}
            id={`item-${question.id}`}
            className="min-w-0 scroll-mt-20 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6"
          >
            <ItemHeading question={question} index={index} icon={NotebookPen} />
            <div className="mt-4 border-t border-line pt-4">
              <AnswerRenderer html={question.answer} />
            </div>
            <div className="mt-4"><TopicStickyNote topicId={question.id} title={question.title} /></div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CheatsheetReader({ questions }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {questions.map((question) => (
        <article
          key={question.id}
          className="min-w-0 rounded-card border border-line bg-surface p-4 shadow-card"
        >
          <ItemHeading question={question} icon={Table2} />
          <div className="mt-3 border-t border-line pt-3 text-sm">
            <AnswerRenderer html={question.answer} />
          </div>
          <div className="mt-4"><TopicStickyNote topicId={question.id} title={question.title} /></div>
        </article>
      ))}
    </div>
  );
}

function RoadmapReader({ questions }) {
  return (
    <ol className="relative ml-3 space-y-4 border-l-2 border-line pl-6">
      {questions.map((question, index) => (
        <li key={question.id} className="relative">
          <span className="absolute -left-[35px] top-4 grid h-6 w-6 place-items-center rounded-full border-2 border-accent/30 bg-accent-soft text-xs font-semibold text-accent">
            {index + 1}
          </span>
          <article className="rounded-card border border-line bg-surface p-4 shadow-card sm:p-5">
            <ItemHeading question={question} icon={ListOrdered} />
            <div className="mt-3 border-t border-line pt-3">
              <AnswerRenderer html={question.answer} />
            </div>
            <div className="mt-4"><TopicStickyNote topicId={question.id} title={question.title} /></div>
          </article>
        </li>
      ))}
    </ol>
  );
}

function PromptReader({ questions, context }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {questions.map((question) => (
        <PromptCard
          key={question.id}
          question={question}
          context={{ skill: context?.skill ?? null, module: context?.module ?? null }}
        />
      ))}
    </div>
  );
}

/**
 * Non-Q&A module layouts. One ordered /content request supplies every answer,
 * so a 30-item notes module does not fire 30 detail requests.
 */
export default function ModuleTypeReader({ moduleId, type }) {
  const { data, error, loading, reload } = useApiResource(
    (signal) => getModuleContent(moduleId, signal),
    [moduleId],
  );

  if (loading && !data) return <DetailSkeleton />;
  if (error) return <ErrorState error={error} onRetry={reload} title="Could not load this module" />;
  if (!data) return null;

  const questions = data.questions ?? [];
  if (questions.length === 0) {
    return (
      <EmptyState
        icon={NotebookPen}
        title="This module has no content yet"
        description="Add the first item from Admin → Questions."
      />
    );
  }

  const intro = (
    <p className="mb-4 text-xs text-muted">
      {plural(questions.length, 'item')} · rendered as{' '}
      {type === 'cheatsheet' ? 'a compact cheat sheet' : type === 'roadmap' ? 'an ordered roadmap' : type === 'prompt' ? 'copyable prompt cards' : 'continuous notes'}.
    </p>
  );

  return (
    <div>
      {intro}
      {type === 'cheatsheet' && <CheatsheetReader questions={questions} />}
      {type === 'roadmap' && <RoadmapReader questions={questions} />}
      {type === 'prompt' && (
        <PromptReader
          questions={questions}
          context={{ skill: data.skill, module: data.module }}
        />
      )}
      {type !== 'cheatsheet' && type !== 'roadmap' && type !== 'prompt' && (
        <NotesReader questions={questions} />
      )}
    </div>
  );
}
