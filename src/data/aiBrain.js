export const aiBrain = {
  intents: [
    {
      name: "greeting",
      patterns: ["hello", "hi", "hey", "namaste", "good morning", "good evening", "good afternoon"],
      responses: [
        "Hello! 👋 Welcome to Hospital Helpline. I'm your AI health assistant. How can I help you today?",
        "Hi there! 😊 I'm here to help with healthcare information. What would you like to know?",
        "Namaste! 🙏 Hospital Helpline me aapka swagat hai. Kaise madad kar sakta hoon?"
      ]
    },
    {
      name: "services",
      patterns: ["service", "offer", "help", "provide", "what do you do", "facilities", "what can you do"],
      responses: [
        "🏥 Hospital Helpline provides:\n\n• Medical Assistance — Free doctor consultations\n• Mental Health Support — Counseling & therapy\n• Nutrition Guidance — Diet plans & advice\n• Emergency Help — 24/7 emergency response\n• Volunteer Programs — Join our mission\n• Telemedicine — Online consultations\n\nAll services are 100% FREE!",
      ]
    },
    {
      name: "registration",
      patterns: ["register", "signup", "sign up", "apply", "join", "enroll", "form", "how to join"],
      responses: [
        "📋 Registration is simple:\n\n1. Click 'Get Help' in the navigation menu\n2. Fill in your personal details\n3. Select your support type\n4. Describe your situation\n5. Submit the form\n\n✅ You'll receive instant confirmation and our team will contact you within 24 hours!",
      ]
    },
    {
      name: "emergency",
      patterns: ["emergency", "urgent", "critical", "ambulance", "help now", "immediate", "accident", "bleeding"],
      responses: [
        "🚨 EMERGENCY RESPONSE:\n\n• Call 112 (National Emergency) immediately\n• Call 108 for Ambulance\n• Our Helpline: +91-1800-XXX-XXXX\n• Submit Emergency Help form for priority support\n\n⚠️ If life-threatening, call emergency services FIRST, then contact us for follow-up support.",
      ]
    },
    {
      name: "mental_health",
      patterns: ["mental", "depression", "anxiety", "stress", "counseling", "therapy", "psychologist", "sad", "lonely", "suicide"],
      responses: [
        "🧠 Mental Health Support:\n\n• Free counseling sessions with certified psychologists\n• Confidential tele-therapy available\n• Support groups for various conditions\n• Crisis Helpline: 9152987821 (Vandrevala Foundation)\n• iCall: 9152987821\n\n💙 You are NOT alone. Reaching out is the bravest step. We're here for you.",
      ]
    },
    {
      name: "free_services",
      patterns: ["free", "cost", "charge", "payment", "expensive", "price", "money", "afford"],
      responses: [
        "💚 YES — All Hospital Helpline services are 100% FREE!\n\n• No registration fees\n• No consultation charges\n• No hidden costs\n• Free medicines (subject to availability)\n\nHealthcare is a right, not a privilege. We're funded by donations and volunteers.",
      ]
    },
    {
      name: "volunteer",
      patterns: ["volunteer", "join team", "help out", "work with", "career", "intern", "internship"],
      responses: [
        "🤝 Join Our Volunteer Team!\n\n• Medical Camps — Assist doctors in community health camps\n• Awareness Drives — Spread health education\n• Tele-Support — Help patients remotely\n• Tech Support — Help maintain our platform\n\n📋 Register with 'Volunteer Registration' type in the form. No prior experience needed — we provide training!",
      ]
    },
    {
      name: "contact",
      patterns: ["contact", "phone", "email", "address", "reach", "location", "where"],
      responses: [
        "📞 Contact Hospital Helpline:\n\n• Email: support@hospitalhelpline.org\n• Helpline: +91-1800-XXX-XXXX (Toll Free)\n• Location: 123 Healthcare Street, New Delhi, India\n• Hours: 24/7 Available\n\nYou can also use the Contact page or AI chat for instant support!",
      ]
    },
    {
      name: "fever",
      patterns: ["fever", "cold", "cough", "flu", "temperature", "chills"],
      responses: [
        "🌡️ Fever / Cold / Cough — Basic Guidance:\n\n• Rest adequately and stay hydrated\n• Take Paracetamol (as per doctor's advice)\n• Steam inhalation for congestion\n• Warm water with honey & ginger helps\n• If fever > 3 days or > 103°F — consult doctor immediately\n\n⚠️ This is general guidance. Please register for Medical Assistance for professional help.",
      ]
    },
    {
      name: "medicines",
      patterns: ["medicine", "prescription", "tablet", "drug", "pharmacy", "dosage"],
      responses: [
        "💊 Medicine Support:\n\n• Free medicine distribution for eligible patients\n• E-prescriptions available through telemedicine\n• Generic medicine guidance\n\n⚠️ Never self-medicate. Please consult our doctors by registering for Medical Assistance.",
      ]
    },
    {
      name: "nutrition",
      patterns: ["nutrition", "diet", "food", "meal", "healthy", "weight", "obesity"],
      responses: [
        "🥗 Nutrition Guidance:\n\n• Personalized diet plans from certified nutritionists\n• Special programs for children & elderly\n• Malnutrition support programs\n• Community kitchen information\n\n📋 Register for Nutrition Guidance to connect with a nutritionist!",
      ]
    },
    {
      name: "thanks",
      patterns: ["thanks", "thank you", "thank", "appreciated", "helpful"],
      responses: [
        "You're welcome! 😊 Glad I could help. Is there anything else you'd like to know?\n\n💙 Hospital Helpline is always here for you!",
        "Happy to help! 🙏 Don't hesitate to reach out anytime. Your health matters to us!",
      ]
    },
    {
      name: "pain",
      patterns: ["pain", "headache", "stomach", "back pain", "chest pain", "body ache"],
      responses: [
        "For pain management:\n\n• Headache — Rest, hydration, avoid screens\n• Stomach pain — Light diet, avoid spicy food\n• Chest pain — ⚠️ Seek immediate medical attention (Call 112)\n• Back pain — Proper posture, gentle stretching\n\n📋 Please register for Medical Assistance for proper diagnosis.",
      ]
    },
    {
      name: "pregnancy",
      patterns: ["pregnant", "pregnancy", "maternal", "baby", "prenatal", "delivery"],
      responses: [
        "🤰 Maternal Healthcare:\n\n• Free prenatal checkup guidance\n• Nutrition plans for expecting mothers\n• Delivery preparation support\n• Postnatal care guidance\n\n📋 Register for Medical Assistance with details about your pregnancy for specialized support.",
      ]
    },
    {
      name: "covid",
      patterns: ["covid", "corona", "coronavirus", "vaccine", "vaccination", "booster"],
      responses: [
        "🦠 COVID-19 Information:\n\n• Follow government guidelines\n• Wear masks in crowded places\n• Get vaccinated — check CoWIN portal\n• Symptoms? — Isolate and consult doctor\n• Emergency: Call state helpline\n\n📋 Register for Medical Assistance if you have symptoms.",
      ]
    },
    {
      name: "insurance",
      patterns: ["insurance", "ayushman", "coverage", "claim"],
      responses: [
        "🏥 Health Insurance Guidance:\n\n• We help with Ayushman Bharat enrollment\n• Guidance on government health schemes\n• Free treatment under PMJAY\n\n📋 Register and our team will guide you through available schemes.",
      ]
    },
  ],

  getResponse(input) {
    const text = input.toLowerCase().trim()

    for (const intent of this.intents) {
      for (const pattern of intent.patterns) {
        if (text.includes(pattern)) {
          const responses = intent.responses
          return responses[Math.floor(Math.random() * responses.length)]
        }
      }
    }

    return "🤔 I'm not sure about that specific question, but I can help with:\n\n• Our Services\n• How to Register\n• Emergency Help\n• Mental Health Support\n• Medicines & Prescriptions\n• Nutrition & Diet\n• Fever/Cold remedies\n• Pregnancy care\n• COVID-19 info\n\nPlease try asking about one of these topics, or call our helpline: +91-1800-XXX-XXXX"
  }
}