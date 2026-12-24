# Vera website

Main website: [Русский](https://agentvera.ru/) · [English](https://agentvera.ru/en/).

The app source is in [tripleguard/Vera](https://github.com/tripleguard/Vera). The user guides are maintained separately at [docs.agentvera.ru](https://docs.agentvera.ru/) and [docs.agentvera.ru/en.html](https://docs.agentvera.ru/en.html).

## Local preview and checks

Use Node.js 20+ and the npm lockfile:

```sh
npm ci
npm run build
npm run preview
```

Open <http://127.0.0.1:4173/> and <http://127.0.0.1:4173/en/>. These are the actual, statically exported pages from `out/`, not a development-only server. For hot reload use `npm run dev`.

Run `npm run test:export` after building to exercise both languages, mobile navigation, hash-preserving language links, copy/error states, metadata, screenshot loading, and reading without JavaScript in an isolated Chromium browser. It accepts `CHROME_PATH` or uses a locally installed Chrome/Edge/Chromium. If necessary install the test browser with `npx playwright-core install chromium`. To capture diagnostic screenshots: `npm run test:export -- --screenshots` (ignored `output/playwright/`).

## Content

- `lib/landing-copy.ts` defines both translations and the matching documentation links.
- `lib/landing-metadata.ts` defines language-specific metadata.
- `app/(ru)/` and `app/(en)/` create independent, prerendered pages at `/` and `/en/` with the correct document language.
- `components/landing.tsx`, `components/header.tsx`, `components/footer.tsx` and `app/globals.css` share the layout.
- `public/vera-app.png` and `public/vera-app-en.webp` are neutral screenshots of the source build.

When updating a release, verify the documented source version and the publicly available Windows installer independently. Keep the two languages and their version notices in sync.

GitHub Pages publishes the Next.js static export on pushes to the deployment branch. The existing domain and deployment workflow are unchanged.
