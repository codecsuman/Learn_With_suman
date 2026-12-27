import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, ShieldCheck, User } from 'lucide-react';
import Button from '../../components/Button.jsx';
import { usePageBackground } from '../../utilities/usePageBackground.js';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AdminLoginPage() {
  const background = usePageBackground('sign-in');
  const { owner, account, checking, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from || '/admin';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Already signed in (for example after a refresh): go straight to the
  // dashboard. Registered learners never belong in the admin studio.
  useEffect(() => {
    if (checking) return;
    if (owner) navigate(destination, { replace: true });
    else if (account) navigate('/', { replace: true });
  }, [checking, owner, account, destination, navigate]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const signedIn = await login(username.trim(), password);
      navigate(signedIn?.kind === 'owner' ? destination : '/', { replace: true });
    } catch (requestError) {
      setError(requestError);
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return (
      <div data-page="sign-in" {...background} className="auth-page grid min-h-screen place-items-center text-muted">
        <p className="flex items-center gap-2 text-sm" role="status">
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          Checking your session…
        </p>
      </div>
    );
  }

  return (
    <div data-page="sign-in" {...background} className="auth-page flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-on-accent">
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight text-ink">Learn With Suman</span>
            <span className="block text-xs text-muted">Owner sign-in</span>
          </span>
        </div>

        <div className="auth-card rounded-card p-6">
          <h1 className="text-lg font-semibold text-ink">Sign in to manage content</h1>
          <p className="mt-1 text-sm text-muted">
            One owner account. There is no registration — the account is created locally with
            <code className="mx-1 rounded bg-surface-2 px-1 py-0.5 text-xs">owner:create</code>.
          </p>

          {error && (
            <div role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              <p>{error.message}</p>
              {error.code === 'AUTH_NOT_CONFIGURED' && (
                <p className="mt-1 text-xs">
                  Add <code>JWT_SECRET</code> (32+ characters) to <code>server/.env</code> and restart the API.
                </p>
              )}
              {error.code === 'TOO_MANY_ATTEMPTS' && (
                <p className="mt-1 text-xs">Wait 15 minutes, or restart the API to clear the in-memory counter.</p>
              )}
            </div>
          )}

          <form className="mt-5 space-y-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-ink">
                Username
              </label>
              <div className="relative mt-1.5">
                <User
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  autoFocus
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  disabled={submitting}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder="Suman"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-ink">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={submitting}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-11 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder="Your local password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 top-1/2 grid h-7 w-8 -translate-y-1/2 place-items-center rounded text-muted transition hover:text-ink"
                >
                  {showPassword ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={submitting || !username.trim() || !password}>
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            Sessions last 12 hours and are stored in an HttpOnly cookie. Your content is never deleted when a
            session expires.
          </p>
        </div>

        <div className="mt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to learner view
          </Link>
        </div>
      </div>
    </div>
  );
}
