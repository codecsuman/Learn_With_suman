export function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

export function plural(count, singular, pluralForm = `${singular}s`) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

export function sumBy(items, key) {
  return (items ?? []).reduce((total, item) => total + (Number(item?.[key]) || 0), 0);
}

export function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}
