import { EMPTY_LIST, byOrder, descendantsOf } from '../utilities/contentTree.js';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Check,
  Eye,
  Loader2,
  RotateCcw,
  Shuffle,
  X,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import AnswerRenderer from '../components/AnswerRenderer.jsx';
import { buttonClasses } from '../components/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { useSkills } from '../context/SkillsContext.jsx';
import { listContent } from '../api/content.js';
import { getRevisionCards, listModules, setRevisionResult } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { messageFor } from '../utilities/apiMessages.js';
import { plural } from '../utilities/format.js';

function shuffleCopy(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function ResultTile({ label, value, tone }) {
  return (
    <div className="rounded-card border border-line bg-surface px-4 py-3 text-center shadow-card">
      <span
        className={`block text-2xl font-semibold tabular-nums ${
          tone === 'good' ? 'text-accent' : tone === 'bad' ? 'text-danger' : 'text-ink'
        }`}
      >
        {value}
      </span>
      <span className="mt-0.5 block text-xs text-muted">{label}</span>
    </div>
  );
}

export default function RevisionPage() {
  const { preferences } = usePreferences();
  const { checking } = useAuth();
  const { signedIn } = useStudy();
  const { skills, loading: skillsLoading, error: skillsError, reload: reloadSkills } = useSkills();

  const [skillId, setSkillId] = useState('');
  const [moduleId, setModuleId] = useState('');
  const [shuffleOn, setShuffleOn] = useState(() => preferences.learning.revisionShuffle);
  useEffect(() => setShuffleOn(preferences.learning.revisionShuffle), [preferences.learning.revisionShuffle]);
  const [tick, setTick] = useState(0);
  const [session, setSession] = useState(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [starting, setStarting] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [notice, setNotice] = useState('');

  const contentResource = useApiResource(listContent, []);
  const contentEntities = contentResource.data ?? EMPTY_LIST;
  const contentChildren = useMemo(() => {
    const map = new Map();
    for (const entity of contentEntities) {
      if (!entity.parentRef) continue;
      const list = map.get(entity.parentRef) ?? [];
      list.push(entity);
      map.set(entity.parentRef, list);
    }
    for (const list of map.values()) list.sort(byOrder);
    return map;
  }, [contentEntities]);

  const fileSkills = useMemo(
    () =>
      contentEntities
        .filter((entity) => entity.kind === 'skill' && entity.source === 'file')
        .map((skill) => {
          const published = descendantsOf(skill.id, contentChildren).filter(
            (entity) =>
              entity.kind === 'article' &&
              entity.role !== 'reference' &&
              (!entity.contentStatus || entity.contentStatus === 'published'),
          );
          return { ...skill, count: published.length };
        })
        .sort(byOrder),
    [contentEntities, contentChildren],
  );

  const selectedIsFileCourse = skillId.startsWith('file:');
  const {
    data: modulesData,
    loading: dbModulesLoading,
    error: dbModulesError,
    reload: reloadDbModules,
  } = useApiResource(
    (signal) =>
      skillId && !skillId.startsWith('file:')
        ? listModules({ skillId }, signal)
        : Promise.resolve([]),
    [skillId],
  );
  const fileModules = useMemo(
    () =>
      selectedIsFileCourse
        ? descendantsOf(skillId, contentChildren).filter((entity) => entity.kind === 'module')
        : [],
    [selectedIsFileCourse, skillId, contentChildren],
  );
  const modules = selectedIsFileCourse ? fileModules : modulesData ?? [];
  const modulesLoading = selectedIsFileCourse ? contentResource.loading : dbModulesLoading;
  const modulesError = selectedIsFileCourse ? contentResource.error : dbModulesError;
  const reloadModules = selectedIsFileCourse ? contentResource.reload : reloadDbModules;

  const missedResource = useApiResource(
    (signal) =>
      signedIn
        ? getRevisionCards(
            {
              skillId: skillId || undefined,
              moduleId: moduleId || undefined,
              scope: 'review',
            },
            signal,
          )
        : Promise.resolve(null),
    [signedIn, skillId, moduleId, tick],
  );
  const missed = missedResource.data;

  function resetMessages() {
    setActionError(null);
    setNotice('');
  }

  async function startSession(scope = 'all', presetCards = null) {
    setStarting(true);
    resetMessages();
    try {
      let cards = presetCards;
      if (!cards) {
        const data = await getRevisionCards({
          skillId: skillId || undefined,
          moduleId: moduleId || undefined,
          scope,
        });
        cards = data.cards;
      }
      if (!cards || cards.length === 0) {
        setNotice('There are no cards in this selection yet.');
        return;
      }
      setSession({ cards: (shuffleOn ? shuffleCopy(cards) : [...cards]).slice(0, preferences.learning.revisionLimit), results: {}, scope });
      setIndex(0);
      setRevealed(false);
    } catch (error) {
      setActionError(error);
    } finally {
      setStarting(false);
    }
  }

  async function handleResult(result) {
    if (!session || savingResult || index >= session.cards.length) return;
    const card = session.cards[index];
    setSavingResult(true);
    setActionError(null);
    try {
      await setRevisionResult(card.id, result);
      setSession((previous) =>
        previous
          ? { ...previous, results: { ...previous.results, [card.id]: result } }
          : previous,
      );
      setIndex((value) => value + 1);
      setRevealed(false);
      setTick((value) => value + 1);
    } catch (error) {
      setActionError(error);
    } finally {
      setSavingResult(false);
    }
  }

  function shuffleRemaining() {
    if (!session || index >= session.cards.length - 1) return;
    setSession((previous) => {
      if (!previous) return previous;
      const tail = shuffleCopy(previous.cards.slice(index + 1));
      return { ...previous, cards: [...previous.cards.slice(0, index + 1), ...tail] };
    });
  }

  function exitSession() {
    setSession(null);
    setIndex(0);
    setRevealed(false);
    resetMessages();
  }

  function goPrevious() {
    if (!session || index <= 0 || savingResult) return;
    setIndex((value) => Math.max(0, value - 1));
    setRevealed(false);
    setActionError(null);
  }

  function goNext() {
    if (!session || !session.results[session.cards[index]?.id] || savingResult) return;
    setIndex((value) => Math.min(session.cards.length, value + 1));
    setRevealed(false);
    setActionError(null);
  }

  function selectSkill(value) {
    setSkillId(value);
    setModuleId('');
    exitSession();
  }

  function selectModule(value) {
    setModuleId(value);
    exitSession();
  }

  if (checking) {
    return (
      <div>
        <PageHeader eyebrow="Study" title="Revision" description="Flip cards and mark what you remember." />
        <p role="status" className="mt-8 text-sm text-muted">
          Checking your session…
        </p>
      </div>
    );
  }

  if (!signedIn) {
    return (
      <div>
        <PageHeader
          eyebrow="Study"
          title="Revision"
          description="Flip cards from any course, skill or module and mark each one Got it or Review again."
        />
        <div className="mt-8">
          <EmptyState
            icon={Brain}
            title="Sign in to start a revision session"
            description="Revision results are saved privately to your account so you can repeat only the questions you missed."
            action={
              <Link to="/login" className={buttonClasses({ variant: 'primary' })}>
                Sign in
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const currentCard = session && index < session.cards.length ? session.cards[index] : null;
  const finished = Boolean(session && index >= session.cards.length);
  const sessionCards = session?.cards ?? [];
  const sessionResults = session?.results ?? {};
  const currentResult = currentCard ? sessionResults[currentCard.id] : undefined;
  const answeredCount = Object.keys(sessionResults).length;
  const gotItCount = sessionCards.filter((card) => sessionResults[card.id] === 'got-it').length;
  const missedCards = sessionCards.filter((card) => sessionResults[card.id] === 'review');

  return (
    <div>
      <PageHeader
        eyebrow="Study"
        title="Revision"
        description="Pick a course, skill or module, try to recall each answer, then mark it Got it or Review again. Results are saved as you go."
      />

      {!session && (
        <section className="workspace-filters mt-6 rounded-card border border-line bg-surface p-5 shadow-card">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="revision-skill" className="block text-xs font-semibold uppercase tracking-wide text-muted">
                Course or skill
              </label>
              <select
                id="revision-skill"
                value={skillId}
                onChange={(event) => selectSkill(event.target.value)}
                disabled={skillsLoading || starting}
                className="workspace-input mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
              >
                <option value="">All courses and skills</option>
                {fileSkills.length > 0 && (
                  <optgroup label="Code courses">
                    {fileSkills.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title} ({course.count})
                      </option>
                    ))}
                  </optgroup>
                )}
                {skills.length > 0 && (
                  <optgroup label="Database skills">
                    {skills.map((skill) => (
                      <option key={skill.id} value={skill.id}>
                        {skill.name} ({skill.questionCount})
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
              {skillsError && (
                <p role="alert" className="mt-1.5 flex items-center gap-2 text-xs text-danger">
                  Could not load skills: {messageFor(skillsError)}
                  <button type="button" onClick={reloadSkills} className="underline">
                    Retry
                  </button>
                </p>
              )}
              {contentResource.error && (
                <p role="alert" className="mt-1.5 flex items-center gap-2 text-xs text-danger">
                  Could not load code courses: {messageFor(contentResource.error)}
                  <button type="button" onClick={contentResource.reload} className="underline">
                    Retry
                  </button>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="revision-module" className="block text-xs font-semibold uppercase tracking-wide text-muted">
                Module
              </label>
              <select
                id="revision-module"
                value={moduleId}
                onChange={(event) => selectModule(event.target.value)}
                disabled={!skillId || modulesLoading || starting}
                className="workspace-input mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
              >
                <option value="">
                  {skillId
                    ? selectedIsFileCourse
                      ? 'All modules in this course'
                      : 'All modules in this skill'
                    : 'Choose a course or skill to filter modules'}
                </option>
                {modules.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.title}
                    {module.questionCount != null ? ` (${module.questionCount})` : ''}
                  </option>
                ))}
              </select>
              {modulesError && (
                <p role="alert" className="mt-1.5 flex items-center gap-2 text-xs text-danger">
                  Could not load modules: {messageFor(modulesError)}
                  <button type="button" onClick={reloadModules} className="underline">
                    Retry
                  </button>
                </p>
              )}
            </div>
          </div>

          <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={shuffleOn}
              onChange={(event) => setShuffleOn(event.target.checked)}
              className="h-4 w-4 rounded border-line accent-accent"
            />
            Shuffle card order
          </label>

          <div className="mt-5 border-t border-line pt-5">
            {missedResource.loading && !missed ? (
              <p role="status" className="flex items-center gap-2 text-sm text-muted">
                <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                Checking questions marked Review again…
              </p>
            ) : missedResource.error ? (
              <div className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
                <p className="flex flex-wrap items-center gap-2">
                  Could not check missed questions: {messageFor(missedResource.error)}
                  <button type="button" onClick={missedResource.reload} className="underline">
                    Retry
                  </button>
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-ink">
                  {missed?.total > 0
                    ? `${plural(missed.total, 'card')} marked Review again${skillId || moduleId ? ' in this selection' : ''}.`
                    : 'No cards are marked Review again in this selection.'}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {missed?.total > 0 && (
                    <button
                      type="button"
                      onClick={() => startSession('review')}
                      disabled={starting}
                      className={buttonClasses({ variant: 'primary' })}
                    >
                      {starting ? (
                        <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                      ) : (
                        <RotateCcw size={14} aria-hidden="true" />
                      )}
                      Review missed only ({missed.total})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => startSession('all')}
                    disabled={starting}
                    className={buttonClasses({
                      variant: missed?.total > 0 ? 'secondary' : 'primary',
                    })}
                  >
                    {starting && !(missed?.total > 0) && (
                      <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                    )}
                    Start all cards
                  </button>
                </div>
              </div>
            )}

            {notice && (
              <p role="status" className="mt-4 rounded-lg border border-line bg-bg p-3 text-sm text-muted">
                {notice}
              </p>
            )}
            {actionError && (
              <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
                {messageFor(actionError)}
              </p>
            )}
          </div>
        </section>
      )}

      {currentCard && (
        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium tabular-nums text-ink" aria-live="polite">
              Card {index + 1} of {session.cards.length}
              <span className="ml-2 font-normal text-muted">
                {answeredCount} answered · {gotItCount} got it · {missedCards.length} to review
              </span>
            </p>
            <div className="flex items-center gap-2">
              {session.cards.length - index - 1 > 1 && (
                <button
                  type="button"
                  onClick={shuffleRemaining}
                  disabled={savingResult}
                  className={buttonClasses({ variant: 'secondary' })}
                >
                  <Shuffle size={14} aria-hidden="true" />
                  Shuffle remaining
                </button>
              )}
              <button
                type="button"
                onClick={exitSession}
                disabled={savingResult}
                className={buttonClasses({ variant: 'secondary' })}
              >
                <X size={14} aria-hidden="true" />
                Exit session
              </button>
            </div>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
            <div
              className="workspace-progress-fill h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${(index / session.cards.length) * 100}%` }}
            />
          </div>

          <article className="surface-card mt-4 rounded-card border border-line bg-surface p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              {currentCard.skill && <span>{currentCard.skill.name}</span>}
              {currentCard.module && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{currentCard.module.title}</span>
                </>
              )}
              {currentCard.lastReviewedAt && (
                <span className="ml-auto">Last reviewed {new Date(currentCard.lastReviewedAt).toLocaleDateString()}</span>
              )}
            </div>

            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {currentCard.title}
            </h2>

            {currentCard.tags?.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Tags">
                {currentCard.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs text-muted"
                  >
                    #{tag}
                  </li>
                ))}
              </ul>
            )}

            {!revealed ? (
              <div className="mt-8 rounded-xl border border-dashed border-line bg-bg px-5 py-10 text-center">
                <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">
                  Try to recall the answer out loud or on paper before flipping the card.
                </p>
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  autoFocus
                  className={`${buttonClasses({ variant: 'primary' })} mt-5`}
                >
                  <Eye size={15} aria-hidden="true" />
                  Show answer
                </button>
              </div>
            ) : (
              <>
                <div className="mt-6 border-t border-line pt-6">
                  <AnswerRenderer html={currentCard.answer} />
                </div>

                <div className="mt-7 flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={() => handleResult('review')}
                    disabled={savingResult}
                    className={buttonClasses({ variant: 'secondary' })}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    Review again
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResult('got-it')}
                    disabled={savingResult}
                    className={buttonClasses({ variant: 'primary' })}
                  >
                    {savingResult ? (
                      <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                    ) : (
                      <Check size={15} aria-hidden="true" />
                    )}
                    Got it
                  </button>
                </div>
                <p className="mt-2 text-right text-xs text-muted">
                  Your choice is saved before the next card appears.
                </p>
              </>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              <button
                type="button"
                onClick={goPrevious}
                disabled={index === 0 || savingResult}
                className={buttonClasses({ variant: 'secondary' })}
              >
                Previous
              </button>
              <span className="order-3 w-full text-center text-xs text-muted sm:order-none sm:w-auto" aria-live="polite">
                {currentResult
                  ? `Saved for this card: ${currentResult === 'got-it' ? 'Got it' : 'Review again'}`
                  : 'Not answered yet'}
              </span>
              <button
                type="button"
                onClick={goNext}
                disabled={!currentResult || savingResult}
                className={buttonClasses({ variant: 'secondary' })}
              >
                Next
              </button>
            </div>

            {actionError && (
              <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
                Could not save your result: {messageFor(actionError)}. Nothing advanced — try again.
              </p>
            )}
          </article>
        </section>
      )}

      {finished && (
        <section className="mt-6 rounded-card border border-line bg-surface p-5 shadow-card sm:p-7">
          <h2 className="text-xl font-semibold text-ink">Session complete</h2>
          <p className="mt-1.5 text-sm text-muted">
            You reviewed {plural(sessionCards.length, 'card')}. Results were saved to your private study state.
          </p>

          <div className="mt-5 grid max-w-md grid-cols-3 gap-3">
            <ResultTile label="Reviewed" value={sessionCards.length} />
            <ResultTile label="Got it" value={gotItCount} tone="good" />
            <ResultTile label="Review again" value={missedCards.length} tone="bad" />
          </div>

          {missedCards.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-ink">Repeat next</h3>
              <ul className="mt-2 space-y-1.5">
                {missedCards.map((card) => (
                  <li key={card.id} className="flex items-center justify-between gap-3 text-sm">
                    <Link
                      to={card.href || `/questions/${card.id}`}
                      className="truncate text-ink hover:text-accent hover:underline"
                    >
                      {card.title}
                    </Link>
                    <span className="shrink-0 rounded-full bg-danger/10 px-2 py-0.5 text-xs text-danger">
                      Review again
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {actionError && (
            <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              {messageFor(actionError)}
            </p>
          )}
          {notice && (
            <p role="status" className="mt-4 rounded-lg border border-line bg-bg p-3 text-sm text-muted">
              {notice}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
            {missedCards.length > 0 && (
              <button
                type="button"
                onClick={() => startSession('missed', missedCards)}
                disabled={starting}
                className={buttonClasses({ variant: 'primary' })}
              >
                {starting ? (
                  <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                ) : (
                  <RotateCcw size={14} aria-hidden="true" />
                )}
                Repeat missed only ({missedCards.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession('all')}
              disabled={starting}
              className={buttonClasses({
                variant: missedCards.length > 0 ? 'secondary' : 'primary',
              })}
            >
              Start all cards again
            </button>
            <button
              type="button"
              onClick={() => {
                setIndex(sessionCards.length - 1);
                setRevealed(false);
                resetMessages();
              }}
              disabled={starting}
              className={buttonClasses({ variant: 'secondary' })}
            >
              Back to last card
            </button>
            <button
              type="button"
              onClick={exitSession}
              disabled={starting}
              className={buttonClasses({ variant: 'secondary' })}
            >
              Change selection
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
