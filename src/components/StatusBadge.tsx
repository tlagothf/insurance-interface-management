import type { ExecutionResult, InterfaceStatus } from '../types/models'

type BadgeVariant = InterfaceStatus | ExecutionResult

const styles: Record<BadgeVariant, string> = {
  SUCCESS: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  FAILED: 'bg-rose-50 text-rose-800 ring-rose-200',
  WAITING: 'bg-amber-50 text-amber-900 ring-amber-200',
}

const labels: Record<BadgeVariant, string> = {
  SUCCESS: '정상',
  FAILED: '실패',
  WAITING: '대기',
}

export function StatusBadge({ status }: { status: BadgeVariant }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}
