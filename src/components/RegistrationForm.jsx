import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import api from '../config/api'
import './RegistrationForm.css'

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    designation: ''
  })
  const [attendeeCount, setAttendeeCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState('')

  const designations = [
    'Software Engineer',
    'Senior Software Engineer',
    'Tech Lead',
    'Engineering Manager',
    'Product Manager',
    'Data Scientist',
    'ML Engineer',
    'DevOps Engineer',
    'Other'
  ]

  useEffect(() => {
    fetchAttendeeCount()
    const interval = setInterval(fetchAttendeeCount, 5000) // Update every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchAttendeeCount = async () => {
    try {
      const response = await api.get('/api/attendees/count')
      setAttendeeCount(response.data?.count || 0)
    } catch (error) {
      console.error('Error fetching attendee count:', error)
      setAttendeeCount(0) // Set to 0 on error
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.name || !formData.email || !formData.designation) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    try {
      await api.post('/api/attendees', formData)
      setShowSuccess(true)
      setFormData({ name: '', email: '', designation: '' })
      fetchAttendeeCount()
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      setError(error.response?.data?.error || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="register" className="registration-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Register for the Workshop
        </motion.h2>
        <div className="registration-content">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="attendee-count"
          >
            <div className="count-circle">
              <div className="count-number">{attendeeCount}</div>
              <div className="count-label">Attendees Registered</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="registration-form-container"
          >
            <form onSubmit={handleSubmit} className="registration-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="designation">Designation</label>
                <select
                  id="designation"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your designation</option>
                  {designations.map((des) => (
                    <option key={des} value={des}>
                      {des}
                    </option>
                  ))}
                </select>
              </div>
              {error && <div className="error-message">{error}</div>}
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Registering...' : 'Register Now'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="success-popup"
          >
            <div className="success-icon">✓</div>
            <h3>Registration Successful!</h3>
            <p>Thank you for registering. We'll see you at the workshop!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default RegistrationForm

