import React from 'react'
import AdminDashboard from './Admin'
import DashboardRouter from './dashBoard'
import LoginPage from './Login'
import SchoolHomepage from './Home'
import ParentDashboard from './Parents'
import StudentDashboard from './Student'
import TeacherDashboard from './Teacher'

const App = () => {
  return (
    <div>
      <SchoolHomepage />
      <LoginPage />
      <DashboardRouter />
      <AdminDashboard />
      <StudentDashboard />
      <TeacherDashboard />
      <ParentDashboard />
    </div>
  )
}

export default App