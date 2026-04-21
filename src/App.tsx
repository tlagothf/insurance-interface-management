import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { InterfaceAppProvider } from './context/InterfaceAppProvider'
import { MainLayout } from './layouts/MainLayout'
import { DashboardPage } from './pages/DashboardPage'
import { InterfaceDetailPage } from './pages/InterfaceDetailPage'
import { InterfacesPage } from './pages/InterfacesPage'
import { IncidentsPage } from './pages/IncidentsPage'
import { LogsPage } from './pages/LogsPage'

export default function App() {
  return (
    <BrowserRouter>
      <InterfaceAppProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/interfaces" element={<InterfacesPage />} />
            <Route path="/interfaces/:id" element={<InterfaceDetailPage />} />
            <Route path="/incidents" element={<IncidentsPage />} />
            <Route path="/logs" element={<LogsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </InterfaceAppProvider>
    </BrowserRouter>
  )
}
