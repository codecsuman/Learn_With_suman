import { useParams } from 'react-router-dom';
import { getQuestion } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import ErrorState from '../components/ErrorState.jsx';
import NotFoundBlock from '../components/NotFoundBlock.jsx';
import LessonArticle from '../components/LessonArticle.jsx';
import { AnswerSkeleton } from '../components/LoadingState.jsx';

/**
 * Direct question URL: /questions/:id
 * Breadcrumbs come from the question's own module and skill, so a bookmarked
 * link keeps working after a refresh or a server restart.
 */
export default function QuestionPage() {
  const { questionId } = useParams();
  const { data, error, loading, reload } = useApiResource(
    (signal) => getQuestion(questionId, signal),
    [questionId],
  );

  if (loading && !data) {
    return (
      <div>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Question' }]} />
        <AnswerSkeleton />
      </div>
    );
  }

  if (error?.status === 404) {
    return (
      <NotFoundBlock
        title="That question does not exist"
        description="The link may be wrong, or the question was deleted."
        backLabel="Back to library"
      />
    );
  }

  if (error) {
    return (
      <div>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Question' }]} />
        <ErrorState error={error} onRetry={reload} title="Could not load this question" />
      </div>
    );
  }

  if (!data) return null;

  const crumbs = [
    { label: 'Home', to: '/' },
    ...(data.skill ? [{ label: data.skill.name, to: `/skills/${data.skill.id}` }] : []),
    ...(data.module ? [{ label: data.module.title, to: `/modules/${data.module.id}` }] : []),
    { label: data.question.title },
  ];

  return (
    <div>
      <Breadcrumbs items={crumbs} />
      <LessonArticle
        question={data.question}
        module={data.module}
        navigation={data.navigation}
      />
    </div>
  );
}
