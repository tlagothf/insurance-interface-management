import { LayoutDashboard, ListTree, ScrollText, TriangleAlert } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const nav = [
  { to: '/dashboard', label: '대시보드', icon: LayoutDashboard },
  { to: '/interfaces', label: '인터페이스 목록', icon: ListTree },
  { to: '/incidents', label: '장애 모니터링', icon: TriangleAlert },
  { to: '/logs', label: '로그 조회', icon: ScrollText },
] as const

export function MainLayout() {
  return (
    <div className="flex min-h-full">
      <aside className="hidden w-60 shrink-0 border-r border-slate-800 bg-slate-950 text-slate-100 md:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-slate-800 px-4 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Insurance IT
            </p>
            <h1 className="mt-1 text-sm font-semibold leading-snug text-white">
              보험사 금융 IT
              <br />
              인터페이스 통합관리
            </h1>
          </div>
          <nav className="flex-1 space-y-0.5 px-2 py-3">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className="h-4 w-4" strokeWidth={isActive ? 2 : 1.5} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-slate-800 px-4 py-3 text-[11px] text-slate-500">
            운영자용 프로토타입 · 브라우저 로컬 상태
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <div className="min-w-0 md:hidden">
              <p className="truncate text-xs font-semibold text-slate-900">인터페이스 통합관리</p>
            </div>
            <div className="hidden min-w-0 md:block">
              <p className="text-xs text-slate-500">보험사 내부 핵심 시스템 ↔ 외부 기관 연계 운영</p>
              <p className="text-sm font-semibold text-slate-900">통합 운영 콘솔</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="rounded-sm bg-slate-100 px-2 py-1 font-medium text-slate-700">
                Mock 데이터
              </span>
            </div>
          </div>
          <div className="border-t border-slate-100 px-2 py-2 md:hidden">
            <div className="flex flex-wrap gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'rounded-sm px-2 py-1 text-xs font-medium',
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 md:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
