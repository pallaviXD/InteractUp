# InteractUp content audit and source notes

Audited against public pages on 20 December 2026 for the redesign. This is a record of what the pages displayed during review, not a guarantee that external pages or terms remain unchanged. Site-published metrics and program claims are not independently verified by this project.

## Official pages reviewed

- Home and initiative directory: https://interactup.in/
- Impact and live-project tracks: https://interactup.in/impact
- University Immersion: https://interactup.in/immersion.html
- Speak Booth: https://interactup.in/booth
- Event Gallery: https://interactup.in/gallery
- Streak Arena: https://interactup.in/streak
- Circle Matchmaker: https://interactup.in/matchmaker
- Announcements: https://interactup.in/announcements
- Committee directory: https://interactup.in/#committee
- Committee benefits: https://interactup.in/committee-benefits
- Startup Launch: https://interactup.in/startup
- Mind Nutrients: https://interactup.in/nutrients

## Content represented in the redesign

`src/siteContent.ts` is the structured source registry for the named gallery listings, public committee roster, May 2026 archived notices, six project tracks, official destinations, and talk-affiliation caveats. The Lounge sections additionally summarize the Immersion format, Booth diagnostics, Streak rules, Circle Matchmaker flow, Startup Launch activities, Mind Nutrients format, and Impact figures.

- Impact page claims include 6,000+ members, 45+ campuses/chapters (labels vary), 120+ speaking/debate showcases, and 15,000+ peer connections. The home page also describes a 93% anxiety reduction reported within the first three speaking cohorts. These remain attributed claims, not independently audited outcomes.
- Immersion is described for New Delhi, with flexible 2–7 day duration, 20+ students, and a starting rate of ₹3,000 per student per day. Final pricing depends on the institutional proposal. Activities listed include market challenges, simulations, facilitated debriefs, behavioral observation, faculty insights, AdMack, Business Pitch, and The Spotlight Arena & Creative Showdown.
- The official Speak Booth describes a 30-second spontaneous Gen-Z topic, recording/waveform and diagnostics labelled Fluency Score, Topic Relevance, Pace (WPM), and Filler Words. The redesign's timer does not record or score and is explicitly a demo; it links to the official Booth.
- Gallery content uses the titles and descriptions transcribed in `src/siteContent.ts`. Mock Press listings naming Samay Raina and Rahul Gandhi are labelled simulations, not appearances. Volvo India, Paytm, and Bain & Company are only role-affiliations in Leader Talk titles.
- Streak Arena says a loss does not reset rank, the next win resumes progress, and certificates carry verification IDs. Exact rank thresholds are not published. The local simulator does not award official rank or certificates.
- Circle Matchmaker asks about profile, learning goal, and commitment cadence. Its page calls Connect Circle free, while its linked form requests contributions; pages also differ on group size and meeting cadence. The redesign flags this conflict and asks visitors to confirm terms on the official form.
- Announcements reviewed included May 2026 notices. They are now shown as archived, not as current openings.
- The committee page lists tenure 2026–2027 and the names/roles transcribed in `src/siteContent.ts`.
- Startup Launch describes weekly peer check-ins, MVP testing, complementary-skill co-founder matching, and venture pitching. No named external investor or partner roster was found on the reviewed page.
- Mind Nutrients describes weekly groups of 6–7 and ten-minute teach-backs; its linked form differs on session cadence/duration. The UI points out the discrepancy.
- Impact & Brand describes collaboration invitations and pathways, not a published roster of confirmed university, corporate, client, or sponsor partners. Organizations named in talk titles must not be represented as partners.

## Official destinations

- WhatsApp community: https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0
- Contact: https://wa.me/918383848516
- LinkedIn: https://www.linkedin.com/company/interactup/
- Instagram: https://www.instagram.com/interactup/

Verify external dates, prices, eligibility, applications, and availability directly with InteractUp before relying on them.

## New review: audience services and named people

A second comparison was made on 20 December 2026, including the official home page and committee/initiative content. The initiative directory follows the source's actual thirteen program descriptions, including the distinct offerings for students, professionals, startups/builders, colleges, and international participants. It also clarifies the services publicly listed for student career readiness (CV/interview preparation, internships, freelancing, volunteering and AI resources), professional networking/domain circles, and startup funding/summit/pitch pathways.


The committee directory identifies names and roles, but does not publicly map committee members to ownership of individual programs. The updated interface explicitly avoids inventing program leads. Other publicly named people shown with limited context: Shweta Shukla is named in the archived May 2026 fluency-coaching notice; Darpan Vashishtha, Agam Agarwal (identified as Tech Lead), and Rajeev Tiwari appear in Inspire Talk gallery titles/descriptions. These listings are not presented as staff roles or partners.

## Landing page experience

The public landing page is intentionally about InteractUp, its programs, and visitor pathways. It does not promote a participant hackathon submission. The current landing story contains an animated hero, connection motif, scroll-revealed chapters, an optional dark theme, audience pathways, and a local first-step chooser that routes to actual Lounge activities.
