import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import api from '../config/api'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import './AdminPanel.css'

const AdminPanel = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('attendees')
  const [attendees, setAttendees] = useState([])
  const [speakers, setSpeakers] = useState([])
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    try {
      if (activeTab === 'attendees') {
        const response = await api.get('/api/attendees')
        setAttendees(response.data || [])
      } else if (activeTab === 'speakers') {
        const response = await api.get('/api/speakers')
        setSpeakers(response.data || [])
      } else if (activeTab === 'sessions') {
        const response = await api.get('/api/sessions')
        setSessions(response.data || [])
        // Also fetch speakers for session editing
        const speakersResponse = await api.get('/api/speakers')
        setSpeakers(speakersResponse.data || [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      // Set empty arrays on error to prevent null reference
      if (activeTab === 'attendees') setAttendees([])
      if (activeTab === 'speakers') setSpeakers([])
      if (activeTab === 'sessions') setSessions([])
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return
    try {
      await api.delete(`/api/${type}/${id}`)
      fetchData()
    } catch (error) {
      console.error('Error deleting:', error)
      alert('Failed to delete item')
    }
  }

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type })
    setFormData(item)
  }

  const handleSave = async () => {
    try {
      if (editingItem.id) {
        await api.put(`/api/${editingItem.type}/${editingItem.id}`, formData)
      } else {
        await api.post(`/api/${editingItem.type}`, formData)
      }
      setEditingItem(null)
      setFormData({})
      fetchData()
    } catch (error) {
      console.error('Error saving:', error)
      alert('Failed to save item')
    }
  }

  const handleAdd = (type) => {
    if (type === 'speakers') {
      setFormData({ name: '', title: '', bio: '' })
    } else if (type === 'sessions') {
      setFormData({ title: '', description: '', time: '', speakerIds: [] })
    }
    setEditingItem({ type, id: null })
  }

  const getDesignationStats = () => {
    const stats = {}
    attendees.forEach((a) => {
      stats[a.designation] = (stats[a.designation] || 0) + 1
    })
    return Object.entries(stats).map(([name, value]) => ({ name, value }))
  }

  const COLORS = ['#2563eb', '#7c3aed', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899']

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Admin Panel</h1>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </header>
      <div className="admin-tabs">
        <button
          className={activeTab === 'attendees' ? 'active' : ''}
          onClick={() => setActiveTab('attendees')}
        >
          Attendees
        </button>
        <button
          className={activeTab === 'speakers' ? 'active' : ''}
          onClick={() => setActiveTab('speakers')}
        >
          Speakers
        </button>
        <button
          className={activeTab === 'sessions' ? 'active' : ''}
          onClick={() => setActiveTab('sessions')}
        >
          Sessions
        </button>
        <button
          className={activeTab === 'stats' ? 'active' : ''}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
      </div>
      <div className="admin-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {activeTab === 'attendees' && (
              <div className="admin-section">
                <h2>Attendees ({attendees.length})</h2>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Designation</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendees.map((attendee) => (
                        <tr key={attendee.id}>
                          <td>{attendee.name}</td>
                          <td>{attendee.email}</td>
                          <td>{attendee.designation}</td>
                          <td>
                            <button
                              onClick={() => handleDelete(attendee.id, 'attendees')}
                              className="btn-delete"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeTab === 'speakers' && (
              <div className="admin-section">
                <div className="section-header">
                  <h2>Speakers ({speakers.length})</h2>
                  <button onClick={() => handleAdd('speakers')} className="btn-add">
                    + Add Speaker
                  </button>
                </div>
                {editingItem && editingItem.type === 'speakers' && (
                  <div className="edit-form">
                    <h3>{editingItem.id ? 'Edit' : 'Add'} Speaker</h3>
                    <input
                      type="text"
                      placeholder="Name"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Title"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                    <textarea
                      placeholder="Bio"
                      value={formData.bio || ''}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    />
                    <div className="form-actions">
                      <button onClick={handleSave} className="btn-save">
                        Save
                      </button>
                      <button
                        onClick={() => setEditingItem(null)}
                        className="btn-cancel"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                <div className="cards-grid">
                  {speakers.map((speaker) => (
                    <div key={speaker.id} className="card">
                      <h3>{speaker.name}</h3>
                      <p className="card-subtitle">{speaker.title}</p>
                      <p className="card-description">{speaker.bio}</p>
                      <div className="card-actions">
                        <button
                          onClick={() => handleEdit(speaker, 'speakers')}
                          className="btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(speaker.id, 'speakers')}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'sessions' && (
              <div className="admin-section">
                <div className="section-header">
                  <h2>Sessions ({sessions.length})</h2>
                  <button onClick={() => handleAdd('sessions')} className="btn-add">
                    + Add Session
                  </button>
                </div>
                {editingItem && editingItem.type === 'sessions' && (
                  <div className="edit-form">
                    <h3>{editingItem.id ? 'Edit' : 'Add'} Session</h3>
                    <input
                      type="text"
                      placeholder="Title"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                    <textarea
                      placeholder="Description"
                      value={formData.description || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="Time (e.g., 10:00 AM - 11:00 AM)"
                      value={formData.time || ''}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    />
                    <div className="form-group">
                      <label>Speakers (select multiple)</label>
                      <div className="speaker-checkboxes">
                        {speakers.map((speaker) => (
                          <label key={speaker.id} className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={(formData.speakerIds || []).includes(speaker.id)}
                              onChange={(e) => {
                                const currentIds = formData.speakerIds || []
                                if (e.target.checked) {
                                  setFormData({
                                    ...formData,
                                    speakerIds: [...currentIds, speaker.id]
                                  })
                                } else {
                                  setFormData({
                                    ...formData,
                                    speakerIds: currentIds.filter((id) => id !== speaker.id)
                                  })
                                }
                              }}
                            />
                            <span>{speaker.name} - {speaker.title}</span>
                          </label>
                        ))}
                        {speakers.length === 0 && (
                          <p className="helper-text">No speakers available. Add speakers first.</p>
                        )}
                      </div>
                    </div>
                    <div className="form-actions">
                      <button onClick={handleSave} className="btn-save">
                        Save
                      </button>
                      <button
                        onClick={() => setEditingItem(null)}
                        className="btn-cancel"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                <div className="cards-grid">
                  {sessions.map((session) => (
                    <div key={session.id} className="card">
                      <div className="session-time-badge">{session.time}</div>
                      <h3>{session.title}</h3>
                      <p className="card-description">{session.description}</p>
                      <div className="card-actions">
                        <button
                          onClick={() => handleEdit(session, 'sessions')}
                          className="btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(session.id, 'sessions')}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'stats' && (
              <div className="admin-section">
                <h2>Attendee Statistics</h2>
                <div className="stats-container">
                  <div className="chart-container">
                    <h3>Attendees by Designation</h3>
                    <ResponsiveContainer width="100%" height={400}>
                      <PieChart>
                        <Pie
                          data={getDesignationStats()}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name}: ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={120}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {getDesignationStats().map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default AdminPanel

