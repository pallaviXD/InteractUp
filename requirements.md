# Product requirements

## Goal and page hierarchy
Build an impressive, trustworthy InteractUp experience that can be run and edited in VS Code. The site has two distinct layers: a public, story-led landing page at `/` that introduces the community and invites exploration, and a separate interactive Community Lounge at `/lounge`. The persistent eleven-section navigation belongs only to the Lounge, not to the landing page.

## Audiences and promise
- Students and young people seeking a supportive place to practice communication, public speaking, debate, confidence, and leadership.
- Working professionals seeking peer networking and career-focused community.
- Startups and builders seeking to test ideas, collaborate, and find practical opportunities.
- Colleges and industry partners seeking a credible collaboration path.

## Landing page
- Distinct from the application-style Lounge; use a cinematic, emotionally engaging welcome, clear message, purposeful motion, and relevant paths into the experience.
- Provide direct entry into the Lounge and a shortcut into the Speak Booth speaking challenge.
- Use the supplied community imagery/video. Do not invent testimonials or statistics; use only the source site's verified public facts and publicly described programs.
- Honour `prefers-reduced-motion`; content and navigation remain usable without animation.

## Community Lounge
- A persistent navigation shell for all eleven sections: Home Lounge, Immersion, Speak Booth, Event Gallery, Streak Arena, Circle Matches, Announcements, National Core Committee, Startup Launch, Mind Nutrients, and Impact & Brand.
- Home Lounge includes all thirteen sourced initiatives and six public live-project tracks with usable search/filter controls, plus local-only demo polls and program suggestions.
- Speak Booth offers a 30-second surprise prompt and countdown. It must not record or score visitors.
- Mobile menu, theme toggle, audience pathways, and official community/social links must work.
- State boundaries must be clear: poll data is browser-local; matchmaking recommends programs, not individuals. Do not imply shared votes, a live member database, official rankings, certificates, or current availability.

## Trust, accessibility, and delivery
- Ground claims in the public InteractUp website and LinkedIn. Preserve source caveats and distinguish published claims from independently verified facts. Do not invent statistics, testimonials, event dates, open-role announcements, partnerships, or guarantees.
- Include actual published program details, event/gallery titles, the public committee roster, archived announcements, project-track labels, and linked competition listings. Mark past announcements as archive content.
- Do not imply that Volvo India, Paytm, or Bain & Company are partners: they appear as speaker-role affiliations in gallery talk titles. No verified named partner roster was found in the reviewed official pages. Show collaboration pathways as invitations, not existing relationships.
- Flag inconsistent terms between official program pages and their linked forms instead of silently resolving them. Keep the official Speak Booth distinct from the local no-recording demo.
- Use responsive layouts, keyboard-operable native controls, readable contrast and focus states, and reduced-motion support.
- Provide complete local source, VS Code run/build instructions, and a passing production build.
- Keep `/manus-routes.json` aligned to public route `/` and lounge route `/lounge`.

## Official destinations
- WhatsApp community: https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0
- LinkedIn: https://www.linkedin.com/company/interactup/
- Instagram: https://www.instagram.com/interactup/

## Audited content sources

The source registry and official page links are maintained in `src/siteContent.ts`; the evidence summary and known discrepancies are documented in `content-sources.md`.
