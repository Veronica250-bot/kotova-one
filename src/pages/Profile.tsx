
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  CheckCircle,
  Clock,
  Mail,
  ShieldCheck,
} from 'lucide-react'

import { useApp } from '../context/useApp'

import {
  DEMO_DATE,
  NEXT_DATE,
  SKILL_LABELS,
} from '../data/mockData'

import type { Employee } from '../types'
import type { ActionResult } from '../context/context'

import '../styles/profile.css'

function AvailabilityForm({
  employee,
}: {
  employee: Employee
}) {
  const { updateAvailability } = useApp()

  const initialAvailability =
    employee.availability.find(
      (item) => item.date === DEMO_DATE,
    )

  const [date, setDate] = useState(DEMO_DATE)

  const [start, setStart] = useState(
    initialAvailability?.start ?? '08:00',
  )

  const [end, setEnd] = useState(
    initialAvailability?.end ?? '14:00',
  )

  const [acceptsExtraVisits, setAcceptsExtraVisits] =
    useState(employee.acceptsExtraVisits)

  const [message, setMessage] =
    useState<ActionResult | null>(null)

  const shift = employee.workShifts.find(
    (item) => item.date === date,
  )

  function changeDate(nextDate: string) {
    setDate(nextDate)
    setMessage(null)

    const availability = employee.availability.find(
      (item) => item.date === nextDate,
    )

    const nextShift = employee.workShifts.find(
      (item) => item.date === nextDate,
    )

    setStart(
      availability?.start ??
      nextShift?.start ??
      '08:00',
    )

    setEnd(
      availability?.end ??
      nextShift?.end ??
      '14:00',
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = updateAvailability(
      { date, start, end },
      acceptsExtraVisits,
    )

    setMessage(result)
  }

  return (
    <form
      className="employee-card profile-form"
      onSubmit={handleSubmit}
    >
      <h2>Oma saatavuus</h2>

      <p className="muted-text">
        Ilmoita, milloin olet käytettävissä
        lisäkäynteihin työvuorosi aikana.
      </p>

      <label className="availability-toggle">
        <span>
          <strong>Vastaanota lisäkäyntejä</strong>
          <small>Koskee kaikkia demon päiviä</small>
        </span>

        <input
          type="checkbox"
          checked={acceptsExtraVisits}
          onChange={(event) =>
            setAcceptsExtraVisits(event.target.checked)
          }
        />
      </label>

      <label className="profile-field">
        Päivämäärä

        <select
          value={date}
          onChange={(event) =>
            changeDate(event.target.value)
          }
        >
          <option value={DEMO_DATE}>
            30.11.2026
          </option>

          <option value={NEXT_DATE}>
            01.12.2026
          </option>
        </select>
      </label>

      <div className="profile-shift-info">
        <Clock size={16} />

        {shift
          ? `Työvuoro: ${shift.start}–${shift.end}`
          : 'Tälle päivälle ei ole työvuoroa.'}
      </div>

      <div className="profile-time-grid">
        <label className="profile-field">
          Alkaa

          <input
            type="time"
            value={start}
            required
            onChange={(event) =>
              setStart(event.target.value)
            }
          />
        </label>

        <label className="profile-field">
          Päättyy

          <input
            type="time"
            value={end}
            required
            onChange={(event) =>
              setEnd(event.target.value)
            }
          />
        </label>
      </div>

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

      <button
        type="submit"
        className="primary-button full-width"
      >
        Tallenna saatavuus
      </button>
    </form>
  )
}

export default function Profile() {
  const { data, currentUser } = useApp()

  const employee = data.employees.find(
    (item) => item.id === currentUser.employeeId,
  )

  if (!employee) {
    return <p>Työntekijää ei löytynyt.</p>
  }

  const todayShift = employee.workShifts.find(
    (item) => item.date === DEMO_DATE,
  )

  return (
    <div className="employee-page">
      <header className="employee-page-heading">
        <h1>Oma profiili</h1>
        <p>Hallitse tietojasi ja saatavuuttasi.</p>
      </header>

      <section className="employee-card profile-card">
        <div className="profile-identity">
          <div className="profile-large-avatar">
            {employee.initials}
          </div>

          <div>
            <h2>{employee.name}</h2>
            <p className="muted-text">Työntekijä</p>
          </div>
        </div>

        <div className="profile-information">
          <p>
            <Mail size={16} />
            {employee.email}
          </p>

          <p>
            <Clock size={16} />
            Työvuoro tänään: {
              todayShift
                ? `${todayShift.start}–${todayShift.end}`
                : 'Ei työvuoroa'
            }
          </p>
        </div>
      </section>

      <AvailabilityForm
        key={employee.id}
        employee={employee}
      />

      <section className="employee-card profile-card">
        <h2>Osaaminen</h2>

        <div className="profile-skills">
          {employee.skills.map((skill) => (
            <div key={skill}>
              <CheckCircle size={17} />
              {SKILL_LABELS[skill]}
            </div>
          ))}
        </div>

        <p className="muted-text">
          Osaamistietoja hallinnoi työnantaja.
        </p>
      </section>

      <section className="employee-card profile-card">
        <h2>Perehdytys ja avaimet</h2>

        <div className="profile-information">
          <p>
            <ShieldCheck size={17} />
            {employee.trainedSites.length}
            {' '}perehdytettyä kohdetta
          </p>

          <p>
            {employee.siteAccess.length}
            {' '}avainkohdetta
          </p>
        </div>
      </section>
    </div>
  )
}
