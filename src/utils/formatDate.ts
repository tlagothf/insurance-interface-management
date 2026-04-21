const formatter = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'short',
  timeStyle: 'medium',
})

const dateOnly = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'short',
})

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return formatter.format(d)
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return dateOnly.format(d)
}

export function toInputDateValue(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function startOfDay(isoDate: string): Date {
  const d = new Date(isoDate)
  d.setHours(0, 0, 0, 0)
  return d
}

export function endOfDay(isoDate: string): Date {
  const d = new Date(isoDate)
  d.setHours(23, 59, 59, 999)
  return d
}
