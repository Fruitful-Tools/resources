import type { SeoImageInput } from './seo';
import { SITE_TAGLINE, type Locale } from './site';

export function socialImage(
  locale: Locale,
  folder = '',
  alt = SITE_TAGLINE[locale],
): SeoImageInput {
  const path = folder + (locale === 'en' ? '/og-image-en.png' : '/og-image.png');
  return { path, alt, width: 1200, height: 630 };
}
