import { DateTime } from 'luxon'

// Convert a local or timezone-naive ISO (from <input type="datetime-local">)
// to a UTC ISO string with 'Z'. If input already has a zone, it will be respected.
export const turnLocalTimeToUtc = (value?: string | null): string | null => {
  if (!value) return null
  const dt = DateTime.fromISO(value, { zone: 'local' })
  if (!dt.isValid) return value // fallback: send as-is
  return dt.toUTC().toISO()
}

// Format an ISO string (with or without timezone) into the string format expected by
// <input type="datetime-local">, which is local time without timezone.
// Example output: '2025-08-23T10:00'
export const formatForDatetimeLocal = (iso?: string | null): string => {
  if (!iso) return ''
  const dt = DateTime.fromISO(iso)
  if (!dt.isValid) return ''
  return dt.toLocal().toFormat("yyyy-LL-dd'T'HH:mm")
}
