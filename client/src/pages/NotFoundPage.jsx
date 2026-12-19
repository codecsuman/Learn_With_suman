import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState, { BackLink } from '../components/EmptyState.jsx';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl py-10">
      <EmptyState
        headingLevel={1}
        icon={Compass}
        title="Page not found"
        description="This address does not match any page in the app. Use the library to find your saved answers."
        action={
          <>
            <BackLink to="/">Back to library</BackLink>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-muted transition hover:text-ink"
            >
              Reload home
            </Link>
          </>
        }
      />
    </div>
  );
}
