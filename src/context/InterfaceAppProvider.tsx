import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { seedExecutions, seedInterfaces, seedLogs } from '../data/mockSeed'
import type { ExecutionHistory, InterfaceItem, LogItem } from '../types/models'
import { generateId } from '../utils/generateId'
import { InterfaceAppContext, type InterfaceAppContextValue } from './interfaceAppContext'

function cloneSeed<T>(data: T): T {
  return structuredClone(data)
}

const FAILURE_POOL: { code: string; message: string }[] = [
  { code: 'NET-5001', message: 'TLS 핸드셰이크 실패: 상대 인증서 체인 검증 오류' },
  { code: 'APP-2304', message: '스키마 검증 실패: 필수 필드 누락 (policyNo)' },
  { code: 'AUTH-901', message: 'OAuth 토큰 만료: 재발급 필요' },
  { code: 'BATCH-771', message: '잠금 파일 존재: 동시 배치 충돌' },
  { code: 'MQ-552', message: '컨슈머 ack 타임아웃' },
]

export function InterfaceAppProvider({ children }: { children: ReactNode }) {
  const [interfaces, setInterfaces] = useState<InterfaceItem[]>(() => cloneSeed(seedInterfaces))
  const [executions, setExecutions] = useState<ExecutionHistory[]>(() => cloneSeed(seedExecutions))
  const [logs, setLogs] = useState<LogItem[]>(() => cloneSeed(seedLogs))

  const getInterface = useCallback(
    (id: string) => interfaces.find((i) => i.id === id),
    [interfaces],
  )

  const getExecutionsFor = useCallback(
    (interfaceId: string) =>
      executions
        .filter((e) => e.interfaceId === interfaceId)
        .slice()
        .sort((a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime()),
    [executions],
  )

  const getLogsFor = useCallback(
    (interfaceId: string) =>
      logs
        .filter((l) => l.interfaceId === interfaceId)
        .slice()
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    [logs],
  )

  const pushExecution = useCallback((row: ExecutionHistory) => {
    setExecutions((prev) => [row, ...prev])
  }, [])

  const pushLogs = useCallback((rows: LogItem[]) => {
    setLogs((prev) => [...rows, ...prev])
  }, [])

  const retryProcessing = useCallback(
    (interfaceId: string) => {
      const now = new Date().toISOString()
      const iface = interfaces.find((i) => i.id === interfaceId)
      if (!iface) return

      const durationMs = 400 + Math.floor(Math.random() * 900)

      setInterfaces((prev) =>
        prev.map((i) =>
          i.id === interfaceId
            ? {
                ...i,
                status: 'SUCCESS',
                lastRunAt: now,
                errorCode: null,
                errorMessage: null,
              }
            : i,
        ),
      )

      pushExecution({
        id: generateId('ex'),
        interfaceId,
        executedAt: now,
        result: 'SUCCESS',
        durationMs,
        errorCode: null,
        errorMessage: null,
        triggerType: 'RETRY',
      })

      pushLogs([
        {
          id: generateId('lg'),
          interfaceId,
          timestamp: now,
          level: 'INFO',
          message: '재처리 파이프라인 시작',
          status: 'SUCCESS',
        },
        {
          id: generateId('lg'),
          interfaceId,
          timestamp: new Date(Date.now() + 120).toISOString(),
          level: 'INFO',
          message: '재처리 성공: 인터페이스 상태를 정상으로 복구했습니다.',
          status: 'SUCCESS',
        },
      ])
    },
    [interfaces, pushExecution, pushLogs],
  )

  const manualExecute = useCallback(
    (interfaceId: string) => {
      const now = new Date().toISOString()
      const iface = interfaces.find((i) => i.id === interfaceId)
      if (!iface) return

      const success = Math.random() >= 0.35
      const durationMs = success ? 80 + Math.floor(Math.random() * 900) : 2000 + Math.floor(Math.random() * 4000)
      const failure = FAILURE_POOL[Math.floor(Math.random() * FAILURE_POOL.length)]!

      if (success) {
        setInterfaces((prev) =>
          prev.map((i) =>
            i.id === interfaceId
              ? {
                  ...i,
                  status: 'SUCCESS',
                  lastRunAt: now,
                  errorCode: null,
                  errorMessage: null,
                }
              : i,
          ),
        )
        pushExecution({
          id: generateId('ex'),
          interfaceId,
          executedAt: now,
          result: 'SUCCESS',
          durationMs,
          errorCode: null,
          errorMessage: null,
          triggerType: 'MANUAL',
        })
        pushLogs([
          {
            id: generateId('lg'),
            interfaceId,
            timestamp: now,
            level: 'INFO',
            message: '수동 실행 요청 수신',
            status: 'SUCCESS',
          },
          {
            id: generateId('lg'),
            interfaceId,
            timestamp: new Date(Date.now() + 80).toISOString(),
            level: 'INFO',
            message: `수동 실행 성공 (${iface.protocol})`,
            status: 'SUCCESS',
          },
        ])
      } else {
        setInterfaces((prev) =>
          prev.map((i) =>
            i.id === interfaceId
              ? {
                  ...i,
                  status: 'FAILED',
                  lastRunAt: now,
                  errorCode: failure.code,
                  errorMessage: failure.message,
                }
              : i,
          ),
        )
        pushExecution({
          id: generateId('ex'),
          interfaceId,
          executedAt: now,
          result: 'FAILED',
          durationMs,
          errorCode: failure.code,
          errorMessage: failure.message,
          triggerType: 'MANUAL',
        })
        pushLogs([
          {
            id: generateId('lg'),
            interfaceId,
            timestamp: now,
            level: 'INFO',
            message: '수동 실행 요청 수신',
            status: 'SUCCESS',
          },
          {
            id: generateId('lg'),
            interfaceId,
            timestamp: new Date(Date.now() + 200).toISOString(),
            level: 'ERROR',
            message: `수동 실행 실패: ${failure.code} — ${failure.message}`,
            status: 'FAILED',
          },
        ])
      }
    },
    [interfaces, pushExecution, pushLogs],
  )

  const value = useMemo<InterfaceAppContextValue>(
    () => ({
      interfaces,
      executions,
      logs,
      getInterface,
      getExecutionsFor,
      getLogsFor,
      retryProcessing,
      manualExecute,
    }),
    [
      interfaces,
      executions,
      logs,
      getInterface,
      getExecutionsFor,
      getLogsFor,
      retryProcessing,
      manualExecute,
    ],
  )

  return <InterfaceAppContext.Provider value={value}>{children}</InterfaceAppContext.Provider>
}
