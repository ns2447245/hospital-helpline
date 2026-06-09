import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [submissions, setSubmissions] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('hospital_helpline_submissions') || '[]')
    setSubmissions(data)
  }, [])

  const stats = {
    total: submissions.length,
    medical: submissions.filter(s => s.type === 'medical').length,
    emergency: submissions.filter(s => s.type === 'emergency').length,
    mental: submissions.filter(s => s.type === 'mental').length,
    nutrition: submissions.filter(s => s.type === 'nutrition').length,
    volunteer: submissions.filter(s => s.type === 'volunteer').length,
  }

  return (
    <div className="dashboard-wrapper">
      <div className="container">
        <div className="dash-header">
          <h2>📊 Admin Dashboard</h2>
          <p>Real-time overview of patient support requests and system metrics.</p>
        </div>

        <div className="dash-stats">
          <div className="dash-card total">
            <div className="dash-icon">📋</div>
            <div>
              <h3>{stats.total}</h3>
              <p>Total Requests</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🏥</div>
            <div>
              <h3>{stats.medical}</h3>
              <p>Medical</p>
            </div>
          </div>
          <div className="dash-card emergency-card">
            <div className="dash-icon">🚨</div>
            <div>
              <h3>{stats.emergency}</h3>
              <p>Emergency</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🧠</div>
            <div>
              <h3>{stats.mental}</h3>
              <p>Mental Health</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🥗</div>
            <div>
              <h3>{stats.nutrition}</h3>
              <p>Nutrition</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🤝</div>
            <div>
              <h3>{stats.volunteer}</h3>
              <p>Volunteers</p>
            </div>
          </div>
        </div>

        {submissions.length > 0 ? (
          <div className="dash-table-section">
            <h3>Recent Submissions</h3>
            <div className="table-scroll">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.slice().reverse().map((sub, idx) => (
                    <tr key={idx}>
                      <td>{submissions.length - idx}</td>
                      <td>{sub.name}</td>
                      <td><span className={`badge ${sub.type}`}>{sub.supportTypeLabel || sub.type}</span></td>
                      <td>{sub.email}</td>
                      <td>{sub.phone}</td>
                      <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="dash-empty">
            <p>📭 No submissions yet. Data will appear here after patients submit the form.</p>
          </div>
        )}
      </div>
    </div>
  )
}