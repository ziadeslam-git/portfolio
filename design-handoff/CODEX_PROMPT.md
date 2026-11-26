# Paste this into Codex (after copying this folder into the repo root as `/design-handoff`)

You are rebuilding my personal portfolio (Ziad ELkholy, .NET Backend Developer) in this repository.

1. Read `design-handoff/AGENTS.md`, then `design-handoff/HANDOFF.md`, then every file in `design-handoff/design-reference/` (approved HTML designs — use them as the visual spec for spacing, sizes and colors; do not copy their design-tool syntax).
2. Audit the current portfolio in this repo and write `MIGRATION.md`: existing pages, components, content, assets, dependencies, and what you will keep, migrate or remove. Keep all real content.
3. Rebuild the site with React + TypeScript + Vite + Tailwind + Framer Motion using `design-handoff/tokens/` (copy tokens.css into src/styles, use tailwind.config.ts) and `design-handoff/assets/`.
4. Follow the build order in HANDOFF §10. Commit after each step with clear messages.
5. Strict rules: light + dark themes; logo 28px max 32px; red #FF0000 max one detail per view; headline = bold sans + one italic serif purple accent word; no invented content — use visible [placeholders]; WCAG AA; reduced-motion support.
6. When done, run build + lint, then give me a summary of what was done and every placeholder I still need to fill.
