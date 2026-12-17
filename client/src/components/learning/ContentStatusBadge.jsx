import { STATUS_TONES, statusFor } from '../../config/statuses.js';

export default function ContentStatusBadge({ status }) {
  const info = statusFor(status);
  const Icon = info.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${STATUS_TONES[info.key]}`}
    >
      <Icon size={11} aria-hidden="true" />
      {info.label}
    </span>
  );
}
