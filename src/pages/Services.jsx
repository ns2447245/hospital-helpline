import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    {
      icon: "🏥", title: "Medical Assistance", tag: "Most Popular",
      desc: "Free doctor consultations, basic health checkups, and medicine support for underprivileged patients.",
      features: ["General Health Checkup", "Chronic Disease Management", "Free Medicine Distribution", "Specialist Referrals"],
    },
    {
      icon: "🧠", title: "Mental Health Support", tag: "Confidential",
      desc: "Professional counseling and mental wellness programs to help you cope with stress, anxiety, and depression.",
      features: ["Depression Counseling", "Stress Management", "Tele-Therapy Sessions", "Support Groups"],
    },
    {
      icon: "🥗", title: "Nutrition Guidance", tag: "",
      desc: "Free diet plans and nutrition counseling for children, elderly, and recovering patients.",
      features: ["Personalized Diet Plans", "Malnutrition Support", "Community Kitchen Info", "Weight Management"],
    },
    {
      icon: "🚨", title: "Emergency Help", tag: "24/7",
      desc: "Round-the-clock emergency response system for critical health situations with immediate assistance.",
      features: ["Ambulance Coordination", "Emergency Room Access", "Priority Admission", "Crisis Management"],
    },
    {
      icon: "🤝", title: "Volunteer Programs", tag: "Join Us",
      desc: "Be part of our mission. Join our team of dedicated volunteers and serve the community.",
      features: ["Medical Camps", "Awareness Drives", "Tele-Support", "Training Provided"],
    },
    {
      icon: "💊", title: "Telemedicine", tag: "Online",
      desc: "Online doctor consultations from the comfort of your home. Available in multiple Indian languages.",
      features: ["Video Consultation", "E-Prescriptions", "Follow-up Care", "Multi-language Support"],
    },
  ]

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">What We Offer</span>
          <h1>Our Services</h1>
          <p>Comprehensive, free healthcare support tailored to your unique needs. Every service is designed with care and compassion.</p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                {s.tag && <span className="service-tag">{s.tag}</span>}
                <div className="sc-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="sc-features">
                  {s.features.map((f, j) => (
                    <li key={j}>✓ {f}</li>
                  ))}
                </ul>
                <Link to="/form" className="sc-btn">Get This Service →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}