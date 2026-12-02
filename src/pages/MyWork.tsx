
import { useState } from 'react'
import {
  CalendarDays,
  Clock,
  MapPin,
  CheckCircle,
  CalendarX,
  ChevronRight,
  Briefcase,
} from 'lucide-react'

import { useApp } from '../context/useApp'
import { DEMO_DATE, NEXT_DATE } from '../data/mockData'
import { checkBookingEligibility } from '../utils/bookingEligibility'

import AbsenceForm from '../components/AbsenceForm'

import '../styles/employee.css'

interface MyWorkProps {
  onOpenVisits: () => void
}

export default function MyWork({
  onOpenVisits,
}: MyWorkProps) {
  const { data, currentUser } = useApp()

  const [showAbsenceForm, setShowAbsenceForm] =
    useState(false)

  const [notice, setNotice] = useState('')

  const employee = data.employees.find(
    (item) => item.id === currentUser.employeeId,
  )

  if (!employee) {
    return <p>Työntekijää ei löytynyt.</p>
  }

  const myVisits = data.visits
    .filter(
      (visit) =>
        visit.assignedEmployeeId === employee.id &&
        visit.status === 'booked',
    )
    .sort((a, b) => a.start.localeCompare(b.start))

  const todayVisits = myVisits.filter(
    (visit) => visit.date === DEMO_DATE,
  )

  const tomorrowVisits = myVisits.filter(
    (visit) => visit.date === NEXT_DATE,
  )

  const totalMinutes = todayVisits.reduce(
    (total, visit) => total + visit.durationMinutes,
    0,
  )

  const suitableVisits = data.visits.filter(
    (visit) =>
      visit.status === 'open' &&
      checkBookingEligibility(
        employee,
        visit,
        data,
      ).eligible,
  )

  const activeAbsence = data.absences.find(
    (absence) =>
      absence.employeeId === employee.id &&
      absence.startDate <= DEMO_DATE &&
      absence.endDate >= DEMO_DATE,
  )

  return (
    <div className="employee-page">

      <header className="employee-page-heading">
        <h1>Hei, {employee.name.split(' ')[0]}!</h1>
        <p>Maanantai 30.11.2026</p>
      </header>

      {notice && (
        <div className="dashboard-feedback success" role="status">
          {notice}
        </div>
      )}

      {activeAbsence && (
        <div className="employee-alert">
          <CalendarX size={20} />
          <div>
            <strong>Poissaolo ilmoitettu</strong>
            <p>
              Poissaolosi näkyy palveluvastaavalle.
            </p>
          </div>
        </div>
      )}

      <div className="employee-stats">
        <article className="employee-card">
          <span>
            <CalendarDays size={16} />
            Päivän käynnit
          </span>
          <strong>{todayVisits.length}</strong>
        </article>

        <article className="employee-card">
          <span>
            <Clock size={16} />
            Työtunnit
          </span>
          <strong>
            {Math.floor(totalMinutes / 60)} h
            {totalMinutes % 60 !== 0 &&
              ` ${totalMinutes % 60} min`}
          </strong>
        </article>
      </div>

      {suitableVisits.length > 0 && (
        <button
          className="open-visits-link"
          onClick={onOpenVisits}
        >
          <Briefcase size={20} />

          <div>
            <strong>
              {suitableVisits.length} sopivaa avointa käyntiä
            </strong>
            <p>Katso tarjolla olevat käynnit</p>
          </div>

          <ChevronRight size={18} />
        </button>
      )}

      <section className="employee-section">
        <h2>Tänään</h2>

        {todayVisits.length === 0 && (
          <div className="employee-card employee-empty">
            <CalendarDays size={28} />
            <p>Ei asiakaskäyntejä tänään.</p>
          </div>
        )}

        {todayVisits.map((visit) => (
          <article
            className="employee-card visit-card"
            key={visit.id}
          >
            <div className="visit-card-top">
              <strong className="visit-time">
                {visit.start}–{visit.end}
              </strong>

              <span className="status-tag booked">
                <CheckCircle size={12} />
                Vahvistettu
              </span>
            </div>

            <h3>{visit.customer}</h3>

            <p className="visit-location">
              <MapPin size={14} />
              {visit.location}
            </p>

            <p className="visit-note">
              {visit.notes}
            </p>
          </article>
        ))}
      </section>

      {tomorrowVisits.length > 0 && (
        <section className="employee-section">
          <h2>Huomenna</h2>

          {tomorrowVisits.map((visit) => (
            <article
              className="employee-card visit-card"
              key={visit.id}
            >
              <strong className="visit-time">
                {visit.start}–{visit.end}
              </strong>

              <h3>{visit.customer}</h3>

              <p className="visit-location">
                <MapPin size={14} />
                {visit.location}
              </p>

              <span className="status-tag booked">
                Vahvistettu
              </span>
            </article>
          ))}
        </section>
      )}

      {!activeAbsence && (
        <button
          className="absence-button"
          onClick={() =>
            setShowAbsenceForm(!showAbsenceForm)
          }
          aria-expanded={showAbsenceForm}
        >
          <CalendarX size={18} />

          {showAbsenceForm
            ? 'Sulje poissaoloilmoitus'
            : 'Ilmoita poissaolosta'}
        </button>
      )}

      {showAbsenceForm && !activeAbsence && (
        <AbsenceForm
          onCancel={() => setShowAbsenceForm(false)}
          onSuccess={(message) => {
            setNotice(message)
            setShowAbsenceForm(false)
          }}
        />
      )}
    </div>
  )
}
