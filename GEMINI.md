# NSUK Chatbot (Keffi Scholar) Project Documentation

## 🎓 Institutional Context
**Nasarawa State University, Keffi (NSUK)**
- **Established:** 2002
- **Locations:** Main Campus (Keffi), Pyanku Campus (Agriculture), Lafia Campus (SCE).
- **Mission:** Bridging the information gap between students and institutional resources.

## 🛠️ Technical Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **AI Integration:** Groq SDK (Model: `llama-3.1-8b-instant`)
- **Environment Management:** `dotenv`
- **CORS:** Enabled for cross-origin frontend communication.

### Frontend
- **Styling:** Tailwind CSS (via CDN)
- **Typography:** 
  - Headline: *Manrope*
  - Body: *Newsreader*
  - Icons: *Google Material Symbols*
- **Layout:** Responsive Glassmorphism Design
- **Interactions:** Vanilla JavaScript (ES6+ Modules)

## 🚀 Key Features

### 1. AI Virtual Assistant (Keffi Scholar)
- **Persona:** Warm, "student-first" institutional expert.
- **Formatting:** Custom-built Markdown parser supporting:
  - **Bold text** via `**`
  - Bullet points via `*` or `-`
  - Clickable Hyperlinks via `[text](url)`
  - Preservation of line breaks.
- **UI:** Real-time "typing" indicators and auto-scrolling chat history.

### 2. Modern FAQ System
- **Searchable:** Real-time filtering of questions.
- **Categorized:** Quick filters for Admission, Finance, and Academics.
- **Accordion UI:** Interactive expand/collapse for better scannability.

### 3. Detailed About Page
- **University History:** Insights into NSUK's origins.
- **Campus Directory:** Physical addresses for all campuses.
- **Faculty Guide:** Comprehensive list of colleges and faculties.

## 📁 Project Structure
```text
nsuk-chatbot/
├── .env                  # API Keys & Configuration
├── package.json          # Node.js dependencies
├── server.js             # Express API & Groq AI Logic
├── index.html            # Landing Page
├── chat.html             # AI Chat Interface
├── faq.html              # Frequently Asked Questions
├── about.html            # University Information
├── assets/
│   └── css/styles.css    # Custom global styles
└── src/
    ├── main.js           # Frontend logic & Chat UI
    └── utils/
        └── chat-logic.js # Fallback knowledge base logic
```

## 👨‍💻 Developer Information
- **Lead Developer:** Isaiah Atnadu Micah
- **Project Role:** Full-Stack Development & UI/UX Design
- **Year:** 2024

---
*This documentation is part of the official NSUK Chatbot Institutional Knowledge Base.*
