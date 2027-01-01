import { JSDOM } from 'jsdom';
import type { ResourceProps } from './resource-pages';
import { LOCALES, isLocale } from './site';
import resize from './widget-height.js?raw';

export interface WidgetProps extends Pick<ResourceProps, 'title' | 'locale'> {
  html: string;
}

export function widgetDocument({ title, locale, html }: WidgetProps): string {
  const dom = new JSDOM(html);
  const { document } = dom.window;
  const root = document.documentElement;
  // A single file can use localized fragments or drive its own UI from html.lang.
  // A pre-translated file keeps its existing language declaration.
  const fragments = document.querySelectorAll('[data-locale]');
  if (fragments.length) {
    const languages = new Set<string>();
    for (const node of fragments) {
      const language = node.getAttribute('data-locale')!;
      if (!isLocale(language)) {
        throw new Error(`Unsupported data-locale in "${title}". Use zh-TW and en.`);
      }
      languages.add(language);
      if (language !== locale) node.remove();
    }
    for (const language of LOCALES) {
      if (!languages.has(language)) {
        throw new Error(`Missing ${language} markup in "${title}".`);
      }
    }
  } else if (!root.hasAttribute('data-resource-locale') && root.lang !== locale) {
    throw new Error(
      `Expected a ${locale} document for "${title}". Check the HTML language or use data-resource-locale for a bilingual script.`,
    );
  }
  root.lang = locale;
  // SVG illustrations can have their own accessible titles.
  document.querySelectorAll('head > title').forEach((node) => node.remove());
  document.title = title;
  const script = document.createElement('script');
  script.textContent = resize;
  document.body.append(script);
  return dom.serialize();
}
