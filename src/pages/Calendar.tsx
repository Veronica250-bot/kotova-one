
import { useState } from 'react'
import { CalendarDays, AlertCircle } from 'lucide-react'

import { useApp } from '../context/useApp'
import { DEMO_DATE, NEXT_DATE } from '../data/mockData'
import { timeToMinutes } from '../utils/bookingEligibility'

import '../styles/calendar.css'

const START_HOUR = 8
const END_HOUR = 17
const HOUR_HEIGHT = 76

const hours = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, index) => START_HOUR + index,
)

export default function Calendar() {
  const { data } = useApp()

  const [date, setDate] = useState(DEMO_DATE)
  const [employeeFilter, setEmployeeFilter] =
    useState('all')

  const dailyVisits = data.visits.filter(
    (visit) => visit.date === date,
  )

  const unassigned = dailyVisits.filter(
    (visit) => visit.assignedEmployeeId === null,
  )

  const employees = data.employees.filter(
    (employee) =>
      employeeFilter === 'all' ||
      employee.id === employeeFilter,
  )

  return (
    <div className="calendar-page">
      <header className="dashboard-header">
        <div>
          <h1>Työkalenteri</h1>
          <p>Asiakaskäynnit ja työntekijöiden työvuorot</p>
        </div>

        <div className="calendar-controls">
          <CalendarDays size={18} />

          <select
            aria-label="Valitse päivä"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          >
            <option value={DEMO_DATE}>
              30.11.2026
            </option>
            <option value={NEXT_DATE}>
              01.12.2026
            </option>
          </select>

          <select
            aria-label="Valitse työntekijä"
            value={employeeFilter}
            onChange={(event) =>
              setEmployeeFilter(event.target.value)
            }
          >
            <option value="all">
              Kaikki työntekijät
            </option>

            {data.employees.map((employee) => (
              <option
                key={employee.id}
                value={employee.id}
              >
                {employee.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {unassigned.length > 0 && (
        <section className="dashboard-panel">
          <h2 className="calendar-alert-title">
            <AlertCircle size={18} />
            Ilman tekijää – {unassigned.length} käyntiä
          </h2>

          <div className="calendar-unassigned">
            {unassigned.map((visit) => (
              <article
                key={visit.id}
                className="calendar-open-card"
              >
                <strong>
                  {visit.start}–{visit.end}
                </strong>

                <p>
                  {visit.customer} · {visit.location}
                </p>

                <span className={`status-tag ${visit.status}`}>
                  {visit.status === 'open'
                    ? 'Avoin'
                    : 'Julkaisematta'}
                </span>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="dashboard-panel">
        <h2>Päivän työvuorot (08.00–17.00)</h2>

        <div className="calendar-legend">
          <span>
            <i className="legend-booked" />
            Vahvistettu käynti
          </span>

          <span>
            <i className="legend-absence" />
            Poissaolo
          </span>

          <span>
            <i className="legend-off" />
            Ei työvuoroa
          </span>
        </div>

        <div className="calendar-scroll">
          <div
            className="calendar-grid"
            style={{
              gridTemplateColumns:
                `65px repeat(${employees.length}, minmax(155px, 1fr))`,
            }}
          >
            <div className="calendar-time-column">
              <div className="calendar-column-header">
                Aika
              </div>

              {hours.map((hour) => (
                <div
                  className="calendar-hour"
                  key={hour}
                  style={{ height: HOUR_HEIGHT }}
                >
                  {String(hour).padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {employees.map((employee) => {
              const shift = employee.workShifts.find(
                (item) => item.date === date,
              )

              const absence = data.absences.find(
                (item) =>
                  item.employeeId === employee.id &&
                  item.startDate <= date &&
                  item.endDate >= date,
              )

              const isAbsent =
                Boolean(absence) ||
                employee.status === 'vacation' ||
                (
                  employee.status === 'sick' &&
                  date === DEMO_DATE
                )

              const visits = dailyVisits.filter(
                (visit) =>
                  visit.assignedEmployeeId === employee.id &&
                  visit.status === 'booked',
              )

              return (
                <div
                  className="calendar-employee-column"
                  key={employee.id}
                >
                  <div className="calendar-column-header">
                    <strong>{employee.name}</strong>

                    <small>
                      {isAbsent
                        ? 'Poissa'
                        : shift
                          ? `${shift.start}–${shift.end}`
                          : 'Ei työvuoroa'}
                    </small>
                  </div>

                  <div
                    className={`calendar-track ${
                      isAbsent
                        ? 'absent'
                        : !shift
                          ? 'off-duty'
                          : ''
                    }`}
                    style={{
                      height: hours.length * HOUR_HEIGHT,
                      backgroundSize:
                        `100% ${HOUR_HEIGHT}px`,
                    }}
                  >
                    {visits.map((visit) => {
                      const top =
                        (
                          timeToMinutes(visit.start) -
                          START_HOUR * 60
                        ) / 60 * HOUR_HEIGHT

                      const height =
                        (
                          timeToMinutes(visit.end) -
                          timeToMinutes(visit.start)
                        ) / 60 * HOUR_HEIGHT

                      return (
                        <article
                          key={visit.id}
                          className="calendar-event"
                          style={{
                            top,
                            height: height - 4,
                          }}
                        >
                          <small>
                            {visit.start}–{visit.end}
                          </small>

                          <strong>{visit.customer}</strong>

                          <span>{visit.location}</span>

                          <span className="calendar-event-status">
                            Vahvistettu
                          </span>
                        </article>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
