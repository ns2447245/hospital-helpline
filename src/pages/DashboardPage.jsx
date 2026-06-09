import Dashboard from '../components/Dashboard'

export default function DashboardPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Admin Panel</span>
          <h1>Dashboard</h1>
          <p>Monitor patient support requests and system performance in real-time.</p>
        </div>
      </section>
      <Dashboard />
    </div>
  )
}