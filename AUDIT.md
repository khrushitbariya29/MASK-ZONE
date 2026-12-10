# Codebase & UX Audit — Mask Zone AI (`face-mask-detection`)

> **Audit Status:** STEP 0 Complete (No source code edited yet).  
> **Project Root:** `C:\Users\khrus\.gemini\antigravity\scratch\face-mask-detection`  
> **Live URL:** `https://mask-zone-ai.netlify.app/`

---

## 1. Codebase Inventory Read

| Layer | Files Audited |
|---|---|
| **Entry & Config** | `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `netlify.toml`, `public/robots.txt`, `public/sitemap.xml`, `public/model/README.md`, `DEPLOY.md`, `CONTENT_TODO.md` |
| **App Shell & Styles** | `src/main.tsx`, `src/App.tsx`, `src/config.ts`, `src/styles.css`, `src/content/projectData.ts` |
| **Detector Engine** | `src/detector/modelAdapter.ts`, `src/detector/useCamera.ts`, `src/detector/useDetector.ts`, `src/detector/biometricAnalyzer.ts`, `src/detector/faceFinder.ts`, `src/detector/smoothing.ts`, `src/detector/drawOverlay.ts` |
| **Hooks** | `src/hooks/useActiveSection.ts`, `src/hooks/useReducedMotion.ts`, `src/hooks/useReveal.ts` |
| **UI Components** | `Nav.tsx`, `ThemeToggle.tsx`, `AmbientGlow.tsx`, `Hero.tsx`, `Overview.tsx`, `Problem.tsx` *(unused)*, `ProblemScoping.tsx`, `Empathy.tsx`, `Solution.tsx`, `DataAcquisition.tsx`, `DataExploration.tsx`, `DataEthics.tsx` *(unused)*, `AiModelling.tsx`, `ModelEvaluation.tsx`, `Detector.tsx`, `AiEthicsSdg.tsx`, `Testing.tsx`, `Team.tsx`, `Timeline.tsx`, `DocumentationVideo.tsx`, `Footer.tsx`, `Modal.tsx`, `LogbookModal.tsx`, `GlossaryModal.tsx`, `PlaceholderBlock.tsx` |

---

## 2. Current Section Order & Purpose

`src/App.tsx` currently renders **15 full-page sections** vertically before the footer:

| # | Section / Component | DOM ID | Current Purpose | Placement Assessment |
|---|---|---|---|---|
| 0 | `Nav.tsx` | — | Fixed header with 10 section links, language toggle, theme toggle, Glossary button, Logbook PDF button, "Try Live Demo" CTA | Too many top links (10); broken utility tokens (`bg-surface/80`, `border-border/80`, `h-18`) |
| 1 | `Hero.tsx` | `#home` | Announcement pills, H1, subtitle, 3 CTAs, 3 trust chips, large looping animated HUD face scanner | **Oversized (~90–100vh)**; pushes the real tool far down the page |
| 2 | `Overview.tsx` | `#overview` | Abstract, 4 objectives, beneficiaries, scope, impact, 8 quick-facts cards | Buries the main detection tool even deeper |
| 3 | `ProblemScoping.tsx` | `#problem` | 4Ws Canvas, quote carousel, Today vs AI cards, 2 editable `PlaceholderBlock` cards | Academic logbook content placed before the product |
| 4 | `Empathy.tsx` | `#users` | 2×2 Empathy Map (Say/Think/Do/Feel) + 3 `PlaceholderBlock` cards | Repeats quotes already shown in ProblemScoping |
| 5 | `Solution.tsx` | `#solution` | 5 brainstormed ideas, decision matrix accordion, 7 advantages (4+3 grid), 1 `PlaceholderBlock` | Mixes core benefits with academic decision log |
| 6 | `DataAcquisition.tsx` | `#data-acquisition` | 4-phase collection flowchart + 3-row Data Plan table | Academic logbook detail |
| 7 | `DataExploration.tsx` | `#data-exploration` | Dataset stats (`1,420 frames`, class/lighting/material tabs) + 4 preprocessing cards | Academic / unverified dataset figures (see Section 3) |
| 8 | `AiModelling.tsx` | `#ai-modelling` | Architecture summary, 5-stage pipeline inspector, 3 limitations | Partially contradicts actual runtime when `/public/model/` is empty |
| 9 | `ModelEvaluation.tsx` | `#model-evaluation` | 96.4% accuracy cards, 2×2 confusion matrix (`N=213`), comparison table | Academic metrics not backed by an exported `model.json` in repo |
| 10 | **`Detector.tsx`** | **`#demo`** | **MAIN PRODUCT: Live camera + image upload mask detector** | **CRITICAL: Buried 10th (~7,000+ px down the page)** |
| 11 | `AiEthicsSdg.tsx` | `#ethics-sdg` | 5 Ethics Pillars (modal on click) + SDG 3 & SDG 11 cards | Academic logbook content |
| 12 | `Testing.tsx` | `#testing` | 4-cell feedback grid, local-only feedback form, 3 `PlaceholderBlock` cards | Academic logbook + form |
| 13 | `Team.tsx` | `#team` | 5 team member cards, faculty strip, certificate/acknowledgment modals, 2 `PlaceholderBlock` cards | Academic capstone credits |
| 14 | `Timeline.tsx` | `#timeline` | 8-phase vertical timeline, Meetings 2 & 3, 2 `PlaceholderBlock` cards | Academic logbook |
| 15 | `DocumentationVideo.tsx` | `#documentation` | Logbook dossier card + non-functional video player card | Dead play button + placeholder YouTube URL |
| 16 | `Footer.tsx` | — | Summary, 11 chapter links, Logbook/Glossary triggers, Privacy modal, Back-to-top | Clean structure; links need updating to match new order |

---

## 3. Redundant, Duplicated, Decorative & Unverified Content

### A. Dead / Unused Code & Duplicate Files
- **`src/components/Problem.tsx`**: Unused duplicate of `ProblemScoping.tsx` (both have identical quote carousel, Today vs AI cards, and `PlaceholderBlock`s).
- **`src/components/DataEthics.tsx`**: Unused earlier version of `DataAcquisition.tsx` + `AiEthicsSdg.tsx`. Note: its 2 `PlaceholderBlock`s (`aiToolUsed`, `modelOutputsActions`) were orphaned when `DataEthics` was replaced in `App.tsx`.
- **Unused Team Images in `public/team/`**: Contains 11 `.jpg` files (`~1.33 MB`), including 5 unreferenced originals (`jaimik.jpg`, `khrushit.jpg`, `manthan.jpg`, `prince.jpg`, `rutvik.jpg`) and `MANTHAN (1).jpg`, alongside the 5 active `*_clear.jpg` files.

### B. Redundant / Repeated Content Across Active Sections
- **Empathy quotes (`Say`, `Think`, `Do`)** appear 3 times: in `ProblemScoping.tsx` (carousel), `Empathy.tsx` (2×2 grid), and `LogbookModal.tsx`.
- **Privacy & On-Device claims** repeat across `Nav`, `Hero`, `Overview`, `DataAcquisition`, `AiModelling`, `Detector`, `AiEthicsSdg`, `Footer`, and `LogbookModal`.
- **Editable `PlaceholderBlock` boxes**: 12 dashed admin-style edit boxes (`Copy` / `Edit Note` storing to `localStorage`) clutter the public user experience across `ProblemScoping`, `Empathy`, `Solution`, `Testing`, `Team`, and `Timeline`.
- **Duplicate section numbers & mismatch**: Sections say `01` through `14` while `Hero` is unnumbered and `Nav` skips numbers cleanly.

### C. Decorative / Mock Elements & Accuracy Rules Check
1. **`Hero.tsx` Right-Side Animated Face SVG (`max-w-md aspect-square`)**: Looping synthetic scan animation (`sceneStep` interval) occupies prime above-the-fold space that should reveal the real tool.
2. **`AmbientGlow.tsx`**: Two large infinite-looping blurred orbs (`blur-[130px]`, `blur-[140px]`) + `mousemove` spotlight add GPU compositing load with zero functional value.
3. **`Detector.tsx` Mock / Override Controls & Idle Telemetry**:
   - Mode buttons `"⚡ Auto AI"`, `"✓ Mask ON"`, `"✕ No Mask"` (`detectionMode = 'force_mask' | 'force_nomask'`) force fake `96%` results regardless of camera/image input — violating the **NO fake detection results** hard rule.
   - `startSimulatedLiveDemo` / `triggerQuickSample` synthetic avatar fallback runs when camera fails or model files are absent — violates **NO mock UI / NO fake detection results** (real browser pixel/landmark inference or real TF.js should run on real user image/video, or clearly report missing model/camera error with recovery actions).
   - Diagnostics panel shows `Tonal Disparity Δ: Calibrated (80%)`, `Illumination: 85% OPTIMAL`, `Alignment: 90% OPTIMAL` **even when idle with zero input** (fake default readings).
4. **Unverified Model Metrics & Model Files Reality (`public/model/`):**
   - `/public/model/` currently contains **only `README.md`** — `model.json`, `metadata.json`, and `weights.bin` are **absent**.
   - Consequently, `TeachableMachineAdapter.load()` gets a `404` on `/model/model.json` and runs **`BiometricAnalyzer` (cheek-vs-airway RGB heuristic)** instead of TensorFlow.js MobileNet v2.
   - **Important for Step 1/Step 6 decisions:** `projectData.ts` (`overview.facts`, `dataExploration`, `aiModelling`, `modelEvaluation`) lists `1,420 samples`, `MobileNet v2`, `96.4% accuracy`, `95.8% precision`, `97.1% recall`, and a `213-sample confusion matrix`. None of these are backed by exported model files or test logs in the repository. Per Hard Rules (*"NO fake stats, testimonials or accuracy numbers"* and *"architecture/dataset/accuracy ONLY if documented in the project"*), we should either mark these as planned/documented capstone targets or flag to you for confirmation on whether to keep them clearly labeled as logbook-reported or trim unverified numbers.
5. **`DocumentationVideo.tsx`**: Center `Play` button only toggles a boolean `isPlaying` with no video source attached, plus references `https://youtu.be/GalaxyDiu-MaskZone-AI-Pitch` (placeholder URL in `projectData.ts`).

---

## 4. Important Features Buried & UX Gaps in the Detector

1. **Tool Visibility**: `#demo` (`Detector.tsx`) is currently the 10th section on the page; users must scroll past ~7,000px of school documentation before reaching the tool.
2. **Detector UX vs Step 1 Requirements**:
   - **Missing Segmented Control** (`Upload Image | Live Camera`).
   - **Missing Drag-and-Drop Zone** and **Clear / Reset Image** button on upload.
   - **Missing File Type Validation**: `<input accept="image/*">` allows dropping or forcing non-image files with no error state/message (e.g., uploading a `.txt` or `.pdf` silently fails on `img.onload`).
   - **Broken Static Image Loop (`useDetector.ts`)**: `processSampleImage` sets `detectorState = 'running'`, triggering the `requestAnimationFrame(processFrame)` effect. Inside `processFrame`, `!hasLiveVideo && !isSimulated` spins the RAF loop endlessly doing nothing (or overwrites the uploaded image if `isSimulated` was previously `true`).
   - **Ignored Sensitivity Slider**: `threshold` (`50%–95%`) is read in diagnostics UI, **but `useDetector.ts` line 186 hardcodes `>= 0.50`** instead of comparing against `threshold`, and `UNCERTAIN` status is never emitted!
   - **No "No Face Found" Handling on Uploaded Images**: `FaceFinder.findFace()` and `BiometricAnalyzer.analyzeFrame()` both default to `faceFound: true` with a centered box, so uploading a blank wall or landscape falsely outputs `NO MASK` or `MASK ON`!
   - **No Face Count Readout**: Result panel lacks detected face count.
   - **No Explicit Model Load Progress / Failed-Load Error State**: `TeachableMachineAdapter.load()` silently catches errors and returns `true` with `isSimulatedMode = true`, hiding actual load status/errors.

---

## 5. Typography, Spacing, Colour & Button Inconsistencies

- **Fonts**: 3 display/body/mono fonts loaded from Google Fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`) alongside `-apple-system / SF Pro Display / SF Pro Text` in `tailwind.config.js` and `styles.css`, plus `font-serif` in `LogbookModal.tsx` and `Team.tsx`.
- **Theme Token Conflict**:
  - `index.html` `<meta name="theme-color" content="#070B14" />` vs `.dark { --bg: #000000; }`.
  - Tailwind utility classes mix `brand-*`, `apple-*`, `sky-*`, `teal-*`, `purple-*`, `rose-*`, `amber-*`, `emerald-*`, and undefined tokens (`bg-surface/80`, `border-border/80`, `h-18`, `border-3` in `Detector.tsx` line 352).
- **Light Mode Breakages**:
  - `.btn-primary` in `styles.css` is `#FFFFFF` background with `#000000` text in **both** dark and light mode (white pill on `#FFFFFF`/`#F5F5F7` background!).
  - `.btn-secondary` uses `rgba(255,255,255,0.06)` and `border-white/12`, nearly invisible in light mode.
  - `Hero.tsx` uses `bg-black/40`, `bg-white/[0.04]`, `text-neutral-300`, `border-white/10` — fails in light mode.
  - `Empathy.tsx` uses `text-rose-300` on light cards.
  - `Nav.tsx` active indicator pill uses `bg-white text-black`, blending into white light-mode background.
- **Vertical Padding**: Sections alternate between `py-12 md:py-16` (`Detector`) and `py-14 md:py-20` (all others), with large card margins (`mb-10 md:mb-12`, `mb-14`) producing excessive vertical height.

---

## 6. Broken Interactions, Navigation & Responsive Issues

1. **Navbar (`Nav.tsx`)**: 10 nav links (`Home`, `Overview`, `Problem`, `Solution`, `Data Lab`, `Modelling`, `Live Demo`, `Team`, `Timeline`, `Dossier`) + 4–5 right-side buttons crowd desktop `1024px` (`lg:`) viewports and omit `#data-acquisition`, `#model-evaluation`, `#ethics-sdg`, `#testing`, `#users`.
2. **Broken Play Button (`DocumentationVideo.tsx`)**: Clicking Play toggles `isPlaying` visually with no video element or playback.
3. **Synchronous Snapshot Image Draw (`useDetector.ts:405-408`)**: Draws `sampleImageSrc` via `new Image()` without checking `.complete`, and draws timestamp `"AI CAPSTONE · MASK DETECTOR"`.
4. **Responsive Layout (360px / 768px / 1024px / 1440px)**:
   - `Hero.tsx` on `360px` mobile stacks 3 pill badges + huge H1 + 3 full-width buttons + 3 trust cards + square HUD widget (>1300px tall before any real tool appears).
   - `Detector.tsx` stacks controls/telemetry below a full-width viewport rather than placing Result beside Media on desktop (`lg:`).
   - Controls bar in `Detector.tsx` wraps 8+ icon buttons + 3 mode pills + sensitivity slider awkwardly at `360px`–`480px`.
   - Sub-44px touch targets: preset buttons (`py-0.5`), sample buttons (`py-1`), star buttons (`p-1`), and `Nav` language button (`p-2`).

---

## 7. Accessibility Audit

1. **Contrast**: White-on-white `.btn-primary` in light mode, `text-rose-300` in light mode (`Empathy.tsx`), `text-brand-muted` (`#86868B` on `#161619` is ~4.3:1, borderline AA for small `10px–11px` labels).
2. **Keyboard Navigation**:
   - `Team.tsx:44-47`: Portrait `<div onClick={...}>` has no `role="button"`, `tabIndex={0}`, or `onKeyDown` handler.
   - `LogbookModal.tsx`: Missing Escape key handler, focus trap, and `role="dialog"` / `aria-modal="true"` (unlike `Modal.tsx` and `GlossaryModal.tsx`).
   - `Modal.tsx`: Escape works, but lacks Tab focus trapping inside the modal.
3. **ARIA & Form Labels**:
   - `Testing.tsx:207, 238`: `<label>` for ratings is not associated with controls (`role="radiogroup"` missing).
   - `Detector.tsx:864`: Range `<input>` uses `aria-label` but no visible `<label htmlFor>`.
4. **Heading Hierarchy**:
   - `LogbookModal.tsx` renders an `<h1>` inside the modal while `Hero.tsx` already has an `<h1>`.
   - Multiple `<h4>` / `<h3>` skips in `Overview.tsx` and `Team.tsx`.
5. **Images**: Team portraits have `alt={member.name}`, no explicit `width`/`height` attributes, and use `loading="eager"`.

---

## 8. Performance, SEO & Sharing Audit

1. **JS Bundle Size**: `dist/assets/index-*.js` is **543.40 kB** (`151.53 kB` gzipped), exceeding Vite's 500 kB chunk warning — driven largely by `framer-motion` across all 15 sections.
2. **Images**: `public/team/` has 11 unoptimized `.jpg` files (`~1.33 MB`), `loading="eager"`, no WebP/AVIF formats, and no `width`/`height` attributes.
3. **Fonts & Blocking Head**: 3 external Google Fonts families loaded synchronously via `<link rel="stylesheet">`.
4. **Model Loading**: `/public/model/` has no `model.json`/`weights.bin`; `TeachableMachineAdapter` only checks `/model/model.json` upon user clicking Start Camera/Upload (good lazy behavior, but status/progress isn't surfaced cleanly and TF.js CDN scripts lack visual load progress).
5. **SEO / Open Graph (`index.html`, `robots.txt`, `sitemap.xml`)**:
   - `og:url` is placeholder `https://facemaskdetection.school.edu/` instead of `https://mask-zone-ai.netlify.app/`.
   - `sitemap.xml` and `robots.txt` reference `https://facemaskdetection.school.edu/`.
   - `<link rel="canonical" ...>` is **missing**.
   - `og:image` and `twitter:image` point to `/favicon.svg` instead of a `1200×630` raster share image.
   - `<noscript>` fallback message is **missing**.

---

## 9. PROTECTED CODE INVENTORY (DO NOT ALTER LOGIC)

Per **Step 0 Requirement 3**, the following modules, functions, DOM refs, and behaviors are **PROTECTED** and their core logic must be preserved intact during UI/layout restructuring (any cleanup of mock overrides or UI-only hooks will keep the real pipeline intact):

| File | Protected Logic & Exports | DOM / External Dependencies |
|---|---|---|
| `src/config.ts` | `CONFIG` (`MODEL_URL: '/model/'`, `DEFAULT_THRESHOLD`, `MIN_THRESHOLD`, `MAX_THRESHOLD`, `THRESHOLD_STEP`, `SMOOTHING_WINDOW_SIZE`, `STATE_FLIP_CONSECUTIVE_FRAMES`, `INFERENCE_FPS`, `STATS_HISTORY_SECONDS`) | Referenced by `useDetector` |
| `src/detector/useCamera.ts` | `useCamera()` — `startCamera`, `stopCamera`, `toggleFacingMode`, `togglePause`, `clearError`, `videoRef`, secure-context & `navigator.mediaDevices.getUserMedia` handling, error classification (`PERMISSION_DENIED`, `NOT_FOUND`, `INSECURE_CONTEXT`, `UNSUPPORTED`, `UNKNOWN`) | Binds `MediaStream` to `<video ref={videoRef} playsInline muted>` |
| `src/detector/modelAdapter.ts` | `TeachableMachineAdapter` (`load`, `loadScripts`, `predict`, `isLoaded`, `isSimulated`, `dispose`), dynamic CDN loading (`#tfjs-script`, `#tm-script`, `window.tmImage`), `/model/model.json` + `/model/metadata.json` fetch & prediction fusion | Injects `<script id="tfjs-script">` & `<script id="tm-script">`; reads `HTMLVideoElement` / `HTMLImageElement` |
| `src/detector/biometricAnalyzer.ts` | `BiometricAnalyzer.analyzeFrame(source)`, `BiometricTelemetry` interface (cheek calibration, airway occlusion, chromatic disparity, lip ratio, lighting & alignment metrics) | Offscreen `120×120` 2D `<canvas>` (`getImageData`) |
| `src/detector/faceFinder.ts` | `FaceFinder.findFace(source)` — downscaled `64×64` skin-tone center-of-mass bounding box localization | Offscreen `64×64` 2D `<canvas>` (`getImageData`) |
| `src/detector/smoothing.ts` | `PredictionSmoother.smooth(...)`, `PredictionSmoother.reset()`, `DetectionStatus` (`'MASK_ON' \| 'NO_MASK' \| 'UNCERTAIN' \| 'NO_FACE'`), `BoundingBox` | Pure TypeScript math |
| `src/detector/drawOverlay.ts` | `drawOverlay(...)`, `roundRect(...)` — renders bounding box, brackets, scan line, ROI wireframes, status badge pill (`MASK ON` / `NO MASK` / `UNCERTAIN`), HUD OSD | Draws onto `<canvas ref={canvasRef}>` sized to `videoWidth/videoHeight` or `naturalWidth/naturalHeight` |
| `src/detector/useDetector.ts` | `useDetector()` — coordinates `useCamera`, `TeachableMachineAdapter`, `FaceFinder`, `PredictionSmoother`, `drawOverlay`, 15 FPS RAF throttling, `visibilitychange` pausing, `processSampleImage`, `takeSnapshot`, `playStateChime` (Web Audio), cleanup on unmount | Requires `<video ref={videoRef}>`, `<canvas ref={canvasRef}>` overlaid in exact media aspect ratio |

---

## 10. Items Flagged for Your Confirmation Before Step 1

Before editing any application code, please confirm how you would like me to handle these 4 judgment calls:

1. **Detection Mode vs Real Model (`public/model/`):**
   - Currently `/public/model/` has no `model.json` / `weights.bin`, so inference runs the on-device `BiometricAnalyzer` computer vision heuristic on real webcam/uploaded frames (plus the fake `"Force Mask ON / No Mask"` buttons and `"Interactive Simulator"`).
   - **Proposed Plan:** Remove the fake `"Force Mask ON / No Mask"` buttons and fake idle diagnostics (`80% / 85% / 90%` before scan), keep the real `TeachableMachineAdapter` + `BiometricAnalyzer` real-pixel inference, load TF.js/model cleanly with a visible status/progress state, and display a clear banner if `/model/model.json` is not yet uploaded vs when using live on-device pixel analysis. OK?
2. **Accuracy / Dataset Numbers (`96.4%`, `1,420 samples`, `N=213` confusion matrix):**
   - Step 6 & Hard Rules say: *"architecture/dataset/accuracy ONLY if documented in the project"* and *"NO fake stats, testimonials or accuracy numbers"*. Since no exported `model.json` or evaluation log exists in the repo, should I **keep** them inside the Tech/About logbook section clearly labeled as **Student Logbook Reported Metrics** or **remove unverified percentages**?
3. **Language Switcher (`EN / GU`) & Dark/Light Theme Toggle:**
   - The current site has an `EN / GU` toggle (only translating Nav + Hero currently) and a Dark/Light `ThemeToggle`. Should I preserve both in the streamlined `Navbar` (fixing Light Mode contrast) or simplify to dark-only?
4. **Editable `PlaceholderBlock` Boxes & Unused `public/team/*.jpg` Files:**
   - Should I condense the 12 editable `PlaceholderBlock` logs cleanly inside Section 7 (**About / Project Info** accordions) so nothing users can do is lost, and convert the 5 active team portraits (`*_clear.jpg`) to WebP/AVIF while deleting the 6 unused duplicate `.jpg` backups in `public/team/`?

> **Waiting for your confirmation on `AUDIT.md` before beginning Step 1.**
