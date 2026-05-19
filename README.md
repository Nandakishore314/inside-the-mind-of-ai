# 📖 Project Navigation Guide

This document helps developers and recruiters quickly understand the structure and flow of the project.

---

# 🌌 Project Overview

**Inside the Mind of an AI** is a cinematic immersive web experience that visualizes artificial intelligence as a navigable anti-gravity universe.

The application is built using:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Frame-sequence rendering
* Advanced UI/UX motion design

---

# ⚠️ Important Note About Frames

The original cinematic frame assets used during development have been removed from this repository to reduce repository size and optimize GitHub storage.

As a result:

* the project structure is fully preserved
* frame rendering architecture remains intact
* developers can integrate their own cinematic frames easily

To run the full cinematic experience, add your own image sequences inside:

```text id="d6w8x1"
public/frames/
```

Example structure:

```text id="k8t4m2"
public/frames/neural-network/
public/frames/embedding-galaxy/
public/frames/hallucination-zone/
```

Each folder should contain sequential image frames such as:

```text id="w2r9f7"
frame_0001.jpg
frame_0002.jpg
frame_0003.jpg
```

Recommended format:

* JPG
* 1280x720
* optimized/compressed images

This allows developers to customize the cinematic environments with their own visuals and creative direction.

---

# 📂 Root Structure

```text id="z7v3c8"
inside-the-mind-of-ai/
│
├── public/
├── src/
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

# 📁 public/

Contains all static assets used by the application.

```text id="m4g2v9"
public/
│
├── frames/
├── assets/
├── audio/
└── favicon/
```

### frames/

Stores cinematic frame-sequence images used for immersive scene rendering.

Example:

```text id="f1k8n3"
public/frames/neural-network/
public/frames/embedding-galaxy/
```

Each folder contains sequential image frames rendered during animations.

---

# 📁 src/

Main application source code.

```text id="r6x1p5"
src/
│
├── app/
├── components/
├── hooks/
├── styles/
└── utils/
```

---

# 📁 src/app/

Contains application routes/pages using Next.js App Router.

```text id="p9u4s7"
src/app/
│
├── page.tsx
├── layout.tsx
├── neural-network/
├── embedding-galaxy/
├── hallucination-zone/
├── prediction-reactor/
├── memory-archive/
└── exit-portal/
```

---

# 🌌 Main Homepage

### `src/app/page.tsx`

Acts as the cinematic AI navigation hub.

Features:

* floating anti-gravity portals
* immersive atmosphere
* scene navigation
* cinematic transitions

Users enter separate AI dimensions from here.

---

# 🧠 Individual AI Dimensions

Each AI environment is separated into its own route/page.

Example:

```text id="t3n7y1"
src/app/neural-network/page.tsx
```

Contains:

* cinematic scene rendering
* animations
* frame-sequence playback
* immersive interactions

Each route represents a unique AI-inspired dimension.

---

# 📁 src/components/

Reusable UI and animation components.

Example components:

```text id="h8q2j4"
BackgroundMusic.tsx
FrameSequence.tsx
Navbar.tsx
PortalCard.tsx
LoadingScreen.tsx
```

These components manage:

* navigation
* audio
* cinematic playback
* reusable motion systems

---

# 🎞 Frame Sequence Rendering

The website uses frame-by-frame image rendering to create cinematic animations.

Typical workflow:

```text id="v5m9l2"
AI-generated images
→ AI-generated videos
→ extracted video frames
→ optimized JPG sequences
→ rendered in the website
```

Benefits:

* cinematic quality
* smoother storytelling
* controlled visual direction
* immersive visual consistency

---

# 🎨 Styling System

The project primarily uses:

* Tailwind CSS
* custom cinematic styling
* glow effects
* glassmorphism
* immersive dark UI themes

Color palette focuses on:

* black void backgrounds
* neon cyan highlights
* futuristic blue glows
* atmospheric gradients

---

# 🚀 Running Locally

Install dependencies:

```bash id="s4c8z0"
npm install
```

Start development server:

```bash id="e2w7r5"
npm run dev
```

Production build:

```bash id="y6v1q8"
npm run build
```

---

# 🌐 Deployment

The project is deployed using:

* Netlify
* GitHub integration

Live Website:
https://insidethemindofanai.netlify.app

---

# 🧩 Future Enhancements

Potential future upgrades:

* real-time Three.js environments
* particle systems
* GPU shaders
* volumetric fog
* spatial audio
* AI-generated dynamic environments

---

# 👨‍💻 Author

Nandakishore

Built as an exploration of:
AI × Cinematic Storytelling × Immersive Web Experiences
