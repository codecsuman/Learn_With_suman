import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  LayoutDashboard,
  Layers,
  ListChecks,
  Loader2,
  LogOut,
  Menu,
  ShieldCheck,
  Database,
  FileUp,
  X,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { pageForPath } from '../config/pages.js';

/** Only screens that exist are listed — no dead admin links. */
const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'Code content',
    items: [{ to: '/admin/content', label: 'Content Manager', icon: BookOpen }],
  },
  {
    label: 'Database library',
    items: [
      { to: '/admin/skills', label: 'Skills', icon: BookOpen },
      { to: '/admin/modules', label: 'Modules', icon: Layers },
      { to: '/admin/questions', label: 'Questions', icon: ListChecks },
    ],
  },
  {
    label: 'Data',
    items: [
      { to: '/admin/import', label: 'Import', icon: FileUp },
      { to: '/admin/backup', label: 'Backup', icon: Database },
    ],
  },
  {
    label: 'System',
    items: [{ to: '/admin/api', label: 'API status', icon: ShieldCheck }],
  },
];

function AdminSidebar({ owner, onLogout, loggingOut, onNavigate }) {
  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
      <Link to="/admin" onClick={onNavigate} className="flex items-center gap-2.5 rounded-lg px-1">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-on-accent shadow-sm">
          <ShieldCheck size={19} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold leading-tight tracking-tight text-ink">
            Learn With Suman
          </span>
          <span className="block text-[11px] text-muted">Admin studio</span>
        </span>
      </Link>

      <div className="space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
              {group.label}
            </p>
            <nav aria-label={`${group.label} navigation`} className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    [
                      'group flex items-center gap-2.5 rounded-lg border-l-2 px-2.5 py-2 text-sm transition',
                      isActive
                        ? 'page-bg page-ink border-pg font-semibold'
                        : 'border-transparent text-ink/80 hover:bg-pg-hover hover:text-ink',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${
                          isActive ? 'page-tile' : 'bg-surface-2 text-muted group-hover:text-ink'
                        }`}
                      >
                        <Icon size={14} aria-hidden="true" />
                      </span>
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="app-shell-divider mt-auto space-y-2 border-t pt-4">
        <div className="px-2 pb-1">
          <p className="truncate text-xs font-medium text-ink">{owner?.displayName || owner?.username}</p>
          <p className="text-xs text-muted">Signed in as owner</p>
        </div>

        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted transition hover:bg-pg-hover hover:text-ink"
        >
          <ArrowUpRight size={14} aria-hidden="true" />
          View as learner
        </Link>

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted transition hover:bg-surface-2 hover:text-danger disabled:opacity-60"
        >
          {loggingOut ? (
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
          ) : (
            <LogOut size={14} aria-hidden="true" />
          )}
          {loggingOut ? 'Signing out…' : 'Log out'}
        </button>

        <ThemeToggle />
      </div>
    </div>
  );
}

export default function AdminShell() {
  const { owner, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const page = pageForPath(location.pathname);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    setLoggingOut(false);
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="app-shell admin-shell min-h-screen text-ink" data-page={page.key}>
      <aside className="app-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 border-r backdrop-blur lg:block">
        <AdminSidebar owner={owner} onLogout={handleLogout} loggingOut={loggingOut} />
      </aside>

      <header className="app-mobile-header sticky top-0 z-20 flex h-14 items-center gap-2 px-3 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open admin navigation"
          aria-expanded={drawerOpen}
          className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-on-accent">
            <BookOpen size={15} aria-hidden="true" />
          </span>
          Admin
        </span>
        <div className="ml-auto">
          <ThemeToggle compact />
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-overlay/45"
            aria-label="Close admin navigation"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="app-drawer-panel absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col shadow-lift">
            <div className="app-drawer-header flex items-center justify-between px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Admin</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close admin navigation"
                className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <AdminSidebar
                owner={owner}
                onLogout={handleLogout}
                loggingOut={loggingOut}
                onNavigate={() => setDrawerOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <div className="admin-strip flex items-center justify-between px-4 py-1 text-[10px] font-bold uppercase tracking-[0.14em] sm:px-6 lg:px-8">
          <span>{page.studio ? 'Studio' : 'Admin'}</span>
          <span className="font-medium normal-case tracking-normal text-pg-ink/80">{page.label}</span>
        </div>
        <main className="app-main mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
        <footer className="app-footer mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pb-8 text-xs text-muted sm:px-6 lg:px-8">
          <span>Admin changes write directly to your local MongoDB.</span>
          <span>Code content files are edited in your editor under server/content/courses.</span>
        </footer>
      </div>
    </div>
  );
}
