# HANDOFF — Ziad ELkholy Portfolio (Design → Code)

Package contents:

| Path | What |
|---|---|
| `AGENTS.md` | Rules + definition of done (read first) |
| `tokens/tokens.css` | CSS variables, light default, `[data-theme="dark"]` override |
| `tokens/tailwind.config.ts` | Tailwind theme mapped to the tokens |
| `tokens/tokens.json` | Same tokens as JSON (single source of truth) |
| `assets/logo.svg`, `logo-piece-a.svg`, `logo-piece-b.svg` | Logo + its two pieces (for corner framing & intro) |
| `assets/ziad-portrait.jpg` | Hero portrait (already centered — use `object-fit: cover; object-position: center`) |
| `design-reference/*.dc.html` | Approved designs as HTML. Inline styles = exact spacing/sizes/colors. Treat as visual spec, NOT code to copy. Ignore `support.js`, `<x-dc>`, `<sc-for>`, `<sc-if>`, `{{ }}` — they are design-tool syntax. |

Reference → page map:

| Design file | Implements |
|---|---|
| `Main.dc.html` | Design system foundations (colors, type, buttons, chips, fields, icons, spacing, image treatment, logo usage) → build these as components first |
| `Sitemap.dc.html` | Navigation + routes |
| `Home.dc.html` + `Home-Mobile.dc.html` | `/` |
| `Projects.dc.html` | `/projects` |
| `CaseStudy.dc.html` | `/projects/:slug` |
| `Education.dc.html` | `/education` |
| `Events.dc.html` | `/events` + `/events/:slug` |
| `CV.dc.html` | `/cv` |
| `Contact.dc.html` | `/contact` (interactive states) |
| `Links.dc.html` | `/links` (link hub / link-in-bio) |
| `Intro-Storyboard.dc.html` + `Motion.dc.html` | Intro animation spec |
| `States.dc.html` | Nav, theme switch, form flow, mobile menu |
| `Mobile-Pages.dc.html` | Mobile layouts for Projects, Education, Contact |
| `Social-Post.dc.html` | Not a page — brand reference for OG images |

---

## 1. Suggested structure

```
src/
  app/            router.tsx, RootLayout.tsx (Header, Footer, ThemeProvider, ScrollRestoration)
  components/
    brand/        Logo.tsx (variant: full | pieceA | pieceB, size=28), CornerFrame.tsx
    ui/           Button.tsx, Chip.tsx, NumberMarker.tsx, Card.tsx, StatusPill.tsx, Field.tsx, Textarea.tsx, IconTile.tsx, BrowserFrame.tsx, Placeholder.tsx, SectionHeading.tsx (bold + <em> accent)
    layout/       Header.tsx (glass on scroll), MobileMenu.tsx, Footer.tsx, SocialIcons.tsx, ThemeToggle.tsx
    motion/       IntroReveal.tsx, Reveal.tsx (fade+rise once), PageTransition.tsx
  content/        projects.ts, skills.ts, education.ts, events.ts, links.ts, testimonials.ts, profile.ts
  pages/          Home, Projects, ProjectDetail, Education, Events, EventDetail, CV, Contact, Links, NotFound
  styles/         tokens.css (copy from package), globals.css
api/ or server/   contact endpoint
```

## 2. Routes / sitemap

| Route | Page | Notes |
|---|---|---|
| `/` | Home / About | Intro → hero → about → featured projects → skills → testimonials (hidden if empty) → learning preview → CTA |
| `/projects` | Projects | Featured (Super) projects large; More (Sub) compact. Filters only if > 8 items |
| `/projects/:slug` | Case study | Reusable template |
| `/education` | Education & Certifications | Academic card + filterable cert grid |
| `/events`, `/events/:slug` | Events | Featured event, grid, detail gallery + lightbox |
| `/cv` | CV | HTML view + PDF download/open |
| `/contact` | Contact | Real form submission |
| `/links` | Social link hub | Also used as link-in-bio |
| `*` | 404 | Brand-styled |

Header nav: Home · Projects · Education · Events · CV · Contact + theme toggle. Footer: logo 24px, ©, social icon row, link to `/links`.

## 3. Theme
- `ThemeProvider` sets `data-theme` on `<html>`. Init from localStorage → else `prefers-color-scheme`. Inline script in `index.html` to avoid flash.
- Toggle: 400ms circular wipe from the button via View Transitions API when supported; instant otherwise.
- Every component uses semantic vars (`bg`, `surface`, `fg`, `fg-2`, `line`, `brand`, `brand-text`, `chip-bg`, `chip-fg`). The Skills section on Home is always dark (ink) in both themes; the CTA band is always brand purple.

## 4. Components (match `Main.dc.html`)
- **Button**: pill, h-52 (`lg`) / h-44 (`md`); variants `primary` (brand, white text), `dark` (fg bg, bg text), `outline` (1.5px fg). States: hover −1 shade, focus 3px `--focus` ring offset 3, active purple-700, disabled, loading (spinner + "Sending…").
- **Chip**: JetBrains Mono 12–14px, radius 10, levels `outline | soft (100) | mid (200) | solid (500) | code (ink, `$` in purple-300)`.
- **NumberMarker**: `tile` (40px purple square, mono 01) · `serif` (Instrument Serif italic 44px purple-400) · `label` (mono purple).
- **StatusPill**: surface pill, 1px line, 8px dot (red for "Available"), mono 13px.
- **Card**: surface, 1px line, radius 24, padding 24–32, no shadow.
- **BrowserFrame**: 28–36px top bar with 3 dots + optional mono URL; content image 16:10, never cropped aggressively, no overlay.
- **Field**: h-50, radius 12, 1.5px line; focus = brand border + 4px purple-100 ring; error = #C4314B border + #FFF6F7 bg + message below (13px #B0263F).
- **SectionHeading**: mono index label (e.g. `02 featured work`, brand-text) + H2 56px with `<em>` accent word.

## 5. Signature motion — Intro + Hero (see `Motion.dc.html`)
Hero = full-bleed portrait (`100vh`, `position: sticky; top:0` inside a ~190vh section). Logo pieces 28px in corners (A bottom-left, B top-right, inset 28px). Header overlays the photo with glass nav.

Intro timeline (total 1.6s, ease `cubic-bezier(.7,0,.2,1)`):

| Time | What |
|---|---|
| 0–300ms | Ink overlay; full logo (32px) fades in at center |
| 300–450ms | Hold |
| 450–1200ms | Piece A translates to bottom-left corner, piece B to top-right (mirrored). Portrait mask `clip-path: inset(50% 50% 50% 50%)` → `inset(0)` tracking the pieces (camera-shutter opening). Pieces shrink 32 → 28px |
| 1100–1400ms | Header glass fades in (opacity, y −8px → 0) |
| 1400ms+ | "scroll ↓" cue (mono 12px) gently bobs |

Scroll (Framer `useScroll` on hero section):
- Info panel rises over the photo: `y 40px → 0`, `backdrop-filter: blur(0 → 28px)`, background `--glass`, border `--glass-line`, radius 32, padding 48. Photo scales 1 → 1.04.
- Panel content: StatusPill "Available for freelance & full-time" · H1 "I build the part you *don't see.*" · intro paragraph · mini facts (based in Egypt / focus Backend · APIs) · buttons Explore projects (primary) / View CV (outline) / Contact (dark).

Rules:
- Plays **once per session** (sessionStorage `intro-seen`); any click, key, or scroll skips to final state.
- `prefers-reduced-motion`: no intro, no blur animation — render final state immediately with panel visible.
- Never block content > 1.6s. Content must be in DOM for SEO from first render.
- Page transitions: pieces slide to center (250ms) then reopen (350ms). Section reveals: `y 24 → 0`, opacity, 500ms, 60ms stagger, once.
- Mobile: same story in 1.1s, pieces inset 14px, panel acts as a bottom sheet over the photo.

## 6. Page specs (details in each design file)
- **Home**: hero (above) → About ("Engineer first. *Builder always.*" + 3 principle cards 01/02/03) → Selected *projects.* (3 featured cards, BrowserFrame + kind label + name + desc + chips → case study) → Skills "The stack, *level by level.*" (dark band, 4 rows: Backend / Architecture / Data / Tools; chip level increases per row; each chip may link to a project) → Testimonials (render only if data exists) → Learning preview (degree + Erasoft course, link to /education) → CTA band "Have a system to *build?*" → footer.
- **Projects**: title "The *work.*"; 01 Featured — first project as a wide split card (dark screenshot side + details), others in 2-col cards; 02 More projects — dark band, compact horizontal cards. Each card: name, image, short description, type/domain, project-type badge (client/team/graduation/personal/practice — red-tint chip), tech chips, link.
- **Case study**: back link + breadcrumb (mono) → badges (domain, year, project-type) → H1 two-line with accent → summary → Live / Source buttons (only if URLs) → primary screenshot in BrowserFrame → Role / Timeline / Stack cards → story rows 01 Problem, 02 Solution, 03 Key features, 04 Who it helps → "Under the *hood.*" (architecture layers + decision cards) → captioned screenshots → testimonial (hidden if none) → related projects + "Need something similar?" CTA.
- **Education**: academic card with progress bar (year X of 4) + at-a-glance counts (computed from data) → filter pills All/Courses/Certificates → cert cards (4:3 image with tiny logo pieces at corners, type · date, title, issuer, View/Verify/PDF links) → empty state.
- **Events**: featured event (photo with corner pieces + date, "Attended" red chip, venue, description) → grid cards → detail page with 4-col masonry gallery + accessible lightbox (←/→/Esc, focus trap).
- **CV**: rendered HTML CV (name, title, contact row, sections with mono red caps labels, mono date column) + side panel: Download PDF (primary), Open PDF, Web/PDF view toggle (PDF view = embedded `<object>`/iframe with fallback link), contact card.
- **Contact**: "Let's *talk.*" + reply-time line + contact rows (email fallback, LinkedIn, TikTok) → form card. States: idle → client validation on submit (name required, valid email, message ≥ 20 chars, inline errors, `aria-describedby`) → sending (button disabled + spinner) → success ONLY after API 2xx (role=status, "Message *received.*", Send another) → error (role=alert, keep user's text, suggest email).
- **Links**: centered column max 760: square portrait 132px with corner pieces, "Find me *online.*", link rows (icon tile + name + handle + note + ↗), compact icon row.

## 7. Content (`src/content/*.ts`) — typed
```ts
type ProjectType = 'client' | 'team' | 'graduation' | 'personal' | 'practice';
interface Project { slug: string; name: string; tier: 'super' | 'sub'; type?: ProjectType; domain: string;
  summary: string; problem?: string; solution?: string; role?: string; features?: string[]; benefits?: string;
  stack: string[]; decisions?: { title: string; why: string }[]; images: { src: string; alt: string; caption?: string }[];
  liveUrl?: string; sourceUrl?: string; year?: string; testimonialId?: string; related?: string[] }
```
Known projects (owner must verify type/details): AlAsma Admin (publishing house sales/ops — super), Smart Store (e-commerce — super), Hospital & Clinics System (super), Bank Management System (sub), Cinema System (sub).
Known profile: Ziad ELkholy · .NET Backend Developer · Information Systems student (Egypt) · ASP.NET Core / C# course by Erasoft.
Links: email ziadeslam.53200@gmail.com · linkedin.com/in/ziad-elkholy · github.com/ziadeslam-git · TikTok [TBD] · Mostaql/Khamsat/Baaeed [TBD].
Optional fields render nothing when missing. Migrate any real data found in the old repo.

## 8. Contact backend
- `POST /api/contact` (Vercel/Cloudflare function or ASP.NET Core minimal API). Body `{ name, email, message, token }`.
- Verify Cloudflare Turnstile token server-side; honeypot field; rate limit 5/hour/IP; validate + length caps server-side.
- Send via Resend (or SMTP) to the owner; optional auto-reply. API keys in server env only (`RESEND_API_KEY`, `TURNSTILE_SECRET`, `CONTACT_TO`) — never in client bundle.
- Return `{ ok: true }` / `{ ok: false, error }` with proper status codes (400, 429, 500).

## 9. SEO & perf
- Per-route `<title>` + meta description + OG image (build OG images in the `Social-Post` style: paper bg, bold + italic accent headline, small logo).
- Preload Inter Tight 800 + portrait; images in AVIF/WebP with width/height; lazy-load below the fold.
- `Person` JSON-LD on Home.

## 10. Build order
1. Audit old repo → short report in `MIGRATION.md`.
2. Tokens + Tailwind + fonts + ThemeProvider.
3. Brand + UI components (compare against `Main.dc.html`).
4. Layout (Header/Footer/MobileMenu).
5. Pages: Home (static) → Projects → Case study → Education → Events → CV → Contact → Links → 404.
6. Motion (intro, scroll panel, reveals, page transitions) + reduced motion.
7. Contact API.
8. Accessibility + Lighthouse pass; fix to definition of done.
