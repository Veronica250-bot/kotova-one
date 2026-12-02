
import { useState } from 'react'

import { useApp } from './context/useApp'

import ManagerLayout from './layouts/ManagerLayout'
import type { ManagerPage } from './layouts/ManagerLayout'

import EmployeeLayout from './layouts/EmployeeLayout'
import type { EmployeePage } from './layouts/EmployeeLayout'

// Manager pages

import Dashboard from './pages/Dashboard'
import Calendar from './pages/Calendar'
import Employees from './pages/Employees'

// Employee pages

import MyWork from './pages/MyWork'
import OpenVisits from './pages/OpenVisits'
import Profile from './pages/Profile'

function App() {
  const { currentUser } = useApp()

  const [managerPage, setManagerPage] =
    useState<ManagerPage>('dashboard')

  const [employeePage, setEmployeePage] =
    useState<EmployeePage>('my-work')

  // Employee interface

  if (currentUser.role === 'employee') {
    return (
      <EmployeeLayout
        key={currentUser.id}
        activePage={employeePage}
        onNavigate={setEmployeePage}
      >
        {employeePage === 'my-work' && (
          <MyWork
            onOpenVisits={() =>
              setEmployeePage('open-visits')
            }
          />
        )}

        {employeePage === 'open-visits' && (
          <OpenVisits />
        )}

        {employeePage === 'profile' && (
          <Profile />
        )}
      </EmployeeLayout>
    )
  }

  // Manager interface

  return (
    <ManagerLayout
      activePage={managerPage}
      onNavigate={setManagerPage}
    >
      {managerPage === 'dashboard' && (
        <Dashboard />
      )}

      {managerPage === 'calendar' && (
        <Calendar />
      )}

      {managerPage === 'employees' && (
        <Employees />
      )}
    </ManagerLayout>
  )
}

export default App
