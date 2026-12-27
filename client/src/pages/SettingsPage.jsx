import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';
import { PAGES } from '../config/pages.js';
import { APPEARANCE_OPTIONS, defaultPreferences } from '../../../shared/preferences.js';
import { DIRECTIONS, EFFECTS, POSITIONS, presetsFor, titleFor } from '../../../shared/backgrounds.js';
import { backgroundProps } from '../utilities/usePageBackground.js';
import { changePassword, exportAccount, revokeSessions } from '../api/account.js';
import Button from '../components/Button.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import WorkspaceColorSettings from '../components/WorkspaceColorSettings.jsx';
import BackgroundColorControls from '../components/BackgroundColorControls.jsx';

function Select({ label, value, choices, onChange }) {
  return <label className="settings-control"><span>{label}</span><select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>{choices.map(choice => <option key={choice} value={choice}>{titleFor(String(choice))}</option>)}</select></label>;
}
function Toggle({ label, description, checked, onChange }) {
  return <label className="settings-toggle"><span><strong>{label}</strong>{description && <span className="block text-sm text-muted">{description}</span>}</span><input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} /></label>;
}
function ThemePreview({ page, draft, theme }) {
  return <div className="theme-preview" data-page={page} {...backgroundProps(page, theme, draft)} role="img" aria-label={`Preview of ${PAGES[page].label} in ${theme} mode`}>
    <div className="preview-sidebar">Learn With Suman<span>Courses</span><span>Study</span></div>
    <div className="preview-content"><strong>{PAGES[page].label}</strong><div className="preview-card"><span>A comfortable place to learn</span><p>Reading surfaces and semantic colours stay independent of your background.</p><span className="preview-action">Continue learning</span></div></div>
  </div>;
}
function BackgroundSettings({ admin }) {
  const { theme } = useTheme();
  const { preferences, update } = usePreferences();
  const pages = Object.values(PAGES).filter(page => Boolean(page.admin) === admin);
  const [page, setPage] = useState(admin ? 'admin-dashboard' : 'home');
  const saved = preferences.backgrounds[theme][page];
  const [draft, setDraft] = useState(saved ?? {});
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState('');
  useEffect(() => { setDraft(saved ?? {}); setNotice(''); }, [saved, page, theme]);
  const set = (key, value) => { setDraft(previous => ({ ...previous, [key]: value })); setNotice(''); };
  function applyAll() {
    update(value => {
      if (action === 'all') for (const item of pages) value.backgrounds[theme][item.key] = { ...draft };
      else for (const item of pages) delete value.backgrounds[theme][item.key];
    });
    setAction(null); setNotice(action === 'all' ? 'Applied to this workspace and theme.' : 'Workspace backgrounds restored.');
  }
  return <>
    <p className="text-muted">Editing {theme} backgrounds for your {admin ? 'admin' : 'learner'} workspace. Use Appearance to switch themes. Changes below are previews until you apply them.</p>
    <label className="settings-control">Page<select aria-label="Page" value={page} onChange={event => setPage(event.target.value)}>{pages.map(item => <option key={item.key} value={item.key}>{item.key === 'admin-dashboard' ? 'Dashboard / Learner progress' : item.label}</option>)}</select></label>
    <ThemePreview page={page} draft={draft} theme={theme} />
    <BackgroundColorControls theme={theme} value={draft} onChange={next => { setDraft(next); setNotice(''); }} />
    <div className="preset-grid">{presetsFor(theme).map(preset => <button type="button" key={preset} aria-pressed={(draft.preset ?? 'default') === preset} onClick={() => set('preset', preset)}><span className="background-swatch" data-page={page} {...backgroundProps(page, theme, { preset })} aria-hidden="true" />{preset === 'default' ? 'Page Default' : titleFor(preset)}{(draft.preset ?? 'default') === preset && <span aria-hidden="true"> ✓</span>}</button>)}</div>
    <Select label="Background effect" value={draft.effect ?? 'default'} choices={EFFECTS} onChange={value => set('effect', value)} />
    <label className="settings-control">Background intensity: {draft.intensity ?? 100}%<input type="range" min="0" max="100" value={draft.intensity ?? 100} onChange={event => set('intensity', Number(event.target.value))} /></label>
    <label className="settings-control">Ambient glow intensity: {draft.glowIntensity ?? 100}%<input type="range" min="0" max="100" value={draft.glowIntensity ?? 100} onChange={event => set('glowIntensity', Number(event.target.value))} /></label>
    <p className="text-sm text-muted">Sliders scale restrained opacity limits. A value of 100% uses the maximum tested design intensity.</p>
    <Select label="Glow position" value={draft.position ?? 'default'} choices={POSITIONS} onChange={value => set('position', value)} />
    <Select label="Gradient direction" value={draft.direction ?? 'default'} choices={DIRECTIONS} onChange={value => set('direction', value)} />
    <div className="settings-actions">
      <Button onClick={() => { update(value => { value.backgrounds[theme][page] = { ...draft }; }); setNotice('Background applied.'); }}>Apply to this page</Button>
      <Button variant="secondary" onClick={() => { setDraft(saved ?? {}); setNotice('Preview cancelled.'); }}>Cancel preview</Button>
      <Button variant="secondary" onClick={() => { update(value => { delete value.backgrounds[theme][page]; }); setDraft({}); setNotice('Page default restored.'); }}>Reset this page</Button>
      <Button variant="secondary" onClick={() => setAction('all')}>Apply to all pages</Button>
      <Button variant="secondary" onClick={() => setAction('reset')}>Reset workspace backgrounds</Button>
    </div>
    {notice && <p role="status">{notice}</p>}
    <ConfirmDialog open={Boolean(action)} title={action === 'all' ? 'Replace page backgrounds?' : 'Reset workspace backgrounds?'} message={`This changes only your ${theme} backgrounds in the ${admin ? 'admin' : 'learner'} workspace. Individual choices will be replaced.`} confirmLabel="Confirm" onConfirm={applyAll} onCancel={() => setAction(null)} />
  </>;
}
function SecuritySettings() {
  const [currentPassword, setCurrent] = useState('');
  const [newPassword, setNew] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  async function submit(event) {
    event.preventDefault(); setError(''); setNotice('');
    if (newPassword !== confirm) { setError('The new passwords do not match.'); return; }
    setBusy(true);
    try { const result = await changePassword({ currentPassword, newPassword }); setNotice(result.message); setCurrent(''); setNew(''); setConfirm(''); }
    catch (failure) { setError(failure.message); } finally { setBusy(false); }
  }
  async function revoke() {
    if (!window.confirm('Sign out all other sessions? Your current session will stay signed in.')) return;
    setBusy(true); setError(''); setNotice('');
    try { const result = await revokeSessions(currentPassword); setNotice(result.message); setCurrent(''); }
    catch (failure) { setError(failure.message); } finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="settings-form">
    <p className="text-muted">Changing your password signs out other sessions. Enter your current password to authorize either action.</p>
    <label>Current password<input autoComplete="current-password" type={show ? 'text' : 'password'} value={currentPassword} onChange={event => setCurrent(event.target.value)} required /></label>
    <label>New password<input autoComplete="new-password" type={show ? 'text' : 'password'} value={newPassword} onChange={event => setNew(event.target.value)} minLength={8} required /></label>
    <label>Confirm new password<input autoComplete="new-password" type={show ? 'text' : 'password'} value={confirm} onChange={event => setConfirm(event.target.value)} minLength={8} required /></label>
    <p className="text-sm text-muted">Use at least 8 characters, at most 72 UTF-8 bytes, and a different password.</p>
    <Toggle label="Show passwords" checked={show} onChange={setShow} />
    <div className="settings-actions"><Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</Button><Button variant="secondary" disabled={busy || !currentPassword} onClick={revoke}>Sign out other sessions</Button></div>
    {notice && <p role="status">{notice}</p>}{error && <p role="alert" className="text-danger">{error}</p>}
    <p className="text-sm text-muted">Device names and locations are not collected, so there is no device inventory.</p>
  </form>;
}
export default function SettingsPage() {
  const { section = 'appearance' } = useParams();
  const location = useLocation();
  const admin = location.pathname.startsWith('/admin/');
  const base = admin ? '/admin/settings' : '/settings';
  const { account } = useAuth();
  const { mode, setTheme } = useTheme();
  const { preferences, update, status, error, resolve, retry } = usePreferences();
  const [reset, setReset] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState('');
  const categories = { account: 'Account', appearance: 'Appearance', backgrounds: 'Page Backgrounds', ...(admin ? { dashboard: 'Dashboard Preferences' } : { learning: 'Learning Preferences' }), security: 'Security', accessibility: 'Accessibility', notifications: 'Notifications', privacy: 'Data and Privacy' };
  function appearance(key, value) { update(draft => { draft.appearance[key] = value; }); }
  async function download() {
    setExporting(true); setExportError('');
    try {
      const value = await exportAccount();
      const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a'); link.href = url; link.download = 'learn-with-suman-personal-data.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (failure) { setExportError(failure.message); } finally { setExporting(false); }
  }
  return <div className="account-page">
    <header><p className="text-sm text-muted">Personal {admin ? 'admin' : 'learner'} workspace</p><h1>Settings</h1><p className="text-muted">Appearance updates immediately. Account changes use an explicit save.</p></header>
    <div className="preference-status" role="status">{status === 'loading' ? 'Loading account preferences…' : status === 'saved' ? 'Preferences saved to your account.' : ['saving', 'pending'].includes(status) ? 'Saving account preferences…' : status === 'device' ? 'Preferences saved on this device.' : status === 'conflict' ? 'Preference versions need your attention.' : 'Account synchronization needs attention.'}</div>
    {error && <div role="alert" className="surface-card settings-section"><p>{error}</p><div className="settings-actions"><Button variant="secondary" onClick={() => resolve(false)}>Load server version</Button><Button variant="secondary" onClick={() => resolve(true)}>Keep my current choices</Button><Button variant="secondary" onClick={retry}>Retry synchronization</Button></div></div>}
    <div className="settings-layout">
      <nav aria-label="Settings categories" className="settings-nav surface-card">{Object.entries(categories).map(([key, label]) => <NavLink key={key} to={`${base}/${key}`} className={section === key ? 'selected' : ''}>{label}</NavLink>)}</nav>
      <section className="settings-section surface-card"><h2>{categories[section] ?? 'Settings category not found'}</h2>
        {!categories[section] && <Link to={`${base}/appearance`}>Open Appearance settings</Link>}
        {section === 'account' && <><p className="text-muted">Signed in as {account.displayName || account.username}. Your role is {account.kind === 'owner' ? 'Owner' : 'Learner'}.</p><Link to={admin ? '/admin/profile' : '/profile'}>Edit your personal information and profile photo</Link><p className="text-sm text-muted">This application uses usernames. Email addresses are not collected or verified.</p></>}
        {section === 'appearance' && <>
          <fieldset className="theme-options"><legend>Theme mode</legend>{['light', 'dark', 'system'].map(value => <label key={value}><input type="radio" name="theme-mode" aria-label={titleFor(value)} value={value} checked={mode === value} onChange={() => setTheme(value)} /><span>{titleFor(value)}</span><small>{value === 'system' ? 'Follows your operating system' : `Always use ${value} mode`}</small></label>)}</fieldset>
          <Select label="Interface font size" value={preferences.appearance.fontSize} choices={APPEARANCE_OPTIONS.fontSize} onChange={value => appearance('fontSize', value)} />
          <Select label="Interface density" value={preferences.appearance.density} choices={APPEARANCE_OPTIONS.density} onChange={value => appearance('density', value)} />
          <Select label="Sidebar preference" value={preferences.appearance.sidebar} choices={APPEARANCE_OPTIONS.sidebar} onChange={value => appearance('sidebar', value)} />
          <Toggle label="Optional interface animations" checked={preferences.appearance.animations} onChange={value => appearance('animations', value)} description="Your operating system’s reduced-motion setting always takes precedence." />
          <Toggle label="Decorative backgrounds" checked={preferences.appearance.decorativeBackgrounds} onChange={value => appearance('decorativeBackgrounds', value)} />
          {/* Custom colour controls */}
          <WorkspaceColorSettings admin={admin} />
          <Link to={`${base}/backgrounds`}>Customize page backgrounds and preview gradients</Link>
        </>}
        {section === 'backgrounds' && <BackgroundSettings admin={admin} />}
        {section === 'accessibility' && <>
          <Select label="Reading font size" value={preferences.appearance.readingFontSize} choices={APPEARANCE_OPTIONS.readingFontSize} onChange={value => appearance('readingFontSize', value)} />
          <Select label="Reading line spacing" value={preferences.appearance.readingLineHeight} choices={APPEARANCE_OPTIONS.readingLineHeight} onChange={value => appearance('readingLineHeight', value)} />
          <Toggle label="Reduce optional motion" checked={!preferences.appearance.animations} onChange={value => appearance('animations', !value)} />
          <Toggle label="Reduce decorative backgrounds" checked={!preferences.appearance.decorativeBackgrounds} onChange={value => appearance('decorativeBackgrounds', !value)} />
          <p className="text-muted">Keyboard focus and browser zoom remain available at every setting. System reduced motion is always respected.</p>
        </>}
        {section === 'learning' && !admin && <>
          <Toggle label="Shuffle new revision sessions" checked={preferences.learning.revisionShuffle} onChange={value => update(draft => { draft.learning.revisionShuffle = value; })} />
          <label className="settings-control">Maximum cards in a new revision session<input type="number" min="5" max="100" value={preferences.learning.revisionLimit} onChange={event => { const value = Number(event.target.value); if (Number.isFinite(value)) update(draft => { draft.learning.revisionLimit = value; }); }} /></label>
          <p className="text-muted">These defaults apply when you start a revision session. Timed goals and streaks are not tracked.</p>
        </>}
        {section === 'dashboard' && admin && <>
          <Select label="Admin list density" value={preferences.adminWorkspace.tableDensity} choices={['compact', 'comfortable', 'spacious']} onChange={value => update(draft => { draft.adminWorkspace.tableDensity = value; })} />
          <Select label="Questions per page" value={preferences.adminWorkspace.rowsPerPage} choices={[10, 20, 50, 100]} onChange={value => update(draft => { draft.adminWorkspace.rowsPerPage = Number(value); })} />
          <p className="text-muted">List density applies to your admin workspace. Page size applies to the question manager.</p>
        </>}
        {section === 'security' && <SecuritySettings />}
        {section === 'notifications' && <p className="text-muted">Email, push notifications and scheduled reminders are not configured. There are no delivery subscriptions to manage. Save and error messages inside the application remain enabled.</p>}
        {section === 'privacy' && <>
          <p className="text-muted">Your profile and preferences are private account data. The application owner can review learner study records through the existing admin tools.</p>
          <Button disabled={exporting} onClick={download}>{exporting ? 'Preparing export…' : 'Export my profile, preferences and study data'}</Button>
          {exportError && <p role="alert">{exportError}</p>}
          <Button variant="secondary" onClick={() => setReset(true)}>Reset appearance preferences</Button>
          <p className="text-sm text-muted">Appearance reset preserves profile information, saved answers, notes, progress and both theme background selections. Account deletion is not enabled.</p>
        </>}
      </section>
    </div>
    <ConfirmDialog open={reset} title="Reset appearance preferences?" message="This resets your font, spacing, motion, sidebar, workspace colors and theme-mode choices. Background selections and learning data are preserved." confirmLabel="Reset appearance" onCancel={() => setReset(false)} onConfirm={() => { update(draft => { draft.appearance = defaultPreferences().appearance; draft.workspaceColors = defaultPreferences().workspaceColors; }); setReset(false); }} />
  </div>;
}
