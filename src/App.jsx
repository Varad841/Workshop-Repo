import React, { useState, useEffect } from 'react'
import Hero from './components/Hero'
import SessionsSpeakers from './components/SessionsSpeakers'
import RegistrationForm from './components/RegistrationForm'
import Location from './components/Location'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'
import ErrorBoundary from './components/ErrorBoundary'
import api from './config/api'
import './App.css'

function App() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')

  const handleAdminLogin = async (password) => {
    try {
      const response = await api.post('/api/admin/login', { password })
      if (response.data.success) {
        setIsAdmin(true)
        setAdminPassword('')
        return true
      }
      return false
    } catch (error) {
      // Fallback to frontend check if backend is unavailable
      const fallbackPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'
      if (password === fallbackPassword) {
        setIsAdmin(true)
        setAdminPassword('')
        return true
      }
      return false
    }
  }

  const handleAdminLogout = () => {
    setIsAdmin(false)
  }

  return (
    <ErrorBoundary>
      <div className="App">
        {!isAdmin ? (
          <>
            <Hero />
            <ErrorBoundary>
              <SessionsSpeakers />
            </ErrorBoundary>
            <RegistrationForm />
            <Location />
            <Footer onAdminLogin={handleAdminLogin} />
          </>
        ) : (
          <ErrorBoundary>
            <AdminPanel onLogout={handleAdminLogout} />
          </ErrorBoundary>
        )}
      </div>
    </ErrorBoundary>
  )
}

export default App

