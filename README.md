# Dotbit Studio — Landing Page

Premium, conversion-focused landing page for **Dotbit Studio**, a creative studio offering
graphic design, video editing, motion design, social creative, and web design / Shopify builds.

Built with React 19, Vite 7, Tailwind CSS 4, and TypeScript — fully responsive, accessible,
and animated (scroll reveals, magnetic buttons, custom cursor, marquees, modals, and more).

## Getting started

Requirements: Node.js 18+ and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# typecheck + production build (outputs to dist/)
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
├── index.html              # entry HTML (title, meta, fonts)
├── public/
│   ├── images/             # bundled artwork & brand logos
│   └── videos/             # bundled hero video
├── src/
│   ├── App.tsx             # page composition + modal state
│   ├── data.ts             # all site content (services, work, FAQs, showreel)
│   ├── index.css           # design system (theme, keyframes, utilities)
│   ├── lib/ui.tsx          # shared primitives (Reveal, Magnetic, Tilt, …)
│   └── components/         # Navbar, Hero, Services, Showcase, … Footer
└── .github/workflows/      # GitHub Pages deploy workflow
```

Most copy and content lives in `src/data.ts`, so text, projects, and FAQs can be
updated without touching components.

## Contact forms

Both the “Get a quote” form and the “Start a project” brief form send to the studio
inbox via [FormSubmit](https://formsubmit.co) — no backend required.

> **One-time activation:** after deploying, submit either form once, then click the
> “Activate your form” link FormSubmit emails to `dotbitstudio@gmail.com`
> (check spam). Submissions only start forwarding after activation.

## Deployment

The production build (`npm run build`) outputs a static `dist/` folder that can be
hosted anywhere: Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

- **GitHub Pages (automatic):** this repo includes a workflow (`.github/workflows/deploy.yml`)
  that builds and deploys on every push to `main`. Enable it under
  **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- **Sub-path hosting note:** assets are referenced from the site root (`/images/…`).
  That works as-is on root domains and on `username.github.io` user sites. If you
  deploy to a project sub-path (`username.github.io/repo-name/`), set
  `base: '/repo-name/'` in `vite.config.ts` before building.

## License

© 2026 Dotbit Studio. All rights reserved.
