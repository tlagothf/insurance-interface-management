import type { Protocol } from '../types/models'

const protocolClass: Record<Protocol, string> = {
  REST: 'bg-slate-100 text-slate-800 ring-slate-200',
  SOAP: 'bg-indigo-50 text-indigo-900 ring-indigo-200',
  MQ: 'bg-sky-50 text-sky-900 ring-sky-200',
  BATCH: 'bg-violet-50 text-violet-900 ring-violet-200',
  SFTP: 'bg-teal-50 text-teal-900 ring-teal-200',
}

export function ProtocolBadge({ protocol }: { protocol: Protocol }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${protocolClass[protocol]}`}
    >
      {protocol}
    </span>
  )
}
