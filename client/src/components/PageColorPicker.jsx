import { lazy, Suspense, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';
import { pageForPath } from '../config/pages.js';
import { presetsFor, titleFor } from '../../../shared/backgrounds.js';
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import { backgroundProps } from '../utilities/usePageBackground.js';

const WorkspaceColorSettings = lazy(() => import('./WorkspaceColorSettings.jsx'));
const BackgroundColorControls = lazy(() => import('./BackgroundColorControls.jsx'));

export default function PageColorPicker({ compact = false }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState('backgrounds');
  const { theme } = useTheme();
  const { preferences, update } = usePreferences();
  const location = useLocation();
  const page = pageForPath(location.pathname);
  const selected = preferences.backgrounds[theme][page.key]?.preset ?? 'default';
  const choice = preferences.backgrounds[theme][page.key] ?? {};
  return <>
    <button type="button" title="Page background" aria-label="Page background" className="background-picker-trigger" onClick={() => setOpen(true)}><Palette size={16} aria-hidden="true" />{!compact && 'Page background'}</button>
    <Modal open={open} onClose={() => setOpen(false)} labelledBy="quick-background-title" className="background-dialog color-studio-dialog">
      <div className="color-studio-heading"><div><span className="section-label">Appearance studio · {theme}</span><h2 id="quick-background-title">{page.label} colors</h2></div><Palette size={22} aria-hidden="true" /></div>
      <div className="color-studio-switch" role="group" aria-label="Color controls">
        <button type="button" aria-pressed={section === 'backgrounds'} onClick={() => setSection('backgrounds')}>Page background</button>
        <button type="button" aria-pressed={section === 'sections'} onClick={() => setSection('sections')}>Section colors</button>
      </div>
      <Suspense fallback={<p role="status">Loading color controls…</p>}>
      {section === 'backgrounds' ? <><p className="text-sm text-muted">Applies immediately to this page in {theme} mode.</p>
      <BackgroundColorControls theme={theme} value={choice} onChange={next => update(value => { value.backgrounds[theme][page.key] = next; })} />
      <div className="background-swatch custom-background-preview" data-page={page.key} {...backgroundProps(page.key, theme, choice)} role="img" aria-label="Current page background preview" />
      <div className="preset-grid">{presetsFor(theme).map(preset => <button key={preset} type="button" aria-pressed={selected === preset} onClick={() => update(value => { value.backgrounds[theme][page.key] = { ...value.backgrounds[theme][page.key], preset }; })}>
        <span aria-hidden="true" className="background-swatch" data-page={page.key} {...backgroundProps(page.key, theme, { preset })} />{preset === 'default' ? 'Page Default' : titleFor(preset)}{selected === preset && <span aria-hidden="true"> ✓</span>}
      </button>)}</div></> : <WorkspaceColorSettings admin={Boolean(page.admin)} />}
      </Suspense>
      <div className="settings-actions"><Link to={`${page.admin ? '/admin' : ''}/settings/backgrounds`} onClick={() => setOpen(false)}>Advanced backgrounds</Link><Link to={`${page.admin ? '/admin' : ''}/settings/appearance`} onClick={() => setOpen(false)}>Workspace colors</Link><Button variant="secondary" onClick={() => setOpen(false)}>Done</Button></div>
    </Modal>
  </>;
}
