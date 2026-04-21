import { ExternalLink, RotateCcw } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AppTable, TableScroll, Td, Th } from '../components/AppTable'
import { PrimaryButton } from '../components/PrimaryButton'
import { ProtocolBadge } from '../components/ProtocolBadge'
import { SectionCard } from '../components/SectionCard'
import { useInterfaceApp } from '../hooks/useInterfaceApp'
import { formatDateTime } from '../utils/formatDate'

export function IncidentsPage() {
  const { interfaces, retryProcessing } = useInterfaceApp()
  const navigate = useNavigate()
  const failed = interfaces
    .filter((i) => i.status === 'FAILED')
    .slice()
    .sort((a, b) => {
      const ta = a.lastRunAt ? new Date(a.lastRunAt).getTime() : 0
      const tb = b.lastRunAt ? new Date(b.lastRunAt).getTime() : 0
      return tb - ta
    })

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">장애 모니터링</h1>
        <p className="mt-1 text-sm text-slate-600">실패 상태 인터페이스만 모아 빠르게 조치합니다.</p>
      </div>

      <SectionCard title={`실패 인터페이스 (${failed.length}건)`} subtitle="재처리 시 즉시 정상으로 복구됩니다 (프로토타입).">
        {failed.length === 0 ? (
          <p className="text-sm text-slate-600">현재 모니터링 대상 장애가 없습니다.</p>
        ) : (
          <TableScroll>
            <AppTable>
              <thead>
                <tr>
                  <Th>인터페이스명</Th>
                  <Th>프로토콜</Th>
                  <Th>에러 코드</Th>
                  <Th>에러 메시지</Th>
                  <Th>최근 실패</Th>
                  <Th>조치</Th>
                </tr>
              </thead>
              <tbody>
                {failed.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <Td>
                      <button
                        type="button"
                        className="text-left font-medium text-blue-900 hover:underline"
                        onClick={() => navigate(`/interfaces/${row.id}`)}
                      >
                        {row.name}
                      </button>
                    </Td>
                    <Td>
                      <ProtocolBadge protocol={row.protocol} />
                    </Td>
                    <Td className="font-mono text-xs text-slate-800">{row.errorCode}</Td>
                    <Td className="max-w-md text-xs text-slate-700">{row.errorMessage}</Td>
                    <Td className="whitespace-nowrap text-xs text-slate-600">{formatDateTime(row.lastRunAt)}</Td>
                    <Td>
                      <div className="flex flex-wrap gap-2">
                        <PrimaryButton variant="danger" onClick={() => retryProcessing(row.id)}>
                          <RotateCcw className="h-4 w-4" />
                          재처리
                        </PrimaryButton>
                        <Link
                          to={`/interfaces/${row.id}`}
                          className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-800 hover:bg-slate-50"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          상세
                        </Link>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </AppTable>
          </TableScroll>
        )}
      </SectionCard>
    </div>
  )
}
