import type { SeoImageInput } from './seo';
import { SITE_NAME, type Locale } from './site';

export function defaultOgImage(locale: Locale): SeoImageInput {
  return { path: '/og-image.png', alt: SITE_NAME[locale], width: 1920, height: 964 };
}
