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
  TrendingUp,
  Code,
} from 'lucide-react';

/**
 * Page identities. Each page owns a pastel colour from styles/pages.css.
 * Layouts set [data-page] once from ROUTE_PAGES; pages never choose colours.
 */
export const PAGES = {
  home: { key: 'home', label: 'Home', color: 'teal', icon: Home, nav: true },
  courses: { key: 'courses', label: 'Courses', color: 'violet', icon: BookOpen, nav: true },
  search: { key: 'search', label: 'Search', color: 'blue', icon: Search, nav: true },
  prompts: { key: 'prompts', label: 'Prompts', color: 'fuchsia', icon: Sparkles, nav: true },
  favorites: { key: 'favorites', label: 'Favorites', color: 'amber', icon: Star, nav: true },
  revision: { key: 'revision', label: 'Revision', color: 'orange', icon: Brain, nav: true },
  progress: { key: 'progress', label: 'Progress', color: 'emerald', icon: TrendingUp, nav: true },
  practice: { key: 'practice', label: 'Practice', color: 'rose', icon: Code, nav: true },
  'sign-in': { key: 'sign-in', label: 'Sign in', color: 'indigo', icon: LogIn },
  'admin-dashboard': { key: 'admin-dashboard', label: 'Dashboard', color: 'indigo', icon: LayoutDashboard, admin: true },
  'admin-content': { key: 'admin-content', label: 'Content Manager', color: 'cyan', icon: BookOpen, admin: true, studio: true },
  'admin-skills': { key: 'admin-skills', label: 'Skills', color: 'lime', icon: Layers, admin: true },
  'admin-modules': { key: 'admin-modules', label: 'Modules', color: 'sky', icon: Layers, admin: true },
  'admin-questions': { key: 'admin-questions', label: 'Questions', color: 'sky', icon: ListChecks, admin: true },
  'question-editor': { key: 'question-editor', label: 'Question editor', color: 'pink', icon: FileText, admin: true, studio: true },
  'admin-import': { key: 'admin-import', label: 'Import', color: 'gold', icon: FileUp, admin: true, studio: true },
  'admin-backup': { key: 'admin-backup', label: 'Backup', color: 'stone', icon: Database, admin: true },
  'admin-api': { key: 'admin-api', label: 'API status', color: 'mint', icon: Activity, admin: true },
  'not-found': { key: 'not-found', label: 'Page not found', color: 'stone', icon: FileQuestion },
};

/** Ordered learner navigation. */
export const LEARNER_NAV = ['home', 'courses', 'search', 'prompts', 'favorites', 'revision', 'progress', 'practice'];

/** Ordered admin navigation groups. */
export const ADMIN_NAV = [
  { label: 'Overview', pages: ['admin-dashboard', 'admin-api'] },
  { label: 'Code content', pages: ['admin-content'] },
  { label: 'Database library', pages: ['admin-skills', 'admin-modules', 'admin-questions'] },
  { label: 'Data', pages: ['admin-import', 'admin-backup'] },
];

/**
 * First matching rule wins. Order matters: specific routes precede /admin.
 */
export const ROUTE_PAGES = [
  [/^\/$/, 'home'],
  [/^\/courses/, 'courses'],
  [/^\/skills/, 'courses'],
  [/^\/modules/, 'courses'],
  [/^\/questions/, 'courses'],
  [/^\/search/, 'search'],
  [/^\/prompts/, 'prompts'],
  [/^\/favorites/, 'favorites'],
  [/^\/revision/, 'revision'],
  [/^\/progress/, 'progress'],
  [/^\/practice/, 'practice'],
  [/^\/admin\/login/, 'sign-in'],
  [/^\/admin\/content/, 'admin-content'],
  [/^\/admin\/skills/, 'admin-skills'],
  [/^\/admin\/modules/, 'admin-modules'],
  [/^\/admin\/questions\/new/, 'question-editor'],
  [/^\/admin\/questions\/[^/]+\/edit/, 'question-editor'],
  [/^\/admin\/questions/, 'admin-questions'],
  [/^\/admin\/import/, 'admin-import'],
  [/^\/admin\/backup/, 'admin-backup'],
  [/^\/admin\/api/, 'admin-api'],
  [/^\/admin/, 'admin-dashboard'],
];

export function pageForPath(pathname = '/') {
  const match = ROUTE_PAGES.find(([pattern]) => pattern.test(pathname));
  return PAGES[match ? match[1] : 'not-found'];
}
