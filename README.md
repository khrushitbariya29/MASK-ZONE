# Mask Zone AI — Face Mask Detection System

Live in-browser face mask detection and official CBSE Class XII Artificial Intelligence (Subject Code 843) Capstone Project Logbook by **Class XII A, Galaxy English Medium School, Fudam, Diu** (Session 2026–2027).

**Live URL:** https://mask-zone-ai.web.app/

## Features
- **100% On-Device Privacy:** Runs purely in browser memory using HTML5 WebRTC, Canvas ROI, and TensorFlow.js / biometric spatial analysis. Zero video ever leaves the user's device.
- **Interactive Live Workspace (`#demo`):** Supports live webcam feed (start/stop/pause, front/back switch, mirror toggle, confidence slider, alert sound, PNG snapshot download, FPS counter, confidence ring, and last-10 event timeline) plus offline image drag-and-drop upload.
- **VisionOS Liquid Glass & 4-Layer Live WebGL Environment:** Simplex-noise FBM GLSL fragment shader aurora reactive to live detection verdicts, neural particle network, 3D wireframe mask mesh, GSAP + ScrollTrigger pinned pipelines, horizontal use-case gallery, Lenis smooth scrolling, and cursor specular highlights.
- **Complete CBSE Logbook & Analytics:** Interactive timeline chapters, Training vs. Validation SVG convergence curves, Confusion Matrix heatmap, Capstone Team profiles with printable Logbook & AI Glossary modals.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/` in Google Chrome, Microsoft Edge, or Safari.

## Build Production Bundle

```bash
npm run build
```

Production assets are emitted to `dist/`.

## Adding a Custom TensorFlow.js Model
1. Export a 2-class image model (`With Mask`, `Without Mask`) from Google Teachable Machine as **TensorFlow.js**.
2. Place `model.json`, `metadata.json`, and `weights.bin` inside `public/model/`.
3. The detector adapter (`src/detector/modelAdapter.ts`) automatically loads `model.json` when present; when absent, it runs the client-side `BiometricAnalyzer` spatial heuristic.

## Deploy to Firebase Hosting

The repository includes `firebase.json` and `.firebaserc` configured for Vite (`dist/` -> Firebase Hosting on project `mask-zone-ai`).

```bash
npm run build
firebase deploy --only hosting --project mask-zone-ai
```
