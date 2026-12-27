# Personal Portfolio

Personal website built with React, Vite, and Tailwind CSS, with animations powered by Framer Motion. It showcases experience, skills, certifications, and contact information.

Live demo: https://stefanoauciello.github.io/aboutme

---

## Tech Stack

- React 19
- React Router 7
- Tailwind CSS 4
- Framer Motion 15
- Vite 8
- ESLint 10 & Prettier 3
- Playwright (end-to-end testing on desktop and mobile)

---

## Run locally

Prerequisites:

- Node.js >= 22 (LTS recommended; check with `node -v`)
- npm >= 10 (this repo uses npm)

Steps:

1. Install dependencies
   - `npm install`
2. Start the dev server
   - `npm run dev`
3. Open the URL printed in the terminal (typically http://localhost:5173/aboutme/)

Notes:

- If the default port is busy, Vite will automatically pick a free one and print it.
- Hot Module Replacement is enabled: changes are reflected in real time.

---

## Production build & checks

1. Lint and format check
   - `npm run lint`
   - `npx prettier --check .`
2. Create an optimized build
   - `npm run build`
3. Run Playwright end-to-end tests against `dist/` (desktop + mobile)
   - `npm run test:e2e`
   - First time only: `npx playwright install chromium`
   - Visual mode (1s pause between interactions): `npm run test:e2e:headed`
4. Preview the local production build
   - `npm run preview`

The build output is generated in the `dist/` folder.

---

## Deploy to GitHub Pages

This project is configured to deploy to GitHub Pages using:

- `homepage` in `package.json`: `https://stefanoauciello.github.io/aboutme`
- `base` in `vite.config.js`: `/aboutme/`
- npm scripts:
  - `predeploy`: builds the project and runs `npm run test:e2e`
  - `deploy`: publishes the `dist` folder to the `gh-pages` branch

How to deploy:

1. Make sure you are authenticated with GitHub from your terminal (token or GitHub CLI).
2. Run: `npm run deploy`
3. Wait for GitHub Pages to update the site (it may take a couple of minutes).

---

## Available scripts

- `npm run dev` — Start Vite in development
- `npm run build` — Production build
- `npm run preview` — Preview the local production build
- `npm run lint` — Lint the codebase with ESLint
- `npm run test:e2e` — Run Playwright E2E tests (desktop & mobile)
- `npm run test:e2e:headed` — Run Playwright E2E tests visually with a 1s pause between actions
- `npm run deploy` — Build, run E2E tests (`predeploy`), and deploy to GitHub Pages

---

## Project structure

- `src/`
  - `pages/` — Application pages (`home`, `about`, `experience`, `certification`, `skill`, `contact`, `not-found`)
  - `components/` — Reusable components (`navbar`, `theme-toggle`, `glow-background`, etc.)
  - `config/` — Navigation links and technology icon mappings
  - `layouts/` — Shared page layout wrapper
  - `styles/` — Theme and animation variants
  - `App.jsx` — Router, reduced-motion config, and main shell
- `e2e/` — Playwright end-to-end tests split by use case (plus shared helpers in `e2e/helpers/`)
- `public/` — Static assets served as-is (`favicon.svg`, `profile.jpg`, `robots.txt`, `sitemap.xml`)
- `.gitattributes` — Enforces LF line endings for consistent Prettier checks across OSes
- `playwright.config.js` — Playwright configuration (desktop & mobile projects)
- `vite.config.js` — Vite configuration (`base: '/aboutme/'` for GitHub Pages)

---

## Key configuration

- `vite.config.js`
  - `base: '/aboutme/'` ensures assets and routes resolve correctly on GitHub Pages.
- `import.meta.env.BASE_URL`
  - Use it to prefix asset paths according to Vite's `base`, e.g.: `src={import.meta.env.BASE_URL + 'image.png'}`.
- Custom environment variables
  - Prefix with `VITE_` to expose them to the client, e.g.: `VITE_API_URL`.

---

## License

This repository is intended for personal use. If you reuse parts of the code or design, please provide attribution.
