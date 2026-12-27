import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { StudyProvider } from './context/StudyContext.jsx';
import { SkillsProvider } from './context/SkillsContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import { PreferencesProvider } from './context/PreferencesContext.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PreferencesProvider>
          <StudyProvider>
            <SkillsProvider>
              <AppRoutes />
            </SkillsProvider>
          </StudyProvider>
        </PreferencesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
