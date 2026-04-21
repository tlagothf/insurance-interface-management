import type { ExecutionHistory, InterfaceItem, LogItem, Protocol } from '../types/models'

export interface DashboardCounts {
  total: number
  success: number
  failed: number
  waiting: number
}

export function computeCounts(interfaces: InterfaceItem[]): DashboardCounts {
  return {
    total: interfaces.length,
    success: interfaces.filter((i) => i.status === 'SUCCESS').length,
    failed: interfaces.filter((i) => i.status === 'FAILED').length,
    waiting: interfaces.filter((i) => i.status === 'WAITING').length,
  }
}

export interface DayFailurePoint {
  date: string
  label: string
  failures: number
}

export function last7DaysFailureTrend(
  executions: ExecutionHistory[],
  now: Date = new Date(),
): DayFailurePoint[] {
  const days: DayFailurePoint[] = []
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    d.setHours(0, 0, 0, 0)
    const key = d.toISOString().slice(0, 10)
    const label = `${d.getMonth() + 1}/${d.getDate()}`
    days.push({ date: key, label, failures: 0 })
  }

  for (const ex of executions) {
    if (ex.result !== 'FAILED') continue
    const day = ex.executedAt.slice(0, 10)
    const bucket = days.find((b) => b.date === day)
    if (bucket) bucket.failures += 1
  }

  return days
}

export function protocolDistribution(
  interfaces: InterfaceItem[],
): { protocol: Protocol; count: number }[] {
  const map = new Map<Protocol, number>()
  for (const p of interfaces) {
    map.set(p.protocol, (map.get(p.protocol) ?? 0) + 1)
  }
  return (['REST', 'SOAP', 'MQ', 'BATCH', 'SFTP'] as Protocol[]).map((protocol) => ({
    protocol,
    count: map.get(protocol) ?? 0,
  }))
}

export function recentFailedInterfaces(interfaces: InterfaceItem[], limit = 8): InterfaceItem[] {
  return interfaces
    .filter((i) => i.status === 'FAILED')
    .slice()
    .sort((a, b) => {
      const ta = a.lastRunAt ? new Date(a.lastRunAt).getTime() : 0
      const tb = b.lastRunAt ? new Date(b.lastRunAt).getTime() : 0
      return tb - ta
    })
    .slice(0, limit)
}

export function recentExecutionSummary(
  executions: ExecutionHistory[],
  interfaces: InterfaceItem[],
  limit = 12,
): { ex: ExecutionHistory; name: string }[] {
  const nameById = new Map(interfaces.map((i) => [i.id, i.name]))
  return executions
    .slice()
    .sort((a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime())
    .slice(0, limit)
    .map((ex) => ({ ex, name: nameById.get(ex.interfaceId) ?? ex.interfaceId }))
}

export function recentLogs(logs: LogItem[], limit = 30): LogItem[] {
  return logs
    .slice()
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit)
}
