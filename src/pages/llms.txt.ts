import type { APIRoute } from 'astro';
import { resourceCardData, HOME_PATHS } from '../lib/catalog';
import { loadCatalog } from '../lib/registry';
import { LOCALES, SITE_NAME, SITE_TAGLINE } from '../lib/site';
import { toAbsoluteUrl } from '../lib/urls';

export const GET: APIRoute = async () => {
  const { resources } = await loadCatalog();
  const sections = LOCALES.map((locale) => {
    const home = `## [${SITE_NAME[locale]}](${toAbsoluteUrl(HOME_PATHS[locale])})`;
    const links = resources.map((resource) => {
      const { title, href, description } = resourceCardData(resource, locale);
      return `- [${title}](${toAbsoluteUrl(href)}) — ${description}`;
    });
    return [home, '', ...links].join('\n');
  });
  return new Response(
    ['# Fruitful Tools', '> ' + SITE_TAGLINE.en, ...sections].join('\n\n') + '\n',
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
};
