import React from 'react'
import { Outlet } from 'react-router'
import { Navbar } from './components'
import CalendarWithAdvanceSelectionDemo from './components/shadcn-studio/calendar/calendar-21'
// import { Navbar } from './components'

export default function App() {
  return (
    <div className='w-9/10 mx-auto'>
      <Navbar />
      {/* <CalendarWithAdvanceSelectionDemo /> */}
      <Outlet />
    </div>
  )
}
