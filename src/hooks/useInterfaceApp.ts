import { useContext } from 'react'
import { InterfaceAppContext, type InterfaceAppContextValue } from '../context/interfaceAppContext'

export function useInterfaceApp(): InterfaceAppContextValue {
  const ctx = useContext(InterfaceAppContext)
  if (!ctx) {
    throw new Error('useInterfaceApp는 InterfaceAppProvider 내부에서만 사용할 수 있습니다.')
  }
  return ctx
}
