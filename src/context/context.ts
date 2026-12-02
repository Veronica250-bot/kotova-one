
import { createContext } from 'react'

import type {
  AppData,
  DemoUser,
  AbsenceType,
  Availability,
} from '../types'

export interface ActionResult {
  success: boolean
  message: string
}

export interface AppContextValue {
  data: AppData
  currentUser: DemoUser
  users: DemoUser[]

  switchUser: (userId: string) => void

  reportAbsence: (
    employeeId: string,
    type: AbsenceType,
    startDate: string,
    endDate: string,
  ) => ActionResult

  publishVisit: (
    visitId: string,
  ) => ActionResult

  publishAllVisits: (
    visitIds: string[],
  ) => ActionResult

  unpublishVisit: (
    visitId: string,
  ) => ActionResult

  bookVisit: (
    visitId: string,
  ) => ActionResult

  updateAvailability: (
    availability: Availability,
    acceptsExtraVisits: boolean,
  ) => ActionResult

  resetDemo: () => void
}

export const AppContext =
  createContext<AppContextValue | null>(null)
