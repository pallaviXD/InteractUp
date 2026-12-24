# InteractUp site architecture and design

## Product framing
InteractUp is a community for students, young professionals, and builders who want to grow their voice, confidence, relationships, and practical skills. The site first tells an inviting human story, then lets visitors step into a separate community workspace to explore the real public initiatives and activities.

## Design system
- **Design movement:** Editorial hospitality with a cinematic, human-first welcome, followed by the calm precision of a community product workspace.
- **Core principles:** Human before institutional; clear next steps; distinct welcome and working environments; motion is purposeful and never required to understand content.
- **Color philosophy:** Warm paper and ink ground the page; deep blue-green creates trust; coral signals a brave first step; sage and lilac soften supporting pathways.
- **Layout paradigm:** Landing page uses full-bleed community video, restrained asymmetric orbital motion, and spacious editorial chapters. The Lounge uses an application shell with persistent left section navigation, centered content, and a contextual right rail on wide screens.
- **Signature elements:** InteractUp spark mark, orbit motif on the landing hero, rounded CTA pills, editorial serif headlines, and the community hero film.
- **Interaction philosophy:** The landing page invites; the lounge supports exploration. Links enter the lounge or jump directly to a specific activity. Navigation remains visible only in the lounge.
- **Animation:** Landing hero copy enters softly; video has subtle arrival scale; orbit rings move slowly; the core pulses gently; pathway cards nudge on hover. All non-essential motion is disabled under `prefers-reduced-motion`.
- **Typography:** DM Sans for functional text and DM Serif Display for expressive headlines. Keep controls concise and line lengths readable.
- **Brand essence:** A welcoming place to practice speaking, meet thoughtful people, and turn curiosity into real momentum. Personality: welcoming, curious, practical.
- **Brand voice:** Reassuring, direct, never grandiose. Example: “You don't have to arrive ready.” “There's room to begin here.”
- **Wordmark and mark:** InteractUp wordmark with a small spark motif.
- **Signature color:** Forest pine, paired with warm coral.

## Architecture
Published site content is maintained separately in `src/siteContent.ts` (official URLs, initiative/project listings, gallery items, committee roster, archived announcements, and speaker affiliations). Source and uncertainty notes are in `content-sources.md`.

A lightweight Vite + React + TypeScript client website with browser history handling for `/` (landing) and `/lounge` (persistent navigation workspace). The eleven community sections render inside the lounge shell; no sidebar is rendered on the landing page. No authentication, server, database, or shared vote persistence is configured. Speaking challenge, polls, and program recommendations are local demos; matchmaking does not identify people. Vite static assets live under `public/` and the dev server supplies SPA fallback. Production output is the static `dist/` directory.

## Asset placement
- `public/images/students-working.jpg`: landing hero and community imagery.
- `public/images/student-speaker.jpg`: speaking and community card.
- `public/images/audience.jpg`: event and gathering section.
- `public/images/collaboration.jpg`: projects and partnerships.
- `public/images/campus-atmosphere.mp4`: muted, decorative film for landing and lounge hero, with still-image fallback.
- `public/images/interactup-mark.svg`: available brand mark.

## Content constraints
Use only public InteractUp programs and claims. Published impact metrics are claims, not independently verified measurements. No named confirmed partner roster was found in the reviewed pages; gallery speaker-role affiliations are not partnerships. Do not invent a timetable, upcoming event date, testimonial, participant story, or currently open opportunity. Mark dated notices as archived. Where a page and linked form conflict, disclose the discrepancy. Describe projects without implying that a track is currently open. Route calls to action to official destinations.

The official Speak Booth advertises spontaneous-topic recording and diagnostics; the local timer is only a no-recording practice demo. The local Streak Arena, polls, and program suggestions are not account-linked or community-wide features.
