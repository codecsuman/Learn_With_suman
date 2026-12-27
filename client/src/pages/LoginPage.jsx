import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, LogIn, ShieldCheck, User, UserPlus } from 'lucide-react';
import Button from '../components/Button.jsx';
import { usePageBackground } from '../utilities/usePageBackground.js';
import { useAuth } from '../context/AuthContext.jsx';
import { fieldErrors as apiFieldErrors } from '../utilities/apiMessages.js';

const USERNAME_MIN = 3;
const USERNAME_MAX = 60;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;
const DISPLAY_NAME_MAX = 80;

/**
 * Optional learner sign-in. Anyone can browse and keep session-scoped notes
 * without an account; registering only persists notes and progress on the
 * server. The owner (admin) can also sign in here — their exact credentials
 * land on the admin dashboard.
 */
export default function LoginPage() {
  const background = usePageBackground('sign-in');
  const { account, checking, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  const [mode, setMode] = useState('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fields, setFields] = useState({});

  // Already signed in (for example after a refresh): leave the login page.
  useEffect(() => {
    if (checking || !account) return;
    navigate(from || (account.kind === 'owner' ? '/admin' : '/'), { replace: true });
  }, [checking, account, from, navigate]);

  const switchMode = (next) => {
    setMode(next);
    setError(null);
    setFields({});
    setConfirm('');
  };

  function validate() {
    const problems = {};
    const name = username.trim();
    if (!name) problems.username = 'Username is required.';
    else if (name.length < USERNAME_MIN) problems.username = `Username must be at least ${USERNAME_MIN} characters.`;
    else if (name.length > USERNAME_MAX) problems.username = `Username must be ${USERNAME_MAX} characters or fewer.`;

    if (!password) problems.password = 'Password is required.';
    else if (password.length < PASSWORD_MIN) problems.password = `Password must be at least ${PASSWORD_MIN} characters.`;
    else if (password.length > PASSWORD_MAX) problems.password = `Password must be ${PASSWORD_MAX} characters or fewer.`;

    if (mode === 'signup') {
      if (password !== confirm) problems.confirm = 'Passwords do not match.';
      if (displayName.trim().length > DISPLAY_NAME_MAX) {
        problems.displayName = `Display name must be ${DISPLAY_NAME_MAX} characters or fewer.`;
      }
    }
    return problems;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const problems = validate();
    setFields(problems);
    if (Object.keys(problems).length > 0) {
      setSubmitting(false);
      return;
    }

    try {
      const signedIn = mode === 'signup'
        ? await register({ username: username.trim(), password, displayName: displayName.trim() })
        : await login(username.trim(), password);
      navigate(from || (signedIn?.kind === 'owner' ? '/admin' : '/'), { replace: true });
    } catch (requestError) {
      setError(requestError);
      setFields(apiFieldErrors(requestError));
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

  const showError = Boolean(error) && Object.keys(fields).length === 0;

  return (
    <div data-page="sign-in" {...background} className="auth-page flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-on-accent">
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight text-ink">Learn With Suman</span>
            <span className="block text-xs text-muted">
              {mode === 'signup' ? 'Create your free account' : 'Sign in to your account'}
            </span>
          </span>
        </div>

        <div className="auth-card rounded-card p-6">
          <div className="flex rounded-lg border border-line bg-surface p-1" role="group" aria-label="Sign in or create account">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              aria-pressed={mode === 'signin'}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition ${mode === 'signin' ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              aria-pressed={mode === 'signup'}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition ${mode === 'signup' ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}
            >
              Create account
            </button>
          </div>

          <h1 className="mt-4 text-lg font-semibold text-ink">
            {mode === 'signup' ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {mode === 'signup'
              ? 'Browsing never requires an account — signing up only keeps your notes and progress saved on the server.'
              : 'Your notes, favorites and progress are stored with your account.'}
          </p>

          {showError && (
            <div role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              <p>{error.message}</p>
              {error.code === 'AUTH_NOT_CONFIGURED' && (
                <p className="mt-1 text-xs">
                  Add <code>JWT_SECRET</code> (32+ characters) to <code>server/.env</code> and restart the API.
                </p>
              )}
              {error.code === 'TOO_MANY_ATTEMPTS' && (
                <p className="mt-1 text-xs">Too many attempts from this device. Wait a while before trying again.</p>
              )}
            </div>
          )}

          <form className="mt-5 space-y-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="login-username" className="block text-sm font-medium text-ink">
                Username
              </label>
              <div className="relative mt-1.5">
                <User
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  autoFocus
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  disabled={submitting}
                  aria-invalid={Boolean(fields.username)}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder="your-name"
                />
              </div>
              {fields.username && <p className="mt-1 text-xs text-danger">{fields.username}</p>}
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="login-display-name" className="block text-sm font-medium text-ink">
                  Display name <span className="text-muted">(optional)</span>
                </label>
                <input
                  id="login-display-name"
                  name="displayName"
                  type="text"
                  autoComplete="name"
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  disabled={submitting}
                  aria-invalid={Boolean(fields.displayName)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder="How your name appears"
                />
                {fields.displayName && <p className="mt-1 text-xs text-danger">{fields.displayName}</p>}
              </div>
            )}

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-ink">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={submitting}
                  aria-invalid={Boolean(fields.password)}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-11 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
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
              {fields.password && <p className="mt-1 text-xs text-danger">{fields.password}</p>}
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="login-confirm" className="block text-sm font-medium text-ink">
                  Confirm password
                </label>
                <input
                  id="login-confirm"
                  name="confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  disabled={submitting}
                  aria-invalid={Boolean(fields.confirm)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-60"
                  placeholder="Repeat the password"
                />
                {fields.confirm && <p className="mt-1 text-xs text-danger">{fields.confirm}</p>}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={submitting || !username.trim() || !password || (mode === 'signup' && !confirm)}
            >
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                  {mode === 'signup' ? 'Creating account…' : 'Signing in…'}
                </>
              ) : mode === 'signup' ? (
                <>
                  <UserPlus size={15} aria-hidden="true" />
                  Create account
                </>
              ) : (
                <>
                  <LogIn size={15} aria-hidden="true" />
                  Sign in
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            Sessions last 12 hours and are stored in an HttpOnly cookie. No account? You can keep using the
            site as a guest — notes you take stay in this browser session only.
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center gap-2 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to learner view
          </Link>
          <Link to="/admin/login" className="text-xs text-muted transition hover:text-ink">
            Site owner? Admin sign-in
          </Link>
        </div>
      </div>
    </div>
  );
}
