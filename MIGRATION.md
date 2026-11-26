# Portfolio migration audit

## Existing site
- **Routes:** `/` is a single-page portfolio assembled from Hero, About, Skills, Journey, Projects, Contact and Footer. `/projects/smart-store` is a standalone Smart Store case study; `*` renders NotFound. BrowserRouter uses the `/portfolio/` basename from Vite.
- **Content:** Ziad ELkholy, .NET Backend Developer; HICMIS / Information Systems student; backend learning history and Erasoft track; skill lists; AlAsma Admin, Smart Store, Bank Management, Cinema, and Hospital & Clinics projects with descriptions, stacks, imagery and available live/source URLs; email, LinkedIn, GitHub, Facebook and WhatsApp details. Smart Store has fuller architecture/features/integration details.
- **Assets:** Existing project imagery in `public/uploads/` (publishing, store, bank, cinema, clinics), portrait/profile photos, and one additional event-like image. The approved handoff adds the logo, logo pieces and centered portrait in `design-handoff/assets/`; those will be copied into public assets.
- **Components:** Hero, About, Skills, Journey, Projects, Contact, Navigation, Footer, SocialSidebar, Preloader, FloatingTechIcons, shader demo, SmartStoreProject and NotFound; a large mostly unused shadcn component collection; Supabase client/types and toast/mobile hooks.
- **Dependencies:** React 18, TypeScript, Vite, Tailwind, Framer Motion and React Router already satisfy the target stack. Existing Radix/shadcn, Supabase, React Query, charting and form dependencies are not needed for the rebuild unless usage is verified.

## Migration decisions
- Keep React + TypeScript + Vite + Tailwind + Framer Motion + React Router and preserve real project copy, images, links, profile/education/skills/contact data.
- Move page content into typed `src/content/*.ts`; create shared theme, brand, layout and UI components; migrate Smart Store details into the reusable case-study model.
- Replace the single-page route structure with the approved Home, Projects, case study, Education, Events, CV, Contact, Links and 404 routes.
- Copy approved tokens and logo/portrait assets into `src/styles` and `public`; retain old project images during migration.
- Remove the blocking preloader, decorative shader/floating icon treatment, stale starter styling, and unused UI/Supabase code only after confirming no rebuilt route depends on them.
- Preserve unknowns visibly as `[placeholder]` where useful: confirmed project types/roles/timelines, testimonials, education dates and credentials, events, CV file, TikTok/freelance marketplace URLs, and the production contact endpoint configuration.

## Handoff constraints
- Approved design references define visual measurements. Use semantic token colors, light/dark themes, small logo (28px, max 32px), the specified headline treatment, accessible focus and reduced-motion behavior.
- Contact form must call a real server endpoint; no WhatsApp/mailto submission as the primary action. Do not report successful submission until a configured endpoint responds successfully.
