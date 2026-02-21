
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { SignedIn, RedirectToSignIn, SignedOut } from '@clerk/clerk-react'

import LandingPage from '../pages/LandingPage'
import Layout from './Layout'

// 🔹 ADMIN PAGES
import AdminDashboard from '@/pages/AdminDashboard'
import AdminUserDetails from '@/pages/AdminUserDetails'
import AdminCriticalCases from '@/pages/AdminCriticalCases'
import AdminUsers from '@/pages/AdminUsers'
import AdminAnalytics from '@/pages/AdminAnalytics'
import AdminLogs from '@/pages/AdminLogs'

import HRDashboard from '@/hr/HRDashboard'
import InterventionsPage from "@/hr/InterventionsPage";

// Auth guard wrapper
const ProtectedRoute = ({ children }) => (
  <>
    <SignedIn>{children}</SignedIn>
    <SignedOut><RedirectToSignIn /></SignedOut>
  </>
)

function Routings() {
  return (
    <Router>
      <Routes>

        {/* 🔹 Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* 🔹 Admin Panel Layout — Protected */}
        <Route path="/app" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>

          {/* ✅ Redirect /app → /app/admin-dashboard */}
          <Route index element={<Navigate to="admin-dashboard" replace />} />

          {/* 🔹 Admin Routes */}
          <Route path="admin-dashboard" element={<AdminDashboard />} />
          <Route path="admin-users" element={<AdminUsers />} />
          <Route path="admin-user/:id" element={<AdminUserDetails />} />
          <Route path="admin-critical" element={<AdminCriticalCases />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="admin-logs" element={<AdminLogs />} />
          

          {/* 🔹 HR Routes */}
          <Route path="hr-dashboard" element={<HRDashboard />} />
          <Route path="hr-interventions" element={<InterventionsPage />} />

        </Route>

        {/* 🔹 Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  )
}

export default Routings
