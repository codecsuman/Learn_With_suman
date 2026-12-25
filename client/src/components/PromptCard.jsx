import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronUp, ClipboardCopy, ExternalLink, MessageSquare } from 'lucide-react';
import AnswerRenderer from './AnswerRenderer.jsx';
import ExportMenu from './ExportMenu.jsx';
import StudyDoneCheckbox from './StudyDoneCheckbox.jsx';
import TopicStickyNote from './TopicStickyNote.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { copyText } from '../utilities/enhanceAnswer.js';

/**
 * One prompt card, shared by prompt modules and the /prompts library.
 *
 * `question.plainText` is produced on the server from the stored sanitised HTML
 * (server/src/services/promptService.js): placeholders such as {{topic}},
 * line breaks and code-block indentation are copied verbatim, and viewer chrome
 * (code Copy buttons, language labels) never leaks into the clipboard.
 */
export default function PromptCard({ question, context = null }) {
  const { progress, canTrack, trackingReason, toggleDone } = useStudy();
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState('idle');
  const done = Boolean(progress?.doneQuestionIds?.includes(question.id));
  const timer = useRef(null);
  const tags = Array.isArray(question.tags) ? question.tags : [];
  const previewText = question.plainText ?? '';
  const hasBody = Boolean(previewText.trim() || question.answer);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    if (!previewText.trim()) {
      setStatus('error');
      return;
    }
    try {
      await copyText(previewText);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2200);
  };

  return (
    <article className="flex flex-col rounded-card border border-line bg-surface p-4 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-1">
          <StudyDoneCheckbox
            className="-ml-2 -mt-1.5"
            checked={done}
            disabled={!canTrack}
            disabledReason={trackingReason}
            label={done ? `Mark ${question.title} as not done` : `Mark ${question.title} as done`}
            onToggle={(next) => toggleDone(question.id, next)}
          />
          <div className="min-w-0">
            <h2 className="flex items-start gap-2 text-base font-semibold leading-snug text-ink">
              <MessageSquare size={15} aria-hidden="true" className="mt-1 shrink-0 text-muted" />
              <span className="min-w-0 break-words">{question.title}</span>
            </h2>
            {tags.length > 0 && (
              <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Tags">
                {tags.map((tag) => (
                  <li key={tag}>
                    <span className="inline-block rounded-full border border-line bg-bg px-2 py-0.5 text-xs text-muted">
                      #{tag}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {context && (
          <p className="flex shrink-0 flex-wrap items-center gap-1.5 text-xs text-muted">
            {context.skill && (
              <Link
                to={`/skills/${context.skill.id}`}
                className="rounded-full border border-control px-2 py-0.5 hover:border-accent hover:text-accent"
              >
                {context.skill.name}
              </Link>
            )}
            {context.module && (
              <Link
                to={`/modules/${context.module.id}`}
                className="rounded-full border border-control px-2 py-0.5 hover:border-accent hover:text-accent"
              >
                {context.module.title}
              </Link>
            )}
          </p>
        )}
      </div>

      <div
        id={`prompt-body-${question.id}`}
        className="mt-3 min-h-0 flex-1 rounded-lg border border-line bg-bg p-3"
      >
        {!hasBody ? (
          <p className="text-sm text-muted">This prompt is empty.</p>
        ) : expanded ? (
          <AnswerRenderer html={question.answer} />
        ) : (
          <p className="line-clamp-5 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink/90">
            {previewText}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={copy}
          disabled={!hasBody}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink transition hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'copied' ? (
            <Check size={14} aria-hidden="true" className="text-accent" />
          ) : (
            <ClipboardCopy size={14} aria-hidden="true" />
          )}
          {status === 'copied' ? 'Copied' : status === 'error' ? 'Copy failed' : 'Copy prompt'}
        </button>

        {hasBody && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={`prompt-body-${question.id}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm text-muted transition hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {expanded ? (
              <ChevronUp size={14} aria-hidden="true" />
            ) : (
              <ChevronDown size={14} aria-hidden="true" />
            )}
            {expanded ? 'Collapse' : 'Show full prompt'}
          </button>
        )}

        <span className="ml-auto flex shrink-0 items-center gap-1 text-xs text-muted">
          <Link
            to={`/questions/${question.id}`}
            aria-label={`Open ${question.title}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm text-muted transition hover:bg-surface-2 hover:text-ink"
          >
            <ExternalLink size={14} aria-hidden="true" />
            Open
          </Link>
          <ExportMenu scope="question" id={question.id} label="" />
        </span>
      </div>

      <div className="mt-4"><TopicStickyNote topicId={question.id} title={question.title} /></div>
      <span role="status" aria-live="polite" className="sr-only">
        {status === 'copied'
          ? 'Prompt copied to clipboard.'
          : status === 'error'
            ? 'Copy failed. Select the prompt text and copy it manually.'
            : ''}
      </span>
    </article>
  );
}
