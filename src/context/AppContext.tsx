
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { AppContext } from './context'
import type { ActionResult } from './context'

import type {
  AppData,
  Absence,
  AbsenceType,
  Availability,
} from '../types'

import {
  createInitialData,
  demoUsers,
  DEMO_DATE,
  DEMO_TIME,
} from '../data/mockData'

import {
  checkBookingEligibility,
  isWithinTimeRange,
  timeToMinutes,
} from '../utils/bookingEligibility'

// LocalStorage configuration

const STORAGE_KEY = 'kotova-one-data-v1'

interface AppProviderProps {
  children: ReactNode
}

// Load previously saved demo data

function loadSavedData(): AppData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)

      if (
        Array.isArray(parsed.employees) &&
        Array.isArray(parsed.visits) &&
        Array.isArray(parsed.absences)
      ) {
        return parsed as AppData
      }
    }
  } catch {
    // Restore initial data if loading fails
  }

  return createInitialData()
}

function success(message: string): ActionResult {
  return {
    success: true,
    message,
  }
}

function failure(message: string): ActionResult {
  return {
    success: false,
    message,
  }
}

export default function AppProvider({
  children,
}: AppProviderProps) {

  // 1. Shared application state

  const [data, setData] =
    useState<AppData>(loadSavedData)

  const [currentUser, setCurrentUser] =
    useState(demoUsers[0])

  // 2. Save data automatically

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data),
      )
    } catch (error) {
      console.warn('Demo data could not be saved', error)
    }
  }, [data])

  // 3. Switch demo user

  function switchUser(userId: string) {
    const user = demoUsers.find(
      (item) => item.id === userId,
    )

    if (user) {
      setCurrentUser(user)
    }
  }

  // 4. Report an absence

  function reportAbsence(
    employeeId: string,
    type: AbsenceType,
    startDate: string,
    endDate: string,
  ): ActionResult {

    if (
      currentUser.role !== 'employee' ||
      currentUser.employeeId !== employeeId
    ) {
      return failure(
        'Voit ilmoittaa vain oman poissaolosi.',
      )
    }

    if (
      !startDate ||
      !endDate ||
      startDate < DEMO_DATE ||
      endDate < startDate
    ) {
      return failure(
        'Tarkista poissaolon päivämäärät.',
      )
    }

    const employee = data.employees.find(
      (item) => item.id === employeeId,
    )

    if (!employee) {
      return failure('Työntekijää ei löytynyt.')
    }

    const overlappingAbsence = data.absences.some(
      (absence) =>
        absence.employeeId === employeeId &&
        absence.startDate <= endDate &&
        absence.endDate >= startDate,
    )

    if (overlappingAbsence) {
      return failure(
        'Ajanjaksolle on jo ilmoitettu poissaolo.',
      )
    }

    const affectedVisits = data.visits.filter(
      (visit) =>
        visit.assignedEmployeeId === employeeId &&
        visit.status === 'booked' &&
        visit.date >= startDate &&
        visit.date <= endDate &&
        (
          visit.date > DEMO_DATE ||
          (
            visit.date === DEMO_DATE &&
            timeToMinutes(visit.start) >
              timeToMinutes(DEMO_TIME)
          )
        ),
    )

    const affectedVisitIds = affectedVisits.map(
      (visit) => visit.id,
    )

    const newAbsence: Absence = {
      id: crypto.randomUUID(),
      employeeId,
      type,
      startDate,
      endDate,
      affectedVisitIds,
      reportedAt: new Date().toISOString(),
    }

    setData((previous) => ({
      ...previous,

      absences: [
        ...previous.absences,
        newAbsence,
      ],

      employees: previous.employees.map(
        (item) =>
          item.id === employeeId &&
          type === 'sickness' &&
          startDate <= DEMO_DATE &&
          endDate >= DEMO_DATE
            ? {
                ...item,
                status: 'sick',
              }
            : item,
      ),

      visits: previous.visits.map(
        (visit) =>
          affectedVisitIds.includes(visit.id)
            ? {
                ...visit,
                assignedEmployeeId: null,
                status: 'unpublished',
              }
            : visit,
      ),
    }))

    return success(
      `Poissaolo ilmoitettu. ${
        affectedVisits.length
      } käyntiä vapautui.`,
    )
  }

  // 5. Publish a single visit

  function publishVisit(
    visitId: string,
  ): ActionResult {

    return publishAllVisits([visitId])
  }

  // 6. Publish multiple visits

  function publishAllVisits(
    visitIds: string[],
  ): ActionResult {

    if (currentUser.role !== 'manager') {
      return failure(
        'Vain palveluvastaava voi julkaista käyntejä.',
      )
    }

    const publishableVisits = data.visits.filter(
      (visit) =>
        visitIds.includes(visit.id) &&
        visit.status === 'unpublished' &&
        visit.assignedEmployeeId === null &&
        (
          visit.date > DEMO_DATE ||
          (
            visit.date === DEMO_DATE &&
            timeToMinutes(visit.start) >
              timeToMinutes(DEMO_TIME)
          )
        ),
    )

    if (publishableVisits.length === 0) {
      return failure(
        'Julkaistavia käyntejä ei löytynyt.',
      )
    }

    const publishableIds = publishableVisits.map(
      (visit) => visit.id,
    )

    setData((previous) => ({
      ...previous,

      visits: previous.visits.map(
        (visit) =>
          publishableIds.includes(visit.id) &&
          visit.status === 'unpublished'
            ? {
                ...visit,
                status: 'open',
              }
            : visit,
      ),
    }))

    return success(
      `${publishableVisits.length} käyntiä julkaistu.`,
    )
  }

  // 7. Cancel a publication

  function unpublishVisit(
    visitId: string,
  ): ActionResult {

    if (currentUser.role !== 'manager') {
      return failure(
        'Toiminto on vain palveluvastaavalle.',
      )
    }

    const visit = data.visits.find(
      (item) => item.id === visitId,
    )

    if (
      !visit ||
      visit.status !== 'open' ||
      visit.assignedEmployeeId !== null
    ) {
      return failure(
        'Varausta tai julkaisua ei voi peruuttaa.',
      )
    }

    setData((previous) => ({
      ...previous,

      visits: previous.visits.map(
        (item) =>
          item.id === visitId &&
          item.status === 'open' &&
          item.assignedEmployeeId === null
            ? {
                ...item,
                status: 'unpublished',
              }
            : item,
      ),
    }))

    return success('Käynnin julkaisu peruutettu.')
  }

  // 8. Book a customer visit

  function bookVisit(
    visitId: string,
  ): ActionResult {

    if (
      currentUser.role !== 'employee' ||
      !currentUser.employeeId
    ) {
      return failure(
        'Vain työntekijä voi varata käyntejä.',
      )
    }

    const employeeId = currentUser.employeeId

    const employee = data.employees.find(
      (item) => item.id === employeeId,
    )

    const visit = data.visits.find(
      (item) => item.id === visitId,
    )

    if (!employee || !visit) {
      return failure(
        'Työntekijää tai käyntiä ei löytynyt.',
      )
    }

    const eligibility =
      checkBookingEligibility(
        employee,
        visit,
        data,
      )

    if (!eligibility.eligible) {
      return failure(
        eligibility.reasons.join(' '),
      )
    }

    setData((previous) => {
      const latestEmployee =
        previous.employees.find(
          (item) => item.id === employeeId,
        )

      const latestVisit = previous.visits.find(
        (item) => item.id === visitId,
      )

      if (!latestEmployee || !latestVisit) {
        return previous
      }

      const latestEligibility =
        checkBookingEligibility(
          latestEmployee,
          latestVisit,
          previous,
        )

      if (!latestEligibility.eligible) {
        return previous
      }

      return {
        ...previous,

        visits: previous.visits.map(
          (item) =>
            item.id === visitId
              ? {
                  ...item,
                  status: 'booked',
                  assignedEmployeeId: employeeId,
                }
              : item,
        ),
      }
    })

    return success('Käynti varattu onnistuneesti.')
  }

  // 9. Update employee availability

  function updateAvailability(
    availability: Availability,
    acceptsExtraVisits: boolean,
  ): ActionResult {

    if (
      currentUser.role !== 'employee' ||
      !currentUser.employeeId
    ) {
      return failure(
        'Vain työntekijä voi muuttaa saatavuuttaan.',
      )
    }

    const employee = data.employees.find(
      (item) =>
        item.id === currentUser.employeeId,
    )

    if (!employee) {
      return failure('Työntekijää ei löytynyt.')
    }

    if (
      !availability.date ||
      availability.date < DEMO_DATE ||
      !availability.start ||
      !availability.end ||
      timeToMinutes(availability.start) >=
        timeToMinutes(availability.end)
    ) {
      return failure(
        'Tarkista saatavuuden päivämäärä ja kellonajat.',
      )
    }

    const fitsWorkShift =
      employee.workShifts.some(
        (shift) =>
          shift.date === availability.date &&
          isWithinTimeRange(
            availability,
            shift,
          ),
      )

    if (acceptsExtraVisits && !fitsWorkShift) {
      return failure(
        'Saatavuuden tulee olla työvuoron sisällä.',
      )
    }

    setData((previous) => ({
      ...previous,

      employees: previous.employees.map(
        (item) =>
          item.id === employee.id
            ? {
                ...item,

                acceptsExtraVisits,

                availability: [
                  ...item.availability.filter(
                    (range) =>
                      range.date !== availability.date,
                  ),
                  availability,
                ],
              }
            : item,
      ),
    }))

    return success('Saatavuus tallennettu.')
  }

  // 10. Reset the demo

  function resetDemo() {
    setData(createInitialData())
    setCurrentUser(demoUsers[0])
  }

  // Provide shared data and functions

  return (
    <AppContext.Provider
      value={{
        data,
        currentUser,
        users: demoUsers,
        switchUser,
        reportAbsence,
        publishVisit,
        publishAllVisits,
        unpublishVisit,
        bookVisit,
        updateAvailability,
        resetDemo,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
