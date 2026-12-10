# Changelog — Mask Zone AI Restructure

> **Project:** Mask Zone AI (`https://mask-zone-ai.netlify.app/`)  
> **Scope:** Product-first UI/UX restructure, detector reliability fixes, performance & SEO optimization, and CBSE Class XII AI Capstone documentation consolidation.

---

## 1. What Changed & Moved

### Navigation, Hero & Section Order
- **New 8-Section Order (`src/App.tsx`):**
  1. Sticky Navbar (`Nav.tsx`) — Logo, 5 anchor links (`Detect`, `Features`, `How it works`, `Tech`, `About`), EN/GU switcher, Dark/Light `ThemeToggle`, primary `"Try Detection"` CTA, and accessible mobile drawer (`< 1024px`).
  2. Compact Hero (`Hero.tsx`, `#home`) — Single `<h1>`, one subline, two buttons (`Start Detection`, `Learn More`), and 3 trust chips (`Runs on-device`, `No video uploaded`, `Real-time`). Height kept compact (`~414px` at `1440×900`) so `#detect` is visible directly after the hero.
  3. **Main Detection Tool (`Detector.tsx`, `#detect`)** — Moved up from position 10 directly under the hero.
  4. **Core Features & Benefits (`Features.tsx`, `#features`)** — 6 focused capability cards.
  5. **How It Works (`HowItWorks.tsx`, `#how-it-works`)** — 4-step stepper (`01 Capture`, `02 Detect face`, `03 Classify`, `04 Result`), vertical on mobile and horizontal on desktop.
  6. **Technology Stack (`TechStack.tsx`, `#tech`)** — Documents real in-repo libraries/APIs (`React 18`, `TypeScript`, `Vite`, `Tailwind CSS`, `TensorFlow.js / Teachable Machine Adapter`, `Canvas 2D`, `WebRTC`, `Web Audio API`) and actual `TeachableMachineAdapter` + `BiometricAnalyzer` runtime behavior.
  7. **About / Project Info (`AboutCapstone.tsx`, `#about`)** — Team grid (`3×2` balanced with faculty supervision card), modals (`Official Logbook PDF`, `AI Glossary`, `Certificate`, `Acknowledgment`, keyboard-accessible HD portrait zoom), and 5 accordions holding Problem Scoping / Empathy Map, Brainstorming / Data Plan / Ethics Pillars, Testing Feedback Grid & Local Form, 8-Phase Timeline & Meetings #2/#3, and Editable Logbook `PlaceholderBlock` chapters.
  8. **Footer (`Footer.tsx`)** — Logo, privacy summary, 5 nav links, school & CBSE Code 843 credit, Privacy modal, Logbook trigger, and Back-to-top button.

### Detection Tool Upgrades (`Detector.tsx`, `useDetector.ts`)
- Added **Upload Image | Live Camera** segmented tabs (checking `navigator.mediaDevices.getUserMedia` browser support).
- Added drag-and-drop photo zone, file picker, **Detect** (re-run), and **Clear** controls, plus side-by-side Result panel on desktop (`lg:grid-cols-12`).
- Added explicit plain-language error & recovery states for: **Invalid Image File** (non-image MIME/extension or decode failure), **Model Loading / Failed Load** with non-blocking progress bar and Retry button, **Camera Permission Denied / Not Found / Insecure Context / Unsupported Browser**, and **No Face Found** / **Low Confidence**.
- Fixed bug in `useDetector.ts` where `processFrame` RAF loop could spin or overwrite static `sampleImageSrc` images, wired the sensitivity slider (`threshold` 50%–95%) to emit `UNCERTAIN` cleanly, and ensured `resetToIdle` clears previous telemetry/scores.

### Design System, Performance, Accessibility & SEO
- **CSS Tokens (`src/styles.css`, `tailwind.config.js`):** Consolidated into `:root` and `.dark` (`#070B14`) tokens (colours, 4/8px scale, radius, shadows, fluid `clamp()` type scale, z-index, `scroll-margin-top`), single font family (`Inter`), unified `.card` / `.btn-primary` / `.btn-secondary` wrapped inside `@layer components` (fixing Tailwind utility specificity on mobile), fixed Light Mode contrast, 44px minimum touch targets, `useReveal` `IntersectionObserver` scroll fades (`transform` + `opacity` only), and `@media (prefers-reduced-motion: reduce)`.
- **Accessibility:** Keyboard-accessible team portrait modal buttons, single `<h1>` per page (`LogbookModal` heading changed to `<h2>`), `role="dialog"` + `aria-modal="true"` + Escape focus management on `LogbookModal`, `radiogroup` roles on feedback ratings, explicit `<label>` on threshold slider.
- **Media & Bundle:** Converted 5 team portraits to WebP (`35–44 KB` each with `width`/`height` + `loading="lazy"`), created `public/og-image.png` (`1200×630`), dropped `framer-motion` from app imports (reducing minified JS bundle from `543.40 kB` to `293.81 kB`).
- **SEO (`index.html`, `public/robots.txt`, `public/sitemap.xml`):** Updated `og:url`, `canonical`, `sitemap.xml`, `robots.txt` to `https://mask-zone-ai.netlify.app/`, pointed `og:image`/`twitter:image` to `https://mask-zone-ai.netlify.app/og-image.png`, and added `<noscript>` notice.

---

## 2. What Was Removed & Why
- **Unused / Duplicate Components Deleted:** `Problem.tsx`, `DataEthics.tsx` (dead duplicates on disk).
- **Redundant Verbose Sections Consolidated:** `Overview.tsx`, `ProblemScoping.tsx`, `Empathy.tsx`, `Solution.tsx`, `DataAcquisition.tsx`, `DataExploration.tsx`, `AiModelling.tsx`, `ModelEvaluation.tsx`, `AiEthicsSdg.tsx`, `Testing.tsx`, `Team.tsx`, `Timeline.tsx`, `DocumentationVideo.tsx` (merged into `Features`, `HowItWorks`, `TechStack`, and `AboutCapstone` accordions so the main tool sits directly below the hero without losing real logbook content).
- **Decorative Blobs & Mock UI Removed:** `AmbientGlow.tsx` infinite blurred orbs; Hero's looping synthetic SVG face scanner; Detector's fake `"Mask ON"` / `"No Mask"` force-override buttons (`force_mask` / `force_nomask`), `"Interactive Simulator"` button, and idle fake telemetry defaults (`80%` / `85%` / `90%`); non-functional Video Pitch Play button; and unverified synthetic accuracy/dataset figures (`96.4%`, `1,420 samples`, `N=213`) plus fictional sample interviews in `src/content/projectData.ts`.
- **Duplicate JPG Assets Deleted:** Removed unoptimized/duplicate `.jpg` files in `public/team/`, retaining the 5 optimized `.webp` portraits.

---

## 3. Protected Code Left Untouched
- `src/config.ts`
- `src/detector/useCamera.ts` (`getUserMedia`, error handling, `videoRef`)
- `src/detector/modelAdapter.ts` (`TeachableMachineAdapter`, TF.js CDN dynamic loading, `/model/` loader)
- `src/detector/biometricAnalyzer.ts` (pixel-based cheek-to-airway biometric analysis)
- `src/detector/faceFinder.ts`
- `src/detector/smoothing.ts`
- `src/detector/drawOverlay.ts` (`canvasRef` 2D bounding box and HUD drawing)
- Core inference, 15 FPS throttling, snapshot generation, and Web Audio alert chime logic inside `src/detector/useDetector.ts`.

---

## 4. Items Needing Your Decision
1. **Deploy Trained TF.js Weights (`/public/model/`):** Currently `/public/model/` only contains `README.md`. When your Teachable Machine model (`model.json`, `metadata.json`, `weights.bin`) is ready, place the 3 files in `public/model/` and `TeachableMachineAdapter` will load them automatically.
2. **Complete `[BLANK IN DOC]` Logbook Fields:** Several student logbook fields inside **About → Accordion 5 (Editable Student Logbook Chapters)** (`localIssues`, `userInterviews`, `observedBehaviour`, `currentStepsDifficulties`, `priorityGridScores`, `testUsers`, `observationsDuringTesting`, `refinementsImprovements`, `collaborationAccount`, `memberReflections`, `videoUrlPassword`, `communicationsPlan`) were restored to `[BLANK IN DOC]` rather than keeping fabricated placeholder names/numbers. Your team can fill them in directly in `src/content/projectData.ts` or via the in-browser editor.
