/** Theme-aware tints preserve the existing page-text contrast in both modes. */
export function backgroundTint(hex, theme) {
  const base = theme === 'dark' ? 18 : 248;
  const ratio = theme === 'dark' ? 0.12 : 0.10;
  return hex.slice(1).match(/../g).map(channel => Math.round(base * (1 - ratio) + parseInt(channel, 16) * ratio)).join(' ');
}
export function customBackgroundStyle(choice, theme) {
  if (choice.preset !== 'custom' || !choice.customColor) return {};
  const primary = backgroundTint(choice.customColor, theme);
  return {
    '--page-bg-primary': primary,
    '--page-bg-secondary': choice.customEndColor ? backgroundTint(choice.customEndColor, theme) : primary,
    '--page-bg-glow': primary, '--page-bg-ambient': primary,
    '--page-bg-primary-opacity': 1, '--page-bg-secondary-opacity': 1,
  };
}
