# portfolio-wil

Portfolio of Phanuwat Thammaruksa: business systems, data and application development.
Live at <https://3towson.github.io/portfolio-wil/> (Thai at `/portfolio-wil/`, English at `/portfolio-wil/en/`).

Built with [Astro](https://docs.astro.build) 7, TypeScript (strict) and plain CSS.
The plan and content rules live in `PORTFOLIO_PLAN.md` (kept outside the repo).

## Commands

| Command           | What it does                                        |
| :---------------- | :-------------------------------------------------- |
| `npm install`     | Install dependencies (Node 22.12+; CI uses Node 24) |
| `npm run dev`     | Dev server at `http://localhost:4321`               |
| `npm run check`   | Type-check `.astro` and `.ts` files                 |
| `npm run build`   | `astro check`, then build the static site to `dist/` |
| `npm run preview` | Serve `dist/` locally                               |

## Layout

```text
src/
  i18n/ui.ts         every UI string, Thai and English (same keys, enforced by types)
  i18n/utils.ts      getLang, t, localizePath, formatYearMonth
  data/profile.ts    name, contact, education
  layouts/Base.astro <html lang>, meta, hreflang, theme script, fonts
  components/        Header, Footer, ThemeToggle, LangSwitch
  views/             page bodies shared by both languages
  pages/             Thai routes; pages/en/ mirrors them for English
  styles/tokens.css  colours (light and dark), type scale, spacing
  styles/global.css  base styles and layout helpers
```

Each page under `src/pages/` is a thin wrapper around a view in `src/views/`, which reads the
language from the URL. The single `404.astro` carries both languages, because GitHub Pages serves
only the root `404.html`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml` (the official `withastro/action` and
`actions/deploy-pages`). In the repository, **Settings → Pages → Source** must be **GitHub Actions**.

The repository is a GitHub Pages project site, so `astro.config.mjs` sets `base: '/portfolio-wil'`.
Build internal links with `localizePath()` and files from `public/` with `asset()` (both in
`src/i18n/utils.ts`) so they carry the base. To serve from the domain root instead, rename the
repository to `3towson.github.io` and delete the `base` line.
