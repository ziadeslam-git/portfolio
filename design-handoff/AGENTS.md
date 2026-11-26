# AGENTS.md — Ziad ELkholy Portfolio Rebuild

You (Codex) are rebuilding Ziad ELkholy's personal portfolio from an approved design system.
Read this file fully, then `HANDOFF.md`, then the files in `design-reference/` before writing code.

## Mission
1. **Audit the existing portfolio repo** (the repo you are running in). List current pages, components, data, assets, deps.
   Keep any real content (project data, links, images, copy). Do not delete it — migrate it.
2. **Rebuild** the site with the new structure, design tokens and components described here.
3. Ship a site that is fast, accessible (WCAG AA), fully responsive, and supports **light + dark** themes.

## Stack (keep existing if already React + TS; otherwise migrate)
- React 18 + TypeScript (strict) + Vite
- React Router (data routes) — one route per page
- Tailwind CSS using `tokens/tailwind.config.ts` + `tokens/tokens.css` (CSS variables drive themes)
- Framer Motion for intro + reveals; respect `prefers-reduced-motion`
- Content as typed data in `src/content/*.ts` (projects, education, events, skills, links, testimonials)
- Contact form → serverless endpoint (see HANDOFF §8). Never mailto / WhatsApp as primary.

## Non-negotiable design rules
- Colors ONLY from tokens. Brand purple `#5B3BE8` (dark mode `#6E4FF2`). Accent red `#FF0000` = max ONE detail per view, never buttons/body text.
- Fonts: Inter Tight (display 800, body), Instrument Serif *italic* (one accent word per headline), JetBrains Mono (code/tags/numbers/labels), IBM Plex Sans Arabic (Arabic).
- Headline formula: bold sans + one italic serif purple word ending with a period → "The *work.*"
- **Logo is small: 28px (24–30), never > 32px.** Use `assets/logo.svg`. On photos use the split pieces (`logo-piece-a.svg` bottom-left, `logo-piece-b.svg` top-right) as viewfinder corners, inset 16–28px.
- No glow, no gradient washes, no fake 3D, no emoji icons, no heavy glass cards. Glass blur allowed only for nav and panels over the hero photo.
- Line icons (lucide-react), stroke 1.75.
- Never invent metrics, testimonials, clients, dates, certificates. Use visible `[placeholder]` or hide the block.

## Definition of done
- All routes in HANDOFF §2 implemented, desktop / tablet / mobile.
- Theme toggle works, persists in localStorage, defaults to system preference, no flash on load.
- Intro animation per HANDOFF §5, skippable, plays once per session, disabled for reduced motion.
- Lighthouse ≥ 95 performance/accessibility/best-practices/SEO on Home.
- Keyboard navigable; visible focus ring (`--focus`); semantic HTML; images have alt.
- `npm run build` passes with zero TS errors and zero ESLint errors.
