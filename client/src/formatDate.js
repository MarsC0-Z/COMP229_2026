// "2026-10-15T00:00:00.000Z" -> "Oct 2026". UTC so the date doesn't shift a day.
export default function formatDate(value) {
  if (!value) return 'In progress';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}
