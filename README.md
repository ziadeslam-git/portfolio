# Portfolio Website

Modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern dark theme with blue glow effects
- 📱 Fully responsive design
- ⚡ Fast performance with Vite
- 🎭 Smooth animations with Framer Motion
- 💼 Professional portfolio sections
- 📧 WhatsApp integration for contact
- 🌐 Deployed on GitHub Pages

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Framer Motion
- Shadcn/ui Components

## Live Demo

Visit: [https://ziadeslam-git.github.io/portfolio/](https://ziadeslam-git.github.io/portfolio/)

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Adding a project / regenerating covers

Add the project's verified details to `src/content/projects.ts` and implement its sample interface in `src/tools/covers/mocks/DomainMock.tsx`. Use clearly marked sample data, never real customer data. The cover template is available at `/tools/cover/:slug?theme=light&format=cover` (also `dark`, `og`, and `social`).

Run `npm run covers` to start an isolated local Vite server, render with Playwright and generate WebP, AVIF and OG PNG assets in `public/images/projects/<slug>/`. Install Playwright's Chromium (`npx playwright install chromium`) or have Google Chrome installed. Cover files are 1600 × 1000, OG files 1200 × 630, and social files 1080 × 1350; screenshots are captured at device scale 2 and resized to these output dimensions. OG and social use the light theme.

The AlAsma cover uses the genuine screenshot at `public/images/source/alasma-admin.png`, copied from the AlAsma Admin project's `docs/images/screenshots/02-dashboard.png`. The script skips that project and exits unsuccessfully if the source is absent; it does not substitute a mock for the real screenshot.

## Contact

- GitHub: [@ziadeslam-git](https://github.com/ziadeslam-git)
- LinkedIn: [Ziad ELkholy](https://www.linkedin.com/in/ziad-elkholy-065933367/)
- Email: ziadeslam.dev@gmail.com

## License

MIT License - feel free to use this project for your own portfolio!
