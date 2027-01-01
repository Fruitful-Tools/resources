import { expect, it } from 'vitest';
import {
  buildCatalog,
  buildSitemapEntries,
  resourceCardData,
  type ResourceInput,
} from '../../src/lib/catalog';
import { manifestSchema } from '../../src/lib/manifest';
import { renderSitemapXml } from '../../src/lib/feeds';
import { serializeJsonLd } from '../../src/lib/seo';

const locales = {
  'zh-TW': { title: '測試', description: '測試工具' },
  en: { title: 'Test', description: 'Test tool' },
};
const common = { schema_version: 1, id: 'sample', status: 'published', locales };
const external = { ...common, type: 'external', destination: 'https://example.org/pray?q=1#today' };
const hosted = { ...common, type: 'widget', layout: 'embedded', featured: true };
const sample: ResourceInput = {
  folder: 'sample',
  manifest: manifestSchema.parse(hosted),
  hasPage: true,
};
const link: ResourceInput = {
  folder: 'link',
  manifest: manifestSchema.parse({ ...external, id: 'link' }),
  hasPage: false,
};

it.each([
  undefined,
  'http://example.org',
  '//example.org',
  'javascript:void(0)',
  'https:example.org',
  'https:///path',
  'https://',
  'https://user@example.org',
  'https://a:b@example.org',
  'https://[',
])('rejects an invalid public destination %s', (destination) => {
  expect(manifestSchema.safeParse({ ...external, destination }).success).toBe(false);
});

it('distinguishes direct links from local pages and refuses ambiguous or partial publication', () => {
  expect(manifestSchema.safeParse({ ...hosted, destination: external.destination }).success).toBe(
    false,
  );
  expect(manifestSchema.safeParse({ ...external, layout: 'immersive' }).success).toBe(false);
  expect(manifestSchema.safeParse({ ...hosted, locales: { en: locales.en } }).success).toBe(false);
  expect(() => buildCatalog([{ ...sample, hasPage: false }])).toThrow(/index.astro/);
  expect(() => buildCatalog([{ ...link, hasPage: true }])).toThrow(/local pages/);
  expect(() => buildCatalog([{ ...link, routes: [] }])).toThrow(/local pages/);
  expect(() => buildCatalog([{ ...sample, folder: 'en' }])).toThrow(/reserved/);
  expect(() => buildCatalog([{ ...sample, folder: 'different' }])).toThrow(/does not match/);
  expect(() => buildCatalog([sample, sample])).toThrow(/Duplicate/);
  expect(() =>
    buildCatalog([
      sample,
      { ...sample, folder: 'other', manifest: { ...sample.manifest, id: 'other' } },
    ]),
  ).toThrow(/featured/);
  expect(() =>
    buildCatalog([link, { ...link, folder: 'other', manifest: { ...link.manifest, id: 'other' } }]),
  ).toThrow(/distinct/);
  expect(() =>
    buildCatalog([{ ...sample, routes: [{ path: 'nested', locales: { en: locales.en } }] }]),
  ).toThrow(/zh-TW/);
  expect(() =>
    buildCatalog([
      {
        ...sample,
        routes: [
          { path: 'nested', locales },
          { path: 'nested', locales },
        ],
      },
    ]),
  ).toThrow(/repeat/);
});

it('features the selected app and generates only hosted root and nested paths', () => {
  const draft = manifestSchema.parse({
    ...hosted,
    id: 'draft',
    status: 'draft',
    locales: { en: locales.en },
  });
  const catalog = buildCatalog([
    link,
    { ...sample, routes: [{ path: 'a/b', locales }] },
    { folder: 'draft', manifest: draft, hasPage: false },
  ]);
  expect(catalog.resources.map((r) => resourceCardData(r, 'en').href)).toEqual([
    '/en/sample/',
    external.destination,
  ]);
  expect(buildSitemapEntries(catalog).map((e) => e.href)).toEqual([
    '/',
    '/en/',
    '/en/sample/',
    '/en/sample/a/b/',
    '/sample/',
    '/sample/a/b/',
  ]);
  const xml = renderSitemapXml(catalog);
  expect(xml).not.toMatch(/example\.org|draft/);
  expect(xml).toContain(
    'hreflang="x-default" href="https://resources.fruitful-tools.com/sample/a/b/"',
  );
  expect(serializeJsonLd([{ name: '</script>' }])).not.toContain('</script>');
});
