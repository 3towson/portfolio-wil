import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

export const langs = Object.keys(languages) as Lang[];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(languages, value);
}

/** The configured `base` without a trailing slash: `/portfolio-wil`, or `` at a domain root. */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** `/portfolio-wil/en/about/` → `/en/about/`. */
function stripBase(pathname: string): string {
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

/** The page language, read from the first path segment after the base (`/en/...` → `en`). */
export function getLang(url: URL): Lang {
  const first = stripBase(url.pathname).split('/')[1];
  return isLang(first) && first !== defaultLang ? first : defaultLang;
}

/**
 * The page path without base and language, as `localizePath` expects it:
 * `/portfolio-wil/en/projects/` → `/projects/`.
 */
export function neutralPath(pathname: string): string {
  const path = stripBase(pathname);
  const [, first, ...rest] = path.split('/');
  if (isLang(first) && first !== defaultLang) return `/${rest.join('/')}`;
  return path;
}

/** A file from `public/` with the base prepended: `favicon.svg` → `/portfolio-wil/favicon.svg`. */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** A language-neutral path (`/projects/`) as a root-relative URL in `lang`, base included. */
export function localizePath(path: string, lang: Lang): string {
  return getRelativeLocaleUrl(lang, path.replace(/^\/+/, ''));
}

/** Same as `localizePath`, but absolute (uses `site` from the Astro config). */
export function localizeUrl(path: string, lang: Lang): string {
  return getAbsoluteLocaleUrl(lang, path.replace(/^\/+/, ''));
}

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key];
}

/** `th` alone formats Buddhist-era years; the site uses CE years in both languages. */
const dateLocale: Record<Lang, string> = {
  th: 'th-TH-u-ca-gregory',
  en: 'en-GB',
};

/** `"2027-06"` → `มิ.ย. 2027` / `Jun 2027`. */
export function formatYearMonth(value: string, lang: Lang): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Expected YYYY-MM, got "${value}"`);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1));
  return new Intl.DateTimeFormat(dateLocale[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** `"2026-08-23"` → `23 ส.ค. 2026` / `23 Aug 2026`. */
export function formatDate(value: string, lang: Lang): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Expected YYYY-MM-DD, got "${value}"`);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat(dateLocale[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
