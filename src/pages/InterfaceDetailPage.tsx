import { ArrowLeft, Play, RotateCcw } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AppTable, TableScroll, Td, Th } from '../components/AppTable'
import { EmptyState } from '../components/EmptyState'
import { LogLevelBadge } from '../components/LogLevelBadge'
import { PrimaryButton } from '../components/PrimaryButton'
import { ProtocolBadge } from '../components/ProtocolBadge'
import { SectionCard } from '../components/SectionCard'
import { StatusBadge } from '../components/StatusBadge'
import { useInterfaceApp } from '../hooks/useInterfaceApp'
import { formatDateTime } from '../utils/formatDate'

export function InterfaceDetailPage() {
  const { id } = useParams()
  const { getInterface, getExecutionsFor, getLogsFor, manualExecute, retryProcessing } = useInterfaceApp()
  const iface = id ? getInterface(id) : undefined

  if (!iface) {
    return (
      <div className="space-y-3">
        <Link to="/interfaces" className="inline-flex items-center gap-1 text-sm text-blue-900 hover:underline">
          <ArrowLeft className="h-4 w-4" />
          목록으로
        </Link>
        <EmptyState title="인터페이스를 찾을 수 없습니다." description="목록에서 다시 선택해 주세요." />
      </div>
    )
  }

  const histories = getExecutionsFor(iface.id)
  const ifaceLogs = getLogsFor(iface.id).slice(0, 30)

  const highlightRetry = iface.status === 'FAILED'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link to="/interfaces" className="inline-flex items-center gap-1 text-sm text-blue-900 hover:underline">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
          <h1 className="mt-2 text-lg font-semibold text-slate-900">{iface.name}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {iface.sourceSystem} → {iface.targetSystem}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PrimaryButton variant="secondary" onClick={() => manualExecute(iface.id)}>
            <Play className="h-4 w-4" />
            수동 실행
          </PrimaryButton>
          <PrimaryButton
            variant={highlightRetry ? 'danger' : 'secondary'}
            disabled={iface.status !== 'FAILED'}
            title={iface.status !== 'FAILED' ? '실패 상태에서만 재처리할 수 있습니다.' : undefined}
            onClick={() => retryProcessing(iface.id)}
            className={highlightRetry ? 'ring-2 ring-rose-200' : ''}
          >
            <RotateCcw className="h-4 w-4" />
            재처리
          </PrimaryButton>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard className="lg:col-span-2" title="기본 정보">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">프로토콜</dt>
              <dd className="mt-1">
                <ProtocolBadge protocol={iface.protocol} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">상태</dt>
              <dd className="mt-1">
                <StatusBadge status={iface.status} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">실행 주기</dt>
              <dd className="mt-1 text-sm text-slate-900">{iface.schedule}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">최근 실행</dt>
              <dd className="mt-1 text-sm text-slate-900">{formatDateTime(iface.lastRunAt)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-slate-500">식별자</dt>
              <dd className="mt-1 font-mono text-xs text-slate-800">{iface.id}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="최근 에러" subtitle="실패 시에만 표시됩니다.">
          {iface.status !== 'FAILED' || !iface.errorCode ? (
            <p className="text-sm text-slate-600">현재 활성 에러가 없습니다.</p>
          ) : (
            <div className="rounded-sm border border-rose-100 bg-rose-50 p-3 text-sm text-rose-950">
              <p className="font-semibold">{iface.errorCode}</p>
              <p className="mt-1 text-xs leading-relaxed">{iface.errorMessage}</p>
            </div>
          )}
        </SectionCard>
      </div>

      <SectionCard title="인터페이스 설명">
        <p className="text-sm leading-relaxed text-slate-800">{iface.description}</p>
      </SectionCard>

      <SectionCard title="최근 실행 이력">
        <TableScroll>
          <AppTable>
            <thead>
              <tr>
                <Th>시각</Th>
                <Th>결과</Th>
                <Th>트리거</Th>
                <Th className="text-right">소요(ms)</Th>
                <Th>에러</Th>
              </tr>
            </thead>
            <tbody>
              {histories.slice(0, 20).map((ex) => (
                <tr key={ex.id} className="hover:bg-slate-50">
                  <Td className="text-xs text-slate-700">{formatDateTime(ex.executedAt)}</Td>
                  <Td>
                    <StatusBadge status={ex.result} />
                  </Td>
                  <Td className="text-xs text-slate-600">{ex.triggerType}</Td>
                  <Td className="text-right text-xs tabular-nums text-slate-700">{ex.durationMs}</Td>
                  <Td className="text-xs text-slate-600">
                    {ex.errorCode ? (
                      <span>
                        {ex.errorCode}: {ex.errorMessage}
                      </span>
                    ) : (
                      '—'
                    )}
                  </Td>
                </tr>
              ))}
            </tbody>
          </AppTable>
        </TableScroll>
      </SectionCard>

      <SectionCard title="최근 로그">
        <TableScroll>
          <AppTable>
            <thead>
              <tr>
                <Th>시각</Th>
                <Th>레벨</Th>
                <Th>상태</Th>
                <Th>메시지</Th>
              </tr>
            </thead>
            <tbody>
              {ifaceLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <Td className="whitespace-nowrap text-xs text-slate-700">{formatDateTime(log.timestamp)}</Td>
                  <Td>
                    <LogLevelBadge level={log.level} />
                  </Td>
                  <Td>
                    <StatusBadge status={log.status} />
                  </Td>
                  <Td className="text-xs text-slate-800">{log.message}</Td>
                </tr>
              ))}
            </tbody>
          </AppTable>
        </TableScroll>
      </SectionCard>
    </div>
  )
}
