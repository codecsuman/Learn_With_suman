import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppShell from '../layouts/AppShell.jsx';
import HomePage from '../pages/HomePage.jsx';
import RequireOwner from '../components/RequireOwner.jsx';
import RequireAccount from '../components/RequireAccount.jsx';
import NotFoundBlock from '../components/NotFoundBlock.jsx';

const CoursesPage = lazy(() => import('../pages/CoursesPage.jsx'));
const AdminShell = lazy(() => import('../layouts/AdminShell.jsx'));
const ContentManagerPage = lazy(() => import('../pages/admin/ContentManagerPage.jsx'));
const ApiStatusPage = lazy(() => import('../pages/admin/ApiStatusPage.jsx'));
const SkillPage = lazy(() => import('../pages/SkillPage.jsx'));
const ModulePage = lazy(() => import('../pages/ModulePage.jsx'));
const QuestionPage = lazy(() => import('../pages/QuestionPage.jsx'));
const SearchPage = lazy(() => import('../pages/SearchPage.jsx'));
const PromptLibraryPage = lazy(() => import('../pages/PromptLibraryPage.jsx'));
const FavoritesPage = lazy(() => import('../pages/FavoritesPage.jsx'));
const RevisionPage = lazy(() => import('../pages/RevisionPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'));
const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage.jsx'));
const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage.jsx'));
const AdminLearnersPage = lazy(() => import('../pages/admin/AdminLearnersPage.jsx'));
const SkillsAdminPage = lazy(() => import('../pages/admin/SkillsAdminPage.jsx'));
const ModulesAdminPage = lazy(() => import('../pages/admin/ModulesAdminPage.jsx'));
const QuestionsAdminPage = lazy(() => import('../pages/admin/QuestionsAdminPage.jsx'));
const AdminBackupPage = lazy(() => import('../pages/admin/AdminBackupPage.jsx'));
const AdminImportPage = lazy(() => import('../pages/admin/AdminImportPage.jsx'));
const QuestionEditorPage = lazy(() => import('../pages/admin/QuestionEditorPage.jsx'));
const ProfilePage = lazy(() => import('../pages/ProfilePage.jsx'));
const SettingsPage = lazy(() => import('../pages/SettingsPage.jsx'));

function LazyPage({ component: Component }) {
  return <Suspense fallback={<p role="status" className="p-4 text-sm text-muted">Loading page…</p>}><Component /></Suspense>;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Learner view — public reads on the local machine */}
      <Route path="/" element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="courses" element={<LazyPage component={CoursesPage} />} />
        <Route path="courses/:courseId" element={<LazyPage component={CoursesPage} />} />
        <Route path="courses/:courseId/articles/:articleId" element={<LazyPage component={CoursesPage} />} />
        <Route path="skills/:skillId" element={<LazyPage component={SkillPage} />} />
        <Route path="modules/:moduleId" element={<LazyPage component={ModulePage} />} />
        <Route path="questions/:questionId" element={<LazyPage component={QuestionPage} />} />
        <Route path="search" element={<LazyPage component={SearchPage} />} />
        <Route path="prompts" element={<LazyPage component={PromptLibraryPage} />} />
        <Route path="favorites" element={<LazyPage component={FavoritesPage} />} />
        <Route path="revision" element={<LazyPage component={RevisionPage} />} />
        <Route path="profile" element={<RequireAccount><LazyPage component={ProfilePage} /></RequireAccount>} />
        <Route path="settings/:section?" element={<RequireAccount><LazyPage component={SettingsPage} /></RequireAccount>} />
        <Route path="*" element={<LazyPage component={NotFoundPage} />} />
      </Route>

      {/* Optional learner sign-in / sign-up */}
      <Route path="/login" element={<LazyPage component={LoginPage} />} />

      {/* Owner admin */}
      <Route path="/admin/login" element={<LazyPage component={AdminLoginPage} />} />
      <Route
        path="/admin"
        element={
          <RequireOwner>
            <Suspense fallback={<p role="status" className="p-4 text-sm text-muted">Loading admin workspace…</p>}><AdminShell /></Suspense>
          </RequireOwner>
        }
      >
        <Route index element={<LazyPage component={AdminDashboardPage} />} />
        <Route path="learners" element={<LazyPage component={AdminLearnersPage} />} />
        <Route path="profile" element={<LazyPage component={ProfilePage} />} />
        <Route path="settings/:section?" element={<LazyPage component={SettingsPage} />} />
        <Route path="content" element={<LazyPage component={ContentManagerPage} />} />
        <Route path="api" element={<LazyPage component={ApiStatusPage} />} />
        <Route path="skills" element={<LazyPage component={SkillsAdminPage} />} />
        <Route path="modules" element={<LazyPage component={ModulesAdminPage} />} />
        <Route path="questions" element={<LazyPage component={QuestionsAdminPage} />} />
        <Route path="import" element={<LazyPage component={AdminImportPage} />} />
        <Route path="backup" element={<LazyPage component={AdminBackupPage} />} />
        <Route path="questions/new" element={<LazyPage component={QuestionEditorPage} />} />
        <Route path="questions/:questionId/edit" element={<LazyPage component={QuestionEditorPage} />} />
        <Route
          path="*"
          element={
            <NotFoundBlock
              title="That admin page does not exist"
              description="Use the admin menu to open the dashboard, skills, modules or questions."
              backTo="/admin"
              backLabel="Back to dashboard"
            />
          }
        />
      </Route>
    </Routes>
  );
}
