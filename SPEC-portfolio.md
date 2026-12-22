# Spec: Truong Vu Linh Portfolio & Thuy Thu Agency Showcase

## Objective
Deliver a brand-new, Apple-inspired, experiential bilingual (EN/VI, default EN) portfolio (`/`) and a dedicated 61-project Thuy Thu Agency showcase page (`/showcase/`) deployed statically on GitHub Pages (`linhtv.io.vn`).

## Tech Stack
- React 18.3, TypeScript 5.2, Vite 5.3 (multi-page build: `index.html` + `showcase/index.html`)
- Tailwind CSS 3.4, Framer Motion 11.3, Lucide React icons
- Playwright Core (`playwright-core`) + local `/usr/bin/google-chrome` for `scripts/capture-showcase.mjs`

## Commands
- Dev: `npm run dev`
- Typecheck & Build: `npm run build`
- Lint: `npm run lint`
- Preview built MPA: `npm run preview`
- Recapture showcase screenshots: `SKIP_EXISTING=1 node scripts/capture-showcase.mjs`

## Project Structure
- `index.html` + `src/main.tsx` + `src/App.tsx` → Main portfolio (`/`)
- `showcase/index.html` + `src/showcase-main.tsx` + `src/pages/ShowcasePage.tsx` → Dedicated 61-project archive (`/showcase/`)
- `src/data/thuyThuProjects.json` → Verbatim 61-project dataset extracted from `src/docs/projects.xlsx`
- `src/data/content.ts` → Typed bilingual EN/VI strings, profile, 7 experience entries, skills, education
- `src/hooks/useLanguage.ts` → Shared EN/VI state synced with `localStorage` and `?lang=` query param
- `src/components/ui/` → Shared glass Header, Footer, LanguageSwitch, TiltFrame, QuickLookSheet
- `src/components/home/` → HeroStage, HighlightsBento, ExperienceInspector, SkillsEducation, ProfileContact
- `public/resume.pdf` → Downloadable CV copied from `src/docs/resume.pdf`
- `public/showcase/*.jpg` → Real captured homepage screenshots of reachable agency sites
- `scripts/capture-showcase.mjs` → Repeatable screenshot capture tool

## Code Style
- Strict TypeScript, clean functional React components (< 250 lines each)
- Bilingual copy keyed via typed `Locale = "en" | "vi"` dictionaries (`Record<Locale, ...>`)
- Semantic HTML landmarks, ARIA labels, keyboard navigation (`ArrowLeft`/`ArrowRight`/`Escape`/`⌘K`), `prefers-reduced-motion` honored throughout
- No raw eyebrow kickers above headings, no glowing blobs, no fake online dots, no gradient text, no `transition-all`

## Testing Strategy
- `npx tsc --noEmit` + `npm run lint` + `npm run build`
- `.opencode/skills/impeccable/scripts/impeccable detect --json src`
- Headless Chrome verification via Playwright on `vite preview`: desktop (`1440×900`) and mobile (`390×844`) screenshots of both `/` and `/showcase/`, checking zero console errors, working EN/VI toggle, experience inspector switching, search/filter/Quick Look modal, and zero broken `<img>` tags.

## Boundaries
- Always: preserve all facts from `src/docs/resume.pdf` & `src/docs/projects.xlsx`; use `public/resume.pdf`; keep `linhtv.io.vn` deploy intact; honor reduced motion.
- Ask first: modifying `src/docs/` source files, deleting git stash, deploying/pushing to `main`.
- Never: invent testimonials, client metrics, missing URLs, or stock/fake screenshots.

## Success Criteria
- Zero TypeScript errors, zero ESLint errors, clean production build outputting `dist/index.html`, `dist/showcase/index.html`, `dist/resume.pdf`, and `dist/showcase/*.jpg`.
- All 7 experience entries, UIT education (no GPA/years), `3+ years`, phone `0918 037 359`, and all 61 Thuy Thu projects render cleanly in both EN and VI.
- Real homepage screenshots display for all reachable captured sites; unreachable/demo/Figma/offline entries render clean honest typographic fallbacks.
- `impeccable` detector clean, desktop + mobile screenshots inspected and polished.
