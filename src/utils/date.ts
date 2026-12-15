/** Formats "2023-04" or "2026-09-12" as "Apr 2023" / "Sep 12, 2026". "present" stays as-is. */
export function formatDate(value: string, withDay = false): string {
  if (value.toLowerCase() === 'present') return 'Present';
  const [year, month = '1', day = '1'] = value.split('-');
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(date.getTime())) return value;
  if (/^\d{4}$/.test(value)) return year;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    ...(withDay ? { day: 'numeric' } : {}),
  });
}

/** Value for a <time dateTime> attribute. */
export function toDateTime(value: string): string | undefined {
  return value.toLowerCase() === 'present' ? undefined : value;
}
