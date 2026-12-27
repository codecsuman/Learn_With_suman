const channelsFromHex = hex => hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
const triplet = channels => channels.join(' ');
const luminance = channels => channels.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
export const readableInk = hex => luminance(channelsFromHex(hex)) > 0.179 ? '0 0 0' : '255 255 255';

export function workspaceColorStyle(colors = {}) {
  const style = {};
  for (const [part, color] of Object.entries(colors)) {
    const channels = channelsFromHex(color);
    if (part === 'accent') {
      const ink = readableInk(color);
      Object.assign(style, { '--accent': triplet(channels), '--accent-hover': triplet(channels), '--accent-pressed': triplet(channels), '--on-accent': ink, '--focus-ring': triplet(channels),
        '--accent-soft': triplet(channels.map(channel => Math.round(channel * 0.12 + (ink === '255 255 255' ? 255 : 20) * 0.88))) });
    } else {
      style[`--wc-${part}`] = triplet(channels);
      style[`--wc-${part}-ink`] = readableInk(color);
    }
  }
  return style;
}
