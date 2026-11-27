# Decisions

- Phase 6: unverified role, timeline, problem, solution and beneficiary details are explicit placeholders in project data. Only the genuine AlAsma screenshot appears in the gallery; the other generated covers are illustrations and are not represented as screenshots.
- Canonical URLs use the existing GitHub Pages address `https://ziadeslam-git.github.io/portfolio`; update `src/content/seo.ts` if the production domain changes. Static HTML contains route metadata and the React application shell, not prerendered page body content.

- Phase 5: `publishing-system.png` is an illustrative graphic rather than a genuine AlAsma screenshot. The genuine screenshot was located in the AlAsma Admin repository at `docs/images/screenshots/02-dashboard.png` and copied to `public/images/source/alasma-admin.png`; the export script fails rather than replacing it with an illustration if it is missing.
- OG and social exports use the light theme; cover exports have separate light and dark variants. Browser screenshots are captured at device scale 2 and resized to the requested output dimensions.

- Phase 4: unknown project years and types remain visible placeholders; Smart Store is identified as a graduation project by existing content. Existing project preview images are reused for both themes pending verified theme-specific covers.

- Phase 3: the supplied portrait needs a higher vertical focal point on desktop (`center 18%`) to keep the face visible in a full-width cover crop; horizontal centering remains unchanged. The exact center crop obscured the face at 1440px.
- The hero panel uses a 94% surface mix as its local glass value, keeping text readable against the varied photograph in both themes.
- The requested availability label is displayed as specified; confirm current availability before publishing. The CV button opens the CV page because no PDF has been supplied.

## Phase 2 contrast checks

Ratios below use WCAG relative luminance (normal text target 4.5:1). The primary button uses the theme brand token; its hover uses purple-600 because purple-400 with white is below 4.5:1. The error message uses error-text in light and red-soft in dark, both existing tokens. Disabled buttons use fg-2 on line rather than opacity, to retain contrast.

| Text / background | Light | Dark | Minimum |
| --- | ---: | ---: | ---: |
| fg / bg | 17.23 | 17.23 | 4.5 |
| fg / surface | 19.26 | 16.22 | 4.5 |
| fg-2 / bg | 6.67 | 9.29 | 4.5 |
| fg-2 / surface | 7.46 | 8.75 | 4.5 |
| brand-text / bg | 5.80 | 6.84 | 4.5 |
| brand-text / surface | 6.49 | 6.44 | 4.5 |
| chip-fg / chip-bg | 10.02 | 11.61 | 4.5 |
| purple-900 / purple-200 | 9.63 | 9.63 | 4.5 |
| white / purple-600 | 8.42 | 8.42 | 4.5 |
| white / brand (primary) | 6.49 | 5.17 | 4.5 |
| white / ink | 19.26 | 19.26 | 4.5 |
| purple-300 / ink | 6.84 | 6.84 | 4.5 |
| field error / surface | 6.57 | 7.99 | 4.5 |
| disabled fg-2 / line | 5.74 | 6.92 | 4.5 |

Color swatches and the status dot are non-text indicators; the status has a textual label. Custom `dotColor` values do not carry meaning by themselves.

- The owner has replaced the earlier inferred Phase 1 with the explicit setup-and-audit checklist. The previous phase commit is retained as history; it does not satisfy the new checklist.
- The owner confirmed education, events, CV, contact and links are intentionally basic scaffolds until Phase 7. Legacy source remains in `legacy/` for content verification.
- Requested LinkedIn URL takes precedence over the older longer URL in the existing page. Existing legacy files are retained until their real content has been migrated and verified.

- Phase 1 is the current homepage and design-foundation work discussed immediately before phase tracking was introduced. No previous progress file or numbered phase specification existed.
- The contact form and full education, events, CV, and project experiences remain later phases. Until a message service and updated contact details are supplied, the homepage exposes the existing contact links and a visible placeholder.
- Existing client testimonials, metrics, and unavailable files are not invented.
- Existing email and social links are retained provisionally because the owner said they need updating but has not supplied replacements.
- The current phase covers the existing homepage implementation, not the separate page transitions, scroll-linked hero panel, lighthouse targets, or configured contact endpoint from the full handoff; those remain outstanding.
- Lint exits successfully with seven existing Fast Refresh warnings in legacy UI components; they are outside the homepage changes.
# Phase 7

- The existing profile identifies HICMIS, so it is retained; study years and progress remain placeholders until dates are confirmed. The progress bar is computed only when all years are supplied.
- Events are empty until real event details and photos are provided. Event routes are prerendered automatically when entries are added.
- No CV PDF exists in public assets, so its controls remain disabled. Set `cvPdf` in `src/content/phase7.ts` when the real file is available.
- Contact submission is explicitly a demo, not delivery. Phase 9 must replace the mock with a server-side integration.
# Phase 8.1 Intro Handoff

- Checked the intro visually at 1440px and 390px in light and dark, including the portrait reveal and the two pieces moving toward the hero corners. The static pieces are hidden during flight and the flying pieces are removed at completion.
