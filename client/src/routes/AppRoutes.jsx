import CoursesPage from '../pages/CoursesPage.jsx';
import ContentManagerPage from '../pages/admin/ContentManagerPage.jsx';
import ApiStatusPage from '../pages/admin/ApiStatusPage.jsx';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppShell from '../layouts/AppShell.jsx';
import AdminShell from '../layouts/AdminShell.jsx';
import HomePage from '../pages/HomePage.jsx';
import SkillPage from '../pages/SkillPage.jsx';
import ModulePage from '../pages/ModulePage.jsx';
import QuestionPage from '../pages/QuestionPage.jsx';
import SearchPage from '../pages/SearchPage.jsx';
import PromptLibraryPage from '../pages/PromptLibraryPage.jsx';
import FavoritesPage from '../pages/FavoritesPage.jsx';
import RevisionPage from '../pages/RevisionPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import AdminLoginPage from '../pages/admin/AdminLoginPage.jsx';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage.jsx';
import SkillsAdminPage from '../pages/admin/SkillsAdminPage.jsx';
import ModulesAdminPage from '../pages/admin/ModulesAdminPage.jsx';
import QuestionsAdminPage from '../pages/admin/QuestionsAdminPage.jsx';
import AdminBackupPage from '../pages/admin/AdminBackupPage.jsx';
import AdminImportPage from '../pages/admin/AdminImportPage.jsx';
import RequireOwner from '../components/RequireOwner.jsx';
import NotFoundBlock from '../components/NotFoundBlock.jsx';

// The rich text editor (TipTap) is ~500 kB; keep it out of the learner bundle.
const QuestionEditorPage = lazy(() => import('../pages/admin/QuestionEditorPage.jsx'));

function LazyEditor() {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-muted">
          Loading the answer editor…
        </p>
      }
    >
      <QuestionEditorPage />
    </Suspense>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Learner view — public reads on the local machine */}
      <Route path="/" element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:courseId" element={<CoursesPage />} />
        <Route path="courses/:courseId/articles/:articleId" element={<CoursesPage />} />
        <Route path="skills/:skillId" element={<SkillPage />} />
        <Route path="modules/:moduleId" element={<ModulePage />} />
        <Route path="questions/:questionId" element={<QuestionPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="prompts" element={<PromptLibraryPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="revision" element={<RevisionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Owner admin */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <RequireOwner>
            <AdminShell />
          </RequireOwner>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="content" element={<ContentManagerPage />} />
        <Route path="api" element={<ApiStatusPage />} />
        <Route path="skills" element={<SkillsAdminPage />} />
        <Route path="modules" element={<ModulesAdminPage />} />
        <Route path="questions" element={<QuestionsAdminPage />} />
        <Route path="import" element={<AdminImportPage />} />
        <Route path="backup" element={<AdminBackupPage />} />
        <Route path="questions/new" element={<LazyEditor />} />
        <Route path="questions/:questionId/edit" element={<LazyEditor />} />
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
