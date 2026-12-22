# Design System — Truong Vu Linh Portfolio & Showcase

## Visual World
Apple-inspired light spatial preview studio: quiet studio gray canvas (`#F5F5F7`), pure white matte display tiles (`#FFFFFF`), translucent frosted navigation, deep graphite typography (`#1D1D1F`), and one precision blue accent (`#0071E3`). Inspired by Cupertino product pages and `devkhoi.com`'s inviting interactive tone — simplified so hiring managers scan experience, stack, and all 61 agency deliveries effortlessly.

## Color Tokens
- **Canvas (`--color-canvas`)**: `#F5F5F7`
- **Surface (`--color-surface`)**: `#FFFFFF`
- **Primary Ink (`--color-ink`)**: `#1D1D1F`
- **Secondary Text**: `#424245` / `#59595E` (≥ 6:1 contrast on `#F5F5F7` and `#FFFFFF`)
- **Accent (`--color-accent`)**: `#0071E3` (hover `#0077ED`)
- **Hairline**: `rgba(0, 0, 0, 0.08)`
- **Semantic Status Pills (Showcase only)**:
  - Live: `#E8F5EE` background / `#156C4E` text
  - Demo: `#EBF3FE` background / `#0055B3` text
  - Figma: `#F3EEFF` background / `#5B21B6` text
  - No link / Archive: `rgba(0, 0, 0, 0.06)` background / `#59595E` text

## Typography
- **Interface & Display**: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Be Vietnam Pro", system-ui, sans-serif` — ensures crisp English and Vietnamese diacritics across macOS, Windows, Linux, and mobile.
- **Monospace (numeric codes & dates only)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` with `font-variant-numeric: tabular-nums`.
- **Scale**: Hero `clamp(2.6rem, 6vw, 4.5rem)` (`-0.035em`), section headings `clamp(1.9rem, 3.6vw, 2.75rem)` (`-0.03em`), body `15–18px` (`1.6` line-height).
- **Rules**: No eyebrow kickers above headings, no gradient text, no uppercase tracked labels.

## Elevation & Surfaces
- **Frosted Header (`.glass-nav`)**: `rgba(255, 255, 255, 0.72)` with `backdrop-filter: saturate(180%) blur(20px)` and `1px` bottom hairline.
- **Tiles**: `rounded-2xl` (16px) for primary sections and `rounded-xl` (12px) for cards/panels with `rounded-lg` (8px) inner frames/thumbnails; subtle `ring-1 ring-black/[0.06]`, soft neutral shadow `0 2px 12px rgba(0, 0, 0, 0.04)` lifting to `0 12px 32px rgba(0, 0, 0, 0.08)` on hover.
- **Hero Stage**: `rounded-xl` macOS-inspired browser frame with `0 24px 64px rgba(0, 0, 0, 0.14), 0 4px 16px rgba(0, 0, 0, 0.06)`.
- **Quick Look Sheet**: `rounded-2xl`, `0 32px 80px rgba(0, 0, 0, 0.22)` over `bg-black/45 backdrop-blur-md`.

## Motion
- Easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Distinct page intros (both skippable via click/key and bypassed under `prefers-reduced-motion`):
  - `/` (`HomeIntro`): bright `#F5F5F7` welcome curtain (`Hello.` / `Xin chào.` → name/role → upward lift).
  - `/showcase/` (`ShowcaseIntro`): dark `#141416` aperture reveal with 3 fanned real screenshots and counter ticking `00 → 61`, parting via `clip-path`.
- Scroll choreography: top 2px `#0071E3` `ScrollProgress` hairline, hero `useScroll`/`useTransform` scale + parallax lift, and `ScrollReveal` section settles.
- Hero interactive stage: mouse-only damped spring 3D tilt (`maxDeg: 3.5`, `perspective: 1400px`).
- Sliding segmented pills (`layoutId`): EN/VI toggle, Hero project switcher, Experience Inspector active row, Showcase year tabs.
- Global `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)`.

## Media Provenance
- `public/showcase/*.jpg`: 50 real Thuy Thu Agency homepage captures (`scripts/capture-showcase.mjs`) plus 2 real freelance Next.js captures (`freelance-zump.jpg` from `https://zump.vn/` and `freelance-pension-hohenau.jpg` from `https://pension-hohenau.at/`). No fabricated screenshots; unreachable/offline/Figma-only/blank entries render intentional typographic fallback plates via `ProjectThumb.tsx`.
- `src/assets/portrait-640.webp`, `src/assets/portrait-960.webp`: existing user-supplied portrait assets (temporary pending updated portrait photo).
- `public/resume.pdf`: verbatim copy of `src/docs/resume.pdf`.
