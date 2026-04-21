import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppTable, TableScroll, Td, Th } from '../components/AppTable'
import { ProtocolBadge } from '../components/ProtocolBadge'
import { SectionCard } from '../components/SectionCard'
import { SelectField } from '../components/SelectField'
import { TextField } from '../components/TextField'
import { StatusBadge } from '../components/StatusBadge'
import { useInterfaceApp } from '../hooks/useInterfaceApp'
import type { InterfaceStatus, Protocol } from '../types/models'
import { formatDateTime } from '../utils/formatDate'

const protocols: Array<Protocol | 'ALL'> = ['ALL', 'REST', 'SOAP', 'MQ', 'BATCH', 'SFTP']
const statuses: Array<InterfaceStatus | 'ALL'> = ['ALL', 'SUCCESS', 'FAILED', 'WAITING']

export function InterfacesPage() {
  const { interfaces } = useInterfaceApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<(typeof statuses)[number]>('ALL')
  const [protocol, setProtocol] = useState<(typeof protocols)[number]>('ALL')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return interfaces.filter((row) => {
      const matchText =
        q.length === 0 ||
        row.name.toLowerCase().includes(q) ||
        row.sourceSystem.toLowerCase().includes(q) ||
        row.targetSystem.toLowerCase().includes(q)
      const matchStatus = status === 'ALL' || row.status === status
      const matchProto = protocol === 'ALL' || row.protocol === protocol
      return matchText && matchStatus && matchProto
    })
  }, [interfaces, query, status, protocol])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">인터페이스 목록</h1>
        <p className="mt-1 text-sm text-slate-600">등록된 연계 인터페이스를 조회하고 상세로 이동합니다.</p>
      </div>

      <SectionCard
        title="필터"
        subtitle="검색어는 인터페이스명·출발/대상 시스템에 적용됩니다."
        bodyClassName="p-0"
      >
        <div className="grid gap-3 px-4 py-3 md:grid-cols-4">
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-600">검색</label>
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 청구, 금감원, SFTP…"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">상태</label>
            <SelectField value={status} onChange={(e) => setStatus(e.target.value as (typeof statuses)[number])}>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s === 'ALL' ? '전체' : s}
                </option>
              ))}
            </SelectField>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">프로토콜</label>
            <SelectField value={protocol} onChange={(e) => setProtocol(e.target.value as (typeof protocols)[number])}>
              {protocols.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      </SectionCard>

      <SectionCard title={`결과 (${filtered.length}건)`} subtitle="행을 클릭하면 상세 페이지로 이동합니다.">
        <TableScroll>
          <AppTable>
            <thead>
              <tr>
                <Th>인터페이스명</Th>
                <Th>출발 시스템</Th>
                <Th>대상 시스템</Th>
                <Th>프로토콜</Th>
                <Th>실행 주기</Th>
                <Th>최근 실행</Th>
                <Th>상태</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="cursor-pointer hover:bg-slate-50"
                  onClick={() => navigate(`/interfaces/${row.id}`)}
                >
                  <Td>
                    <span className="font-medium text-slate-900">{row.name}</span>
                  </Td>
                  <Td className="text-slate-700">{row.sourceSystem}</Td>
                  <Td className="text-slate-700">{row.targetSystem}</Td>
                  <Td>
                    <ProtocolBadge protocol={row.protocol} />
                  </Td>
                  <Td className="text-xs text-slate-600">{row.schedule}</Td>
                  <Td className="text-xs text-slate-600">{formatDateTime(row.lastRunAt)}</Td>
                  <Td>
                    <StatusBadge status={row.status} />
                  </Td>
                </tr>
              ))}
            </tbody>
          </AppTable>
        </TableScroll>
      </SectionCard>
    </div>
  )
}
