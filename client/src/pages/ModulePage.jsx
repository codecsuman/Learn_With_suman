import { EMPTY_LIST } from '../utilities/contentTree.js';
import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ListChecks, Loader2, Star } from 'lucide-react';
import { messageFor } from '../utilities/apiMessages.js';
import { getModule } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { useStudy } from '../context/StudyContext.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import PageHeader from '../components/PageHeader.jsx';
import TypeBadge from '../components/TypeBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import NotFoundBlock from '../components/NotFoundBlock.jsx';
import LessonView from '../components/LessonView.jsx';
import ModuleTypeReader from '../components/ModuleTypeReader.jsx';
import ExportMenu from '../components/ExportMenu.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import StudyDoneCheckbox from '../components/StudyDoneCheckbox.jsx';
import TopicStickyNote from '../components/TopicStickyNote.jsx';
import ResizableSplit from '../components/ResizableSplit.jsx';
import { DetailSkeleton } from '../components/LoadingState.jsx';
import { plural } from '../utilities/format.js';

const TYPE_INTRO = {
  notes: 'A continuous notebook: related items are stacked with a table of contents.',
  cheatsheet: 'A dense, scannable sheet of every saved item in this module.',
  roadmap: 'An ordered path through the module, one step at a time.',
  prompt: 'Copy-ready prompts with tags and the original formatting kept intact.',
};

export default function ModulePage() {
  const { moduleId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { progress, signedIn, canTrack, trackingReason, toggleDone, toggleFavorite } = useStudy();
  const [favoriteError, setFavoriteError] = useState(null);
  const [favoriteSavingId, setFavoriteSavingId] = useState(null);
  const { data, error, loading, reload } = useApiResource(
    (signal) => getModule(moduleId, signal),
    [moduleId],
  );

  const requestedId = searchParams.get('q');
  const questions = data?.questions ?? EMPTY_LIST;

  // Keep the selected question in the URL so refresh and sharing work.
  useEffect(() => {
    if (!data || data.module.type !== 'qa') return;
    if (requestedId && questions.some((question) => question.id === requestedId)) return;
    if (questions.length > 0) {
      setSearchParams({ q: questions[0].id }, { replace: true });
    }
  }, [data, requestedId, questions, setSearchParams]);

  if (loading && !data) return <DetailSkeleton />;

  if (error?.status === 404) {
    return (
      <NotFoundBlock
        title="That module does not exist"
        description="The link may be wrong, or the module was deleted."
        backLabel="Back to library"
      />
    );
  }

  if (error) {
    return (
      <div>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Module' }]} />
        <ErrorState error={error} onRetry={reload} title="Could not load this module" />
      </div>
    );
  }

  if (!data) return null;

  const { module, skill } = data;
  const isQa = (module.type ?? 'qa') === 'qa';
  const moduleProgress = progress?.modules.find((entry) => entry.id === module.id);
  const doneIds = new Set(progress?.doneQuestionIds ?? []);
  const favoriteIds = new Set(progress?.favoriteQuestionIds ?? []);

  const handleFavorite = async (questionId, favorite) => {
    setFavoriteSavingId(questionId);
    setFavoriteError(null);
    try {
      await toggleFavorite(questionId, favorite);
    } catch (requestError) {
      setFavoriteError(requestError);
    } finally {
      setFavoriteSavingId(null);
    }
  };

  const activeId =
    requestedId && questions.some((question) => question.id === requestedId)
      ? requestedId
      : questions[0]?.id ?? null;

  const crumbs = [
    { label: 'Home', to: '/' },
    ...(skill ? [{ label: skill.name, to: `/skills/${skill.id}` }] : []),
    { label: module.title },
  ];

  return (
    <div>
      <Breadcrumbs items={crumbs} />

      <PageHeader
        eyebrow={plural(module.questionCount, 'saved item')}
        title={module.title}
        description={isQa ? undefined : TYPE_INTRO[module.type]}
        actions={
          <div className="flex items-center gap-2">
            <TypeBadge type={module.type} />
            <ExportMenu scope="module" id={module.id} />
          </div>
        }
      />

      {moduleProgress?.total > 0 && (
        <div className="workspace-progress mt-4 rounded-card border border-line bg-surface px-4 py-3 shadow-card">
          <ProgressBar
            done={moduleProgress.done}
            total={moduleProgress.total}
            percent={moduleProgress.percent}
            label="Module progress"
          />
        </div>
      )}

      {questions.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={ListChecks}
            title="This module has no items yet"
            description="Add the first question or note from Admin → Questions."
          />
        </div>
      ) : isQa ? (
        <ResizableSplit
          left={
          <aside className="surface-card module-index min-w-0 rounded-card border border-line bg-surface p-3 shadow-card">
            <h2 className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              In this module
            </h2>
            {favoriteError && (
              <p
                role="alert"
                className="mx-2 mb-2 rounded-md border border-danger/30 bg-danger/5 p-2 text-xs text-danger"
              >
                Could not update favorite: {messageFor(favoriteError)}
              </p>
            )}
            <ol className="space-y-0.5">
              {questions.map((question, index) => {
                const active = question.id === activeId;
                const done = doneIds.has(question.id);
                const favorite = favoriteIds.has(question.id);
                const savingFavorite = favoriteSavingId === question.id;
                return (
                  <li key={question.id} className="flex items-start gap-0.5">
                    <StudyDoneCheckbox
                      className="-ml-1 -mt-0.5"
                      checked={done}
                      disabled={!canTrack}
                      disabledReason={trackingReason}
                      label={done ? `Mark ${question.title} as not done` : `Mark ${question.title} as done`}
                      onToggle={(next) => toggleDone(question.id, next)}
                    />
                    <button
                      type="button"
                      onClick={() => setSearchParams({ q: question.id })}
                      aria-current={active ? 'true' : undefined}
                      aria-label={`${question.title}${done ? ' — done' : ''}${favorite ? ' — favorite' : ''}`}
                      className={[
                        'flex min-w-0 flex-1 items-start gap-2 rounded-lg px-2 py-2 text-left text-sm transition',
                        active
                          ? 'bg-accent-soft font-medium text-accent'
                          : 'text-ink/80 hover:bg-surface-2 hover:text-ink',
                      ].join(' ')}
                    >
                      <span className="mt-0.5 w-5 shrink-0 text-xs text-muted">{index + 1}.</span>
                      <span className="min-w-0 flex-1 leading-snug">{question.title}</span>
                    </button>
                    {signedIn && (
                      <button
                        type="button"
                        onClick={() => handleFavorite(question.id, !favorite)}
                        disabled={savingFavorite}
                        aria-pressed={favorite}
                        aria-label={
                          favorite
                            ? `Remove ${question.title} from favorites`
                            : `Add ${question.title} to favorites`
                        }
                        title={favorite ? 'Remove from favorites' : 'Add to favorites'}
                        className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-favorite disabled:opacity-50"
                      >
                        {savingFavorite ? (
                          <Loader2 size={13} aria-hidden="true" className="animate-spin" />
                        ) : (
                          <Star
                            size={13}
                            aria-hidden="true"
                            fill={favorite ? 'currentColor' : 'none'}
                            className={favorite ? 'text-favorite' : undefined}
                          />
                        )}
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>
          }
          right={
          <div className="min-w-0">
            {activeId ? (
              <LessonView
                questionId={activeId}
                onNavigate={(id) => setSearchParams({ q: id })}
              />
            ) : (
              <EmptyState icon={ListChecks} title="Pick an item" description="Choose an item from the list." />
            )}
          </div>
          }
        />
      ) : (
        <div className="mt-8">
          <ModuleTypeReader moduleId={module.id} type={module.type} />
        </div>
      )}
      <div className="mt-8">
        <TopicStickyNote topicId={`module:${module.id}`} title={module.title} heading="Module notes" />
      </div>
    </div>
  );
}
