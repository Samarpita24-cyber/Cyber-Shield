# 🛡️ CYBER SHIELD

### A Smart Platform for Reporting, Tracking & Preventing Cybercrime

\<p align="center">
&#x20; \<strong>Report Smart. Stay Safe. Fight Cybercrime.\</strong>
\</p>

\<p align="center">
&#x20; A modern, user-friendly cybercrime reporting platform designed to simplify incident classification, complaint preparation, and access to legal support.
\</p>

---

## 🌐 About The Project

**CYBER SHIELD** is an intermediate-level frontend web application prototype designed to make cybercrime reporting simpler and more accessible.

The platform provides an intuitive interface where users can describe cyber incidents, identify potential crime categories, prepare complaints, and explore legal support.

It focuses on combining a clean user experience with practical features such as voice-based complaint input, handwritten text extraction, and anonymous reporting mode.

This project is currently being developed as a **frontend-only college prototype**, with plans to introduce real authentication, backend services, and advanced AI integration in a future phase.

## ✨ Key Features

| Feature                | Description                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 🔐 Demo Authentication | Simple demo login and registration interface.                                                                      |
| 🧠 AI Crime Classifier | Analyses incident descriptions and suggests relevant cybercrime categories using a local demonstration classifier. |
| 🕵️ Anonymous Mode     | Hides the reporter's identity in the complaint interface.                                                          |
| 🎙️ Voice Filing       | Converts spoken English into editable text.                                                                        |
| 📝 Handwritten OCR     | Extracts English text from uploaded handwritten complaint images.                                                  |
| ⚖️ Lawyer Connect      | Displays sample legal professionals and their specialisations.                                                     |

## 🎯 Supported Cybercrime Categories

- Financial Fraud
- Phishing
- Identity Theft
- Social Media Harassment
- Cyberstalking
- Hacking
- Malware
- Online Shopping Fraud
- Job Scams
- Other Cybercrime

## 🎨 UI & Design Philosophy

CYBER SHIELD follows a minimal, premium dark interface designed around clarity and usability.

**Colour Palette**

| Element              | Colour    |
| -------------------- | --------- |
| Background           | `#101010` |
| Secondary Background | `#191919` |
| Primary Text         | `#FFFFFF` |
| Secondary Text       | `#A1A1AA` |
| Accent               | `#8D2028` |
| Borders              | `#303030` |

**Design Principles**

- Clean and minimal interface.
- Dark theme with muted crimson accents.
- No unnecessary visual elements.
- Consistent typography and spacing.
- Responsive layouts for different screen sizes.

## 🛠️ Technology Stack

- **Frontend:** React
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Voice Recognition:** Web Speech API
- **Handwriting Recognition:** Tesseract.js
- **Demo Data Storage:** Browser LocalStorage

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd cyber-shield
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

```text
http://localhost:5173
```

## 📂 Project Structure

```text
CYBER-SHIELD/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── utils/
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔒 Current Development Status

**Phase 1 – Frontend Prototype**

- [x] Demo authentication concept
- [x] Dashboard interface
- [x] Dark theme and branding
- [ ] Crime classifier
- [ ] Anonymous complaint interface
- [ ] Voice-based filing
- [ ] Handwritten image OCR
- [ ] Lawyer Connect

*Feature completion should be updated as development progresses.*

## 🔮 Future Scope – Phase 2

The next development phase aims to transform CYBER SHIELD into a full-stack application.

Planned enhancements include:

- Real user authentication and authorization.
- Gemini-powered crime classification.
- Secure backend and database integration.
- Persistent complaint management.
- Enhanced privacy and anonymous reporting.
- Verified lawyer connections.
- Secure evidence storage and management.

## ⚠️ Disclaimer

CYBER SHIELD is currently an educational demonstration prototype.

- It does not submit complaints to official police or government authorities.
- Demo authentication is not real account security.
- Anonymous mode only hides identity within the demonstration interface.
- Crime classification is an indicative demonstration, not a legal determination.
- Lawyer profiles are sample data and do not represent verified legal professionals.

