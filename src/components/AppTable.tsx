import type { ReactNode } from 'react'

export function TableScroll({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-sm border border-slate-200">{children}</div>
}

export function AppTable({ children }: { children: ReactNode }) {
  return (
    <table className="min-w-full border-collapse text-left text-sm text-slate-800">{children}</table>
  )
}

export function Th({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <th
      className={`border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 ${className}`}
    >
      {children}
    </th>
  )
}

export function Td({
  children,
  className = '',
  colSpan,
}: {
  children: ReactNode
  className?: string
  colSpan?: number
}) {
  return (
    <td colSpan={colSpan} className={`border-b border-slate-100 px-3 py-2 align-middle ${className}`}>
      {children}
    </td>
  )
}
