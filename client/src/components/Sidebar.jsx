import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  GraduationCap,
  Home,
  Library,
  LogIn,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSkills } from '../context/SkillsContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import ApiStatus from './ApiStatus.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import ProgressBar from './ProgressBar.jsx';
import { SidebarSkeleton } from './LoadingState.jsx';

function NavItem({ to, icon: Icon, label, end = false, onNavigate, collapsed = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      className={({ isActive }) =>
        [
          'group flex items-center rounded-lg border-l-2 text-sm transition-colors duration-200',
          collapsed ? 'justify-center px-0 py-2' : 'gap-2.5 px-2.5 py-2',
          isActive
            ? 'page-bg page-ink border-pg font-semibold'
            : 'border-transparent text-ink/80 hover:bg-pg-hover hover:text-ink',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`grid shrink-0 place-items-center rounded-md transition-colors duration-200 ${
              collapsed ? 'h-9 w-9' : 'h-6 w-6'
            } ${isActive ? 'page-tile' : 'bg-surface-2 text-muted group-hover:text-ink'}`}
          >
            <Icon size={collapsed ? 18 : 14} aria-hidden="true" />
          </span>
          {!collapsed && <span className="min-w-0 truncate">{label}</span>}
        </>
      )}
    </NavLink>
  );
}

function NavGroup({ label, children, collapsed = false }) {
  return (
    <div>
      {!collapsed && (
        <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
          {label}
        </p>
      )}
      <nav aria-label={`${label} navigation`} className="space-y-0.5">
        {children}
      </nav>
    </div>
  );
}

export default function Sidebar({ onNavigate, collapsed = false, onToggleSidebar }) {
  const { skills, loading, error } = useSkills();
  const { progress } = useStudy();
  const { account, checking, logout } = useAuth();
  const contentOverall = progress?.contentOverall;
  // Signed-in learners never see the admin entry; the owner (admin) always does.
  const showAdminLink = !account || account.kind === 'owner';

  return (
    <div
      className={[
        'sidebar-content flex h-full flex-col overflow-y-auto transition-[padding,gap] duration-200',
        collapsed ? 'gap-3 px-1 py-4' : 'gap-5 p-4',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-1">
        <Link
          to="/"
          onClick={onNavigate}
          title={collapsed ? 'Learn With Suman' : undefined}
          aria-label={collapsed ? 'Learn With Suman' : undefined}
          className={`flex min-w-0 items-center rounded-lg ${
            collapsed ? 'shrink-0' : 'flex-1 gap-2'
          }`}
        >
          <span
            className={`grid shrink-0 place-items-center bg-accent text-on-accent shadow-sm transition-[width,height,border-radius] duration-200 ${
              collapsed ? 'h-8 w-8 rounded-lg' : 'h-10 w-10 rounded-xl'
            }`}
          >
            <GraduationCap size={collapsed ? 18 : 20} aria-hidden="true" />
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold leading-tight tracking-tight text-ink">
                Learn With Suman
              </span>
              <span className="block text-[11px] text-muted">Personal learning studio</span>
            </span>
          )}
        </Link>

        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'}
            aria-expanded={!collapsed}
            aria-controls="app-sidebar"
            title={collapsed ? 'Open sidebar' : 'Close sidebar'}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-control bg-surface text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-ink"
          >
            {collapsed ? (
              <PanelLeftOpen size={16} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={16} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className={collapsed ? 'space-y-3' : 'space-y-4'}>
        <NavGroup label="Learn" collapsed={collapsed}>
          <NavItem to="/" icon={Home} label="Home" end onNavigate={onNavigate} collapsed={collapsed} />
          <NavItem
            to="/courses"
            icon={BookOpen}
            label="Courses"
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
          <NavItem
            to="/search"
            icon={Search}
            label="Search"
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        </NavGroup>

        <NavGroup label="Study" collapsed={collapsed}>
          <NavItem
            to="/revision"
            icon={Brain}
            label="Revision"
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
          <NavItem
            to="/favorites"
            icon={Star}
            label="Favorites"
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
          <NavItem
            to="/prompts"
            icon={Sparkles}
            label="Prompts"
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        </NavGroup>
      </div>

      {!collapsed && contentOverall?.total > 0 && (
        <div className="rounded-xl border border-line bg-surface-2/50 px-3 py-2.5">
          <ProgressBar
            compact
            done={contentOverall.done}
            total={contentOverall.total}
            percent={contentOverall.percent}
            label="Course topics"
          />
        </div>
      )}

      <div className="flex-1">
        {!collapsed && (
          <>
            <div className="mb-2 flex items-center justify-between px-2.5">
              <h2 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                <Library size={12} aria-hidden="true" />
                Question skills
              </h2>
              {!loading && !error && skills.length > 0 && (
                <span className="rounded-full bg-surface-2 px-1.5 text-[10px] font-medium text-muted">
                  {skills.length}
                </span>
              )}
            </div>

            {loading && <SidebarSkeleton rows={4} />}

            {!loading && error && (
              <p className="px-2.5 text-xs leading-relaxed text-danger">
                Skills could not be loaded. Check the API, then retry from the page.
              </p>
            )}

            {!loading && !error && skills.length === 0 && (
              <p className="px-2.5 text-xs leading-relaxed text-muted">
                No database skills yet. Add one in Admin → Skills, or add Markdown courses under
                server/content/courses.
              </p>
            )}

            {!loading && !error && skills.length > 0 && (
              <ul className="space-y-0.5">
                {skills.map((skill) => (
                  <li key={skill.id}>
                    <NavLink
                      to={`/skills/${skill.id}`}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        [
                          'flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm transition',
                          isActive
                            ? 'bg-accent-soft font-medium text-accent'
                            : 'text-ink/80 hover:bg-pg-hover hover:text-ink',
                        ].join(' ')
                      }
                    >
                      <span className="truncate">{skill.name}</span>
                      <span
                        className="shrink-0 text-[11px] tabular-nums text-muted"
                        title={`${skill.questionCount} answers`}
                      >
                        {skill.questionCount}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <div
        className={`app-shell-divider space-y-2 border-t pt-4 ${
          collapsed ? 'flex flex-col items-center' : ''
        }`}
      >
        <ApiStatus compact={collapsed} />

        {!checking && !account && (
          <Link
            to="/login"
            onClick={onNavigate}
            title={collapsed ? 'Sign in' : undefined}
            aria-label={collapsed ? 'Sign in' : undefined}
            className={
              collapsed
                ? 'grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-pg-hover hover:text-ink'
                : 'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition hover:bg-pg-hover hover:text-ink'
            }
          >
            <LogIn size={14} aria-hidden="true" />
            {!collapsed && 'Sign in'}
          </Link>
        )}

        {!checking && account && (
          <div
            className={
              collapsed
                ? 'flex flex-col items-center gap-1'
                : 'flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5'
            }
          >
            {!collapsed && (
              <span
                className="min-w-0 truncate text-xs font-medium text-ink"
                title={account.displayName || account.username}
              >
                {account.displayName || account.username}
              </span>
            )}
            <button
              type="button"
              onClick={() => logout()}
              title={collapsed ? 'Sign out' : undefined}
              aria-label="Sign out"
              className={
                collapsed
                  ? 'grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-pg-hover hover:text-ink'
                  : 'flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium text-muted transition hover:bg-pg-hover hover:text-ink'
              }
            >
              <LogOut size={13} aria-hidden="true" />
              {!collapsed && 'Sign out'}
            </button>
          </div>
        )}

        {showAdminLink && (
          <Link
            to="/admin"
            onClick={onNavigate}
            title={collapsed ? 'Admin studio' : undefined}
            aria-label={collapsed ? 'Admin studio' : undefined}
            className={
              collapsed
                ? 'grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-pg-hover hover:text-ink'
                : 'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition hover:bg-pg-hover hover:text-ink'
            }
          >
            <ShieldCheck size={14} aria-hidden="true" />
            {!collapsed && 'Admin studio'}
          </Link>
        )}
        <ThemeToggle compact={collapsed} />
      </div>
    </div>
  );
}
