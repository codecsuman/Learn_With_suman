import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function RequireAccount({ children }) {
  const { account, checking, error, refresh } = useAuth();
  const location = useLocation();
  if (checking) return <p role="status">Checking your account…</p>;
  if (error) return <div role="alert"><p>{error.message}</p><button type="button" onClick={() => refresh()}>Retry account check</button></div>;
  if (!account) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
}
