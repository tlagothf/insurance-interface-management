import { useMemo, useState } from 'react'
import { AppTable, TableScroll, Td, Th } from '../components/AppTable'
import { LogLevelBadge } from '../components/LogLevelBadge'
import { PrimaryButton } from '../components/PrimaryButton'
import { SectionCard } from '../components/SectionCard'
import { SelectField } from '../components/SelectField'
import { TextField } from '../components/TextField'
import { StatusBadge } from '../components/StatusBadge'
import { useInterfaceApp } from '../hooks/useInterfaceApp'
import type { LogItem } from '../types/models'
import { endOfDay, formatDateTime, startOfDay, toInputDateValue } from '../utils/formatDate'

type StatusFilter = 'ALL' | 'SUCCESS' | 'FAILED'

export function LogsPage() {
  const { logs, interfaces } = useInterfaceApp()
  const nameById = useMemo(() => new Map(interfaces.map((i) => [i.id, i.name])), [interfaces])

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [from, setFrom] = useState('2026-04-15')
  const [to, setTo] = useState('2026-04-19')
  const [selected, setSelected] = useState<LogItem | null>(null)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const fromD = startOfDay(from)
    const toD = endOfDay(to)

    return logs
      .filter((log) => {
        const name = nameById.get(log.interfaceId) ?? ''
        const matchName = q.length === 0 || name.toLowerCase().includes(q)
        const matchStatus = status === 'ALL' || log.status === status
        const ts = new Date(log.timestamp).getTime()
        const matchRange = ts >= fromD.getTime() && ts <= toD.getTime()
        return matchName && matchStatus && matchRange
      })
      .slice()
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }, [logs, nameById, query, status, from, to])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">로그 조회</h1>
        <p className="mt-1 text-sm text-slate-600">인터페이스별 실행 로그를 검색하고 상세 내용을 확인합니다.</p>
      </div>

      <SectionCard title="필터" bodyClassName="p-0">
        <div className="grid gap-3 px-4 py-3 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-600">인터페이스명</label>
            <TextField value={query} onChange={(e) => setQuery(e.target.value)} placeholder="예: 청구, SFTP…" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">상태</label>
            <SelectField value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)}>
              <option value="ALL">전체</option>
              <option value="SUCCESS">SUCCESS</option>
              <option value="FAILED">FAILED</option>
            </SelectField>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">시작일</label>
            <TextField type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">종료일</label>
            <TextField type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="flex items-end">
            <PrimaryButton
              variant="secondary"
              className="w-full"
              onClick={() => {
                const today = new Date()
                setTo(toInputDateValue(today.toISOString()))
                const weekAgo = new Date(today)
                weekAgo.setDate(weekAgo.getDate() - 7)
                setFrom(toInputDateValue(weekAgo.toISOString()))
              }}
            >
              최근 7일로
            </PrimaryButton>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard className="lg:col-span-2" title={`로그 (${rows.length}건)`} subtitle="행을 선택하면 우측에 상세가 표시됩니다.">
          <TableScroll>
            <AppTable>
              <thead>
                <tr>
                  <Th>시각</Th>
                  <Th>인터페이스</Th>
                  <Th>레벨</Th>
                  <Th>상태</Th>
                  <Th>메시지</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((log) => {
                  const active = selected?.id === log.id
                  return (
                    <tr
                      key={log.id}
                      className={active ? 'bg-slate-100' : 'cursor-pointer hover:bg-slate-50'}
                      onClick={() => setSelected(log)}
                    >
                      <Td className="whitespace-nowrap text-xs text-slate-700">{formatDateTime(log.timestamp)}</Td>
                      <Td className="text-xs font-medium text-slate-900">{nameById.get(log.interfaceId) ?? log.interfaceId}</Td>
                      <Td>
                        <LogLevelBadge level={log.level} />
                      </Td>
                      <Td>
                        <StatusBadge status={log.status} />
                      </Td>
                      <Td className="max-w-xl truncate text-xs text-slate-800">{log.message}</Td>
                    </tr>
                  )
                })}
              </tbody>
            </AppTable>
          </TableScroll>
        </SectionCard>

        <SectionCard title="로그 상세" subtitle={selected ? `ID: ${selected.id}` : '로그를 선택하세요.'}>
          {!selected ? (
            <p className="text-sm text-slate-600">목록에서 로그를 선택하면 전체 메시지와 메타데이터가 표시됩니다.</p>
          ) : (
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">시각</dt>
                <dd className="mt-1 text-slate-900">{formatDateTime(selected.timestamp)}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">인터페이스</dt>
                <dd className="mt-1 text-slate-900">{nameById.get(selected.interfaceId) ?? selected.interfaceId}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">레벨</dt>
                  <dd className="mt-1">
                    <LogLevelBadge level={selected.level} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">상태</dt>
                  <dd className="mt-1">
                    <StatusBadge status={selected.status} />
                  </dd>
                </div>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">메시지</dt>
                <dd className="mt-1 rounded-sm border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-900">
                  {selected.message}
                </dd>
              </div>
            </dl>
          )}
        </SectionCard>
      </div>
    </div>
  )
}
