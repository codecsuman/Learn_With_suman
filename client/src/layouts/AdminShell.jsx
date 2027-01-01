import { readSidebarCollapsed, persistSidebarCollapsed } from '../utilities/sidebarStorage.js';
import { useWorkspaceColors } from '../utilities/useWorkspaceColors.js';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  LayoutDashboard,
  Layers,
  ListChecks,
  Menu,
  PanelLeftOpen,
  PanelLeftClose,
  ShieldCheck,
  Database,
  FileUp,
  Users,
  X,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import Modal from '../components/Modal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { pageForPath } from '../config/pages.js';
import { usePageBackground } from '../utilities/usePageBackground.js';
import AccountMenu from '../components/AccountMenu.jsx';
import PageColorPicker from '../components/PageColorPicker.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';

/** Only screens that exist are listed — no dead admin links. */
const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/learners', label: 'Learner progress', icon: Users },
    ],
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

function AdminSidebar({ onLogout, loggingOut, onNavigate, collapsed = false, onToggle }) {
  return (
    <div className="sidebar-content flex h-full flex-col gap-6 overflow-y-auto p-4">
      <div className={collapsed ? 'flex flex-col items-center gap-2' : 'flex items-center gap-2'}>
      <Link to="/admin" aria-label={collapsed ? 'Admin home' : undefined} onClick={onNavigate} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-1">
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
      {onToggle && <button type="button" onClick={onToggle} aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'} aria-expanded={!collapsed} className="grid h-9 w-9 place-items-center rounded-lg border border-control text-muted">{collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}</button>}
      </div>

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
                  title={collapsed ? label : undefined}
                  aria-label={collapsed ? label : undefined}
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
                      <span className="admin-nav-label">{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="app-shell-divider mt-auto space-y-2 border-t pt-4">
        <AccountMenu admin compact={collapsed} onNavigate={onNavigate} onLogout={onLogout} />
        {loggingOut && <p role="status">Signing out…</p>}

        <Link
          to="/"
          aria-label="View as learner"
          title="View as learner"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted transition hover:bg-pg-hover hover:text-ink"
        >
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="admin-nav-label">View as learner</span>
        </Link>

        <PageColorPicker compact={collapsed} />
        <ThemeToggle compact={collapsed} />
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
  const background = usePageBackground(page.key);
  const colors = useWorkspaceColors(true);
  const { preferences } = usePreferences();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);


  const handleLogout = async () => {
    setLoggingOut(true);
    const signedOut = await logout();
    setLoggingOut(false);
    if (signedOut !== false) navigate('/admin/login', { replace: true });
  };
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => readSidebarCollapsed());
  useEffect(() => { persistSidebarCollapsed(sidebarCollapsed); }, [sidebarCollapsed]);
  useEffect(() => { if (preferences.appearance.sidebar !== 'remember') setSidebarCollapsed(preferences.appearance.sidebar === 'collapsed'); }, [preferences.appearance.sidebar]);
  const toggleSidebar = () => setSidebarCollapsed((c) => !c);

  return (
    <div className="app-shell admin-shell min-h-screen text-ink" data-sidebar={sidebarCollapsed ? 'collapsed' : 'expanded'} data-page={page.key} data-list-density={preferences.adminWorkspace.tableDensity} {...background} {...colors} style={{ ...background.style, ...colors.style }}>
      <a href="#admin-main" className="skip-link">Skip to content</a>
      <aside className="app-sidebar border-r backdrop-blur">
        <AdminSidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} onLogout={handleLogout} loggingOut={loggingOut} />
      </aside>

      <header className="app-mobile-header sticky top-0 z-20 flex h-14 items-center gap-2 px-3 lg:hidden">
        <div className="app-mobile-account-slot">
          <AccountMenu admin compact onLogout={handleLogout} />
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open admin navigation"
          aria-expanded={drawerOpen}
          aria-haspopup="dialog"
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

      <Modal open={drawerOpen} onClose={() => setDrawerOpen(false)} labelledBy="admin-navigation-title" drawer className="app-drawer-panel shadow-lift">
        <div className="app-drawer-header flex items-center justify-between px-3 py-2">
          <h2 id="admin-navigation-title" className="text-xs font-semibold uppercase tracking-wide text-muted">Admin navigation</h2>
          <button type="button" autoFocus onClick={() => setDrawerOpen(false)} aria-label="Close admin navigation" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1"><AdminSidebar owner={owner} onLogout={handleLogout} loggingOut={loggingOut} onNavigate={() => setDrawerOpen(false)} /></div>
      </Modal>

      <div className="app-workspace">
        <div className="admin-strip flex items-center justify-between px-4 py-1 text-[10px] font-bold uppercase tracking-[0.14em] sm:px-6 lg:px-8">
          <span>{page.studio ? 'Studio' : 'Admin'}</span>
          <span className="font-medium normal-case tracking-normal text-pg-ink/80">{page.label}</span>
        </div>
        <main id="admin-main" tabIndex={-1} className="app-main mx-auto w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
        <footer className="app-footer mx-auto flex w-full flex-wrap items-center justify-between gap-2 px-4 pb-8 text-xs text-muted sm:px-6 lg:px-8">
          <span>Admin changes write directly to your local MongoDB.</span>
          <span>Code content files are edited in your editor under server/content/courses.</span>
        </footer>
      </div>
    </div>
  );
}
