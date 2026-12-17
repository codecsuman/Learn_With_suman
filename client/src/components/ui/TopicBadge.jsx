import { topicFor } from '../../config/topics.js';

/** Topic pill. The [data-topic] wrapper supplies the context colour. */
export default function TopicBadge({ topic, showLabel = true, className = '' }) {
  const info = topicFor(topic);
  if (!info) return null;
  const Icon = info.icon;
  return (
    <span
      data-topic={info.key}
      title={info.description}
      className={`ctx-border ctx-bg ctx-text inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      <Icon size={12} aria-hidden="true" />
      {showLabel ? info.label : <span className="sr-only">{info.label}</span>}
    </span>
  );
}

/** Small colour dot; always paired with a label somewhere nearby. */
export function TopicDot({ topic, className = '' }) {
  const info = topicFor(topic);
  if (!info) return null;
  return (
    <span
      data-topic={info.key}
      role="img"
      aria-label={info.label}
      className={`ctx-bg inline-block h-2 w-2 shrink-0 rounded-full ${className}`}
    />
  );
}
