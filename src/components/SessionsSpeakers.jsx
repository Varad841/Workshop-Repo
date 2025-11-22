import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import api from '../config/api'
import './SessionsSpeakers.css'

const SessionsSpeakers = () => {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const response = await api.get('/api/sessions')
      setSessions(response.data || [])
    } catch (error) {
      console.error('Error fetching sessions:', error)
      setSessions([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="sessions" className="sessions-section">
        <div className="container">
          <h2 className="section-title">Loading sessions...</h2>
        </div>
      </section>
    )
  }

  return (
    <section id="sessions" className="sessions-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Sessions & Speakers
        </motion.h2>
        <div className="sessions-grid">
          {sessions && sessions.length > 0 ? sessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="session-card"
            >
              <div className="session-time">{session.time}</div>
              <h3 className="session-title">{session.title}</h3>
              <p className="session-description">{session.description}</p>
              <div className="speakers">
                {session.speakers && session.speakers.length > 0 ? (
                  session.speakers.map((speaker, idx) => (
                    <div key={idx} className="speaker">
                      <div className="speaker-avatar">
                        {speaker.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="speaker-info">
                        <div className="speaker-name">{speaker.name}</div>
                        <div className="speaker-title">{speaker.title}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="speaker-placeholder">Speaker TBA</div>
                )}
              </div>
            </motion.div>
          )) : (
            <div className="no-sessions">
              <p>No sessions available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default SessionsSpeakers

