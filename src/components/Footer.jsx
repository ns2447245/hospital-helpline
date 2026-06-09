import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>🏥 Hospital Helpline</h3>
            <p>Providing free, accessible healthcare support and AI-powered medical assistance to communities in need.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/about">About Us</Link>
            <Link to="/chat">AI Assistant</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Our Services</h4>
            <p>Medical Assistance</p>
            <p>Mental Health Support</p>
            <p>Nutrition Guidance</p>
            <p>Emergency Help</p>
            <p>Telemedicine</p>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <p>📧 support@hospitalhelpline.org</p>
            <p>📞 +91-1800-XXX-XXXX</p>
            <p>📍 New Delhi, India</p>
            <p>🕐 24/7 Available</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Hospital Helpline. All rights reserved. | Built with ❤️ for Healthcare Accessibility</p>
        </div>
      </div>
    </footer>
  )
}