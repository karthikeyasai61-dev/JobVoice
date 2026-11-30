<div align="center">

# 🎙️ JobVoice (बोलकर नौकरी पाएं)
### *Speak once. Get job-ready.*

**A voice-first, AI-powered career readiness platform built for first-time job seekers, ITI/polytechnic students, regional-medium graduates, and career switchers.**

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-Live_AI-4285F4?style=for-the-badge&logo=google)](https://aistudio.google.com/)
[![ElevenLabs](https://img.shields.io/badge/ElevenLabs-Studio_Voice_TTS-000000?style=for-the-badge)](https://elevenlabs.io/)
[![Web Speech API](https://img.shields.io/badge/Web_Speech_API-100%25_Free_Voice-10B981?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
[![Privacy](https://img.shields.io/badge/Privacy-Zero_Audio_Stored-059669?style=for-the-badge&logo=shield)](https://github.com/)

[**Live Demo (Local)**](http://localhost:3000) • [**Features**](#-core-features) • [**Quickstart**](#-quickstart--local-setup) • [**Architecture**](#-architecture--data-flow) • [**Testing Guide**](#-testing-checklist)

---

</div>

## 🌟 The Vision & Problem Solved

In India, over **56.35% of graduates** and **11 million young job seekers** struggle to clear initial screening not because they lack skills, but because of **typing barriers, resume drafting anxiety, and lack of interview confidence in English**.

Existing tools offer generic templates, assume fast English typing, or demand high-cost coaching fees. **JobVoice flips the model entirely**:
- Candidates speak **naturally in their native regional language** about their tools, practical projects, or past jobs.
- The platform transforms confirmed transcripts into an **honest, structured English resume**, runs a **voice mock interview tailored to their target job description**, tests **spoken English fluency without sugarcoating**, and gives them a **quantified 0–100 Job-Ready Score** with daily 5-minute action plans.

---

## 🚀 Core Features

| Feature | Description |
|---|---|
| 🎙️ **Voice-First Input (7 Languages)** | Speak comfortably in **Telugu (`తెలుగు`), Hindi (`हिन्दी`), Tamil (`தமிழ்`), Kannada (`ಕನ್ನಡ`), Marathi (`मराठी`), Bengali (`বাংলা`), or Indian English (`en-IN`)**. Zero typing needed. |
| 📄 **Honest Resume Engine** | Generates a 1-page structured CV across **3 templates** (*Classic, Modern, Compact*) with an **automated vague-line checker** that replaces empty claims with concrete metrics. Instant client-side **A4 PDF download**. |
| 🎯 **5 Best-Fit Role Matches** | Analyzes candidate skills and scores match percentages (40%–99%) for roles like *Customer Operations Associate, Technical Support, Junior Electrician, Billing Specialist*, highlighting missing skills. |
| 💼 **JD-Tailored Voice Mock Interview** | AI asks 5–6 role-specific questions by voice and text. Candidates answer by microphone and receive instant scores (*Clarity, Confidence, Content out of 5*) and **"Your answer vs a stronger answer"** built only from their real facts. |
| 🗣️ **Raw Spoken English Fluency Test** | Uses raw browser speech recognition to accurately capture **speech pace (WPM)**, **filler word count (`um`, `uh`, `actually`)**, and grammar without automated autocorrect masking mistakes. |
| 📈 **Transparent Job-Ready Score** | Quantified 0–100 score computed via an open formula: `Resume (25) + Interview (35) + Fluency (25) + 7-Day Plan (15) = 100`. |
| 📅 **7-Day Action Plan** | Breaks weaknesses into **5-minute daily bite-sized tasks** that candidates tick off day-by-day to boost their readiness score. |
| 🏢 **Organisation & Placement Dashboard** | Dedicated cohort tracking for **colleges, vocational ITIs, and hiring teams**. Generate group invite codes (`DECCAN-2026`), monitor First vs Latest interview improvements, and **Export CSV reports** without accessing candidate raw audio. |
| 🔒 **Zero Audio Storage (Privacy by Design)** | In-memory audio processing. **No voice recordings are ever saved to disk or logged**. One-click **"Delete My Data"** option in Settings. |

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    User([Candidate / Job Seeker]) -->|Speaks in Telugu, Hindi, etc.| Mic[Microphone Capture]
    
    subgraph STT ["Speech-to-Text Layer"]
        Mic -->|Free Browser SpeechRecognition| BrowserSTT[Web Speech API (te-IN, hi-IN, en-IN)]
        Mic -.->|Optional Enterprise Mode| WisprSTT[Wispr Flow REST / WS API]
    end

    BrowserSTT --> Transcript[Confirmed Text Transcript]
    WisprSTT --> Transcript

    subgraph LLM ["AI Intelligence Layer (Google Gemini 2.5 Flash)"]
        Transcript --> RouteLLM["Server Route /api/llm"]
        RouteLLM --> SchemaCheck{Zod Schema Validation}
        SchemaCheck -->|Structured JSON| GeminiAI[Google Gemini 2.5 Flash API]
        SchemaCheck -.->|Offline Fallback| HeuristicAI[Deterministic Fallback Engine]
    end

    GeminiAI --> Outputs
    HeuristicAI --> Outputs

    subgraph Outputs ["Generated Deliverables"]
        Outputs --> Resume["1-Page A4 PDF Resume"]
        Outputs --> Roles["5 Best-Fit Role Matches"]
        Outputs --> Interview["Adaptive Mock Interview & Fixes"]
        Outputs --> Fluency["Pace, Fillers & Fluency Report"]
        Outputs --> Plan["7-Day Daily Action Plan"]
    end

    subgraph DB ["Data Persistence"]
        Outputs --> Prisma[Prisma ORM]
        Prisma --> LocalDB[(SQLite dev.db / Cloud PostgreSQL)]
    end
```

---

## 🎨 UI/UX & Design Philosophy

- **Curved, Friendly Aesthetics**: Generous rounded containers (`rounded-3xl`, `rounded-2xl`, `rounded-full`) that feel welcoming to first-time digital users.
- **Layered Ambient Shadows**: Multi-elevation shadows (`box-shadow: 0 10px 30px -6px rgba(15,23,42,0.045)`) that create tactile hierarchy without visual clutter.
- **Accessible Typography**: High-legibility typography pairing **Plus Jakarta Sans** (headings) with **Inter** and Google **Noto Sans Indic fonts** for Telugu, Devanagari, Tamil, and Bengali scripts.
- **Touch-First Accessibility**: Minimum 48px touch targets, visible keyboard focus rings (`:focus-visible`), and zero layout-shifting hover animations.

---

## 💻 Tech Stack

| Domain | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 15 (App Router, Turbopack) | Server actions, API routes, fast streaming hydration |
| **Language** | TypeScript 5.7 | End-to-end type safety |
| **Styling** | Tailwind CSS 4.0 | Utility-first responsive styling with custom design tokens |
| **Icons** | Lucide React | Crisp, accessible SVG icons |
| **Animations** | Framer Motion | Smooth waveform audio bars and score ring animations |
| **AI / LLM** | Google Gemini 2.5 Flash (`/api/llm`) | Real-time resume writing, interview scoring, and guidance |
| **Realistic TTS** | ElevenLabs Turbo v2.5 (`/api/tts`) | Lifelike interviewer narration (George, Alice, Jessica, Daniel) |
| **Speech-to-Text** | Web Speech API + Wispr Flow Provider | Zero-cost native in-browser voice capture + optional enterprise API |
| **PDF Export** | `@react-pdf/renderer` & Client Canvas | High-fidelity vector A4 resume export |
| **Charts** | Recharts | Readiness breakdown and cohort progress visualization |
| **Authentication** | NextAuth.js (v4) | JWT session management with credentials provider & role-based routing |
| **Database ORM** | Prisma (v6) | Structured schema for Users, Seeker Profiles, Cohorts, and Organisations |

---

## 🛠️ Quickstart & Local Setup

### 1. Prerequisites
- **Node.js**: v18.18+ or v20+ recommended
- **npm** or **pnpm**
- Modern Chromium browser (Chrome, Edge, Brave) with microphone permissions enabled.

### 2. Clone and Install Dependencies
```bash
# Clone the repository
git clone https://github.com/your-username/jobvoice.git
cd jobvoice

# Install dependencies
npm install
```

### 3. Environment Configuration
Create your `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Review your `.env` settings:
```env
# Database connection (SQLite for local dev, PostgreSQL for cloud)
DATABASE_URL="file:./dev.db"

# NextAuth session configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="jobvoice-local-dev-secret-2026"

# Speech-to-Text: "browser" (Free Web Speech API) or "wispr" (Wispr Flow)
STT_PROVIDER="browser"
STT_MODE="live"
WISPR_API_KEY=""

# AI Reasoning: "live" (Google Gemini API) or "mock" (offline test heuristics)
LLM_MODE="live"
GEMINI_API_KEY="your_gemini_api_key_here"

# Default Launch Language
LAUNCH_LANG="te"
```

> [!TIP]
> **Free Google Gemini API Key**: Obtain a free API key with generous limits from [Google AI Studio](https://aistudio.google.com/).

### 4. Initialize Database & Seed Demo Data
```bash
# Push Prisma schema to local database
npx prisma db push

# Seed demo job seeker and organisation accounts
npm run db:seed
```

### 5. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser!

---

## 🔑 Demo Accounts for Immediate Testing

You can click **"Demo Access"** on `/login` or enter these credentials:

| Role | Email | Password | Access Highlights |
|---|---|---|---|
| **Job Seeker** | `seeker@jobvoice.demo` | `DemoSeeker@2026` | Story collection, Resume builder, 5 Role matches, Mock Interview, Fluency test, 7-Day plan |
| **Organisation Admin** | `org@jobvoice.demo` | `DemoOrg@2026` | Cohort management (`DECCAN-2026`), 12+ student analytics, First vs Latest scores, CSV export |

---

## 🧪 Testing Checklist

- [x] **Landing Page (`/`)**: Verify curved hero mic visual, India Skills Report stats, 7-gaps matrix, interactive product preview tabs, language band, and FAQ accordion.
- [x] **Voice Story (`/app/story`)**: Select language (Telugu, Hindi, Tamil, English), record your work story, answer follow-up questions, and generate your resume.
- [x] **Resume Builder (`/app/resume`)**: Toggle between Classic, Modern, and Compact templates, run the vague-line checker, and download the A4 PDF.
- [x] **Role Exploration (`/app/roles`)**: Review 5 best-fit role matches with percentage scores and gap analysis.
- [x] **Voice Mock Interview (`/app/interview`)**: Answer role questions via microphone; verify 3-metric score (*Clarity, Confidence, Content out of 5*) and *"Your answer vs stronger answer"*.
- [x] **English Fluency (`/app/fluency`)**: Speak 3 English phrases; view WPM pace, detected filler words, and actionable pronunciation fixes.
- [x] **Action Plan (`/app/plan`)**: Review your 7-day personalized plan and check off daily 5-minute tasks to raise your Job-Ready Score.
- [x] **Organisation Dashboard (`/org`)**: View cohort readiness benchmarks, review member interview curves, and click **Export CSV**.
- [x] **Data Privacy (`/app/settings`)**: Test 1-click **"Delete My Data"** to wipe all candidate records instantly.

---

## 🌐 Deploying to Production (Vercel + Cloud Database)

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "feat: complete JobVoice release"
   git push origin main
   ```
2. **Deploy on Vercel**:
   - Import the repository into [Vercel](https://vercel.com).
   - In **Project Settings -> Environment Variables**, add:
     - `GEMINI_API_KEY`: Your Google Gemini API key
     - `LLM_MODE`: `live`
     - `STT_PROVIDER`: `browser`
     - `STT_MODE`: `live`
     - `NEXTAUTH_URL`: `https://your-deployment-name.vercel.app`
     - `NEXTAUTH_SECRET`: A secure 32-character string
     - `DATABASE_URL`: Your cloud database connection string (Supabase / Neon / Firebase)
3. **Deploy**: Click **Deploy** and your live URL will be ready in under 2 minutes!

---

## 🛡️ Security, Privacy & Ethics

- **No Raw Audio Storage**: Spoken audio is converted into temporary in-memory streams, transcribed, and immediately discarded. No audio recordings are saved to disk or server databases.
- **Client Key Isolation**: Secret API keys (`GEMINI_API_KEY`, `WISPR_API_KEY`, `NEXTAUTH_SECRET`) remain strictly server-side inside Next.js API routes (`/api/llm`, `/api/stt`).
- **Ethical AI Guarantee**: JobVoice explicitly clarifies that all scores and AI feedback are practice guidance. We never ask candidates for money in exchange for job placements.

---

## 📄 License

Distributed under the **MIT License**. Built with ❤️ for Indian job seekers.
