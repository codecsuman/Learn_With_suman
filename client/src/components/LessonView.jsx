import { getQuestion } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { AnswerSkeleton } from './LoadingState.jsx';
import ErrorState from './ErrorState.jsx';
import LessonArticle from './LessonArticle.jsx';

/** Fetches one question and renders it. `onNavigate` keeps module pages in place. */
export default function LessonView({ questionId, onNavigate }) {
  const { data, error, loading, reload } = useApiResource(
    (signal) => getQuestion(questionId, signal),
    [questionId],
  );

  if (loading && !data) return <AnswerSkeleton />;
  if (error) return <ErrorState error={error} onRetry={reload} title="Could not load this lesson" />;
  if (!data) return null;

  return (
    <LessonArticle
      question={data.question}
      module={data.module}
      navigation={data.navigation}
      onNavigate={onNavigate}
    />
  );
}
