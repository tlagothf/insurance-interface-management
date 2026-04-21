export type InterfaceStatus = 'SUCCESS' | 'FAILED' | 'WAITING'

export type Protocol = 'REST' | 'SOAP' | 'MQ' | 'BATCH' | 'SFTP'

export type ExecutionResult = 'SUCCESS' | 'FAILED'

export type TriggerType = 'AUTO' | 'MANUAL' | 'RETRY'

export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG'

/** 로그 조회 필터와 맞추기 위한 실행 결과 성격 */
export type LogRunStatus = 'SUCCESS' | 'FAILED'

export interface InterfaceItem {
  id: string
  name: string
  sourceSystem: string
  targetSystem: string
  protocol: Protocol
  schedule: string
  status: InterfaceStatus
  lastRunAt: string | null
  description: string
  errorCode: string | null
  errorMessage: string | null
}

export interface ExecutionHistory {
  id: string
  interfaceId: string
  executedAt: string
  result: ExecutionResult
  durationMs: number
  errorCode: string | null
  errorMessage: string | null
  triggerType: TriggerType
}

export interface LogItem {
  id: string
  interfaceId: string
  timestamp: string
  level: LogLevel
  message: string
  /** 실행/처리 결과 성격 (조회 필터용) */
  status: LogRunStatus
}
