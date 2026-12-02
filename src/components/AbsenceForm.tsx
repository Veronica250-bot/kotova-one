
import { useState } from 'react'
import type { FormEvent } from 'react'
import { AlertTriangle, CalendarX } from 'lucide-react'

import { useApp } from '../context/useApp'
import {
  DEMO_DATE,
  DEMO_TIME,
  NEXT_DATE,
} from '../data/mockData'

import type { AbsenceType } from '../types'

interface AbsenceFormProps {
  onCancel: () => void
  onSuccess: (message: string) => void
}

type AbsencePeriod = 'today' | 'tomorrow' | 'custom'

export default function AbsenceForm({
  onCancel,
  onSuccess,
}: AbsenceFormProps) {
  const {
    data,
    currentUser,
    reportAbsence,
  } = useApp()

  const [type, setType] =
    useState<AbsenceType>('sickness')

  const [period, setPeriod] =
    useState<AbsencePeriod>('today')

  const [startDate, setStartDate] =
    useState(DEMO_DATE)

  const [endDate, setEndDate] =
    useState(DEMO_DATE)

  const [error, setError] = useState('')

  function changePeriod(value: AbsencePeriod) {
    setPeriod(value)
    setError('')

    if (value === 'today') {
      setStartDate(DEMO_DATE)
      setEndDate(DEMO_DATE)
    }

    if (value === 'tomorrow') {
      setStartDate(NEXT_DATE)
      setEndDate(NEXT_DATE)
    }
  }

  const affectedVisits = data.visits.filter(
    (visit) =>
      visit.assignedEmployeeId === currentUser.employeeId &&
      visit.status === 'booked' &&
      visit.date >= startDate &&
      visit.date <= endDate &&
      (
        visit.date > DEMO_DATE ||
        (
          visit.date === DEMO_DATE &&
          visit.start > DEMO_TIME
        )
      ),
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!currentUser.employeeId) {
      return
    }

    const result = reportAbsence(
      currentUser.employeeId,
      type,
      startDate,
      endDate,
    )

    if (result.success) {
      onSuccess(result.message)
    } else {
      setError(result.message)
    }
  }

  return (
    <form
      className="employee-card absence-form"
      onSubmit={handleSubmit}
    >
      <div className="form-heading">
        <CalendarX size={22} />
        <h2>Ilmoita poissaolosta</h2>
      </div>

      <p className="muted-text">
        Ilmoitus välitetään demon palveluvastaavalle.
        Sinun ei tarvitse ilmoittaa terveystietojasi.
      </p>

      <fieldset>
        <legend>Poissaolon syy</legend>

        <label className="form-option">
          <input
            type="radio"
            name="absence-type"
            checked={type === 'sickness'}
            onChange={() => setType('sickness')}
          />
          Sairauspoissaolo
        </label>

        <label className="form-option">
          <input
            type="radio"
            name="absence-type"
            checked={type === 'other'}
            onChange={() => setType('other')}
          />
          Muu äkillinen poissaolo
        </label>
      </fieldset>

      <fieldset>
        <legend>Poissaolon ajankohta</legend>

        <div className="period-options">
          {[
            { id: 'today', label: 'Tänään' },
            { id: 'tomorrow', label: 'Huomenna' },
            { id: 'custom', label: 'Muu ajankohta' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                period === item.id ? 'active' : ''
              }
              aria-pressed={period === item.id}
              onClick={() =>
                changePeriod(item.id as AbsencePeriod)
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      {period === 'custom' && (
        <div className="form-date-grid">
          <label>
            Alkamispäivä
            <input
              type="date"
              min={DEMO_DATE}
              required
              value={startDate}
              onChange={(event) =>
                setStartDate(event.target.value)
              }
            />
          </label>

          <label>
            Päättymispäivä
            <input
              type="date"
              min={startDate}
              required
              value={endDate}
              onChange={(event) =>
                setEndDate(event.target.value)
              }
            />
          </label>
        </div>
      )}

      <div className="absence-preview">
        <strong>
          <AlertTriangle size={16} />
          Poissaolon vaikutus
        </strong>

        <p>
          {affectedVisits.length} asiakaskäyntiä
          tarvitsee uuden työntekijän.
        </p>

        {affectedVisits.map((visit) => (
          <div
            className="absence-preview-visit"
            key={visit.id}
          >
            <span>{visit.start}–{visit.end}</span>
            <strong>{visit.customer}</strong>
          </div>
        ))}
      </div>

      {error && (
        <div className="dashboard-feedback error" role="alert">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="primary-button full-width"
      >
        Lähetä poissaoloilmoitus
      </button>

      <button
        type="button"
        className="secondary-button full-width"
        onClick={onCancel}
      >
        Peruuta
      </button>
    </form>
  )
}
