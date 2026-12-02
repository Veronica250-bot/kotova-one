
import type { ReactNode } from 'react'
import { CalendarDays, Briefcase, UserRound } from 'lucide-react'
import { useApp } from '../context/useApp'
import DemoSwitcher from '../components/DemoSwitcher'

import '../styles/employee-layout.css'

export type EmployeePage =
  | 'my-work'
  | 'open-visits'
  | 'profile'

interface EmployeeLayoutProps {
  children: ReactNode
  activePage: EmployeePage
  onNavigate: (page: EmployeePage) => void
}

const navigation = [
  {
    id: 'my-work',
    label: 'Omat työt',
    icon: CalendarDays,
  },
  {
    id: 'open-visits',
    label: 'Avoimet',
    icon: Briefcase,
  },
  {
    id: 'profile',
    label: 'Profiili',
    icon: UserRound,
  },
] as const

export default function EmployeeLayout({
  children,
  activePage,
  onNavigate,
}: EmployeeLayoutProps) {
  const { currentUser } = useApp()

  return (
    <div className="employee-shell">
      <header className="employee-header">
        <div>
          <strong>KOTOVA ONE</strong>
          <p>Työntekijä</p>
        </div>

        <div className="employee-avatar">
          {currentUser.name
            .split(' ')
            .map((name) => name[0])
            .join('')}
        </div>
      </header>

      <main className="employee-content">
        {children}

        <details className="employee-demo">
          <summary>Demo-käyttäjän vaihtaminen</summary>
          <DemoSwitcher />
        </details>
      </main>

      <nav
        className="employee-navigation"
        aria-label="Työntekijän navigaatio"
      >
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.id}
              className={
                activePage === item.id ? 'active' : ''
              }
              aria-current={
                activePage === item.id ? 'page' : undefined
              }
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={22} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
