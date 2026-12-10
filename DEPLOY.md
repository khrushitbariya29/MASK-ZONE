# Production Deployment Guide: DEPLOY.md

This guide details how to deploy the **Face Mask Detection System** to Netlify, Vercel, or GitHub Pages.

---

## ⚠️ CRITICAL NOTICE: Webcam HTTPS Requirement

Modern web browsers (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari) enforce strict security policies regarding camera hardware.

> **Camera access (`navigator.mediaDevices.getUserMedia`) ONLY works in:**
> 1. `https://` secure contexts.
> 2. `http://localhost` or `http://127.0.0.1` development environments.
>
> If you deploy this website over an insecure `http://` domain, the browser will block the webcam stream and the detector will show the "Insecure Context" error dialog. **Always ensure SSL/TLS certificates (HTTPS) are active.**

---

## Option 1: Deploy to Vercel (Recommended)

1. Push your repository to GitHub or GitLab.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your `face-mask-detection` repository.
4. Vercel automatically detects Vite:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Vercel automatically provisions a free SSL certificate (`https://*.vercel.app`).

---

## Option 2: Deploy to Netlify

1. Sign in to [Netlify](https://www.netlify.com/).
2. Select **Add new site** -> **Import an existing project**.
3. Link your GitHub repository.
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**. Netlify provisions automatic HTTPS on `https://*.netlify.app`.

---

## Option 3: Deploy to GitHub Pages

1. In `vite.config.ts`, add the `base` property matching your repository name:
   ```typescript
   export default defineConfig({
     base: '/face-mask-detection/',
     plugins: [react()],
   });
   ```
2. Build the static site:
   ```bash
   npm run build
   ```
3. Deploy the `dist` folder to your `gh-pages` branch using the `gh-pages` npm package or GitHub Actions:
   ```bash
   npx gh-pages -d dist
   ```
4. In GitHub repository settings -> **Pages**, enforce **Enforce HTTPS**.

---

## Post-Deployment Verification Checklist

1. [ ] Navigate to the deployed URL over `https://`.
2. [ ] Click **Try Live Demo** and then **Start camera**.
3. [ ] Verify that the browser displays the permission prompt.
4. [ ] Verify that bounding box and confidence scores update smoothly at 15 FPS.
5. [ ] Verify that stopping the camera turns off the webcam hardware indicator.
6. [ ] Verify theme toggle and mobile hamburger navigation.
