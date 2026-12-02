
// KOTOVA ONE – Booking Eligibility

import type {
  AppData,
  Employee,
  Visit,
  BookingEligibility,
  TimeRange,
} from '../types'

import {
  SKILL_LABELS,
  DEMO_DATE,
  DEMO_TIME,
} from '../data/mockData'

// Minimum travel time between different locations
export const TRAVEL_BUFFER_MINUTES = 30

// Converts HH:mm into minutes

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)

  return hours * 60 + minutes
}

// Checks whether a visit fits inside a time range

export function isWithinTimeRange(
  visit: TimeRange,
  range: TimeRange,
): boolean {
  return (
    timeToMinutes(visit.start) >=
      timeToMinutes(range.start) &&
    timeToMinutes(visit.end) <=
      timeToMinutes(range.end)
  )
}

// Checks whether two time ranges overlap

export function hasOverlap(
  first: TimeRange,
  second: TimeRange,
): boolean {
  return (
    timeToMinutes(first.start) <
      timeToMinutes(second.end) &&
    timeToMinutes(second.start) <
      timeToMinutes(first.end)
  )
}

// Checks whether there is enough travel time

export function hasEnoughTravelTime(
  first: Visit,
  second: Visit,
): boolean {
  if (first.date !== second.date) {
    return true
  }

  if (hasOverlap(first, second)) {
    return false
  }

  if (first.location === second.location) {
    return true
  }

  const gap = Math.max(
    timeToMinutes(second.start) -
      timeToMinutes(first.end),

    timeToMinutes(first.start) -
      timeToMinutes(second.end),
  )

  return gap >= TRAVEL_BUFFER_MINUTES
}

// Checks employee suitability for a customer visit

export function checkBookingEligibility(
  employee: Employee,
  visit: Visit,
  data: AppData,
  requireOpen = true,
): BookingEligibility {
  const reasons: string[] = []

  // 1. Visit status

  if (
    requireOpen &&
    visit.status !== 'open'
  ) {
    reasons.push('Käynti ei ole enää avoinna.')
  }

  // 2. Visit start time

  if (
    visit.date < DEMO_DATE ||
    (
      visit.date === DEMO_DATE &&
      timeToMinutes(visit.start) <=
        timeToMinutes(DEMO_TIME)
    )
  ) {
    reasons.push('Käynti on jo alkanut.')
  }

  // 3. Employee absence

  const hasAbsence = data.absences.some(
    (absence) =>
      absence.employeeId === employee.id &&
      visit.date >= absence.startDate &&
      visit.date <= absence.endDate,
  )

  if (
    hasAbsence ||
    employee.status === 'vacation' ||
    (
      employee.status === 'sick' &&
      visit.date === DEMO_DATE
    )
  ) {
    reasons.push('Työntekijä on poissa tai lomalla.')
  }

  // 4. Willingness to accept extra visits

  if (!employee.acceptsExtraVisits) {
    reasons.push(
      'Työntekijä ei vastaanota lisäkäyntejä.',
    )
  }

  // 5. Working hours

  const fitsWorkShift = employee.workShifts.some(
    (shift) =>
      shift.date === visit.date &&
      isWithinTimeRange(visit, shift),
  )

  if (!fitsWorkShift) {
    reasons.push(
      'Käynti ei mahdu työntekijän työaikaan.',
    )
  }

  // 6. Availability

  const fitsAvailability =
    employee.availability.some(
      (availability) =>
        availability.date === visit.date &&
        isWithinTimeRange(visit, availability),
    )

  if (!fitsAvailability) {
    reasons.push(
      'Käynti ei mahdu ilmoitettuun saatavuuteen.',
    )
  }

  // 7. Required skills

  const missingSkills =
    visit.requiredSkills.filter(
      (skill) => !employee.skills.includes(skill),
    )

  if (missingSkills.length > 0) {
    reasons.push(
      `Puuttuva osaaminen: ${
        missingSkills
          .map((skill) => SKILL_LABELS[skill])
          .join(', ')
      }.`,
    )
  }

  // 8. Site access

  if (
    visit.requiresKey &&
    !employee.siteAccess.includes(visit.id)
  ) {
    reasons.push(
      'Kohteen avaimet eivät ole käytettävissä.',
    )
  }

  // 9. Site-specific orientation

  if (
    visit.requiresOrientation &&
    !employee.trainedSites.includes(visit.id)
  ) {
    reasons.push(
      'Kohdekohtainen perehdytys puuttuu.',
    )
  }

  // 10. Existing customer visits

  const existingVisits = data.visits.filter(
    (existingVisit) =>
      existingVisit.id !== visit.id &&
      existingVisit.assignedEmployeeId === employee.id &&
      existingVisit.date === visit.date &&
      existingVisit.status === 'booked',
  )

  for (const existingVisit of existingVisits) {
    if (hasOverlap(visit, existingVisit)) {
      reasons.push(
        `Päällekkäinen käynti: ${existingVisit.customer}.`,
      )
    } else if (
      !hasEnoughTravelTime(visit, existingVisit)
    ) {
      reasons.push(
        `Riittämätön siirtymäaika: ${existingVisit.customer}.`,
      )
    }
  }

  return {
    eligible: reasons.length === 0,
    reasons,
  }
}

// Finds suitable employees for a customer visit

export function getSuitableEmployees(
  visit: Visit,
  data: AppData,
): Employee[] {
  return data.employees.filter(
    (employee) =>
      checkBookingEligibility(
        employee,
        visit,
        data,
        false,
      ).eligible,
  )
}
