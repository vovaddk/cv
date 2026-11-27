# CV — Vova Dudnyk

[![CI](https://github.com/vovaddk/cv/actions/workflows/ci.yml/badge.svg)](https://github.com/vovaddk/cv/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

My one-page CV as a small Astro site: a paper-style sheet on screen and a clean single A4 page when printed or saved as PDF.

**Live demo:** https://vovaddk.github.io/cv/

![CV, desktop](docs/preview.png)

<img src="docs/preview-mobile.png" alt="CV, mobile" width="320" />

## Stack

- [Astro](https://astro.build) 7, TypeScript (strict)
- Scoped component styles with design tokens as CSS custom properties
- Poppins, self-hosted through Fontsource
- ESLint (typescript-eslint, eslint-plugin-astro) and Prettier
- Vitest for the data module, Playwright and axe-core for end-to-end checks
- GitHub Actions: CI (lint, type check, build, tests) and deploy to GitHub Pages

## Features

- **Content as data:** every line of the CV lives in a typed module, `src/data/cv.ts`; components only handle layout.
- **Print stylesheet:** A4 page size and margins, two-column layout kept in print, link URLs printed under GitHub and Telegram, no breaks inside an entry. A Playwright test checks that the PDF is exactly one page.
- **Self-hosted icons:** GitHub and Telegram glyphs come from `simple-icons` and are inlined as SVG at build time; nothing is hotlinked.
- **Structured data:** `schema.org/Person` JSON-LD generated from the same data module.
- **Responsive:** left rail with contacts and skills on wide screens, a single column on phones.
- **Accessible:** skip link, landmarks, one `h1` with a logical heading outline, visible focus, 44 px touch targets, `prefers-reduced-motion` respected.
- **SEO:** title, description, canonical URL, Open Graph and Twitter tags, sitemap, `robots.txt`.

## Project structure

```
src/
  components/   Identity, Contacts, Projects, Experience, Education, Skills, Toolbar, Icon
  data/         cv.ts (CV content + JSON-LD builder) and its unit test
  layouts/      Base.astro (head, meta, fonts)
  pages/        index.astro
  styles/       global.css (tokens, base, print rules)
  assets/       avatar image (optimised by astro:assets)
public/         favicon, og image, robots.txt
tests/          Playwright smoke + accessibility tests
```

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server                           |
| `npm run build`   | Build the static site into `dist/`             |
| `npm run preview` | Serve the built site                           |
| `npm run lint`    | ESLint and Prettier check                      |
| `npm run check`   | `astro check` type checking                    |
| `npm test`        | Vitest unit tests, then Playwright smoke tests |

Playwright runs against the installed Chrome locally (`channel: 'chrome'`) and against Playwright's Chromium in CI.

## Notes

- To update the CV, edit `src/data/cv.ts` only.
- The site is served from `/cv/` on GitHub Pages; the `base` option in `astro.config.mjs` handles every internal URL.
