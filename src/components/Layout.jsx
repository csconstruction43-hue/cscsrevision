import React from 'react'
import { Outlet } from 'react-router-dom'
import { useActivityPing } from '../lib/useActivityPing'

const Layout = () => {
  // Quietly tells the backend "this signed-in user is here" every ~20s so
  // the admin panel's online status / last-active / current-page analytics
  // actually has data to show. (This was written in lib/useActivityPing.js
  // but never called from anywhere — the admin dashboard was always
  // showing everyone as offline because of that.)
  useActivityPing()

  return (
    <>
      {/* Header */}
      {/* Navbar */}

      <Outlet />

      {/* Footer */}
    </>
  )
}

export default Layout 