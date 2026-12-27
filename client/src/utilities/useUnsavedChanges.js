import { useEffect } from 'react';
export function useUnsavedChanges(dirty) {
  useEffect(() => {
    if (!dirty) return undefined;
    document.documentElement.dataset.profileDirty = 'true';
    const unload = event => { event.preventDefault(); event.returnValue = ''; };
    const navigate = event => {
      const link = event.target.closest('a[href]');
      if (!link || link.hash && link.pathname === location.pathname || link.href === location.href) return;
      if (!window.confirm('Discard your unsaved profile changes?')) { event.preventDefault(); event.stopPropagation(); }
    };
    window.addEventListener('beforeunload', unload);
    document.addEventListener('click', navigate, true);
    return () => { delete document.documentElement.dataset.profileDirty; window.removeEventListener('beforeunload', unload); document.removeEventListener('click', navigate, true); };
  }, [dirty]);
}
