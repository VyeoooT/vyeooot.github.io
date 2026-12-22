# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, engineering leads, and technical recruiters evaluating Truong Vu Linh for a full-time frontend developer role. They typically arrive from a CV, LinkedIn, GitHub, or direct outreach, scan for production delivery, React/Next.js/TypeScript depth, agency throughput, and employment history, then decide whether to download the CV or make contact. Freelance and contract enquiries are welcome as a secondary audience.

## Product Purpose

A bilingual (English / Vietnamese) personal portfolio and dedicated agency work archive that gets Truong Vu Linh hired into a full-time frontend developer position. Success means a hiring manager quickly trusts the evidence of shipped production work — including both custom React/Next.js interfaces and the 61-project Thuy Thu Agency delivery archive — and either downloads the CV or reaches out.

## Positioning

A frontend developer with 3+ years of stated experience delivering high-volume production sites across WordPress/ACF from Figma designs (61 websites recorded at Thuy Thu Agency across 2024–2026) alongside modern React, Next.js (App Router & Pages Router), TypeScript, Tailwind CSS, and shadcn/ui projects. The portfolio argues from a verifiable, inspectable index of shipped work and real employment history rather than adjectives.

## Operating Context

- Primary portfolio surface (`/`, default English with instant EN/VI language switch): identity, featured work & freelance highlights, full career history, technical skills, education, and direct contact.
- Dedicated showcase surface (separate page/route for the 61 Thuy Thu Agency projects): browsable, filterable directory by year (2024 / 2025 / 2026), delivery scope (full site, template implementation / "Áp mẫu", homepage only), link availability (live, demo, Figma, archived/no link), with real captured homepage screenshots for reachable live sites and clean fallbacks for unreachable/private entries.
- Deployed automatically to GitHub Pages on push to `main`, served at the custom domain `linhtv.io.vn`.
- Visitors arrive on desktop or mobile from CV, LinkedIn, GitHub, Zalo, or direct outreach.

## Capabilities and Constraints

- Existing stack: React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion, FontAwesome (may add lightweight packages such as `lucide-react` or router/i18n utilities only if justified; static GitHub Pages deploy must stay clean with no backend/CMS).
- Bilingual EN / VI from day one (default EN, switchable cleanly to VI across both the portfolio and the Thuy Thu Agency showcase page; all structured content sourced from typed data files).
- Thuy Thu Agency showcase must be a dedicated separate page accessible from the main portfolio, supporting real URL navigation compatible with GitHub Pages.
- Real homepage screenshots for reachable live URLs from `src/docs/projects.xlsx` may be captured via Playwright using local Google Chrome (`/usr/bin/google-chrome`); entries without public URLs or blocked sites must render intentional, honest fallbacks without placeholder stock imagery or fabricated screenshots.
- Must not invent testimonials, client logos, press mentions, benchmark metrics, or unverified live URLs.
- All content facts must match confirmed sources (`src/docs/resume.pdf`, `src/docs/projects.xlsx`, and user confirmations).

## Brand Commitments

- Public identity: **Truong Vu Linh** — **Frontend Developer**, based in **Ho Chi Minh City, Vietnam**.
- Published contact details: email `vlinh52000@gmail.com`, phone `0918 037 359` (`+84 918 037 359`), LinkedIn `https://www.linkedin.com/in/vulinhtruong/`, GitHub `https://github.com/VyeoooT`.
- CV download serves the supplied `src/docs/resume.pdf` (copied to `public/resume.pdf`). Note: on-page text corrects the PDF typos (`Frontend Develop` → `Frontend Developer`, `Azoda Technoligy` → `Azoda Technology`, `GraphSQL` → `GraphQL`, `word with input data` → `work with input data`).
- Experience summary states **3+ years**.
- Custom domain `linhtv.io.vn` must be preserved.
- Existing portrait assets (`src/assets/portrait-640.webp`, `src/assets/portrait-960.webp`) and logo (`src/assets/logo.png`) are kept for now; the user plans to supply updated portrait imagery later.

## Evidence on Hand

- **CV source**: `src/docs/resume.pdf` (7 work experience entries from 09/2021 to 10/2026):
  - Thuy Thu - Agency (`09/2024 – 10/2026`, concluded) — Figma-to-WordPress core, responsive UI, ACF dynamic content.
  - Pension Hohenau - Website Freelancer (`07/2025 – 08/2025`) — Next.js App Router, Tailwind CSS, Swiper.js, Prettier + ESLint. Live: `https://pension-hohenau.at/`
  - FW Group - Website Freelancer (`07/2024 – 09/2024`) — Next.js Pages Router, Tailwind CSS, Swiper.js, REST APIs, Prettier + ESLint. *(live link pending from user)*
  - Zump Storefront - Website Freelancer (`04/2024 – 07/2024`) — Next.js Pages Router, Tailwind CSS. Live: `https://zump.vn/`
  - Alena Energy (`05/2023 – 02/2024`) — WordPress page templates, React/TS lucky draw site, React/TS solar power monitoring app.
  - Project Health Tracking - Freelancer (`01/2023 – 04/2023`) — HTML5/CSS3/JS/Bootstrap/Modal UI, hospital PDF analysis, adapter pattern, database persistence & querying.
  - Azoda Technology (`09/2021 – 01/2023`) — WordPress sales website (cart, users, inventory, promotional emails).
- **Skills**: HTML5, CSS3, JavaScript, TypeScript; React / React Native, Next.js, Tailwind CSS, shadcn/ui; REST API, Zustand; MySQL, GraphQL, Firebase, Supabase; Git / GitHub, GitLab; WordPress / ACF; AI Agents, Plane, Jira, Trello.
- **Education**: University of Information Technology (UIT) — Information Technology (no dates or GPA displayed).
- **Agency Archive (`src/docs/projects.xlsx`)**: 61 recorded projects at Thuy Thu Agency — 7 in 2024, 21 in 2025, 33 in 2026 (52 live URLs, 3 demo-only URLs, 1 Figma-only link, 5 no-link entries; 12 template implementations / "Áp mẫu"; 4 homepage-only builds / "Trang chủ"). All 61 entries are displayed publicly, including demo and Figma links where provided.
- **Portrait & logo**: `src/assets/portrait-640.webp`, `src/assets/portrait-960.webp`, `src/assets/logo.png`.
- **Absences**: No testimonials, press mentions, client-authorized case-study metrics, or URL yet for `FW Group` (user will supply later). Do not fabricate them.

## Product Principles

1. **Evidence over adjectives**: let 61 verifiable agency deliveries, real screenshots, and concrete engineering roles carry the argument.
2. **Respect the hiring-manager scan**: identity, core frontend stack, experience span, CV download, and contact must be obvious within seconds; the full 61-project archive lives one click away on its own dedicated showcase page.
3. **Bilingual by structure, English by default**: every label, heading, role description, filter, and status renders cleanly in both EN and VI with no broken wrapping or untranslated leftovers.
4. **Honest completeness**: private/missing URLs and pending freelance links are clearly labeled rather than hidden behind dead links or invented placeholders.
5. **The portfolio is itself a work sample**: craftsmanship, speed, accessibility, and responsive discipline are part of the evaluation.

## Accessibility & Inclusion

- Semantic landmarks, keyboard-navigable menus and filters, visible focus rings, descriptive alt text, sufficient color contrast, and `prefers-reduced-motion` support across all interactive states and transitions.
- Open decision: formal WCAG 2.2 AA conformance target has not been formally agreed, though accessible defaults apply throughout.
