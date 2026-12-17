import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, Menu, MoreHorizontal, Search, X } from 'lucide-react';
import { PAGES, pageForPath } from '../config/pages.js';
import Sidebar from '../components/Sidebar.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const page = pageForPath(location.pathname);
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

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

  // Escape closes the drawer and body scroll is locked while it is open.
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

  return (
    <div className="min-h-screen bg-bg text-ink" data-page={page.key}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-surface/95 backdrop-blur lg:block">
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-line bg-surface/95 px-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation"
          className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <Link to="/" className="flex min-w-0 items-center gap-2 text-sm font-bold text-ink">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent text-white">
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

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" id="mobile-navigation">
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-slate-950/45"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-line bg-surface shadow-lift">
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Navigation</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
                className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Sidebar onNavigate={() => setDrawerOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl px-4 pb-24 pt-6 focus:outline-none sm:px-6 sm:pb-8 sm:pt-8 lg:px-8"
        >
          <Outlet />
        </main>

        <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pb-24 text-xs leading-relaxed text-muted sm:px-6 sm:pb-8 lg:px-8">
          <span>Learn With Suman · local-first learning workspace</span>
          <span>Courses in Markdown · answers and study state in MongoDB</span>
        </footer>
      </div>

      {/* Mobile bottom tab bar: one-thumb access to the main sections. */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-surface/95 backdrop-blur sm:hidden"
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
              data-page={key}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium ${
                active ? 'page-text' : 'text-muted'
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
          className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-muted"
        >
          <MoreHorizontal size={18} aria-hidden="true" />
          More
        </button>
      </nav>
    </div>
  );
}
