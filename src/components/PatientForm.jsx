import { useState } from 'react'

const typeLabels = {
  medical: "Medical Assistance",
  mental: "Mental Health Support",
  nutrition: "Nutrition Guidance",
  emergency: "Emergency Help",
  volunteer: "Volunteer Registration",
}

export default function PatientForm() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', type: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [data, setData] = useState(null)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const submission = {
      ...form,
      supportTypeLabel: typeLabels[form.type],
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem('hospital_helpline_submissions') || '[]')
    existing.push(submission)
    localStorage.setItem('hospital_helpline_submissions', JSON.stringify(existing))

    setData(submission)
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', type: '', message: '' })
  }

  const canSubmit = form.name && form.email && form.phone && form.type

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <div className="form-header">
          <h2>📋 Patient Support Registration</h2>
          <p>Fill the form below and our healthcare team will reach out within 24 hours. All services are free.</p>
        </div>

        <form onSubmit={handleSubmit} className="patient-form">
          <div className="form-grid">
            <div className="input-group">
              <label>Full Name <span className="required">*</span></label>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                required
              />
            </div>

            <div className="input-group">
              <label>Email Address <span className="required">*</span></label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. rahul@email.com"
                required
              />
            </div>

            <div className="input-group">
              <label>Phone Number <span className="required">*</span></label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. +91 9876543210"
                required
              />
            </div>

            <div className="input-group">
              <label>Support Type <span className="required">*</span></label>
              <select name="type" value={form.type} onChange={handleChange} required>
                <option value="">-- Select Support Type --</option>
                <option value="medical">🏥 Medical Assistance</option>
                <option value="mental">🧠 Mental Health Support</option>
                <option value="nutrition">🥗 Nutrition Guidance</option>
                <option value="emergency">🚨 Emergency Help</option>
                <option value="volunteer">🤝 Volunteer Registration</option>
              </select>
            </div>
          </div>

          <div className="input-group full-width">
            <label>Describe Your Situation</label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Briefly tell us about your healthcare need so we can serve you better..."
            ></textarea>
          </div>

          <button type="submit" className="btn-form-submit" disabled={!canSubmit}>
            Submit Request →
          </button>
        </form>

        {submitted && data && (
          <div className="auto-response">
            <div className="response-box">
              <div className="response-icon-big">✅</div>
              <h3>Thank You, {data.name}!</h3>
              <p>Your request for <strong>{data.supportTypeLabel}</strong> has been successfully received.</p>
              <div className="response-details">
                <div className="detail-item">
                  <span>📧</span>
                  <p>Confirmation sent to <strong>{data.email}</strong></p>
                </div>
                <div className="detail-item">
                  <span>📞</span>
                  <p>Our team will contact you within <strong>24 hours</strong></p>
                </div>
                <div className="detail-item">
                  <span>🆔</span>
                  <p>Reference ID: <strong>HH-{Date.now().toString().slice(-6)}</strong></p>
                </div>
              </div>
              <p className="auto-note">This is an auto-generated confirmation from Hospital Helpline AI System.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}