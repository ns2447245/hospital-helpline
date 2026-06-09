import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    { icon: "⚡", title: "Instant AI Response", desc: "Our AI chatbot answers health queries instantly, available round the clock." },
    { icon: "🩺", title: "Expert Guidance", desc: "Qualified medical professionals providing free consultations and health advice." },
    { icon: "🔒", title: "100% Confidential", desc: "Your health information is completely secure. Privacy is our top priority." },
    { icon: "🌍", title: "Accessible Everywhere", desc: "Available online across India. No geographical barriers to healthcare access." },
    { icon: "💊", title: "Free Medicines", desc: "Medicine support program for underprivileged patients who cannot afford treatment." },
    { icon: "📱", title: "Telemedicine", desc: "Online doctor consultations from the comfort of your home in multiple languages." },
  ]

  const howItWorks = [
    { step: "01", title: "Register", desc: "Fill out the simple patient support form with your details." },
    { step: "02", title: "Get Matched", desc: "Our system matches you with the right healthcare support." },
    { step: "03", title: "Receive Help", desc: "Get free medical assistance within 24 hours of registration." },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-left">
              <div className="hero-badge">🏥 Trusted Healthcare Partner</div>
              <h1>Healthcare Support <span className="text-primary">Anytime, Anywhere</span></h1>
              <p className="hero-desc">
                Free medical assistance, AI-powered health guidance, and 24/7 support for those who need it most. Your health is our mission.
              </p>
              <div className="hero-btns">
                <Link to="/form" className="btn btn-primary">Get Free Support →</Link>
                <Link to="/chat" className="btn btn-outline">Chat with AI 🤖</Link>
              </div>
              <div className="hero-metrics">
                <div className="metric">
                  <h3>10,000+</h3>
                  <p>Patients Helped</p>
                </div>
                <div className="metric">
                  <h3>24/7</h3>
                  <p>AI Support</p>
                </div>
                <div className="metric">
                  <h3>100%</h3>
                  <p>Free Services</p>
                </div>
                <div className="metric">
                  <h3>20+</h3>
                  <p>Cities Covered</p>
                </div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-visual">
                <div className="float-card fc1">🏥 Medical Care</div>
                <div className="float-card fc2">💊 Free Medicines</div>
                <div className="float-card fc3">🤖 AI Assistant</div>
                <div className="float-card fc4">🧠 Mental Health</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Strengths</span>
            <h2>Why Choose Hospital Helpline?</h2>
            <p>We combine technology with compassion to deliver healthcare support that truly makes a difference.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="fc-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Simple Process</span>
            <h2>How It Works</h2>
            <p>Getting healthcare support is just 3 simple steps away.</p>
          </div>
          <div className="how-grid">
            {howItWorks.map((h, i) => (
              <div className="how-card" key={i}>
                <div className="how-step">{h.step}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of patients who have received free healthcare support through Hospital Helpline.</p>
          <div className="cta-btns">
            <Link to="/form" className="btn btn-white">Register Now — It's Free →</Link>
            <Link to="/chat" className="btn btn-ghost">Talk to AI Assistant</Link>
          </div>
        </div>
      </section>
    </div>
  )
}