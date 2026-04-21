import type { ReactNode } from 'react'

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = 'p-4',
}: {
  title: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <section
      className={`rounded-md border border-slate-200 bg-white shadow-sm shadow-slate-900/5 ${className}`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p> : null}
        </div>
        {action ? <div className="flex items-center gap-2">{action}</div> : null}
      </header>
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
