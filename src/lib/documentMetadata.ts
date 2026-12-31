import { siteMetadata, type SiteLanguage } from '@/content/site';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function applySiteMetadata(language: SiteLanguage): void {
  const metadata = siteMetadata[language];
  document.documentElement.lang = language;
  document.title = metadata.title;
  upsertMeta('name', 'description', metadata.description);
  upsertMeta('property', 'og:title', metadata.ogTitle);
  upsertMeta('property', 'og:description', metadata.ogDescription);
  upsertMeta('property', 'og:locale', metadata.ogLocale);
  upsertMeta('property', 'og:locale:alternate', language === 'en' ? 'zh_TW' : 'en_US');
  upsertMeta('name', 'twitter:title', metadata.twitterTitle);
  upsertMeta('name', 'twitter:description', metadata.twitterDescription);
}

export function applyNotFoundMetadata(): () => void {
  const previousTitle = document.title;
  const existingRobots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  const previousRobots = existingRobots?.content;

  document.title = '404 Not Found | 多果數位 Fruitful Tools';
  upsertMeta('name', 'robots', 'noindex, follow');

  return () => {
    document.title = previousTitle;
    if (existingRobots) {
      if (previousRobots !== undefined) existingRobots.content = previousRobots;
    } else {
      document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')?.remove();
    }
  };
}
