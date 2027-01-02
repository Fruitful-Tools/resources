import { readFileSync } from 'node:fs';
import { AxeBuilder } from '@axe-core/playwright';
import { JSDOM } from 'jsdom';
import { test, expect } from './public';
import { creed } from '../../src/content/creed';
import { books } from '../../src/resources/bible-reading/data/books';
import { SITE_ORIGIN, LOCALES, SITE_TAGLINE } from '../../src/lib/site';

const external = ['https://prayer.fruitful-tools.com/', 'https://prayer.simtaiwan.org/'];
const biblePages = [
  '',
  '2025',
  'meditation-guide',
  'books',
  ...books.map((book) => `books/${book.slug}`),
];
const bibleRoutes = biblePages.flatMap((page) => {
  const suffix = 'bible-reading/' + (page ? page + '/' : '');
  return ['/' + suffix, '/en/' + suffix];
});
const routes = [
  '/',
  '/en/',
  '/chronicle/',
  '/en/chronicle/',
  ...bibleRoutes,
  '/scribal-tradition/',
  '/en/scribal-tradition/',
];

function checkIcons(document: Document) {
  const icons = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');
  expect(Array.from(icons, (icon) => [icon.href, icon.type, icon.getAttribute('sizes')])).toEqual([
    ['/favicon.ico', 'image/vnd.microsoft.icon', '16x16 32x32 48x48'],
    ['/favicon.svg', 'image/svg+xml', 'any'],
  ]);
  expect(document.querySelector('[rel="apple-touch-icon"]')?.getAttribute('href')).toBe(
    '/apple-touch-icon.png',
  );
  expect(document.querySelector('[rel="manifest"]')?.getAttribute('href')).toBe(
    '/site.webmanifest',
  );
  expect(document.querySelector('[name="theme-color"]')?.getAttribute('content')).toBe('#0c4938');
}

test('production HTML, canonical URLs, discovery files, assets and real errors', async ({
  request,
}) => {
  for (const path of routes) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const { document } = new JSDOM(html).window;
    const locale = path.startsWith('/en/') ? 'en' : 'zh-TW';
    const resource = path.includes('chronicle')
      ? 'chronicle'
      : path.includes('bible-reading')
        ? 'bible-reading'
        : path.includes('scribal-tradition')
          ? 'scribal-tradition'
          : undefined;
    const base = resource ? `/${resource}/` : '/';
    checkIcons(document);
    expect(document.querySelector('html')?.getAttribute('lang')).toBe(locale);
    expect(document.querySelectorAll('h1')).toHaveLength(1);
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
    const folder =
      resource === 'chronicle'
        ? '/assets/chronicle'
        : resource === 'bible-reading'
          ? '/assets/bible-reading'
          : '';
    const preview = SITE_ORIGIN + folder + (locale === 'en' ? '/og-image-en.png' : '/og-image.png');
    expect(document.querySelector('[property="og:image"]')?.getAttribute('content')).toBe(preview);
    expect(document.querySelector('[property="og:image:width"]')?.getAttribute('content')).toBe(
      '1200',
    );
    expect(document.querySelector('[property="og:image:height"]')?.getAttribute('content')).toBe(
      '630',
    );
    expect(document.querySelector('[name="twitter:image"]')?.getAttribute('content')).toBe(preview);
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      locale === 'en' ? 'en_US' : 'zh_TW',
    );
    const zhPath = path.startsWith('/en/') ? path.slice('/en'.length) : path;
    for (const lang of ['zh-TW', 'en', 'x-default']) {
      expect(document.querySelector('link[hreflang="' + lang + '"]')?.getAttribute('href')).toBe(
        SITE_ORIGIN + (lang === 'en' ? '/en' + zhPath : zhPath),
      );
    }
    expect(document.querySelectorAll('link[rel="alternate"]')).toHaveLength(3);
    const json = JSON.parse(
      document.querySelector('script[type="application/ld+json"]')!.textContent!,
    );
    expect(html).not.toMatch(/chronicle\.fruitful-tools\.com|home\.fruitful-tools\.com/);
    if (process.env.NEXT_PUBLIC_GA_ID) {
      expect(document.querySelector('[data-analytics-consent][hidden]')).not.toBeNull();
      expect(document.querySelector('[data-analytics-settings][hidden]')).not.toBeNull();
      expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
    } else {
      expect(html).not.toMatch(
        /googletagmanager|google-analytics|data-analytics-consent|data-analytics-settings|site-analytics-consent/,
      );
    }
    if (base === '/') {
      const graph = json[0]['@graph'];
      expect(graph[0]).toMatchObject({
        '@type': 'Organization',
        url: SITE_ORIGIN + '/',
        logo: SITE_ORIGIN + '/brand/icon-512.png',
      });
      expect(graph[1]).toMatchObject({
        '@type': 'WebSite',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(graph[2].itemListElement.map((item: { url: string }) => item.url)).toEqual([
        SITE_ORIGIN + path + 'chronicle/',
        SITE_ORIGIN + path + 'bible-reading/',
        external[0],
        SITE_ORIGIN + path + 'scribal-tradition/',
        external[1],
      ]);
      expect(
        Array.from(document.querySelectorAll('#apostles-creed-content p'), (p) => p.textContent),
      ).toEqual([...creed[locale]]);
    } else if (resource === 'chronicle') {
      expect(json[0]).toMatchObject({
        '@type': 'WebApplication',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(json[0].name).toBe(locale === 'en' ? 'Prophets & Kings Chronicle' : '先知列王圖解');
      expect(document.querySelectorAll('.timeline-bar')).toHaveLength(86);
      expect(document.querySelectorAll('#record-solomon')).toHaveLength(1);
    } else if (resource === 'bible-reading') {
      const root = path === '/bible-reading/' || path === '/en/bible-reading/';
      expect(json[0]).toMatchObject({
        '@type': root ? 'WebApplication' : 'Article',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(document.querySelector('.bible-reading')).toBeTruthy();
    } else {
      expect(json[0]).toMatchObject({
        '@type': 'CreativeWork',
        url: SITE_ORIGIN + path,
        inLanguage: locale,
      });
      expect(json[0].name).toBe(
        locale === 'en' ? 'Transmission of the Greek New Testament' : '新約希臘文聖經的變遷',
      );
      expect(document.querySelectorAll('details.notes-detail')).toHaveLength(13);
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
  for (const url of [
    SITE_ORIGIN + '/chronicle/',
    SITE_ORIGIN + '/en/chronicle/',
    SITE_ORIGIN + '/bible-reading/',
    SITE_ORIGIN + '/en/bible-reading/',
    SITE_ORIGIN + '/scribal-tradition/',
    SITE_ORIGIN + '/en/scribal-tradition/',
    ...external,
  ])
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
    '/scribal-tradition/missing/',
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    const { document } = new JSDOM(await response.text()).window;
    checkIcons(document);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain(
      'noindex',
    );
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(0);
    expect(document.querySelector('h1')?.textContent).toBe('404');
  }
});

test('directory identity and controls fit a long name without covering either language', async ({
  page,
}) => {
  await page.route('https://login.fruitful-tools.com/api/v1/me', (route) =>
    route.fulfill({
      json: { account: { display_name: 'Alexandria'.repeat(12) } },
      headers: {
        'Access-Control-Allow-Origin': route.request().headers().origin,
        'Access-Control-Allow-Credentials': 'true',
      },
    }),
  );
  for (const href of ['/', '/en/']) {
    await page.goto(href);
    await expect(page.locator('[data-account]')).toHaveText('Alexandria'.repeat(12));
    for (const width of [320, 390, 641, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        const get = (selector: string) => document.querySelector<HTMLElement>(selector)!;
        const rect = (selector: string) => get(selector).getBoundingClientRect();
        const box = rect('.brand');
        const card = rect('.featured .tool-copy');
        const art = rect('.tool-window');
        const range = document.createRange();
        range.selectNodeContents(get('.intro h1'));
        const heading = range.getBoundingClientRect();
        const branch = rect('.garden svg');
        return {
          screen: document.documentElement.scrollWidth,
          brandFits: box.right <= rect('.reader-controls').left && rect('.brand svg').width >= 24,
          coverFits: card.right <= art.left || card.bottom <= art.top,
          titleFits: heading.bottom <= branch.top || branch.right <= heading.left,
          paper: getComputedStyle(document.body).backgroundColor,
          forest: getComputedStyle(get('.featured')).backgroundColor,
          citrus: getComputedStyle(get('.tool-action')).backgroundColor,
          display: getComputedStyle(get('h1')).fontFamily,
        };
      });
      expect(layout, href + ' at ' + width).toMatchObject({
        screen: width,
        brandFits: true,
        coverFits: true,
        titleFits: true,
        paper: 'rgb(252, 250, 242)',
        forest: 'rgb(12, 73, 56)',
        citrus: 'rgb(242, 169, 30)',
        display: expect.stringContaining('Fraunces Variable'),
      });
    }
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
      await expect(cards).toHaveCount(5);
      await expect(cards.locator('h2')).toHaveText(
        zh
          ? ['先知列王圖解', '讀經計劃', '禱告', '新約希臘文聖經的變遷', 'SIM每週為萬國禱告']
          : [
              'Prophets & Kings Chronicle',
              'Bible Reading',
              'Prayer',
              'Transmission of the Greek New Testament',
              'SIM Weekly Prayer',
            ],
      );
      await expect(cards.first()).toHaveClass(/featured/);
      await expect(cards.first()).toHaveAttribute('href', home + 'chronicle/');
      await expect(cards.nth(1)).toHaveAttribute('href', home + 'bible-reading/');
      await expect(cards.nth(1)).not.toHaveAttribute('target', '_blank');
      await expect(cards.nth(3)).toHaveAttribute('href', home + 'scribal-tradition/');
      await expect(cards.nth(3)).not.toHaveAttribute('target', '_blank');
      await expect(cards.nth(3)).toHaveCSS('background-color', 'rgb(12, 73, 56)');
      const externalCards: Array<[number, string]> = [
        [2, external[0]],
        [4, external[1]],
      ];
      for (const [index, href] of externalCards) {
        const card = cards.nth(index);
        await expect(card).toHaveAttribute('href', href);
        await expect(card).toHaveAttribute('target', '_blank');
        await expect(card).toHaveAttribute('rel', 'noopener noreferrer');
        await expect(card).not.toHaveCSS('background-color', 'rgb(12, 73, 56)');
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
  '/bible-reading/',
  '/en/bible-reading/',
  '/bible-reading/?view=week&date=2026-03-04',
  '/en/bible-reading/?view=week&date=2026-03-04',
  '/bible-reading/?view=month&date=2026-02-01',
  '/en/bible-reading/?view=month&date=2026-02-01',
  '/bible-reading/2025/',
  '/en/bible-reading/2025/',
  '/bible-reading/2025/?view=month&date=2025-02-01',
  '/en/bible-reading/2025/?view=month&date=2025-02-01',
  '/bible-reading/meditation-guide/',
  '/en/bible-reading/meditation-guide/',
  '/bible-reading/books/',
  '/en/bible-reading/books/',
  '/bible-reading/books/matthew/',
  '/en/bible-reading/books/matthew/',
  '/scribal-tradition/',
  '/en/scribal-tradition/',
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
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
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
