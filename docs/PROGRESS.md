# Phase 1

- [x] Audit repo → /docs/MIGRATION.md (table: item | keep | migrate | remove | reason) covering every page, component, route, content file, image, dependency
- [x] Folder structure from design-handoff/HANDOFF.md §1 (move existing files into it; NewHome.tsx → src/pages/Home.tsx)
- [x] tokens.css in src/styles, tailwind.config uses design-handoff/tokens/tailwind.config.ts, 4 fonts loaded
- [x] design-handoff/assets copied to public/brand and public/images
- [x] All real content extracted into typed src/content/ files: profile.ts, projects.ts (Project interface from HANDOFF §7), skills.ts, education.ts, events.ts, links.ts, testimonials.ts — no content hard-coded inside page components
- [x] Every route from HANDOFF §2 exists and is reachable from the header: /, /projects, /projects/:slug, /education, /events, /events/:slug, /cv, /contact, /links, 404
- [x] Fix all 7 lint warnings (0 errors, 0 warnings)
- [x] npm run build + npm run lint clean, commit "phase-1: setup and audit"

# Phase 2

- [x] ThemeProvider + no-flash script + ThemeToggle (View Transitions wipe)
- [x] Brand components: Logo, CornerFrame
- [x] UI components: Button, Chip, NumberMarker, StatusPill, Card, BrowserFrame, Field, Textarea, IconTile, Placeholder, SectionHeading, Reveal
- [x] /styleguide route (light + dark side by side)
- [x] Contrast check ≥ 4.5:1 both themes
- [x] Existing pages refactored to use the new components (no duplicated one-off styles)
- [x] Build + lint clean (0 warnings), commit

# Phase 3

- [x] Header (transparent → glass on scroll) + active link state
- [x] MobileMenu (full-screen glass, focus trap, Esc)
- [x] Footer
- [x] Home: Hero (static final state)
- [x] Home: About
- [x] Home: Selected projects (temporary)
- [x] Home: Skills band
- [x] Home: Testimonials (conditional)
- [x] Home: Learning preview
- [x] Home: CTA band
- [x] Responsive check 390 / 768 / 1280 / 1440, light + dark
- [x] Build + lint clean, commit

# Phase 7

- [x] /education
- [x] /events + /events/:slug
- [x] /cv (HTML + PDF)
- [x] /contact UI with all states (mock submit)
- [x] /links
- [x] 404
- [x] Meta + prerender for every new route (incl. each /events/:slug)
- [x] Responsive 390 / 768 / 1280 / 1440, light + dark (match design-reference/Mobile-Pages.dc.html on mobile)
- [x] Build + lint clean, commit

# Phase 4

- [x] Data: projects.ts has tier, number, year, type, domain, cover (light/dark), stack for every project
- [x] ProjectCover component (themed image + Placeholder fallback)
- [x] /projects hero + counter + Index/Grid toggle (persisted)
- [x] Featured showcase (pinned horizontal scroll, desktop) + vertical fallback
- [x] Index view with cursor-following preview (desktop) + keyboard behavior
- [x] Index view mobile/touch (rows expand inline)
- [x] Grid view
- [x] Conditional filters (> 8 projects only)
- [x] Home "Selected projects" reuses ProjectRow + preview
- [x] Reduced motion fallbacks for everything
- [x] Responsive 390 / 768 / 1280 / 1440, light + dark
- [x] Build + lint clean, commit

# Phase 5

- [x] Cover template route /tools/cover/:slug (hidden, not in nav, noindex)
- [x] Domain UI mocks for each project
- [x] AlAsma Admin uses its REAL screenshot inside the template
- [x] Playwright export script `npm run covers`
- [x] Exports: cover light + dark (1600×1000), OG (1200×630), social (1080×1350) per project
- [x] Optimized WebP/AVIF, wired into projects.ts, theme-aware
- [x] README section "Adding a project / regenerating covers"
- [x] Build + lint clean, commit

# Phase 6

- [x] Case study page, all sections (data-driven, optional fields hidden)
- [x] Gallery with accessible lightbox
- [x] Related projects + prev/next navigation
- [x] Per-route meta (title, description, canonical, OG, Twitter)
- [x] Build-time prerender of meta for every static route and every /projects/:slug (OG readable without JS)
- [x] Content filled from projects.ts for all 5 projects
- [x] Responsive 390 / 768 / 1280 / 1440, light + dark
- [x] Build + lint clean, commit

# Phase 8

- [ ] IntroReveal (camera-shutter logo → portrait), once per session, skippable
- [ ] Hero scroll: glass panel rise + blur, photo scale
- [ ] Header fade-in after intro
- [ ] Page transitions (shutter close/open)
- [ ] Section reveals (Reveal everywhere below the fold)
- [ ] Micro-interactions (buttons, rows, cards)
- [ ] Mobile 1.1s variant
- [ ] prefers-reduced-motion: everything disabled → final state
- [ ] Performance check (transform/opacity/clip-path/filter only, no layout thrash)
- [ ] Build + lint clean, commit
