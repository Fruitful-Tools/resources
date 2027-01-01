import type { Seo } from './seo';
import { otherLocale, type Locale } from './site';
import { localizePath } from './urls';

export interface LocaleSwitchLink {
  href: string;
  label: string;
  lang: Locale;
  hreflang: Locale;
}

/** Uses the translated page when it exists, otherwise the other locale home. */
export function localeSwitchLink(seo: Seo, locale: Locale): LocaleSwitchLink {
  const target = otherLocale(locale);
  const alternate = seo.alternates.find((link) => link.hreflang === target);
  const href = alternate ? new URL(alternate.href).pathname : localizePath(target, '');
  return { href, label: target === 'en' ? 'EN' : '中文', lang: target, hreflang: target };
}
