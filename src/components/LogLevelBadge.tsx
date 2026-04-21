import type { LogLevel } from '../types/models'

const map: Record<LogLevel, string> = {
  INFO: 'bg-slate-100 text-slate-800 ring-slate-200',
  WARN: 'bg-amber-50 text-amber-900 ring-amber-200',
  ERROR: 'bg-rose-50 text-rose-900 ring-rose-200',
  DEBUG: 'bg-slate-50 text-slate-600 ring-slate-200',
}

export function LogLevelBadge({ level }: { level: LogLevel }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${map[level]}`}
    >
      {level}
    </span>
  )
}
