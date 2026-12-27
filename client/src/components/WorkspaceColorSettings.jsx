import { COLOR_PARTS, COLOR_PRESETS, presetColors } from '../../../shared/workspaceColors.js';
import { usePreferences } from '../context/PreferencesContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { readableInk } from '../utilities/workspaceColors.js';
import Button from './Button.jsx';

export default function WorkspaceColorSettings({ admin }) {
  const { preferences, update } = usePreferences();
  const { theme } = useTheme();
  const workspace = admin ? 'admin' : 'learner';
  const colors = preferences.workspaceColors[workspace][theme];
  const recommended = admin ? 'indigo' : 'ocean';
  const defaults = presetColors(recommended, theme);
  const save = next => update(draft => { draft.workspaceColors[workspace][theme] = next; });
  return <fieldset className="workspace-color-settings">
    <legend>Workspace colors</legend>
    <p className="text-sm text-muted">Customize all pages in your {workspace} workspace in {theme} mode. Changes save automatically. Learner, admin, light and dark choices are independent.</p>
    <div className="preset-grid">{Object.entries(COLOR_PRESETS).map(([key, preset]) => {
      const palette = presetColors(key, theme);
      return <button type="button" key={key} aria-pressed={Object.keys(COLOR_PARTS).every(part => colors[part] === palette[part])} onClick={() => save(palette)}>
        <span className="workspace-palette" aria-hidden="true">{Object.values(palette).map((color, index) => <span key={index} style={{ backgroundColor: color }} />)}</span>
        {preset.label}{key === recommended && <span className="block text-xs">Recommended for {workspace}</span>}
      </button>;
    })}</div>
    <div className="workspace-color-controls">{Object.entries(COLOR_PARTS).map(([part, label]) => <div key={part} className="workspace-color-control">
      <input type="color" aria-label={`${label} color`} value={colors[part] ?? defaults[part]} onChange={event => save({ ...colors, [part]: event.target.value })} />
      <div><strong>{label}</strong><span>{colors[part]?.toUpperCase() ?? 'Automatic'}</span></div>
      <button type="button" aria-label={`Reset ${label.toLowerCase()} color`} disabled={!colors[part]} onClick={() => { const next = { ...colors }; delete next[part]; save(next); }}>Reset</button>
    </div>)}</div>
    <div className="workspace-color-preview" aria-label="Workspace color preview">
      {Object.entries(COLOR_PARTS).map(([part, label]) => <span key={part} style={{ backgroundColor: colors[part] ?? defaults[part], '--preview-ink': readableInk(colors[part] ?? defaults[part]) }}>{label}</span>)}
    </div>
    <p className="text-xs text-muted">Preview swatches use the recommended palette for unset colors. Text on customized panels adjusts automatically for readability.</p>
    <Button variant="secondary" onClick={() => save({})}>Reset workspace colors</Button>
  </fieldset>;
}
