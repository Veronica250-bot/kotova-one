
// KOTOVA ONE – Fictional Demo Data

import type {
  AppData,
  Employee,
  Visit,
  DemoUser,
  Skill,
} from '../types'

export const DEMO_DATE = '2026-11-30'
export const DEMO_TIME = '07:30'
export const NEXT_DATE = '2026-12-01'

// Skill labels used in the Finnish interface

export const SKILL_LABELS: Record<Skill, string> = {
  'home-cleaning': 'Kotisiivous',
  'key-access': 'Avainkohteet',
  'allergy-cleaning': 'Allergiakohteet',
  'window-cleaning': 'Ikkunanpesu',
}

// Demo users

export const demoUsers: DemoUser[] = [
  {
    id: 'manager-01',
    name: 'Sari Nieminen',
    role: 'manager',
  },
  {
    id: 'employee-01',
    name: 'Anna Virtanen',
    role: 'employee',
    employeeId: 'emp-001',
  },
  {
    id: 'employee-02',
    name: 'Tiina Rantanen',
    role: 'employee',
    employeeId: 'emp-002',
  },
]

// Employees

const employees: Employee[] = [
  {
    id: 'emp-001',
    name: 'Anna Virtanen',
    initials: 'AV',
    email: 'anna.virtanen@example.com',
    status: 'working',
    skills: [
      'home-cleaning',
      'key-access',
      'allergy-cleaning',
    ],
    siteAccess: ['visit-001', 'visit-003'],
    trainedSites: [
      'visit-001',
      'visit-002',
      'visit-003',
    ],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '17:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '17:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-002',
    name: 'Tiina Rantanen',
    initials: 'TR',
    email: 'tiina.rantanen@example.com',
    status: 'available',
    skills: [
      'home-cleaning',
      'key-access',
      'allergy-cleaning',
      'window-cleaning',
    ],
    siteAccess: ['visit-001', 'visit-003'],
    trainedSites: [
      'visit-001',
      'visit-002',
      'visit-003',
      'visit-007',
    ],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '14:00',
      },
      {
        date: NEXT_DATE,
        start: '08:00',
        end: '14:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '13:30',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-003',
    name: 'Maria Laine',
    initials: 'ML',
    email: 'maria.laine@example.com',
    status: 'working',
    skills: [
      'home-cleaning',
      'key-access',
    ],
    siteAccess: ['visit-004'],
    trainedSites: ['visit-004'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-004',
    name: 'Mikko Koskinen',
    initials: 'MK',
    email: 'mikko.koskinen@example.com',
    status: 'working',
    skills: [
      'home-cleaning',
      'window-cleaning',
    ],
    siteAccess: [],
    trainedSites: ['visit-005'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-005',
    name: 'Laura Salonen',
    initials: 'LS',
    email: 'laura.salonen@example.com',
    status: 'working',
    skills: [
      'home-cleaning',
      'allergy-cleaning',
    ],
    siteAccess: [],
    trainedSites: ['visit-006'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '09:00',
        end: '17:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '09:00',
        end: '17:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-006',
    name: 'Emilia Mäkinen',
    initials: 'EM',
    email: 'emilia.makinen@example.com',
    status: 'working',
    skills: [
      'home-cleaning',
      'key-access',
    ],
    siteAccess: ['visit-008'],
    trainedSites: ['visit-008'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '08:00',
        end: '16:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-007',
    name: 'Joonas Heikkinen',
    initials: 'JH',
    email: 'joonas.heikkinen@example.com',
    status: 'working',
    skills: ['home-cleaning'],
    siteAccess: [],
    trainedSites: ['visit-009'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '09:00',
        end: '17:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '09:00',
        end: '17:00',
      },
    ],
    acceptsExtraVisits: false,
  },
  {
    id: 'emp-008',
    name: 'Katriina Niskanen',
    initials: 'KN',
    email: 'katriina.niskanen@example.com',
    status: 'available',
    skills: [
      'home-cleaning',
      'allergy-cleaning',
    ],
    siteAccess: [],
    trainedSites: ['visit-002'],
    workShifts: [
      {
        date: DEMO_DATE,
        start: '10:00',
        end: '16:00',
      },
    ],
    availability: [
      {
        date: DEMO_DATE,
        start: '10:00',
        end: '16:00',
      },
    ],
    acceptsExtraVisits: true,
  },
  {
    id: 'emp-009',
    name: 'Olli Korhonen',
    initials: 'OK',
    email: 'olli.korhonen@example.com',
    status: 'vacation',
    skills: [
      'home-cleaning',
      'key-access',
    ],
    siteAccess: [],
    trainedSites: [],
    workShifts: [],
    availability: [],
    acceptsExtraVisits: false,
  },
  {
    id: 'emp-010',
    name: 'Sami Järvinen',
    initials: 'SJ',
    email: 'sami.jarvinen@example.com',
    status: 'day-off',
    skills: [
      'home-cleaning',
      'window-cleaning',
    ],
    siteAccess: [],
    trainedSites: [],
    workShifts: [],
    availability: [],
    acceptsExtraVisits: false,
  },
]

// Customer visits

const visits: Visit[] = [
  {
    id: 'visit-001',
    customer: 'Koti 001',
    location: 'Käpylä',
    date: DEMO_DATE,
    start: '08:00',
    end: '10:00',
    durationMinutes: 120,
    requiredSkills: ['home-cleaning', 'key-access'],
    requiresKey: true,
    requiresOrientation: true,
    originalEmployeeId: 'emp-001',
    assignedEmployeeId: 'emp-001',
    status: 'booked',
    notes: 'Säännöllinen kotisiivous. Avainkohde.',
  },
  {
    id: 'visit-002',
    customer: 'Koti 002',
    location: 'Oulunkylä',
    date: DEMO_DATE,
    start: '10:30',
    end: '13:00',
    durationMinutes: 150,
    requiredSkills: [
      'home-cleaning',
      'allergy-cleaning',
    ],
    requiresKey: false,
    requiresOrientation: true,
    originalEmployeeId: 'emp-001',
    assignedEmployeeId: 'emp-001',
    status: 'booked',
    notes: 'Käytä hajusteettomia siivousaineita.',
  },
  {
    id: 'visit-003',
    customer: 'Koti 003',
    location: 'Pakila',
    date: DEMO_DATE,
    start: '14:00',
    end: '16:30',
    durationMinutes: 150,
    requiredSkills: [
      'home-cleaning',
      'key-access',
    ],
    requiresKey: true,
    requiresOrientation: true,
    originalEmployeeId: 'emp-001',
    assignedEmployeeId: 'emp-001',
    status: 'booked',
    notes: 'Kotisiivous. Kohdekohtainen perehdytys.',
  },
  {
    id: 'visit-004',
    customer: 'Koti 014',
    location: 'Töölö',
    date: DEMO_DATE,
    start: '08:00',
    end: '10:30',
    durationMinutes: 150,
    requiredSkills: ['home-cleaning', 'key-access'],
    requiresKey: true,
    requiresOrientation: true,
    originalEmployeeId: 'emp-003',
    assignedEmployeeId: 'emp-003',
    status: 'booked',
    notes: 'Säännöllinen kotisiivous.',
  },
  {
    id: 'visit-005',
    customer: 'Koti 008',
    location: 'Kallio',
    date: DEMO_DATE,
    start: '09:00',
    end: '11:00',
    durationMinutes: 120,
    requiredSkills: ['home-cleaning'],
    requiresKey: false,
    requiresOrientation: false,
    originalEmployeeId: 'emp-004',
    assignedEmployeeId: 'emp-004',
    status: 'booked',
    notes: 'Ylläpitosiivous.',
  },
  {
    id: 'visit-006',
    customer: 'Koti 012',
    location: 'Pasila',
    date: DEMO_DATE,
    start: '10:00',
    end: '12:00',
    durationMinutes: 120,
    requiredSkills: ['home-cleaning'],
    requiresKey: false,
    requiresOrientation: false,
    originalEmployeeId: 'emp-005',
    assignedEmployeeId: 'emp-005',
    status: 'booked',
    notes: 'Säännöllinen kotisiivous.',
  },
  {
    id: 'visit-007',
    customer: 'Koti 007',
    location: 'Kallio',
    date: NEXT_DATE,
    start: '08:30',
    end: '11:00',
    durationMinutes: 150,
    requiredSkills: ['home-cleaning'],
    requiresKey: false,
    requiresOrientation: false,
    originalEmployeeId: 'emp-002',
    assignedEmployeeId: 'emp-002',
    status: 'booked',
    notes: 'Seuraavan päivän kotisiivous.',
  },
  {
    id: 'visit-008',
    customer: 'Koti 015',
    location: 'Haaga',
    date: DEMO_DATE,
    start: '11:30',
    end: '13:30',
    durationMinutes: 120,
    requiredSkills: ['home-cleaning', 'key-access'],
    requiresKey: true,
    requiresOrientation: true,
    originalEmployeeId: 'emp-006',
    assignedEmployeeId: 'emp-006',
    status: 'booked',
    notes: 'Säännöllinen kotisiivous.',
  },
  {
    id: 'visit-009',
    customer: 'Koti 019',
    location: 'Malmi',
    date: DEMO_DATE,
    start: '13:00',
    end: '15:00',
    durationMinutes: 120,
    requiredSkills: ['home-cleaning'],
    requiresKey: false,
    requiresOrientation: false,
    originalEmployeeId: 'emp-007',
    assignedEmployeeId: 'emp-007',
    status: 'booked',
    notes: 'Ylläpitosiivous.',
  },
]

// Initial application state

export const initialData: AppData = {
  employees,
  visits,
  absences: [],
}

// Creates a fresh copy for demo reset

export function createInitialData(): AppData {
  return structuredClone(initialData)
}
