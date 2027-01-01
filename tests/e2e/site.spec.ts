import { readFileSync } from 'node:fs';
import { AxeBuilder } from '@axe-core/playwright';
import { JSDOM } from 'jsdom';
import { test, expect } from './public';
import { creed } from '../../src/content/creed';
import { SITE_ORIGIN, LOCALES, SITE_TAGLINE } from '../../src/lib/site';

const external = ['https://prayer.fruitful-tools.com/', 'https://prayer.simtaiwan.org/'];
const routes = ['/', '/en/', '/chronicle/', '/en/chronicle/'];

test('production HTML, canonical URLs, discovery files, assets and real errors', async ({
  request,
}) => {
  for (const path of routes) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const { document } = new JSDOM(html).window;
    const locale = path.startsWith('/en/') ? 'en' : 'zh-TW';
    const base = path.includes('chronicle') ? '/chronicle/' : '/';
    expect(document.querySelector('html')?.getAttribute('lang')).toBe(locale);
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    expect(
      document.querySelector('meta[name="google-site-verification"]')?.getAttribute('content'),
    ).toBe('lIWCJmR9wVy6hsLBbtUcE1pXPxAB3xsob0KX4dLqKvc');
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      SITE_ORIGIN + path,
    );
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      SITE_ORIGIN + path,
    );
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      document.title,
    );
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      SITE_ORIGIN + (base === '/' ? '/og-image.png' : '/assets/chronicle/og-image.png'),
    );
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      locale === 'en' ? 'en_US' : 'zh_TW',
    );
    for (const lang of ['zh-TW', 'en', 'x-default']) {
      expect(document.querySelector('link[hreflang="' + lang + '"]')?.getAttribute('href')).toBe(
        SITE_ORIGIN + (lang === 'en' ? '/en' : '') + base,
      );
    }
    expect(document.querySelectorAll('link[rel="alternate"]')).toHaveLength(3);
    const json = JSON.parse(
      document.querySelector('script[type="application/ld+json"]')!.textContent!,
    );
    expect(html).not.toMatch(
      /googletagmanager|google-analytics|chronicle\.fruitful-tools\.com|home\.fruitful-tools\.com/,
    );
    if (base === '/') {
      const graph = json[0]['@graph'];
      expect(graph[0]).toMatchObject({ '@type': 'Organization', url: SITE_ORIGIN + '/' });
      expect(graph[1]).toMatchObject({
        '@type': 'WebSite',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(graph[2].itemListElement.map((item: { url: string }) => item.url)).toEqual([
        SITE_ORIGIN + path + 'chronicle/',
        ...external,
      ]);
      expect(
        Array.from(document.querySelectorAll('#apostles-creed-content p'), (p) => p.textContent),
      ).toEqual([...creed[locale]]);
    } else {
      expect(json[0]).toMatchObject({
        '@type': 'WebApplication',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(json[0].name).toBe(locale === 'en' ? 'Prophets & Kings Chronicle' : '先知列王圖解');
      expect(document.querySelectorAll('.timeline-bar')).toHaveLength(86);
      expect(document.querySelectorAll('#record-solomon')).toHaveLength(1);
    }
  }
  const checks = JSON.parse(readFileSync('checks.json', 'utf8')) as Array<{
    path: string;
    status: number;
    mime: string;
  }>;
  for (const { path, status, mime } of checks) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(status);
    expect(response.headers()['content-type'].split(';')[0], path).toBe(mime);
  }
  const map = new JSDOM(await (await request.get('/sitemap.xml')).text(), {
    contentType: 'application/xml',
  }).window.document;
  expect(Array.from(map.querySelectorAll('loc'), (node) => node.textContent).sort()).toEqual(
    routes.map((path) => SITE_ORIGIN + path).sort(),
  );
  const llms = await (await request.get('/llms.txt')).text();
  for (const url of [SITE_ORIGIN + '/chronicle/', SITE_ORIGIN + '/en/chronicle/', ...external])
    expect(llms).toContain(url);
  expect(await (await request.get('/robots.txt')).text()).toContain(
    'Sitemap: ' + SITE_ORIGIN + '/sitemap.xml',
  );
  const bare = await request.get('/chronicle?view=graph', { maxRedirects: 0 });
  expect([301, 302, 307, 308]).toContain(bare.status());
  expect(bare.headers().location).toBe('/chronicle/?view=graph');
  for (const path of [
    '/prayer/',
    '/en/sim-prayer/',
    '/word-counter/',
    '/deep/missing?q=1',
    '/chronicle/missing/',
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    const { document } = new JSDOM(await response.text()).window;
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain(
      'noindex',
    );
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(0);
    expect(document.querySelector('h1')?.textContent).toBe('404');
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const locale of LOCALES) {
    test(locale + ' directory, language, prayer links and readable timeline', async ({ page }) => {
      const zh = locale === 'zh-TW';
      const home = zh ? '/' : '/en/';
      await page.goto(home);
      await expect(page.locator('h1')).toHaveText(SITE_TAGLINE[locale]);
      await expect(page.locator('[data-locale-switch]')).toHaveAttribute('href', zh ? '/en/' : '/');
      await expect(page.locator('[data-account]')).toHaveText(zh ? '帳號' : 'Account');
      await expect(page.locator('[data-account]')).toHaveAttribute(
        'href',
        'https://login.fruitful-tools.com/login?return_to=' +
          encodeURIComponent(SITE_ORIGIN + home),
      );
      await page.locator('a[href="#tools-section"]').click();
      await expect(page.locator('#tools-section')).toBeInViewport();
      const cards = page.locator('#tools-section a');
      await expect(cards).toHaveCount(3);
      await expect(cards.locator('h2')).toHaveText(
        zh
          ? ['先知列王圖解', '禱告', 'SIM每週為萬國禱告']
          : ['Prophets & Kings Chronicle', 'Prayer', 'SIM Weekly Prayer'],
      );
      await expect(cards.first()).toHaveClass(/featured/);
      await expect(cards.first()).toHaveAttribute('href', home + 'chronicle/');
      for (const [index, href] of external.entries()) {
        const card = cards.nth(index + 1);
        await expect(card).toHaveAttribute('href', href);
        await expect(card).toHaveAttribute('target', '_blank');
        await expect(card).toHaveAttribute('rel', 'noopener noreferrer');
      }
      await page.locator('.creed summary').click();
      await expect(page.locator('#apostles-creed-content p').last()).toBeVisible();
      await cards.first().click();
      await expect(page.locator('h1')).toHaveText(zh ? '聖經年代表' : 'Biblical Timeline');
      await expect(page.locator('.timeline-bar')).toHaveCount(86);
      await page.locator('[commandfor="record-solomon"]').click();
      await expect(page.getByRole('dialog')).toHaveAccessibleName(zh ? '所羅門' : 'Solomon');
      await page.keyboard.press('Escape');
      await expect(page.locator('.directory')).toHaveAttribute('href', home + '#tools-section');
      await expect(page.locator('[data-account]')).toHaveAttribute(
        'href',
        'https://login.fruitful-tools.com/login?return_to=' +
          encodeURIComponent(SITE_ORIGIN + home + 'chronicle/'),
      );
      await page.locator('[data-locale-switch]').click();
      await expect(page).toHaveURL(zh ? '/en/chronicle/' : '/chronicle/');
    });
  }
});

test('direct fragment, keyboard access, creed, and bilingual navigation', async ({
  page,
}, testInfo) => {
  await page.goto('/?from=alias#tools-section');
  const section = page.locator('#tools-section');
  await expect(section).toBeFocused();
  await expect(section).toBeInViewport();
  await page.locator('[data-locale-switch]').click();
  await expect(page).toHaveURL('/en/?from=alias#tools-section');
  await expect(section).toBeFocused();
  await page.goto('/en/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.site-skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(section).toBeFocused();
  const summary = page.locator('.creed summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(summary).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#apostles-creed-content')).toContainText('I believe in God');
  await page.screenshot({ path: testInfo.outputPath('en-creed.png'), fullPage: true });
  await page.keyboard.press('Space');
  await expect(summary).toHaveAttribute('aria-expanded', 'false');
});

for (const path of [
  '/',
  '/en/',
  '/chronicle/',
  '/en/chronicle/',
  '/chronicle/?view=graph',
  '/en/chronicle/?view=graph',
]) {
  test(
    'checks layout, initial requests and accessibility at ' + path,
    async ({ page }, testInfo) => {
      const scripts: string[] = [];
      page.on('request', (r) => {
        if (r.resourceType() === 'script') scripts.push(r.url());
      });
      await page.goto(path);
      if (path.includes('graph')) await expect(page.locator('canvas')).toBeVisible();
      else expect(scripts.join(' ')).not.toMatch(/GraphCanvas|GraphView|client\./);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        await page.evaluate(() => innerWidth),
      );
      await page.screenshot({ path: testInfo.outputPath('page.png'), fullPage: true });
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    },
  );
}

test('a second local resource is discovered and works in the isolated fixture', async ({
  page,
}) => {
  const fixture = 'http://127.0.0.1:8791';
  await page.goto(fixture + '/en/');
  const tool = page.locator('#tools-section a');
  await expect(tool).toHaveCount(1);
  await expect(tool).toHaveAttribute('href', '/en/word-counter/');
  await tool.click();
  await expect(page.locator('h1')).toHaveText('Word Counter');
  const frame = page.frameLocator('iframe');
  await frame.getByLabel('Text to count').fill('one two');
  await expect(frame.locator('#word-count')).toHaveText('2');
  await page.locator('[data-locale-switch]').click();
  await expect(page).toHaveURL(fixture + '/word-counter/');
  await expect(frame.getByLabel('要統計的文字')).toBeVisible();
});
