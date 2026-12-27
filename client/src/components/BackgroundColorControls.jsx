import Button from './Button.jsx';
import { presetColors } from '../../../shared/workspaceColors.js';

export default function BackgroundColorControls({ value = {}, onChange, theme }) {
  const fallback = presetColors('ocean', theme).accent;
  const change = patch => onChange({ ...value, preset: 'custom', customColor: value.customColor ?? fallback, ...patch });
  return <fieldset className="custom-background-controls">
    <legend>Choose your own background</legend>
    <p className="text-sm text-muted">Pick any color. It becomes a soft tint in light mode and a deep shade in dark mode to keep page text readable.</p>
    <div className="workspace-color-controls">
      <label className="settings-control">Background color<input type="color" aria-label="Custom page background color" value={value.customColor ?? fallback} onChange={event => change({ customColor: event.target.value })} /></label>
      {value.customEndColor && <label className="settings-control">Gradient end color<input type="color" aria-label="Custom background gradient end color" value={value.customEndColor} onChange={event => change({ customEndColor: event.target.value })} /></label>}
    </div>
    <label className="settings-toggle"><span>Use a two-color gradient</span><input type="checkbox" checked={Boolean(value.customEndColor)} onChange={event => {
      if (event.target.checked) change({ customEndColor: value.customColor ?? fallback });
      else { const next = { ...value }; delete next.customEndColor; onChange(next); }
    }} /></label>
    <div className="settings-actions">
      <Button variant="secondary" onClick={() => change({})} disabled={value.preset === 'custom'}>Use custom background</Button>
      <Button variant="secondary" onClick={() => { const next = { ...value, preset: 'default' }; delete next.customColor; delete next.customEndColor; onChange(next); }}>Reset background color</Button>
    </div>
    {value.preset === 'custom' && <p className="text-xs text-muted" role="status">Custom background selected for {theme} mode.</p>}
  </fieldset>;
}
