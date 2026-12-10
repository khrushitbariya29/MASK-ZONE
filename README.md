# Face Mask Detection System: AI Capstone Project

> **Academic Year:** 2026-2027  
> **Institution:** Galaxy English Medium School, Fudam, Diu  
> **Curriculum & Board:** Central Board of Secondary Education (CBSE), New Delhi  
> **Class:** XII A  
> **Submission:** IBM Platform Submission (Planned 19-12-2026)

---

## 🚀 Overview

The **Face Mask Detection System** is a production-quality, animated, responsive web platform and real-time computer vision application. It combines an authentic AI capstone project storytelling logbook with an **on-device, in-browser live webcam detector**.

### Key Highlights
- **100% On-Device Inference:** Visual processing executes locally using the browser's WebGL / CPU runtime via TensorFlow.js. No video stream, image, or biometric vector is transmitted over the network.
- **Strict Single Source of Truth:** All project facts, empathy quotes, team roles, and milestone dates are derived verbatim from the official capstone logbook.
- **Accessible & Motion-Disciplined:** Built to WCAG 2.2 AA standards, with dark/light theme switching, full keyboard navigability, and complete `prefers-reduced-motion` compliance.

---

## 🛠️ Tech Stack

- **Framework:** Vite + React 18 + TypeScript
- **Styling:** Tailwind CSS with custom design tokens & glassmorphic cards
- **Icons:** Lucide React (inline SVGs)
- **Computer Vision Runtime:** TensorFlow.js (`@tensorflow/tfjs`) adapter with Google Teachable Machine image model support
- **Audio Feedback:** Web Audio API client-side oscillator (opt-in; default OFF)

---

## 📦 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or later; tested on v24.18)
- npm (v9.0 or later)

### 2. Installation
```bash
git clone <repository-url>
cd face-mask-detection
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or the port displayed in your terminal).

### 4. Build for Production
```bash
npm run build
```
The compiled, production-ready static assets will be output to `/dist`.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🧠 How to Swap / Update the AI Model

The application uses an adapter pattern in `src/detector/modelAdapter.ts` with model files stored in `public/model/`.

To replace the model with your own Google Teachable Machine export:
1. Navigate to [Google Teachable Machine](https://teachablemachine.withgoogle.com/train/image).
2. Train a vision model with two classes:
   - `With Mask`
   - `Without Mask`
3. Click **Export Model** -> select **TensorFlow.js** -> **Download model**.
4. Extract the three downloaded files into `public/model/`:
   - `model.json`
   - `metadata.json`
   - `weights.bin`
5. The application detects these files and loads the neural network directly. If files are not present, it gracefully falls back to an interactive client simulation mode for testing.

---

## 📁 Project Architecture

```
/
├─ index.html                     # HTML5 shell, OpenGraph, JSON-LD Schema
├─ package.json                   # Dependencies and scripts
├─ vite.config.ts                 # Vite bundler configuration
├─ tailwind.config.js             # Design tokens and breakpoints
├─ tsconfig.json                  # TypeScript compiler settings
├─ public/
│  ├─ model/                      # Teachable Machine model directory
│  │  └─ README.md
│  ├─ favicon.svg                 # Scalable vector shield/mask logo
│  ├─ robots.txt                  # Search engine crawl rules
│  └─ sitemap.xml                 # XML sitemap
├─ src/
│  ├─ main.tsx                    # Root mounting script
│  ├─ App.tsx                     # Top-level composition
│  ├─ styles.css                  # CSS tokens, fluid scales, and reduced motion
│  ├─ config.ts                   # Sensitive toggles, thresholds, smoothing
│  ├─ content/
│  │  └─ projectData.ts           # Single source of truth for all text
│  ├─ components/
│  │  ├─ Nav.tsx                  # Sticky nav with progress & theme toggle
│  │  ├─ Hero.tsx                 # Headline, trust chips & animated scan scene
│  │  ├─ Problem.tsx              # Pull-quote carousel & Today vs AI comparison
│  │  ├─ Empathy.tsx              # 2x2 grid & 8 feeling chips
│  │  ├─ Solution.tsx             # 5 ideas, selection animation & 7 benefit cards
│  │  ├─ Detector.tsx             # Centrepiece live webcam detector
│  │  ├─ DataEthics.tsx           # Data plan table & 5 ethics pillars
│  │  ├─ Testing.tsx              # 4-quadrant feedback & local rating form
│  │  ├─ Team.tsx                 # Full certificate names & guided-by strip
│  │  ├─ Timeline.tsx             # 8 planned phases & Meetings 2 and 3
│  │  ├─ Footer.tsx               # School credentials & privacy policy
│  │  ├─ Modal.tsx                # Accessible ARIA modal dialog
│  │  ├─ PlaceholderBlock.tsx     # Labelled dashed editable blocks
│  │  └─ ThemeToggle.tsx          # Dark/light mode switcher
│  ├─ detector/
│  │  ├─ modelAdapter.ts          # TFJS / Teachable Machine model loader
│  │  ├─ faceFinder.ts            # Face region localization heuristic
│  │  ├─ smoothing.ts             # Rolling average & bounding box lerp
│  │  ├─ drawOverlay.ts           # Plain canvas drawing routines
│  │  ├─ useCamera.ts             # Stream lifecycle & permission hook
│  │  └─ useDetector.ts           # Main detection state machine hook
│  └─ hooks/
│     ├─ useActiveSection.ts      # Active scroll section observer
│     ├─ useReducedMotion.ts      # Accessibility reduced-motion listener
│     └─ useReveal.ts             # Intersection observer reveal hook
├─ CONTENT_TODO.md                # Audit of all [BLANK IN DOC] items
├─ DEPLOY.md                      # Production deployment guide (HTTPS note)
└─ README.md                      # This file
```

---

## 🔒 Privacy & Security

- **No Server Recording:** Video streams are piped directly to an HTML `<video>` element and evaluated in volatile memory.
- **Zero Third-Party Trackers:** No analytics, advertising cookies, or behavioral trackers are included.
- **Student Privacy:** All student avatars are generated programmatically as initials; student phone numbers, email addresses, and photographs are omitted.

---

## 📄 License & Attribution

Developed by the students of Class XII A, Galaxy English Medium School, Fudam, Diu, under the academic mentorship of Mr. Priyank Ranjit Solanki and Mr. Jobin K. George.
