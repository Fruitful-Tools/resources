export const LOCALES = ['zh-TW', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh-TW';

export const SITE_ORIGIN = 'https://resources.fruitful-tools.com';

export const SITE_NAME: Record<Locale, string> = {
  'zh-TW': '多果數位',
  en: 'Fruitful Tools',
};

export const SITE_TAGLINE: Record<Locale, string> = {
  'zh-TW': '多果數位，忠心敬畏',
  en: 'Fruitful tools for faithful works.',
};

export const SITE_INTRO: Record<Locale, string> = {
  'zh-TW': '多果數位為教會和信仰社群提供研經與禱告工具。',
  en: 'Fruitful Tools offers Bible study and prayer resources for churches and faith communities.',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'zh-TW' ? 'en' : 'zh-TW';
}
