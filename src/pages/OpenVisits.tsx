
import { useState } from 'react'
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronDown,
} from 'lucide-react'

import { useApp } from '../context/useApp'
import { SKILL_LABELS } from '../data/mockData'
import { checkBookingEligibility } from '../utils/bookingEligibility'

import type { ActionResult } from '../context/context'

import '../styles/employee.css'

type VisitFilter = 'all' | 'suitable'

export default function OpenVisits() {
  const {
    data,
    currentUser,
    bookVisit,
  } = useApp()

  const [filter, setFilter] =
    useState<VisitFilter>('all')

  const [expandedId, setExpandedId] =
    useState<string | null>(null)

  const [message, setMessage] =
    useState<ActionResult | null>(null)

  const employee = data.employees.find(
    (item) => item.id === currentUser.employeeId,
  )

  if (!employee) {
    return <p>Työntekijää ei löytynyt.</p>
  }

  const openVisits = data.visits
    .filter((visit) => visit.status === 'open')
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        a.start.localeCompare(b.start),
    )
    .map((visit) => ({
      visit,
      eligibility: checkBookingEligibility(
        employee,
        visit,
        data,
      ),
    }))

  const suitableCount = openVisits.filter(
    (item) => item.eligibility.eligible,
  ).length

  const visibleVisits = openVisits.filter(
    (item) =>
      filter === 'all' ||
      item.eligibility.eligible,
  )

  function handleBooking(visitId: string) {
    const confirmed = window.confirm(
      'Haluatko varata tämän asiakaskäynnin?',
    )

    if (!confirmed) {
      return
    }

    const result = bookVisit(visitId)

    setMessage(result)

    if (result.success) {
      setExpandedId(null)
    }
  }

  return (
    <div className="employee-page">

      <header className="employee-page-heading">
        <h1>Avoimet käynnit</h1>
        <p>Löydä työaikaasi ja osaamiseesi sopivia käyntejä.</p>
      </header>

      <div className="employee-card open-summary">
        <Briefcase size={24} />

        <div>
          <h3>
            {suitableCount} sinulle sopivaa käyntiä
          </h3>

          <p>
            {openVisits.length} avointa käyntiä yhteensä
          </p>
        </div>
      </div>

      <div className="visit-filters employee-filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          aria-pressed={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          Kaikki ({openVisits.length})
        </button>

        <button
          className={filter === 'suitable' ? 'active' : ''}
          aria-pressed={filter === 'suitable'}
          onClick={() => setFilter('suitable')}
        >
          Minulle sopivat ({suitableCount})
        </button>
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

      {visibleVisits.length === 0 && (
        <div className="employee-card employee-empty">
          <Briefcase size={32} />
          <h3>Ei avoimia käyntejä</h3>
          <p>
            Uudet julkaistut käynnit näkyvät täällä.
          </p>
        </div>
      )}

      {visibleVisits.map(({ visit, eligibility }) => (
        <article
          key={visit.id}
          className={`employee-card visit-card ${
            !eligibility.eligible
              ? 'unavailable-visit'
              : ''
          }`}
        >
          <div className="visit-card-top">
            <strong className="visit-time">
              {visit.start}–{visit.end}
            </strong>

            <span
              className={`status-tag ${
                eligibility.eligible
                  ? 'booked'
                  : 'urgent'
              }`}
            >
              {eligibility.eligible
                ? <CheckCircle size={12} />
                : <AlertCircle size={12} />}

              {eligibility.eligible
                ? 'Sopii sinulle'
                : 'Ei sovellu'}
            </span>
          </div>

          <h2>{visit.customer}</h2>

          <p className="visit-location">
            <MapPin size={15} />
            {visit.location}
          </p>

          <p className="visit-location">
            <Clock size={15} />

            {Math.floor(visit.durationMinutes / 60)} h
            {visit.durationMinutes % 60 !== 0 &&
              ` ${visit.durationMinutes % 60} min`}
          </p>

          <p className="muted-text">
            {visit.date.split('-').reverse().join('.')}
          </p>

          <div className="skill-tags">
            {visit.requiredSkills.map((skill) => (
              <span key={skill}>
                {SKILL_LABELS[skill]}
              </span>
            ))}
          </div>

          {!eligibility.eligible && (
            <div className="booking-warning">
              <strong>
                <AlertCircle size={16} />
                Varaus estetty
              </strong>

              {eligibility.reasons.map((reason) => (
                <p key={reason}>{reason}</p>
              ))}
            </div>
          )}

          <button
            className="visit-details-button"
            aria-expanded={expandedId === visit.id}
            onClick={() =>
              setExpandedId(
                expandedId === visit.id
                  ? null
                  : visit.id,
              )
            }
          >
            Käynnin tiedot
            <ChevronDown size={16} />
          </button>

          {expandedId === visit.id && (
            <div className="visit-details-content">
              <p>{visit.notes}</p>

              <p>
                Avaimet: {
                  visit.requiresKey
                    ? 'Vaaditaan'
                    : 'Ei vaadita'
                }
              </p>

              <p>
                Perehdytys: {
                  visit.requiresOrientation
                    ? 'Vaaditaan'
                    : 'Ei vaadita'
                }
              </p>
            </div>
          )}

          <button
            className="primary-button full-width"
            disabled={!eligibility.eligible}
            onClick={() => handleBooking(visit.id)}
          >
            {eligibility.eligible
              ? 'Varaa käynti'
              : 'Käyntiä ei voi varata'}
          </button>
        </article>
      ))}
    </div>
  )
}
