


import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import LandingPage from '../pages/LandingPage'
import Layout from './Layout'

// 🔹 ADMIN PAGES
import AdminDashboard from '@/pages/AdminDashboard'
import AdminUserDetails from '@/pages/AdminUserDetails'
import AdminCriticalCases from '@/pages/AdminCriticalCases'
import AdminUsers from '@/pages/AdminUsers'
import AdminAnalytics from '@/pages/AdminAnalytics'
import AdminLogs from '@/pages/AdminLogs'

function Routings() {
  return (
    <Router>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Admin Panel */}
        <Route path="/app" element={<Layout />}>

          {/* ✅ Default = Admin Dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* Admin Sub Routes */}
          <Route path="admin-users" element={<AdminUsers />} />
          <Route path="admin-user/:id" element={<AdminUserDetails />} />
          <Route path="admin-critical" element={<AdminCriticalCases />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="admin-logs" element={<AdminLogs />} />


        </Route>

      </Routes>
    </Router>
  )
}

export default Routings
