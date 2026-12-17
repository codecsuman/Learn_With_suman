import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

/** Guards every /admin route. Never renders children without a verified session. */
export default function RequireOwner({ children }) {
  const { owner, checking } = useAuth();
  const location = useLocation();

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg text-muted">
        <p className="flex items-center gap-2 text-sm" role="status">
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          Checking your session…
        </p>
      </div>
    );
  }

  if (!owner) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
