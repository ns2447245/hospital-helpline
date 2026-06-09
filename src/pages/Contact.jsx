import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const infoItems = [
    { icon: "📍", title: "Our Address", text: "123 Healthcare Street, Connaught Place, New Delhi, India — 110001" },
    { icon: "📧", title: "Email Us", text: "support@hospitalhelpline.org" },
    { icon: "📞", title: "Call Us", text: "+91-1800-XXX-XXXX (Toll Free)" },
    { icon: "🕐", title: "Working Hours", text: "24/7 — Always Available" },
  ]

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Get In Touch</span>
          <h1>Contact Us</h1>
          <p>Have questions or need support? Reach out to us through any of the channels below.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-left">
              <h2>Let's Connect</h2>
              <p>Whether you need healthcare support, want to volunteer, or have general inquiries — we're here to help.</p>
              <div className="contact-info-list">
                {infoItems.map((item, i) => (
                  <div className="ci-item" key={i}>
                    <div className="ci-icon">{item.icon}</div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-right">
              <div className="contact-form-card">
                <h2>Send Us a Message</h2>
                {sent && (
                  <div className="sent-msg">✅ Message sent successfully! We'll get back to you soon.</div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="input-group">
                    <label>Your Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Rahul Sharma" required />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="e.g. rahul@email.com" required />
                  </div>
                  <div className="input-group">
                    <label>Subject</label>
                    <input type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} placeholder="e.g. Need Medical Assistance" required />
                  </div>
                  <div className="input-group">
                    <label>Message</label>
                    <textarea rows="5" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Tell us how we can help..." required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary full-w">Send Message →</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}