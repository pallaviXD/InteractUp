<p align="center">
  <img src="./public/images/interactup-mark.png" alt="InteractUp Logo" width="108" height="108" />
</p>

<h1 align="center">InteractUp — Reimagined Digital Experience</h1>

<p align="center">
  <strong>Nobody should find their voice alone.</strong><br/>
  A story-led landing page and interactive 12-space Community Lounge built for the<br/>
  <strong>InteractUp Nexus National Hackathon · Round 1: Website Reimagination Challenge</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/WebGL-OGL-d9928d?style=flat-square" alt="OGL WebGL" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel Ready" />
</p>

---

## Submission Details

| Field | Details |
| :--- | :--- |
| **Team** | Team Slay (`pallavi051712@gmail.com`) |
| **Competition** | InteractUp Nexus National Hackathon — Website Reimagination Challenge |
| **Repository** | https://github.com/pallaviXD/InteractUp |
| **Live Website (Vercel)** | _Add your deployed Vercel URL here after deployment_ |
| **Walkthrough Video** | _Add your Google Drive / YouTube video link here_ |
| **Google Drive Folder** | _Add your public Google Drive submission folder link here_ |

---

## Upgraded Brand Identity

The InteractUp mark (`public/images/logo.svg` & `public/images/interactup-mark.png`) has been redesigned specifically to pair with the plum, rose-coral, and blush-ivory visual language of this experience while staying crisp from **16px browser favicons** up to **large hero and print displays**:

- **`U` + `↑` Ribbon:** A sculpted rose-gold gradient stroke forming an open community vessel sweeping smoothly into an upward arrow — representing interaction, shared space, and upward momentum.
- **`i` Voice Core:** A soft blush-ivory pill and radiant pearl orb nestled at the optical center — representing the individual voice, confidence, and a modern podium/microphone silhouette.
- **`✦` Ascending Spark:** A minimal 4-point spark echoing *Glint* and the "one small moment" philosophy.
- **Twilight Glass Squircle:** Deep plum glass container with subtle ambient rose glow, delicate hairline orbital ring, and jewel-fine rim highlight so the mark shines in both **Dark** and **Light** themes.

---

## Two Distinct Experiences

### 1. Public Story-Led Landing Page (`/`)
- **Atmospheric Hero:** Subtle animated frost/crystal facets (`FrostCanvas`), dark/light theme toggle (persisted via `localStorage`), and interactive **Crystal Network** (`CrystalNetwork` + WebGL `CrystalizedBall`) connecting directly to community spaces.
- **Scroll-Led Narrative:** *Story*, *Why InteractUp*, *Ways to Grow*, *Audience Pathways* (Students, Professionals, Builders), and an interactive **First-Step Picker** that guides visitors to the right space with zero sign-up friction.
- **Motion Respect:** Honors `prefers-reduced-motion` across all animations and transitions.

### 2. Interactive Community Lounge (`/lounge`)
A dedicated application workspace with an ambient **`GhostFibers`** WebGL background, a tactile **3D OptionWheel** sidebar, contextual right rail, and **12 curated spaces**:

| # | Space | Highlights |
| :-: | :--- | :--- |
| 01 | **Home Lounge** | Video-backed hero, searchable/filterable directory of **13 public initiatives** & **6 live-project tracks**, local-only community polls, program matcher, and official competition highlights |
| 02 | **Daily Spark** | Two-minute daily habit loop (one prompt, one word, one hello) stored locally with a visual crystal progress indicator |
| 03 | **Immersion** | Published New Delhi University Immersion Programme details, learning cycle, cohort facts, and proposal links |
| 04 | **Speak Booth** | Spontaneous 30-second surprise prompt & countdown timer (local no-recording warm-up, clearly linked to the official diagnostic booth) |
| 05 | **Event Gallery** | Filterable archive of published Leader Talks, Debates & Battles, Reels & Clips, and Workshops & Meetups |
| 06 | **Streak Arena** | Official rule overview (*loss pauses progress, never erases rank*) paired with a local practice simulator & reflection copy helper |
| 07 | **Circle Matches** | Official 3-question flow recommending relevant community spaces (transparently flagging fee/cadence differences between public sources) |
| 08 | **Announcements** | Archived May 2026 notices and centralized official application portal links |
| 09 | **National Core Committee** | Transcribed 2026–2027 public directory, named session contributors, and published committee benefits |
| 10 | **Startup Launch** | Builders Launchpad pillars (MVP Testing, Co-Founder Matchmaking, Venture Pitching) plus a private browser-side idea scratchpad |
| 11 | **Mind Nutrients** | Invite-only peer learning cycle (*study a topic, teach it back in ten minutes*) and official registration links |
| 12 | **Impact & Brand** | Published claims (clearly distinguished from verified data), collaboration pathways, and pan-India live-project track cards |

---

## Glint Chat Buddy — Demo Mode Note

Meet **Glint**, the floating interactive companion featuring a real-time **Bayer-dithered `DitherVeil` canvas face** that reveals color as your cursor moves over it.

> **API / Demo Disclosure:**  
> Glint currently runs in **demo mode** using a fast, built-in rule-based knowledge engine (`src/features/botBrain.ts`) grounded directly in InteractUp's public programs and navigation links. The optional serverless LLM endpoint (`server/chat.js`) is **intentionally not connected in this Round 1 deployment** to avoid exposing API keys or unnecessary hosting costs. **Live AI API integration will be enabled once the project is shortlisted, based on demand.**

To enable live AI replies later:
1. Move `server/chat.js` to `/api/chat.js` as a Vercel Serverless Function.
2. Add `ANTHROPIC_API_KEY` as a server-side environment variable in Vercel (never inside client code).
3. Build with `VITE_CHAT_ENDPOINT=/api/chat`.

---

## Content Accuracy & Transparency

All official links, program descriptions, gallery titles, committee roles, and archived notices are audited in [`src/siteContent.ts`](./src/siteContent.ts) and [`content-sources.md`](./content-sources.md):
- Impact metrics are presented strictly as claims published by InteractUp.
- Speaker-role affiliations (Volvo India, Paytm, Bain & Company) are **not** presented as confirmed partnerships or sponsors.
- Conflicting public terms (e.g., Connect Circle fees/cadence, Mind Nutrients scheduling) are transparently flagged rather than silently overwritten.
- Browser-local demos (Speak Booth timer, Streak Arena simulator, polls, Daily Spark, Startup scratchpad) clearly state that no personal data is uploaded or shared.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8 + Vite 6
- **Visuals & Shaders:** OGL (WebGL), custom `GhostFibers`, `CrystalizedBall`, `DitherVeil`, `FrostCanvas`, and `OptionWheel` components
- **Typography:** `@fontsource/dm-sans`, `@fontsource/dm-serif-display`, Google Fonts (`Marcellus` & `Mulish`)
- **Deployment:** Static build (`dist/`) with SPA history rewrite (`vercel.json`)

---

## Run Locally

```bash
# Install dependencies (pnpm or npm)
pnpm install
# or: npm install

# Start development server at http://localhost:3000
pnpm dev
# or: npm run dev

# Type-check and build for production
pnpm build
# or: npm run build

# Preview production build locally
pnpm preview
```

---

## Deploy on Vercel

This repository includes [`vercel.json`](./vercel.json) so direct navigation and refreshes on `/lounge` route cleanly to `index.html`:

1. Import `https://github.com/pallaviXD/InteractUp` in [Vercel](https://vercel.com/new).
2. Vercel auto-detects **Vite** (`Build Command: pnpm build` or `npm run build`, `Output Directory: dist`).
3. Click **Deploy** — no environment variables are required for Round 1 demo mode.

---

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── logo.svg                 # Upgraded primary InteractUp logo & favicon
│   │   ├── interactup-mark.svg      # Matching vector brand mark
│   │   ├── interactup-mark.png      # Crisp 512×512 PNG export
│   │   ├── glint.png                # Glint companion portrait
│   │   └── campus-atmosphere.mp4    # Muted hero background video (+ photo fallbacks)
│   └── manus-routes.json
├── server/
│   └── chat.js                      # Optional future serverless LLM endpoint for Glint
├── src/
│   ├── components/                  # CrystalizedBall, DitherVeil, GhostFibers, InfiniteSpiral, OptionWheel
│   ├── features/                    # CrystalNetwork, FrostCanvas, DailySpark, Glint, botBrain, Story, Fx, Why
│   ├── App.tsx                      # Landing (/) and Community Lounge (/lounge) shell & 12 spaces
│   ├── siteContent.ts               # Audited public InteractUp source registry
│   ├── sections.ts                  # Typed Lounge section definitions
│   └── *.css                        # Experience, upgrade, lux, dark theme & base styles
├── architecture.md
├── content-sources.md
├── requirements.md
├── vercel.json                      # SPA rewrite for /lounge on Vercel
└── vite.config.ts
```

---

## Development & AI Tools Disclosure

- Built with React, TypeScript, Vite, OGL, and modern web standards.
- AI coding and media-generation tools were used as assistive accelerators for design iteration, logo vector refinement, documentation drafting, and automated walkthrough video narration/capture. All source code, content accuracy checks, visual polish, and final deployment review were validated before submission.

---

<p align="center">
  Made with care by <strong>Team Slay</strong> for InteractUp Nexus National Hackathon 2026
</p>
