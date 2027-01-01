import type { resourceCardData } from './catalog';
import type { ResourceManifest } from './manifest';
import { SITE_INTRO, SITE_NAME, SITE_ORIGIN, type Locale } from './site';
import { absoluteUrl, localizePath, toAbsoluteUrl } from './urls';

type JsonLdNode = Record<string, unknown>;

function websiteNode(locale: Locale, origin: string): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${absoluteUrl(origin, localizePath(locale, ''))}#website`,
    name: SITE_NAME[locale],
    url: absoluteUrl(origin, localizePath(locale, '')),
    description: SITE_INTRO[locale],
    inLanguage: locale,
  };
}

export function websiteJsonLd(
  locale: Locale,
  cards: ReturnType<typeof resourceCardData>[],
): JsonLdNode[] {
  const website = websiteNode(locale, SITE_ORIGIN);
  const organization = {
    '@type': 'Organization',
    '@id': SITE_ORIGIN + '/#organization',
    name: SITE_NAME.en,
    alternateName: SITE_NAME['zh-TW'],
    logo: SITE_ORIGIN + '/brand/icon-512.png',
    url: SITE_ORIGIN + '/',
    description: SITE_INTRO[locale],
  };
  const list = {
    '@type': 'ItemList',
    inLanguage: locale,
    itemListElement: cards.map(({ title, description, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: title,
      description,
      url: toAbsoluteUrl(href),
    })),
  };
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [organization, { ...website, publisher: { '@id': organization['@id'] } }, list],
    },
  ];
}

function resourceNodeType(type: ResourceManifest['type'], nested: boolean): string {
  if (nested) return 'Article';
  switch (type) {
    case 'collection':
      return 'CollectionPage';
    case 'document':
      return 'CreativeWork';
    default:
      return 'WebApplication';
  }
}

export interface ResourceJsonLdInput {
  locale: Locale;
  name: string;
  description: string;
  canonicalPath: string;
  type: ResourceManifest['type'];
  nested: boolean;
  origin?: string;
}

export function resourceJsonLd(input: ResourceJsonLdInput): JsonLdNode[] {
  const origin = input.origin ?? SITE_ORIGIN;
  const url = absoluteUrl(origin, input.canonicalPath);
  return [
    {
      '@context': 'https://schema.org',
      '@type': resourceNodeType(input.type, input.nested),
      name: input.name,
      description: input.description,
      url,
      inLanguage: input.locale,
      isPartOf: websiteNode(input.locale, origin),
    },
  ];
}
