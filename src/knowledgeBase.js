export const aiKnowledgeBase = [
  {
    keywords: ["service", "offer", "help with", "provide", "what do you offer"],
    response: `🏥 Hospital Helpline offers:

• Medical Assistance
• Mental Health Support
• Nutrition Guidance
• Emergency Help
• Volunteer Programs

All services are FREE for those in need!`,
  },
  {
    keywords: ["register", "signup", "sign up", "how to", "apply", "procedure"],
    response: `📋 To register:
1) Patient Support form me jao
2) Details fill karo
3) Support type select karo
4) Submit karo

✅ Auto-confirmation milegi, and team 24 hours me contact karegi!`,
  },
  {
    keywords: ["free", "cost", "charge", "price", "payment"],
    response: `💚 Yes! Hospital Helpline services completely FREE hain. Mission hai healthcare accessibility sabko.`,
  },
  {
    keywords: ["emergency", "urgent", "immediate", "critical", "help now"],
    response: `🚨 Emergency me:
• Emergency Help select karo and form submit karo
• Helpline: +91-1800-XXX-XXXX
• Agar life-threatening ho, local emergency/ambulance call karo.`,
  },
  {
    keywords: ["volunteer", "join", "help out", "contribute"],
    response: `🤝 Volunteer banne ke liye:
• Volunteer Registration select karo
• Form submit karo
• Training provided hoga

Thank you for helping! 💙`,
  },
  {
    keywords: ["contact", "reach", "email", "phone", "address"],
    response: `📞 Contact:
• Email: support@hospitalhelpline.org
• Helpline: +91-1800-XXX-XXXX
• Location: New Delhi, India

Ya form submit karke update le lo.`,
  },
  {
    keywords: ["mental", "depression", "anxiety", "stress", "counseling", "therapy"],
    response: `🧠 Mental Health Support:
• Free counseling sessions (concept)
• Tele-support (concept)
• Crisis helpline guidance

Aap akelay nahi ho — support available hai 💙`,
  },
  {
    keywords: ["nutrition", "diet", "food", "meal", "healthy food"],
    response: `🥗 Nutrition Guidance:
• Free diet/nutrition guidance (concept)
• Children & elderly programs (concept)
• Malnutrition support (concept)

Form fill karke nutritionist se connect ho jao!`,
  },
  {
    keywords: ["fever", "cold", "cough", "flu"],
    response: `🌡️ Fever/Cold/Cough:
• Rest karo, hydration maintain karo
• Paracetamol (as per doctor advice)
• 3 din se zyada fever ho to doctor consult karo
• Helpline pe call karke guidance lo`,
  },
  {
    keywords: ["hello", "hi", "hey", "namaste"],
    response: `Hello! 👋 Welcome to Hospital Helpline. Aap kaise help chahte ho?`,
  },
  {
    keywords: ["thanks", "thank you", "thank"],
    response: `You're welcome! 😊 Hospital Helpline is always here for you. 💙`,
  },
];

export function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  for (const item of aiKnowledgeBase) {
    for (const keyword of item.keywords) {
      if (msg.includes(keyword)) return item.response;
    }
  }

  return `🤔 I'm not sure about that exact question.

Main yeh help kar sakta hoon:
• Services
• How to register
• Emergency help
• Volunteer
• Contact
• Fever/Cold info

Please rephrase ya in topics me se kuch poochho 🙂`;
}