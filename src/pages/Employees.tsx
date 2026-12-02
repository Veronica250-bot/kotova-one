
import { useState } from 'react'
import {
  Search,
  Clock,
  Mail,
  KeyRound,
  ShieldCheck,
} from 'lucide-react'

import { useApp } from '../context/useApp'
import {
  DEMO_DATE,
  SKILL_LABELS,
} from '../data/mockData'

import type { EmployeeStatus } from '../types'

import '../styles/employees.css'

const statusLabels: Record<EmployeeStatus, string> = {
  working: 'Työvuorossa',
  available: 'Saatavilla',
  sick: 'Sairauspoissaolo',
  vacation: 'Lomalla',
  'day-off': 'Vapaapäivä',
}

export default function Employees() {
  const { data } = useApp()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const employees = data.employees.map((employee) => {
    const absence = data.absences.find(
      (item) =>
        item.employeeId === employee.id &&
        item.startDate <= DEMO_DATE &&
        item.endDate >= DEMO_DATE,
    )

    const shift = employee.workShifts.find(
      (item) => item.date === DEMO_DATE,
    )

    const availability = employee.availability.find(
      (item) => item.date === DEMO_DATE,
    )

    const canAccept =
      !absence &&
      employee.status !== 'sick' &&
      employee.status !== 'vacation' &&
      employee.acceptsExtraVisits &&
      Boolean(shift) &&
      Boolean(availability)

    return {
      employee,
      absence,
      shift,
      availability,
      canAccept,
    }
  })

  const visibleEmployees = employees.filter(
    ({ employee, canAccept, absence }) => {
      const query = search.trim().toLowerCase()

      const matchesSearch =
        employee.name.toLowerCase().includes(query) ||
        employee.skills.some((skill) =>
          SKILL_LABELS[skill]
            .toLowerCase()
            .includes(query),
        )

      const matchesFilter =
        filter === 'all' ||
        (filter === 'available' && canAccept) ||
        (
          filter === 'absent' &&
          (
            Boolean(absence) ||
            employee.status === 'sick' ||
            employee.status === 'vacation'
          )
        )

      return matchesSearch && matchesFilter
    },
  )

  return (
    <div className="employees-page">
      <header className="dashboard-header">
        <div>
          <h1>Työntekijät</h1>

          <p>
            {data.employees.length} työntekijää ·
            Osaaminen ja saatavuus
          </p>
        </div>
      </header>

      <div className="employee-directory-controls">
        <label className="employee-search">
          <Search size={18} />

          <input
            type="search"
            aria-label="Hae työntekijää"
            placeholder="Hae nimellä tai osaamisella..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </label>

        <select
          aria-label="Suodata työntekijät"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Kaikki</option>
          <option value="available">
            Vastaanottaa lisäkäyntejä
          </option>
          <option value="absent">Poissa</option>
        </select>
      </div>

      <p className="muted-text">
        {visibleEmployees.length} työntekijää
      </p>

      <div className="employee-directory-grid">
        {visibleEmployees.map(
          ({
            employee,
            absence,
            shift,
            availability,
            canAccept,
          }) => (
            <article
              className="directory-card"
              key={employee.id}
            >
              <div className="directory-card-header">
                <div className="directory-avatar">
                  {employee.initials}
                </div>

                <div>
                  <h3>{employee.name}</h3>
                  <p>Työntekijä</p>
                </div>
              </div>

              <span
                className={`directory-status ${
                  absence ||
                  employee.status === 'sick'
                    ? 'sick'
                    : employee.status
                }`}
              >
                {absence
                  ? absence.type === 'sickness'
                    ? 'Sairauspoissaolo'
                    : 'Poissa'
                  : statusLabels[employee.status]}
              </span>

              <div className="directory-information">
                <p>
                  <Clock size={15} />
                  Työvuoro: {
                    shift
                      ? `${shift.start}–${shift.end}`
                      : 'Ei työvuoroa'
                  }
                </p>

                <p>
                  <Clock size={15} />
                  Saatavuus: {
                    canAccept && availability
                      ? `${availability.start}–${availability.end}`
                      : 'Ei käytettävissä lisäkäynteihin'
                  }
                </p>

                <p>
                  <Mail size={15} />
                  {employee.email}
                </p>
              </div>

              <div className="directory-section">
                <h3>Osaaminen</h3>

                <div className="skill-tags">
                  {employee.skills.map((skill) => (
                    <span key={skill}>
                      {SKILL_LABELS[skill]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="directory-section">
                <p className="directory-detail">
                  <KeyRound size={15} />
                  {employee.siteAccess.length} avainkohdetta
                </p>

                <p className="directory-detail">
                  <ShieldCheck size={15} />
                  {employee.trainedSites.length}
                  {' '}perehdytettyä kohdetta
                </p>
              </div>
            </article>
          ),
        )}
      </div>

      {visibleEmployees.length === 0 && (
        <div className="dashboard-panel employee-empty">
          <Search size={28} />
          <p>Hakua vastaavia työntekijöitä ei löytynyt.</p>
        </div>
      )}
    </div>
  )
}
