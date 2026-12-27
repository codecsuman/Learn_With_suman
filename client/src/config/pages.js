import {
  Activity,
  Brain,
  BookOpen,
  Database,
  FileQuestion,
  FileText,
  FileUp,
  Home,
  Layers,
  LayoutDashboard,
  ListChecks,
  LogIn,
  Search,
  Sparkles,
  Star,
  UserRound,
  Settings,
} from 'lucide-react';

/**
 * Page identities and their palette intent.
 *
 * `primary` / `secondary` name the supplied light palette family that tints a
 * page. Dark entries share a charcoal foundation with per-page surface families
 * and a layered elevation model (page < sidebar/header < card < elevated < hover).
 * The exact light/dark RGB tokens live in styles/pages/identities.css; this
 * config is the single source of truth for route → page identity mapping.
 *
 * Layouts apply [data-page='<key>'] once on their root. Pages and components
 * never choose their own palette; they only consume semantic/page tokens.
 */
const light = (primary, secondary, intensity) => ({ primary, secondary, intensity });
const dark = (depth, elevation = 'layered') => ({ foundation: 'charcoal', elevation, depth });

export const PAGES = {
  profile: { key: 'profile', label: 'Profile', icon: UserRound, theme: { light: light('L2', 'L4', 'balanced'), dark: dark('deep') } },
  settings: { key: 'settings', label: 'Settings', icon: Settings, theme: { light: light('L2', 'L4', 'minimal'), dark: dark('subtle') } },
  'admin-profile': { key: 'admin-profile', label: 'Admin Profile', icon: UserRound, admin: true, theme: { light: light('L1', 'L4', 'structured'), dark: dark('structured') } },
  'admin-settings': { key: 'admin-settings', label: 'Admin Settings', icon: Settings, admin: true, theme: { light: light('L2', 'L3', 'subtle'), dark: dark('subtle') } },
  home: {
    key: 'home',
    label: 'Home',
    icon: Home,
    nav: true,
    theme: { light: light('L2', 'L4', 'balanced'), dark: dark('deep') },
  },
  courses: {
    key: 'courses',
    label: 'Courses',
    icon: BookOpen,
    nav: true,
    theme: { light: light('L1', 'L4', 'structured'), dark: dark('deep') },
  },
  search: {
    key: 'search',
    label: 'Search',
    icon: Search,
    nav: true,
    theme: { light: light('L2', 'L4', 'balanced'), dark: dark('subtle') },
  },
  prompts: {
    key: 'prompts',
    label: 'Prompts',
    icon: Sparkles,
    nav: true,
    theme: { light: light('L2', 'L3', 'refreshing'), dark: dark('elevated') },
  },
  favorites: {
    key: 'favorites',
    label: 'Favorites',
    icon: Star,
    nav: true,
    theme: { light: light('L3', 'L4', 'soft'), dark: dark('separated') },
  },
  revision: {
    key: 'revision',
    label: 'Revision',
    icon: Brain,
    nav: true,
    theme: { light: light('L1', 'L2', 'low-saturation'), dark: dark('focused') },
  },
  skill: {
    key: 'skill',
    label: 'Skill',
    icon: Layers,
    theme: { light: light('L2', 'L3', 'refreshing'), dark: dark('light-olive') },
  },
  module: {
    key: 'module',
    label: 'Module',
    icon: Layers,
    theme: { light: light('L1', 'L3', 'layered'), dark: dark('layered') },
  },
  question: {
    key: 'question',
    label: 'Question',
    icon: FileQuestion,
    theme: { light: light('L1', 'L4', 'very-soft'), dark: dark('comfortable') },
  },
  'lesson-reader': {
    key: 'lesson-reader',
    label: 'Lesson reader',
    icon: BookOpen,
    theme: { light: light('L2', 'L4', 'minimal'), dark: dark('deep-soft') },
  },
  'sign-in': {
    key: 'sign-in',
    label: 'Sign in',
    icon: LogIn,
    theme: { light: light('L1', 'L2', 'gradient'), dark: dark('balanced') },
  },
  'admin-dashboard': {
    key: 'admin-dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    admin: true,
    theme: { light: light('L1', 'L4', 'structured'), dark: dark('structured') },
  },
  'admin-content': {
    key: 'admin-content',
    label: 'Content Manager',
    icon: BookOpen,
    admin: true,
    studio: true,
    theme: { light: light('L2', 'L4', 'structured'), dark: dark('layered') },
  },
  'admin-skills': {
    key: 'admin-skills',
    label: 'Skills',
    icon: Layers,
    admin: true,
    theme: { light: light('L1', 'L3', 'structured'), dark: dark('structured') },
  },
  'admin-modules': {
    key: 'admin-modules',
    label: 'Modules',
    icon: Layers,
    admin: true,
    theme: { light: light('L2', 'L3', 'structured'), dark: dark('layered') },
  },
  'admin-questions': {
    key: 'admin-questions',
    label: 'Questions',
    icon: ListChecks,
    admin: true,
    theme: { light: light('L1', 'L4', 'structured'), dark: dark('structured') },
  },
  'question-editor': {
    key: 'question-editor',
    label: 'Question editor',
    icon: FileText,
    admin: true,
    studio: true,
    theme: { light: light('L1', 'L4', 'minimal'), dark: dark('minimal') },
  },
  'admin-import': {
    key: 'admin-import',
    label: 'Import',
    icon: FileUp,
    admin: true,
    studio: true,
    theme: { light: light('L2', 'L4', 'subtle'), dark: dark('subtle') },
  },
  'admin-backup': {
    key: 'admin-backup',
    label: 'Backup',
    icon: Database,
    admin: true,
    theme: { light: light('L1', 'L4', 'subtle'), dark: dark('subtle') },
  },
  'admin-api': {
    key: 'admin-api',
    label: 'API status',
    icon: Activity,
    admin: true,
    theme: { light: light('L2', 'L3', 'subtle'), dark: dark('subtle') },
  },
  'not-found': {
    key: 'not-found',
    label: 'Page not found',
    icon: FileQuestion,
    theme: { light: light('L1', 'L4', 'minimal'), dark: dark('muted') },
  },
};

/** Unknown routes fall back to this identity (learner and admin shells). */
export const FALLBACK_PAGE = 'not-found';

/**
 * First matching rule wins. Order matters: nested and dynamic learner routes
 * precede their parent; editor routes precede the admin questions list; every
 * admin rule is exact so unknown /admin/... paths reach the fallback identity.
 */
export const ROUTE_PAGES = [
  [/^\/profile\/?$/, 'profile'],
  [/^\/settings(?:\/[^/]+)?\/?$/, 'settings'],
  [/^\/admin\/profile\/?$/, 'admin-profile'],
  [/^\/admin\/settings(?:\/[^/]+)?\/?$/, 'admin-settings'],
  [/^\/$/, 'home'],
  [/^\/courses\/[^/]+\/articles\/[^/]+\/?$/, 'lesson-reader'],
  [/^\/courses(?:\/[^/]+)?\/?$/, 'courses'],
  [/^\/skills\/[^/]+\/?$/, 'skill'],
  [/^\/modules\/[^/]+\/?$/, 'module'],
  [/^\/questions\/[^/]+\/?$/, 'question'],
  [/^\/search\/?$/, 'search'],
  [/^\/prompts\/?$/, 'prompts'],
  [/^\/favorites\/?$/, 'favorites'],
  [/^\/revision\/?$/, 'revision'],
  [/^\/login\/?$/, 'sign-in'],
  [/^\/admin\/login\/?$/, 'sign-in'],
  [/^\/admin\/content\/?$/, 'admin-content'],
  [/^\/admin\/skills\/?$/, 'admin-skills'],
  [/^\/admin\/modules\/?$/, 'admin-modules'],
  [/^\/admin\/questions\/(?:new|[^/]+\/edit)\/?$/, 'question-editor'],
  [/^\/admin\/questions\/?$/, 'admin-questions'],
  [/^\/admin\/import\/?$/, 'admin-import'],
  [/^\/admin\/backup\/?$/, 'admin-backup'],
  [/^\/admin\/api\/?$/, 'admin-api'],
  // Learner progress shares the dashboard's calm admin palette identity so the
  // frozen theme snapshots stay unchanged while the screen gets its own route.
  [/^\/admin\/learners\/?$/, 'admin-dashboard'],
  [/^\/admin\/?$/, 'admin-dashboard'],
];

/**
 * Resolve a browser pathname to its configured page identity.
 * Unknown paths, empty values and query/hash fragments are handled safely.
 */
export function pageForPath(pathname) {
  if (typeof pathname !== 'string' || !pathname.startsWith('/')) {
    return PAGES[FALLBACK_PAGE];
  }
  const path = pathname.split(/[?#]/, 1)[0] || '/';
  const match = ROUTE_PAGES.find(([pattern]) => pattern.test(path));
  return PAGES[match ? match[1] : FALLBACK_PAGE];
}
