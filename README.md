* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; background: #f3f7fb; color: #0b1b2a; }
a { color: inherit; text-decoration: none; }

.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 22px; background: #0d1b2a; color: white; position: sticky; top: 0; z-index: 10;
}
.logo { font-weight: 800; font-size: 18px; color: #00b4d8; }
.navLinks { display: flex; gap: 18px; font-weight: 600; }
.navLinks a:hover { color: #00b4d8; }

.hero {
  background: linear-gradient(135deg, #0d1b2a, #1b263b, #415a77);
  color: white; padding: 64px 20px; text-align: center;
}
.hero h1 { font-size: 36px; color: #00b4d8; margin-bottom: 12px; }
.hero p { max-width: 700px; margin: 0 auto 22px; opacity: 0.95; }
.btn-primary {
  display: inline-block; background: #00b4d8; padding: 12px 22px; border-radius: 999px; font-weight: 700;
  box-shadow: 0 10px 30px rgba(0,180,216,0.25);
}

.section { padding: 42px 16px; max-width: 1000px; margin: 0 auto; }
.section h2 { text-align: center; font-size: 28px; margin-bottom: 10px; }
.subtitle { text-align: center; color: #526070; margin-bottom: 18px; }

.card { background: white; border-radius: 16px; box-shadow: 0 10px 35px rgba(0,0,0,0.06); padding: 18px; }
.form { padding: 8px 8px 16px; }

.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 780px) { .grid { grid-template-columns: 1fr; } .navLinks { display: none; } }

.form-group { display: flex; flex-direction: column; gap: 7px; margin-bottom: 14px; }
.form-group label { font-weight: 700; font-size: 14px; }
.form-group input, .form-group select, .form-group textarea {
  padding: 12px; border: 1.8px solid #e4e9f2; border-radius: 10px; font-size: 14px;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none; border-color: #00b4d8;
}

.btn-submit {
  width: 100%; padding: 12px 16px; border: 0; border-radius: 10px;
  background: linear-gradient(135deg, #00b4d8, #0077b6);
  color: white; font-weight: 800; cursor: pointer;
}
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

.autoResponse { margin-top: 14px; }
.response-card {
  border: 2px solid #27ae60; border-radius: 14px; padding: 18px;
  background: linear-gradient(135deg, #e8f8f5, #d5f5e3); text-align: center;
}
.response-icon { font-size: 36px; margin-bottom: 6px; }
.response-card h3 { font-size: 20px; margin-bottom: 6px; color: #27ae60; }
.ai-note { margin-top: 10px; color: #4a5a66; font-size: 13px; font-style: italic; }

.chatShell {
  max-width: 720px; margin: 0 auto;
  background: white; border-radius: 16px; overflow: hidden;
  box-shadow: 0 10px 35px rgba(0,0,0,0.08);
}
.chatHeader {
  background: #0d1b2a; color: white; padding: 14px 16px;
  display: flex; gap: 12px; align-items: center;
}
.botMark { font-size: 24px; }
.status { font-size: 12px; color: #2ecc71; margin-top: 2px; }

.chatMessages { padding: 16px; max-height: 320px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
.message { padding: 10px 12px; border-radius: 14px; white-space: pre-wrap; max-width: 85%; }
.message.bot { background: #f3f7fb; align-self: flex-start; border: 1px solid #e7eef6; }
.message.user { background: linear-gradient(135deg, #00b4d8, #0077b6); color: white; align-self: flex-end; }

.msgText { font-family: inherit; font-size: 14px; margin: 0; }

.quickRow { padding: 12px 16px; display: flex; flex-wrap: wrap; gap: 10px; border-top: 1px solid #eef2f7; justify-content: center; }
.quickBtn {
  border: 1px solid #00b4d8; background: #e8f4f8; color: #0b1b2a;
  padding: 8px 12px; border-radius: 999px; cursor: pointer; font-weight: 700; font-size: 13px;
}
.quickBtn:hover { background: #00b4d8; color: white; }

.chatInputRow { padding: 12px 16px; display: flex; gap: 10px; border-top: 1px solid #eef2f7; }
.chatInputRow input {
  flex: 1; border-radius: 999px; border: 1.8px solid #e4e9f2; padding: 12px 16px; font-size: 14px;
}
.btn-send {
  border: 0; border-radius: 999px; padding: 12px 18px;
  background: #00b4d8; color: white; font-weight: 800; cursor: pointer;
}
.btn-send:hover { background: #0077b6; }

.contactGrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 18px; }
@media (max-width: 780px) { .contactGrid { grid-template-columns: 1fr; } }

.contactCard {
  background: white; border-radius: 14px; padding: 18px; text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.06);
}
.cardIcon { font-size: 34px; margin-bottom: 6px; }
.contactCard h3 { margin: 6px 0; color: #0d1b2a; }
.contactCard p { color: #465a6a; font-weight: 600; }

.footer { background: #0d1b2a; color: white; text-align: center; padding: 24px 14px; margin-top: 18px; }
.tech { opacity: 0.75; font-size: 13px; margin-top: 6px; }