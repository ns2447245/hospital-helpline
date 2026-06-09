import PatientForm from '../components/PatientForm'

export default function FormPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Free Support</span>
          <h1>Get Healthcare Support</h1>
          <p>Register below and our healthcare team will assist you within 24 hours. All services are completely free.</p>
        </div>
      </section>
      <PatientForm />
    </div>
  )
}