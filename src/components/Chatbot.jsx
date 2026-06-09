import { useState, useEffect, useRef } from 'react'
import { aiBrain } from '../data/aiBrain'

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 I'm Hospital Helpline's AI Assistant. I can help with healthcare questions, services info, emergency guidance, and more.\n\nTry the quick buttons below or type your question!",
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = (text) => {
    const userText = (text || input).trim()
    if (!userText) return

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    setMessages(prev => [...prev, {
      id: Date.now(),
      text: userText,
      sender: 'user',
      time: now
    }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response = aiBrain.getResponse(userText)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: response,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setIsTyping(false)
    }, 1200)
  }

  const quickActions = [
    "Services", "Register", "Emergency", "Free?",
    "Mental Health", "Fever", "Medicines", "Contact"
  ]

  const clearChat = () => {
    setMessages([{
      id: Date.now(),
      text: "Chat cleared! 🔄 How can I assist you?",
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }])
  }

  return (
    <div className="chatbot-wrapper">
      <div className="chatbot-box">
        {/* Header */}
        <div className="cb-header">
          <div className="cb-header-left">
            <div className="cb-avatar">🤖</div>
            <div>
              <h3>Hospital Helpline AI</h3>
              <span className="cb-status">● Online — 24/7 Available</span>
            </div>
          </div>
          <button className="cb-clear" onClick={clearChat}>🗑️ Clear</button>
        </div>

        {/* Messages */}
        <div className="cb-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`cb-msg ${msg.sender}`}>
              {msg.sender === 'bot' && <div className="cb-msg-avatar">🤖</div>}
              <div className="cb-msg-bubble">
                <pre className="cb-msg-text">{msg.text}</pre>
                <span className="cb-msg-time">{msg.time}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="cb-msg bot">
              <div className="cb-msg-avatar">🤖</div>
              <div className="cb-msg-bubble">
                <div className="cb-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick Actions */}
        <div className="cb-quick">
          {quickActions.map((q) => (
            <button key={q} className="cb-quick-btn" onClick={() => handleSend(q)}>
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="cb-input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your health question..."
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="cb-send" onClick={() => handleSend()}>
            Send ➤
          </button>
        </div>
      </div>
    </div>
  )
}