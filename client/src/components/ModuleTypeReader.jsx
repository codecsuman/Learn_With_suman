import { Link } from 'react-router-dom';
import { Check, ExternalLink, ListOrdered, NotebookPen, Table2 } from 'lucide-react';
import { getModuleContent } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import AnswerRenderer from './AnswerRenderer.jsx';
import EmptyState from './EmptyState.jsx';
import ErrorState from './ErrorState.jsx';
import ExportMenu from './ExportMenu.jsx';
import PromptCard from './PromptCard.jsx';
import { DetailSkeleton } from './LoadingState.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { formatDate, plural } from '../utilities/format.js';

function ItemHeading({ question, index, icon: Icon }) {
  const { progress } = useStudy();
  const done = progress?.doneQuestionIds?.includes(question.id);
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h2 className="flex items-start gap-2 text-lg font-semibold leading-snug text-ink">
          {typeof index === 'number' && (
            <span className="mt-0.5 text-sm font-semibold text-accent">{index + 1}.</span>
          )}
          <span>{question.title}</span>
          {done && (
            <span title="Done" className="mt-1 inline-flex shrink-0 items-center text-accent">
              <Check size={14} aria-hidden="true" />
              <span className="sr-only">Done</span>
            </span>
          )}
        </h2>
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
    <div className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
      <nav
        aria-label="In this module"
        className="hidden rounded-card border border-line bg-surface p-3 shadow-card lg:sticky lg:top-6 lg:block"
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

      <div className="space-y-4">
        {questions.map((question, index) => (
          <article
            key={question.id}
            id={`item-${question.id}`}
            className="scroll-mt-6 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6"
          >
            <ItemHeading question={question} index={index} icon={NotebookPen} />
            <div className="mt-4 border-t border-line pt-4">
              <AnswerRenderer html={question.answer} />
            </div>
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
          className="rounded-card border border-line bg-surface p-4 shadow-card"
        >
          <ItemHeading question={question} icon={Table2} />
          <div className="mt-3 border-t border-line pt-3 text-sm">
            <AnswerRenderer html={question.answer} />
          </div>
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
