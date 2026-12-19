import { createContext, useContext, useMemo } from 'react';
import { listSkills } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';

/**
 * One request for the skill list, shared by the sidebar and the home page.
 * `reload` is the same retry used by both.
 */
const SkillsContext = createContext(null);

export function SkillsProvider({ children }) {
  const { data, error, loading, reload } = useApiResource((signal) => listSkills(signal), []);

  const value = useMemo(
    () => ({ skills: data ?? [], data: data ?? [], error, loading, reload }),
    [data, error, loading, reload],
  );

  return <SkillsContext.Provider value={value}>{children}</SkillsContext.Provider>;
}

export function useSkills() {
  const context = useContext(SkillsContext);
  if (!context) throw new Error('useSkills must be used inside SkillsProvider');
  return context;
}
