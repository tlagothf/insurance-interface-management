import { createContext } from 'react'
import type { ExecutionHistory, InterfaceItem, LogItem } from '../types/models'

export interface InterfaceAppContextValue {
  interfaces: InterfaceItem[]
  executions: ExecutionHistory[]
  logs: LogItem[]
  getInterface: (id: string) => InterfaceItem | undefined
  getExecutionsFor: (interfaceId: string) => ExecutionHistory[]
  getLogsFor: (interfaceId: string) => LogItem[]
  retryProcessing: (interfaceId: string) => void
  manualExecute: (interfaceId: string) => void
}

export const InterfaceAppContext = createContext<InterfaceAppContextValue | null>(null)
