
// KOTOVA ONE – Shared Data Models

export type UserRole = 'manager' | 'employee'

export type Skill =
  | 'home-cleaning'
  | 'key-access'
  | 'allergy-cleaning'
  | 'window-cleaning'

export type EmployeeStatus =
  | 'working'
  | 'available'
  | 'sick'
  | 'vacation'
  | 'day-off'

export type VisitStatus =
  | 'unpublished'
  | 'open'
  | 'booked'

export type AbsenceType =
  | 'sickness'
  | 'other'

export interface TimeRange {
  start: string
  end: string
}

export interface Availability extends TimeRange {
  date: string
}

export interface Employee {
  id: string
  name: string
  initials: string
  email: string
  status: EmployeeStatus
  skills: Skill[]
  siteAccess: string[]
  trainedSites: string[]
  workShifts: Availability[]
  availability: Availability[]
  acceptsExtraVisits: boolean
}

export interface Visit extends TimeRange {
  id: string
  customer: string
  location: string
  date: string
  durationMinutes: number
  requiredSkills: Skill[]
  requiresKey: boolean
  requiresOrientation: boolean
  originalEmployeeId: string
  assignedEmployeeId: string | null
  status: VisitStatus
  notes: string
}

export interface Absence {
  id: string
  employeeId: string
  type: AbsenceType
  startDate: string
  endDate: string
  affectedVisitIds: string[]
  reportedAt: string
}

export interface DemoUser {
  id: string
  name: string
  role: UserRole
  employeeId?: string
}

export interface BookingEligibility {
  eligible: boolean
  reasons: string[]
}

export interface AppData {
  employees: Employee[]
  visits: Visit[]
  absences: Absence[]
}
