
import { useState } from 'react'
import {
  CalendarDays,
  CheckCircle,
  AlertCircle,
  UserRoundMinus,
  AlertTriangle,
  Send,
  Clock,
} from 'lucide-react'

import { useApp } from '../context/useApp'
import { DEMO_DATE, DEMO_TIME } from '../data/mockData'

import {
  getSuitableEmployees,
  timeToMinutes,
} from '../utils/bookingEligibility'

import type { Visit } from '../types'

import '../styles/dashboard.css'

type Filter = 'all' | 'unassigned' | 'open' | 'booked'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Kaikki' },
  { id: 'unassigned', label: 'Ilman tekijää' },
  { id: 'open', label: 'Avoimet' },
  { id: 'booked', label: 'Vahvistetut' },
]

const statusLabels = {
  unpublished: 'Julkaisematta',
  open: 'Avoin',
  booked: 'Vahvistettu',
}

function getUrgency(visit: Visit) {
  const minutes =
    timeToMinutes(visit.start) -
    timeToMinutes(DEMO_TIME)

  if (minutes <= 60) {
    return 'Kiireellinen'
  }

  if (minutes <= 180) {
    return 'Vaatii huomiota'
  }

  return 'Myöhemmin tänään'
}

export default function Dashboard() {
  const {
    data,
    publishVisit,
    publishAllVisits,
    unpublishVisit,
  } = useApp()

  const [filter, setFilter] =
    useState<Filter>('all')

  const [message, setMessage] = useState<{
    success: boolean
    message: string
  } | null>(null)

  // Calculate statistics from shared data

  const todayVisits = data.visits
    .filter((visit) => visit.date === DEMO_DATE)
    .sort((a, b) => a.start.localeCompare(b.start))

  const confirmed = todayVisits.filter(
    (visit) => visit.status === 'booked',
  )

  const unassigned = todayVisits.filter(
    (visit) => visit.assignedEmployeeId === null,
  )

  const todayAbsences = data.absences.filter(
    (absence) =>
      absence.startDate <= DEMO_DATE &&
      absence.endDate >= DEMO_DATE,
  )

  const stats = [
    {
      label: 'Päivän käynnit',
      value: todayVisits.length,
      icon: CalendarDays,
      color: 'primary',
    },
    {
      label: 'Vahvistettu',
      value: confirmed.length,
      icon: CheckCircle,
      color: 'success',
    },
    {
      label: 'Ilman tekijää',
      value: unassigned.length,
      icon: AlertCircle,
      color: 'error',
    },
    {
      label: 'Poissaolot',
      value: todayAbsences.length,
      icon: UserRoundMinus,
      color: 'warning',
    },
  ]

  // Filter daily visits

  const filteredVisits = todayVisits.filter(
    (visit) => {
      if (filter === 'unassigned') {
        return visit.assignedEmployeeId === null
      }

      if (filter === 'open') {
        return visit.status === 'open'
      }

      if (filter === 'booked') {
        return visit.status === 'booked'
      }

      return true
    },
  )

  function employeeName(id: string | null) {
    return data.employees.find(
      (employee) => employee.id === id,
    )?.name ?? 'Ilman tekijää'
  }

  return (
    <div className="dashboard">

      {/* Page header */}

      <header className="dashboard-header">
        <div>
          <h1>Päivän tilanne</h1>
          <p>Maanantai 30.11.2026</p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={16} />
          30.11.2026
        </div>
      </header>

      {/* Summary cards */}

      <section
        className="stats-grid"
        aria-label="Päivän tunnusluvut"
      >
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <article
              className="stat-card"
              key={stat.label}
            >
              <div className="stat-top">
                <span>{stat.label}</span>

                <Icon
                  size={18}
                  className={`stat-icon ${stat.color}`}
                />
              </div>

              <strong>{stat.value}</strong>
            </article>
          )
        })}
      </section>

      {/* Action feedback */}

      {message && (
        <div
          role="status"
          className={`dashboard-feedback ${
            message.success ? 'success' : 'error'
          }`}
        >
          {message.message}
        </div>
      )}

      {/* Absence management */}

      {todayAbsences.length === 0 && (
        <section className="dashboard-panel empty-state">
          <CheckCircle size={24} />

          <div>
            <h3>Ei ilmoitettuja poissaoloja</h3>

            <p>
              Päivän asiakaskäyntien tilanne on hallinnassa.
            </p>
          </div>
        </section>
      )}

      {todayAbsences.map((absence) => {
        const affected = unassigned.filter(
          (visit) =>
            absence.affectedVisitIds.includes(visit.id),
        )

        const unpublished = affected.filter(
          (visit) => visit.status === 'unpublished',
        )

        return (
          <section
            className="dashboard-panel"
            key={absence.id}
          >
            <div className="absence-header">
              <div>
                <span className="status-tag urgent">
                  <AlertTriangle size={13} />
                  Poissaolo ilmoitettu
                </span>

                <h2>{employeeName(absence.employeeId)}</h2>

                <p>
                  {absence.type === 'sickness'
                    ? 'Sairauspoissaolo'
                    : 'Muu poissaolo'}
                  {' · '}
                  {affected.length} käyntiä ilman tekijää
                </p>
              </div>

              {unpublished.length > 0 && (
                <button
                  className="primary-button"
                  onClick={() =>
                    setMessage(
                      publishAllVisits(
                        unpublished.map(
                          (visit) => visit.id,
                        ),
                      ),
                    )
                  }
                >
                  <Send size={15} />
                  Julkaise kaikki käynnit
                </button>
              )}
            </div>

            {affected.map((visit) => {
              const suitable =
                getSuitableEmployees(visit, data)

              return (
                <div
                  className="absence-visit"
                  key={visit.id}
                >
                  <Clock size={18} />

                  <div className="absence-visit-info">
                    <strong>
                      {visit.start}–{visit.end}
                    </strong>

                    <p>
                      {visit.customer} · {visit.location}
                    </p>

                    <small>
                      {getUrgency(visit)}
                      {' · '}
                      {suitable.length} soveltuvaa työntekijää
                    </small>
                  </div>

                  <span
                    className={`status-tag ${visit.status}`}
                  >
                    {statusLabels[visit.status]}
                  </span>

                  {visit.status === 'unpublished' && (
                    <button
                      className="secondary-button"
                      onClick={() =>
                        setMessage(publishVisit(visit.id))
                      }
                    >
                      Julkaise
                    </button>
                  )}

                  {visit.status === 'open' && (
                    <button
                      className="secondary-button"
                      onClick={() =>
                        setMessage(unpublishVisit(visit.id))
                      }
                    >
                      Peruuta julkaisu
                    </button>
                  )}
                </div>
              )
            })}

            {affected.length === 0 && (
              <p className="all-covered">
                Kaikille vapautuneille käynneille
                on löytynyt työntekijä.
              </p>
            )}
          </section>
        )
      })}

      {/* Daily visits table */}

      <section className="dashboard-panel">
        <div className="table-header">
          <h2>Päivän käynnit</h2>

          <div className="visit-filters">
            {filters.map((item) => (
              <button
                key={item.id}
                aria-pressed={filter === item.id}
                className={
                  filter === item.id ? 'active' : ''
                }
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll">
          <table className="visits-table">
            <thead>
              <tr>
                <th>Aika</th>
                <th>Asiakaskohde</th>
                <th>Työntekijä</th>
                <th>Kesto</th>
                <th>Tila</th>
              </tr>
            </thead>

            <tbody>
              {filteredVisits.map((visit) => (
                <tr key={visit.id}>
                  <td>
                    {visit.start}–{visit.end}
                  </td>

                  <td>
                    <strong>{visit.customer}</strong>
                    <small>{visit.location}</small>
                  </td>

                  <td
                    className={
                      visit.assignedEmployeeId === null
                        ? 'unassigned-text'
                        : ''
                    }
                  >
                    {employeeName(visit.assignedEmployeeId)}
                  </td>

                  <td>
                    {Math.floor(visit.durationMinutes / 60)} h
                    {visit.durationMinutes % 60 !== 0 &&
                      ` ${visit.durationMinutes % 60} min`}
                  </td>

                  <td>
                    <span
                      className={`status-tag ${visit.status}`}
                    >
                      {statusLabels[visit.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredVisits.length === 0 && (
            <p className="no-visits">
              Ei suodatusta vastaavia käyntejä.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
