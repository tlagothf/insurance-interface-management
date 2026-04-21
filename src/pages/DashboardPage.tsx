import { Activity, AlertTriangle, Layers, ServerCog } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AppTable, TableScroll, Td, Th } from '../components/AppTable'
import { ProtocolBadge } from '../components/ProtocolBadge'
import { SectionCard } from '../components/SectionCard'
import { StatCard } from '../components/StatCard'
import { StatusBadge } from '../components/StatusBadge'
import { useInterfaceApp } from '../hooks/useInterfaceApp'
import {
  computeCounts,
  last7DaysFailureTrend,
  protocolDistribution,
  recentExecutionSummary,
  recentFailedInterfaces,
} from '../utils/dashboardStats'
import { formatDateTime } from '../utils/formatDate'
import { Link } from 'react-router-dom'

const pieColors = ['#0f172a', '#1d4ed8', '#0369a1', '#5b21b6', '#0f766e']

export function DashboardPage() {
  const { interfaces, executions } = useInterfaceApp()
  const counts = computeCounts(interfaces)
  const trend = last7DaysFailureTrend(executions)
  const proto = protocolDistribution(interfaces)
  const failed = recentFailedInterfaces(interfaces, 6)
  const recentRuns = recentExecutionSummary(executions, interfaces, 8)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">대시보드</h1>
        <p className="mt-1 text-sm text-slate-600">
          인터페이스 가용성과 최근 장애·실행 흐름을 한 화면에서 확인합니다.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="전체 인터페이스" value={counts.total} hint="등록된 연계 채널 수" icon={<Layers />} />
        <StatCard label="정상" value={counts.success} hint="SUCCESS 상태" icon={<Activity />} />
        <StatCard label="실패" value={counts.failed} hint="즉시 조치 필요" icon={<AlertTriangle />} />
        <StatCard label="대기" value={counts.waiting} hint="스케줄/큐 대기" icon={<ServerCog />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <SectionCard
          className="lg:col-span-3"
          title="최근 7일 장애 추이"
          subtitle="실행 이력 기준 실패 건수(일별)"
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 6,
                    borderColor: '#e2e8f0',
                    fontSize: 12,
                  }}
                  formatter={(value) => [`${Number(value ?? 0)}건`, '실패']}
                />
                <Line type="monotone" dataKey="failures" stroke="#1e3a8a" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-2" title="프로토콜별 분포" subtitle="등록 인터페이스 기준">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={proto} dataKey="count" nameKey="protocol" innerRadius={48} outerRadius={72} paddingAngle={2}>
                  {proto.map((entry, index) => (
                    <Cell key={entry.protocol} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 6,
                    borderColor: '#e2e8f0',
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {proto.map((p, i) => (
              <span key={p.protocol} className="inline-flex items-center gap-1 text-xs text-slate-600">
                <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                {p.protocol}: {p.count}
              </span>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="최근 실패 인터페이스" subtitle="최근 실행 시각 기준">
          {failed.length === 0 ? (
            <p className="text-sm text-slate-600">현재 실패 상태 인터페이스가 없습니다.</p>
          ) : (
            <TableScroll>
              <AppTable>
                <thead>
                  <tr>
                    <Th>인터페이스</Th>
                    <Th>프로토콜</Th>
                    <Th>상태</Th>
                    <Th className="text-right">최근 실행</Th>
                  </tr>
                </thead>
                <tbody>
                  {failed.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <Td>
                        <Link className="font-medium text-blue-900 hover:underline" to={`/interfaces/${row.id}`}>
                          {row.name}
                        </Link>
                      </Td>
                      <Td>
                        <ProtocolBadge protocol={row.protocol} />
                      </Td>
                      <Td>
                        <StatusBadge status={row.status} />
                      </Td>
                      <Td className="text-right text-xs text-slate-600">{formatDateTime(row.lastRunAt)}</Td>
                    </tr>
                  ))}
                </tbody>
              </AppTable>
            </TableScroll>
          )}
        </SectionCard>

        <SectionCard title="최근 실행 이력 요약" subtitle="전체 인터페이스 기준">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recentRuns.map((r) => ({ name: r.name.slice(0, 10), ms: r.ex.durationMs }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-18} dy={8} height={48} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 6,
                    borderColor: '#e2e8f0',
                    fontSize: 12,
                  }}
                  formatter={(value) => [`${Number(value ?? 0)} ms`, '소요']}
                />
                <Bar dataKey="ms" fill="#1d4ed8" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <TableScroll>
            <AppTable>
              <thead>
                <tr>
                  <Th>인터페이스</Th>
                  <Th>결과</Th>
                  <Th>트리거</Th>
                  <Th className="text-right">시각</Th>
                </tr>
              </thead>
              <tbody>
                {recentRuns.map(({ ex, name }) => (
                  <tr key={ex.id} className="hover:bg-slate-50">
                    <Td>
                      <Link className="text-blue-900 hover:underline" to={`/interfaces/${ex.interfaceId}`}>
                        {name}
                      </Link>
                    </Td>
                    <Td>
                      <StatusBadge status={ex.result} />
                    </Td>
                    <Td className="text-xs text-slate-600">{ex.triggerType}</Td>
                    <Td className="text-right text-xs text-slate-600">{formatDateTime(ex.executedAt)}</Td>
                  </tr>
                ))}
              </tbody>
            </AppTable>
          </TableScroll>
        </SectionCard>
      </div>
    </div>
  )
}
