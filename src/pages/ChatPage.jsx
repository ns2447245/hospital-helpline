import Chatbot from '../components/Chatbot'

export default function ChatPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">AI-Powered</span>
          <h1>AI Health Assistant</h1>
          <p>Get instant answers to your healthcare questions. Our AI assistant is available 24/7 to help you.</p>
        </div>
      </section>
      <Chatbot />
    </div>
  )
}