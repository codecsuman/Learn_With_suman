import { useWorkspaceColors } from '../utilities/useWorkspaceColors.js';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, LogIn, Menu, MoreHorizontal, Search, X } from 'lucide-react';
import { PAGES, pageForPath } from '../config/pages.js';
import Sidebar from '../components/Sidebar.jsx';
import Modal from '../components/Modal.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { usePageBackground } from '../utilities/usePageBackground.js';
import { usePreferences } from '../context/PreferencesContext.jsx';
import AccountMenu from '../components/AccountMenu.jsx';
import {
  persistSidebarCollapsed,
  readSidebarCollapsed,
} from '../utilities/sidebarStorage.js';

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => readSidebarCollapsed());
  const location = useLocation();
  const page = pageForPath(location.pathname);
  const background = usePageBackground(page.key);
  const colors = useWorkspaceColors(false);
  const { preferences } = usePreferences();
  const { account, checking } = useAuth();
  useEffect(() => {
    if (preferences.appearance.sidebar !== 'remember') setSidebarCollapsed(preferences.appearance.sidebar === 'collapsed');
  }, [preferences.appearance.sidebar]);
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    persistSidebarCollapsed(sidebarCollapsed);
  }, [sidebarCollapsed]);

  // Reset scroll and move focus to the content region on navigation.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Do not steal focus if the new page already focused something
    // (for example the search input on /search).
    if (mainRef.current && !mainRef.current.contains(document.activeElement)) {
      mainRef.current.focus({ preventScroll: true });
    }
  }, [location.pathname]);


  return (
    <div
      className="app-shell min-h-screen text-ink"
      data-page={page.key}
      {...background} {...colors} style={{ ...background.style, ...colors.style }}
      data-sidebar={sidebarCollapsed ? 'collapsed' : 'expanded'}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <aside id="app-sidebar" className="app-sidebar border-r backdrop-blur">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((current) => !current)}
        />
      </aside>

      <header className="app-mobile-header sticky top-0 z-20 flex h-14 items-center gap-2 px-3 lg:hidden">
        <div className="app-mobile-account-slot">
          <AccountMenu compact />
          {!checking && !account && (
            <Link to="/login" aria-label="Sign in" title="Sign in" className="app-mobile-account-link">
              <LogIn size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          aria-haspopup="dialog"
          className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <Link to="/" className="flex min-w-0 items-center gap-2 text-sm font-bold text-ink">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent text-on-accent">
            <BookOpen size={15} aria-hidden="true" />
          </span>
          <span className="truncate">Learn With Suman</span>
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <Link
            to="/search"
            aria-label="Search saved answers"
            className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
          >
            <Search size={18} aria-hidden="true" />
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <Modal open={drawerOpen} onClose={() => setDrawerOpen(false)} labelledBy="navigation-title" drawer className="app-drawer-panel shadow-lift">
        <div className="app-drawer-header flex items-center justify-between px-3 py-2">
          <h2 id="navigation-title" className="text-xs font-semibold uppercase tracking-wide text-muted">Navigation</h2>
          <button type="button" autoFocus onClick={() => setDrawerOpen(false)} aria-label="Close navigation" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1"><Sidebar onNavigate={() => setDrawerOpen(false)} /></div>
      </Modal>

      <div className="app-workspace">
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="app-main mx-auto w-full px-4 pb-24 pt-6 focus:outline-none sm:px-6 sm:pb-8 sm:pt-8 lg:px-8"
        >
          <Outlet />
        </main>

        <footer className="app-footer mx-auto flex w-full flex-wrap items-center justify-between gap-2 px-4 pb-24 text-xs leading-relaxed text-muted sm:px-6 sm:pb-8 lg:px-8">
          <span>Learn With Suman · local-first learning workspace</span>
          <span>Courses in Markdown · answers and study state in MongoDB</span>
        </footer>
      </div>

      {/* Mobile bottom tab bar: one-thumb access to the main sections. */}
      <nav
        aria-label="Mobile navigation"
        className="app-mobile-nav fixed inset-x-0 bottom-0 z-30 flex sm:hidden"
      >
        {['home', 'courses', 'search', 'revision'].map((key) => {
          const item = PAGES[key];
          const Icon = item.icon;
          const active = page.key === key;
          return (
            <NavLink
              key={key}
              to={key === 'home' ? '/' : `/${key}`}
              end={key === 'home'}
              className={`app-mobile-tab flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium ${
                active ? 'page-text font-semibold' : 'text-muted'
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {item.label}
            </NavLink>
          );
        })}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open all navigation features"
          aria-expanded={drawerOpen}
          aria-haspopup="dialog"
          className="app-mobile-tab flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-muted"
        >
          <MoreHorizontal size={18} aria-hidden="true" />
          More
        </button>
      </nav>
    </div>
  );
}
