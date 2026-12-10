// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://3towson.github.io',

  // Repository `portfolio-wil` is a GitHub Pages project site, served under
  // /portfolio-wil/. If the repository is renamed to `3towson.github.io`
  // (served at the domain root), delete this line; nothing else changes.
  base: '/portfolio-wil',

  // GitHub Pages serves `/about/` from `about/index.html` (build.format: 'directory').
  // Requiring the trailing slash keeps dev and production URLs identical.
  trailingSlash: 'always',

  // Astro 7 defaults to 'jsx', which drops the whitespace between inline
  // elements (e.g. `<a>x</a> <span>y</span>` renders as "xy"). Mixed Thai and
  // English prose needs ordinary HTML whitespace, so keep the classic mode.
  compressHTML: true,

  i18n: {
    locales: ['th', 'en'],
    defaultLocale: 'th',
    routing: {
      // Thai at `/`, English at `/en/`. No automatic redirects.
      prefixDefaultLocale: false,
    },
  },

  integrations: [react()],
});
