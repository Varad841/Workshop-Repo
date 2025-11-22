import React from 'react'
import { motion } from 'framer-motion'
import './Location.css'

const Location = () => {
  return (
    <section id="location" className="location-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Event Location
        </motion.h2>
        <div className="location-content">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="location-details"
          >
            <h3>AppDirect India</h3>
            <p className="location-address">
              Pune, Maharashtra, India
            </p>
            <div className="event-info">
              <div className="info-item">
                <span className="info-label">Date:</span>
                <span className="info-value">TBA</span>
              </div>
              <div className="info-item">
                <span className="info-label">Time:</span>
                <span className="info-value">9:00 AM - 5:00 PM</span>
              </div>
              <div className="info-item">
                <span className="info-label">Venue:</span>
                <span className="info-value">AppDirect India Office</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="map-container"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.310034205593!2d73.92600257972352!3d18.515585566381823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c18cf4eaad8d%3A0xc5835f1d9e3a91d3!2sAppDirect%20India!5e0!3m2!1sen!2sin!4v1762854087901!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AppDirect India Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location



