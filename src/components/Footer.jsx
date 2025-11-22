import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Footer.css'

const Footer = ({ onAdminLogin }) => {
  const [showLogin, setShowLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const result = await onAdminLogin(password)
    if (result) {
      setShowLogin(false)
      setPassword('')
    } else {
      setError('Incorrect password')
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; 2024 AppDirect India AI Workshop. All rights reserved.</p>
          <button
            onClick={() => setShowLogin(true)}
            className="admin-login-btn"
          >
            Admin Login
          </button>
        </div>
      </div>
      {showLogin && (
        <div className="login-overlay" onClick={() => setShowLogin(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="login-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Admin Login</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="admin-password">Password</label>
                <input
                  type="password"
                  id="admin-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                />
              </div>
              {error && <div className="error-message">{error}</div>}
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowLogin(false)
                    setPassword('')
                    setError('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </footer>
  )
}

export default Footer

