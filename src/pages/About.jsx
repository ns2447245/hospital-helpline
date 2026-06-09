export default function About() {
  const values = [
    { icon: "❤️", title: "Compassion", desc: "Every patient is treated with empathy, dignity, and genuine care." },
    { icon: "🤝", title: "Integrity", desc: "Complete transparency and honesty in all our operations and services." },
    { icon: "🏆", title: "Excellence", desc: "We strive for the highest standards in healthcare delivery and support." },
    { icon: "🌍", title: "Accessibility", desc: "Breaking down all barriers — financial, geographical, and social — to healthcare." },
  ]

  const impacts = [
    { number: "50+", label: "Medical Camps Organized" },
    { number: "10,000+", label: "Patients Helped" },
    { number: "500+", label: "Active Volunteers" },
    { number: "20+", label: "Cities Covered" },
  ]

  const timeline = [
    { year: "2020", title: "Founded", desc: "Hospital Helpline started as a small initiative during the COVID-19 pandemic." },
    { year: "2021", title: "Expansion", desc: "Expanded services to 10 cities with 200+ volunteers joining the mission." },
    { year: "2022", title: "AI Integration", desc: "Launched AI-powered health assistant for instant patient support." },
    { year: "2023", title: "10K+ Impact", desc: "Crossed 10,000 patients helped milestone with 50+ medical camps." },
    { year: "2024", title: "Telemedicine", desc: "Introduced online doctor consultations and e-prescription services." },
  ]

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Who We Are</span>
          <h1>About Hospital Helpline</h1>
          <p>Bridging the gap between quality healthcare and communities that need it the most.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-section">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card mission">
              <div className="mv-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>To provide free, accessible, and technology-driven healthcare support to underprivileged communities across India. We believe that quality healthcare is a fundamental right, not a privilege reserved for the few.</p>
            </div>
            <div className="mv-card vision">
              <div className="mv-icon">🔭</div>
              <h2>Our Vision</h2>
              <p>To create a world where every individual, regardless of their financial status, location, or background, has access to quality healthcare. We envision technology as the bridge that connects patients with care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What Drives Us</span>
            <h2>Our Core Values</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <div className="vc-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="impact-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Reach</span>
            <h2>Impact So Far</h2>
          </div>
          <div className="impact-grid">
            {impacts.map((item, i) => (
              <div className="impact-card" key={i}>
                <h3>{item.number}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Story</span>
            <h2>Journey So Far</h2>
          </div>
          <div className="timeline">
            {timeline.map((t, i) => (
              <div className="timeline-item" key={i}>
                <div className="tl-year">{t.year}</div>
                <div className="tl-content">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}