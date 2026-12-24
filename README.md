<p align="center">
  <img src="./docs/banner.png" alt="InteractUp Reimagined Hero Banner" width="100%" />
</p>

<p align="center">
  <a href="https://interactup-ashy.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-interactup--ashy.vercel.app-d9928d?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://interactup-ashy.vercel.app/lounge">
    <img src="https://img.shields.io/badge/Open_Lounge-12_Spaces-2b1d31?style=for-the-badge" alt="Open Community Lounge" />
  </a>
  <a href="https://drive.google.com/file/d/1LJUE2L27397mPXUdC5O4E2VKO76IsLRy/view?usp=sharing">
    <img src="https://img.shields.io/badge/Walkthrough_Video-Watch_Demo-c9706a?style=for-the-badge&logo=googledrive&logoColor=white" alt="Walkthrough Video" />
  </a>
  <a href="https://github.com/pallaviXD/InteractUp">
    <img src="https://img.shields.io/badge/GitHub-pallaviXD%2FInteractUp-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/WebGL-OGL-e9958d?style=flat-square" alt="OGL WebGL" />
  <img src="https://img.shields.io/badge/Team-Slay-48354a?style=flat-square" alt="Team Slay" />
</p>

---

## Live Preview Gallery

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://interactup-ashy.vercel.app/">
        <img src="./docs/landing-dark.jpg" alt="Landing Page Dark Mode" width="100%" />
      </a>
      <br /><sub><strong>Landing Page (/)</strong> · Dark Mode &amp; Crystal Network</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://interactup-ashy.vercel.app/">
        <img src="./docs/landing-light.jpg" alt="Landing Page Light Mode" width="100%" />
      </a>
      <br /><sub><strong>Landing Page (/)</strong> · Light Mode Toggle</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://interactup-ashy.vercel.app/lounge">
        <img src="./docs/lounge-home.jpg" alt="Community Lounge Home" width="100%" />
      </a>
      <br /><sub><strong>Community Lounge (/lounge)</strong> · 3D Option Wheel</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://interactup-ashy.vercel.app/lounge">
        <img src="./docs/speak-booth-glint.jpg" alt="Speak Booth and Glint" width="100%" />
      </a>
      <br /><sub><strong>Speak Booth + Glint</strong> · Interactive DitherVeil Companion</sub>
    </td>
  </tr>
</table>

---

## Quick Links

| Item | Link |
| :--- | :--- |
| **Live Website** | [https://interactup-ashy.vercel.app/](https://interactup-ashy.vercel.app/) |
| **Community Lounge** | [https://interactup-ashy.vercel.app/lounge](https://interactup-ashy.vercel.app/lounge) |
| **Source Repository** | [https://github.com/pallaviXD/InteractUp](https://github.com/pallaviXD/InteractUp) |
| **Google Drive Folder** | [https://drive.google.com/drive/folders/1qH0J0qZnxvSrjvCoFM_mPz3ah9o8K_hO](https://drive.google.com/drive/folders/1qH0J0qZnxvSrjvCoFM_mPz3ah9o8K_hO?usp=sharing) |
| **Walkthrough Video (MP4)** | [Watch Narrated Demo (3m 49s)](https://drive.google.com/file/d/1LJUE2L27397mPXUdC5O4E2VKO76IsLRy/view?usp=sharing) |
| **Official Reference** | [https://www.interactup.in/](https://www.interactup.in/) |
| **Team** | Team Slay (`pallavi051712@gmail.com`) · Round 1 Submission |

---

## Upgraded Brand Identity

<p align="center">
  <img src="./docs/logo-showcase.png" alt="InteractUp Upgraded Logo Showcase on Dark and Light Backgrounds" width="92%" />
</p>

| Symbol | Meaning |
| :--- | :--- |
| **`U` + `↑` Ribbon** | Sculpted rose-gold curve uniting an open community vessel with upward momentum |
| **`i` Voice Core** | Soft blush-ivory orb and pill echoing an individual voice and a modern podium/microphone |
| **`✦` Ascending Spark** | Minimal 4-point spark referencing *Glint* and the "one small moment" philosophy |
| **Glass Squircle** | Deep twilight-plum container with subtle orbital ring, crisp from `16px` favicons to `1024px` displays |

---

## Architecture & User Flow

<p align="center">
  <img src="./docs/architecture-flow.png" alt="InteractUp Experience Architecture Diagram" width="100%" />
</p>

```mermaid
flowchart LR
  A["/ Landing Page\n(Story, FrostCanvas, CrystalNetwork)"] --> B["First-Step Picker\n(Zero Signup)"]
  B --> C["/lounge Community Lounge\n(GhostFibers + 3D OptionWheel)"]
  C --> D["12 Interactive Spaces\n(13 Initiatives & 6 Project Tracks)"]
  C --> E["Browser-Local Demos\n(Speak Booth, Daily Spark, Polls, Streak)"]
  A -.-> F["Glint Companion\n(DitherVeil Face · Demo Mode)"]
  C -.-> F
  F -. "On Shortlist (Demand)" .-> G["/api/chat Serverless LLM\n(server/chat.js)"]
```

---

## What's Inside (12 Community Spaces)

<details open>
<summary><strong>Explore all 12 spaces inside <code>/lounge</code></strong></summary>

| # | Space | Highlights |
| :-: | :--- | :--- |
| **01** | **Home Lounge** | Video-backed welcome, searchable/filterable directory of **13 initiatives** & **6 live-project tracks**, local polls, program matcher, and competition highlights |
| **02** | **Daily Spark** | Two-minute daily habit loop (spoken prompt, one word, one hello) persisted locally with a visual crystal meter |
| **03** | **Immersion** | Published New Delhi University Immersion Programme details, cohort info, learning cycle, and proposal links |
| **04** | **Speak Booth** | Spontaneous 30-second surprise prompt & live countdown timer (no-recording warm-up linked to the official diagnostic booth) |
| **05** | **Event Gallery** | Filterable archive of Leader Talks, Debates & Battles, Reels & Clips, and Workshops with clear affiliation notes |
| **06** | **Streak Arena** | Official rule breakdown (*loss pauses progress, never erases rank*) paired with a local practice simulator & reflection helper |
| **07** | **Circle Matches** | Three-question matching flow recommending spaces while transparently flagging public form differences |
| **08** | **Announcements** | Archived May 2026 notices clearly labeled as archive, plus official application portal links |
| **09** | **National Core Committee** | Public 2026 to 2027 leadership directory, named session contributors, and published committee benefits |
| **10** | **Startup Launch** | MVP Testing, Co-Founder Matchmaking, and Venture Pitching pillars plus a private browser-side idea scratchpad |
| **11** | **Mind Nutrients** | Invite-only peer learning cycle (*study a topic, teach it back in ten minutes*) and registration links |
| **12** | **Impact & Brand** | Published claims (distinct from verified data), pan-India project tracks, and collaboration pathways |

</details>

---

## Glint Companion: Demo Mode Disclosure

> [!NOTE]
> **API Status:** Glint currently runs in fast offline **demo mode** using built-in rules grounded in InteractUp's public content ([`src/features/botBrain.ts`](./src/features/botBrain.ts)). Live AI API integration ([`server/chat.js`](./server/chat.js)) is intentionally ignored for this Round 1 demo and **will be connected and enabled once the project is shortlisted, based on demand** (zero client-side API key exposure).

<details>
<summary><strong>How to connect the live LLM backend later</strong></summary>

1. Move `server/chat.js` to `/api/chat.js` as a Vercel Serverless Function.
2. Add `ANTHROPIC_API_KEY` as a server-side environment variable in Vercel.
3. Build with `VITE_CHAT_ENDPOINT=/api/chat`.

</details>

---

## Run Locally & Deploy

```bash
# Install dependencies (pnpm or npm)
pnpm install

# Start dev server at http://localhost:3000
pnpm dev

# Type-check & build production bundle
pnpm build
```

> [!TIP]
> **Vercel Deployment:** Import this repo directly at [vercel.com/new](https://vercel.com/new). Framework (`Vite`), build (`pnpm build`), and output (`dist/`) are auto-detected, and [`vercel.json`](./vercel.json) handles SPA routing for `/lounge`. No environment variables are required.

---

<details>
<summary><strong>Project Structure</strong></summary>

```text
├── docs/                            # README banner, logo showcase, diagrams & previews
├── public/
│   ├── images/
│   │   ├── logo.svg                 # Upgraded primary logo & browser favicon
│   │   ├── interactup-mark.svg      # Matching vector brand mark
│   │   ├── interactup-mark.png      # Crisp 512×512 PNG export
│   │   ├── glint.png                # Glint companion portrait
│   │   └── campus-atmosphere.mp4    # Muted hero background video (+ photo fallbacks)
│   └── manus-routes.json
├── server/chat.js                   # Optional serverless LLM endpoint for Glint
├── src/
│   ├── components/                  # CrystalizedBall, DitherVeil, GhostFibers, InfiniteSpiral, OptionWheel
│   ├── features/                    # CrystalNetwork, FrostCanvas, DailySpark, Glint, botBrain, Story, Fx, Why
│   ├── App.tsx                      # Landing (/) and Community Lounge (/lounge)
│   ├── siteContent.ts               # Audited public InteractUp source registry
│   └── *.css                        # Experience, upgrade, lux, dark theme & base styles
├── architecture.md
├── content-sources.md
├── requirements.md
├── vercel.json                      # SPA rewrite for /lounge
└── vite.config.ts
```

</details>

<details>
<summary><strong>Transparency, Content Accuracy & AI Disclosure</strong></summary>

- Public claims, links, gallery listings, committee roles, and archived notices are audited in [`src/siteContent.ts`](./src/siteContent.ts) and [`content-sources.md`](./content-sources.md).
- Impact metrics are shown as claims published by InteractUp, not independently verified measurements.
- Speaker-role affiliations (Volvo India, Paytm, Bain & Company) are **not** presented as confirmed partnerships or sponsors.
- Discrepancies between official pages and linked forms are transparently flagged instead of overwritten.
- Browser-local demos (Speak Booth timer, Streak Arena simulator, Daily Spark, polls, Startup scratchpad) never upload personal data.
- **AI & Dev Tools:** Built with React, TypeScript, Vite, and OGL. AI tools assisted with design iteration, SVG logo refinement, documentation, and walkthrough video narration/capture. All builds, visuals, and content checks were verified before submission.

</details>

---

<p align="center">
  Built with care by <strong>Team Slay</strong> for the InteractUp Nexus National Hackathon 2026<br />
  <a href="https://interactup-ashy.vercel.app/">Visit Live Site</a> · <a href="https://interactup-ashy.vercel.app/lounge">Explore the Lounge</a>
</p>
