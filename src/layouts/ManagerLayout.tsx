
import type { ReactNode } from 'react'
import {
  House,
  LayoutDashboard,
  CalendarDays,
  Users,
} from 'lucide-react'

import '../styles/layout.css'
import DemoSwitcher from '../components/DemoSwitcher'

export type ManagerPage =
  | 'dashboard'
  | 'calendar'
  | 'employees'

interface ManagerLayoutProps {
  children: ReactNode
  activePage: ManagerPage
  onNavigate: (page: ManagerPage) => void
}

const navigation = [
  {
    id: 'dashboard',
    label: 'Tilannekuva',
    icon: LayoutDashboard,
  },
  {
    id: 'calendar',
    label: 'Työkalenteri',
    icon: CalendarDays,
  },
  {
    id: 'employees',
    label: 'Työntekijät',
    icon: Users,
  },
] as const

export default function ManagerLayout({
  children,
  activePage,
  onNavigate,
}: ManagerLayoutProps) {
  return (
    <div className="manager-layout">
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <div className="brand-icon">
              <House size={18} />
            </div>

            <div>
              <div className="brand-name">KOTOVA ONE</div>
              <div className="brand-role">Palveluvastaava</div>
            </div>
          </div>

          <nav
            className="sidebar-nav"
            aria-label="Päänavigaatio"
          >
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  className={`nav-item ${
                    activePage === item.id ? 'active' : ''
                  }`}
                  aria-current={
                    activePage === item.id ? 'page' : undefined
                  }
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <DemoSwitcher />
          <div className="sidebar-profile">
            <div className="profile-avatar">SN</div>

            <div>
              <div className="profile-name">Sari Nieminen</div>
              <div className="profile-role">
                Palveluvastaava
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="manager-content">
        {children}
      </main>
    </div>
  )
}
