// src/pages/dashboard/Dashboard.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../layouts/DashboardLayout'
import StudentDashboard from './StudentDashboard'
import AdminDashboard from './AdminDashboard'

// Create placeholder components for missing routes
const PlaceholderComponent = ({ title }) => (
  <div className="p-8 text-center">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
    <p className="text-gray-600">This page is under development.</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth()

  console.log("Dashboard user data:", user);
  
  // Access user data from the correct structure
  // Your user object should be: { success: true, user: { ...userData }, token: "..." }
  const userData = user?.user;
  const userRole = userData?.role;

  console.log("User role:", userRole);
  console.log("Full user data:", userData);

  // Common routes for both roles
  const commonRoutes = [
    { path: 'profile', element: <PlaceholderComponent title="Profile" /> },
    { path: 'settings', element: <PlaceholderComponent title="Settings" /> }
  ]

  // Student specific routes
  const studentRoutes = [
    { path: 'courses', element: <PlaceholderComponent title="My Courses" /> },
    { path: 'progress', element: <PlaceholderComponent title="Course Progress" /> },
    { path: 'certificates', element: <PlaceholderComponent title="Certificates" /> },
    { path: 'payments', element: <PlaceholderComponent title="Payments" /> }
  ]

  // Admin specific routes
  const adminRoutes = [
    { path: 'students', element: <PlaceholderComponent title="Students" /> },
    { path: 'students/:id', element: <PlaceholderComponent title="Student Details" /> },
    { path: 'courses', element: <PlaceholderComponent title="Course Management" /> },
    { path: 'reports', element: <PlaceholderComponent title="Reports" /> },
    { path: 'payments', element: <PlaceholderComponent title="Payment Management" /> }
  ]

  // Show loading if user data is not available yet
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <Routes>
        {/* Redirect root dashboard path to appropriate dashboard */}
        <Route index element={
          userRole === 'admin' ? 
            <AdminDashboard /> : 
          userRole === 'student' ? 
            <StudentDashboard /> : 
            <div>Unknown user role: {userRole}</div>
        } />
        
        {/* Student Routes */}
        {userRole === 'student' && (
          <>
            {studentRoutes.map(route => (
              <Route key={route.path} path={route.path} element={route.element} />
            ))}
            {commonRoutes.map(route => (
              <Route key={route.path} path={route.path} element={route.element} />
            ))}
          </>
        )}

        {/* Admin Routes */}
        {userRole === 'admin' && (
          <>
            {adminRoutes.map(route => (
              <Route key={route.path} path={route.path} element={route.element} />
            ))}
            {commonRoutes.map(route => (
              <Route key={route.path} path={route.path} element={route.element} />
            ))}
          </>
        )}

        {/* Fallback for unknown routes */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  )
}

export default Dashboard