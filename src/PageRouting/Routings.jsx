import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import Layout from './Layout'
import Dashboard from '@/pages/dasdboard'
import Subjects from '@/pages/subjects'
import Contest from '@/pages/contest'
import Ranking from '@/pages/ranking'
import History from '@/pages/history'
import AdminDashboard from '@/pages/AdminDashboard'



import AdminUserDetails from '@/pages/AdminUserDetails'
import AdminCriticalCases from '@/pages/AdminCriticalCases'


function Routings() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<Layout />} >
            <Route index element={<Dashboard />} />
            <Route path="subject" element={<Subjects />} />
            <Route path="contest" element={<Contest />} />
            <Route path="ranking" element={<Ranking />} />
            <Route path="history" element={<History />} />
            <Route path="admin-dashboard" element={<AdminDashboard />} />
            <Route path="admin-user/:id" element={<AdminUserDetails />} />
            <Route path="admin-critical" element={<AdminCriticalCases />} />
          </Route>
        </Routes>
      </Router>
    </div>
  )
}

export default Routings