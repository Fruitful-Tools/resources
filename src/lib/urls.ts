import { DEFAULT_LOCALE, LOCALES, SITE_ORIGIN, type Locale } from './site';

export function stripSlashes(path: string): string {
  return path.replace(/^\/+|\/+$/g, '');
}

/** Builds a site pathname with a trailing slash. The default locale is unprefixed. */
export function localizePath(locale: Locale, path: string): string {
  const clean = stripSlashes(path);
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  return clean ? `/${prefix}${clean}/` : `/${prefix}`;
}

export function localizedPaths(path: string): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, localizePath(locale, path)]),
  ) as Record<Locale, string>;
}

export function absoluteUrl(origin: string, path: string): string {
  const base = origin.replace(/\/+$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function isAbsoluteHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

/** Turns an origin relative path or absolute URL into an absolute URL. */
export function toAbsoluteUrl(value: string, origin: string = SITE_ORIGIN): string {
  return isAbsoluteHttpUrl(value) ? value : absoluteUrl(origin, value);
}
