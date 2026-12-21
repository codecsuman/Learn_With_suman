import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  GraduationCap,
  Home,
  Library,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { useSkills } from '../context/SkillsContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import ApiStatus from './ApiStatus.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import ProgressBar from './ProgressBar.jsx';
import { SidebarSkeleton } from './LoadingState.jsx';

function NavItem({ to, icon: Icon, label, end = false, onNavigate }) {
  return (
    <NavLink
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
  );
}

function NavGroup({ label, children }) {
  return (
    <div>
      <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
      <nav className="space-y-0.5">{children}</nav>
    </div>
  );
}

export default function Sidebar({ onNavigate }) {
  const { skills, loading, error } = useSkills();
  const { progress } = useStudy();
  const contentOverall = progress?.contentOverall;

  return (
    <div className="sidebar-content flex h-full flex-col gap-5 overflow-y-auto p-4">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5 rounded-lg px-1">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-on-accent shadow-sm">
          <GraduationCap size={20} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold leading-tight tracking-tight text-ink">
            Learn With Suman
          </span>
          <span className="block text-[11px] text-muted">Personal learning studio</span>
        </span>
      </Link>

      <div className="space-y-4">
        <NavGroup label="Learn">
          <NavItem to="/" icon={Home} label="Home" end onNavigate={onNavigate} />
          <NavItem to="/courses" icon={BookOpen} label="Courses" onNavigate={onNavigate} />
          <NavItem to="/search" icon={Search} label="Search" onNavigate={onNavigate} />
        </NavGroup>

        <NavGroup label="Study">
          <NavItem to="/revision" icon={Brain} label="Revision" onNavigate={onNavigate} />
          <NavItem to="/favorites" icon={Star} label="Favorites" onNavigate={onNavigate} />
          <NavItem to="/prompts" icon={Sparkles} label="Prompts" onNavigate={onNavigate} />
        </NavGroup>
      </div>

      {contentOverall?.total > 0 && (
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
      </div>

      <div className="app-shell-divider space-y-2 border-t pt-4">
        <ApiStatus />
        <Link
          to="/admin"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition hover:bg-pg-hover hover:text-ink"
        >
          <ShieldCheck size={14} aria-hidden="true" />
          Admin studio
        </Link>
        <ThemeToggle />
      </div>
    </div>
  );
}
