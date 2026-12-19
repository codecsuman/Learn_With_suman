import { FileQuestion } from 'lucide-react';
import EmptyState, { BackLink } from './EmptyState.jsx';

export default function NotFoundBlock({
  title = 'Not found',
  description = 'The link may be broken, or the item was deleted.',
  backTo = '/',
  backLabel = 'Back to library',
}) {
  return (
    <EmptyState
      headingLevel={1}
      icon={FileQuestion}
      title={title}
      description={description}
      action={<BackLink to={backTo}>{backLabel}</BackLink>}
    />
  );
}
