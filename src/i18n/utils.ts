import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

export const langs = Object.keys(languages) as Lang[];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(languages, value);
}

/** The page language, read from the first path segment (`/en/...` → `en`). */
export function getLang(url: URL): Lang {
  const first = url.pathname.split('/')[1];
  return isLang(first) && first !== defaultLang ? first : defaultLang;
}

/** `/en/projects/` → `/projects/`. Paths without a language prefix are returned as is. */
export function stripLang(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (isLang(first) && first !== defaultLang) return `/${rest.join('/')}`;
  return pathname;
}

/** A language-neutral path (`/projects/`) as a root-relative URL in `lang`. */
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
