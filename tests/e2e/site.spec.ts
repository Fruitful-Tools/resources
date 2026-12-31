import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { SITE_CANONICAL, SITE_OG_IMAGE, SITE_ORIGIN, siteMetadata } from '../../src/content/site';
import { TOOLS } from '../../src/content/tools';
import { resources } from '../../src/i18n';

const localOrigin = 'http://127.0.0.1:8787';

test.beforeEach(async ({ context }) => {
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === localOrigin ? route.continue() : route.abort()
  );
});

async function gotoHydrated(page: Page, path = '/') {
  const response = await page.goto(path);
  await page.waitForFunction(() => !document.querySelector('[data-prerender]'));
  return response;
}

test('pre-hydration HTML is visible with h1, canonical and eight HTTPS links', async ({
  browser,
  isMobile,
}, testInfo) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    colorScheme: 'light',
    viewport: isMobile ? { width: 393, height: 851 } : { width: 1440, height: 900 },
  });
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === localOrigin ? route.continue() : route.abort()
  );
  const page = await context.newPage();
  const response = await page.goto(localOrigin + '/');
  expect(response?.status()).toBe(200);
  expect(response?.headers()['content-type']).toContain('text/html');

  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
  expect(await page.title()).toBe(siteMetadata['zh-TW'].title);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('h1')).toContainText('多果數位');
  await expect(page.locator('h1')).toContainText('多果數位，忠心敬畏');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE_CANONICAL);
  const links = page.locator('#tools-section a[href]');
  await expect(links).toHaveCount(TOOLS.length);
  expect(await links.evaluateAll((els) => els.map((el) => el.getAttribute('href')))).toEqual(
    TOOLS.map((tool) => tool.url)
  );
  const heading = await page.locator('h1').boundingBox();
  expect(heading?.height ?? 0).toBeGreaterThan(0);
  await page.screenshot({ path: testInfo.outputPath('pre-hydration.png'), fullPage: true });
  const fragmentLink = page.locator('a[href="#tools-section"]');
  await expect(fragmentLink).toHaveCount(1);
  await fragmentLink.click();
  const toolsTarget = await page.locator('#tools-section').boundingBox();
  expect(Math.abs(toolsTarget?.y ?? Number.POSITIVE_INFINITY)).toBeLessThanOrEqual(1);
  await context.close();
});

test('homepage keeps one canonical, visible h1, metadata and eight HTTPS tool links', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.url().startsWith(localOrigin) && response.status() >= 400) {
      failed.push(`${response.status()} ${response.url()}`);
    }
  });

  const response = await gotoHydrated(page);
  expect(response?.status()).toBe(200);
  const zh = siteMetadata['zh-TW'];

  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
  expect(await page.title()).toBe(zh.title);
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', zh.description);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE_CANONICAL);
  await expect(page.locator('meta[property="og:url"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE_CANONICAL);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', SITE_OG_IMAGE);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('h1')).toContainText(resources['zh-TW'].translation.companyName);
  await expect(page.locator('main#main-content')).toHaveCount(1);
  await expect(page.locator('#tools-section')).toBeVisible();

  const headings = page.locator('#tools-section h3');
  await expect(headings).toHaveCount(TOOLS.length);
  expect(await headings.allTextContents()).toEqual(
    TOOLS.map((tool) => resources['zh-TW'].translation.tools[tool.id].title)
  );

  const cardLinks = page.locator('#tools-section a[href]');
  await expect(cardLinks).toHaveCount(TOOLS.length);
  const attributes = await cardLinks.evaluateAll((els) =>
    els.map((el) => ({
      href: el.getAttribute('href'),
      target: el.getAttribute('target'),
      rel: el.getAttribute('rel'),
    }))
  );
  expect(attributes.map((link) => link.href)).toEqual(TOOLS.map((tool) => tool.url));
  for (const link of attributes) {
    expect(link.href).toMatch(/^https:\/\//);
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener noreferrer');
  }

  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  const graph = JSON.parse(jsonLd ?? '{}')['@graph'] as Array<Record<string, unknown>>;
  expect(graph.find((entry) => entry['@type'] === 'Organization')).toMatchObject({
    '@id': `${SITE_ORIGIN}/#organization`,
    url: SITE_CANONICAL,
  });
  expect(
    graph.filter((entry) => entry['@type'] === 'SoftwareApplication').map((entry) => entry.url)
  ).toEqual(TOOLS.map((tool) => tool.url));

  expect(
    await page.evaluate(() => getComputedStyle(document.querySelector('h1')!).fontWeight)
  ).toBe('700');
  await page.waitForTimeout(1100);
  await page.screenshot({ path: testInfo.outputPath('zh-home.png'), fullPage: true });
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('direct #tools-section fragment aligns and focuses after hydration', async ({ page }) => {
  const response = await gotoHydrated(page, '/?source=review#tools-section');
  expect(response?.status()).toBe(200);
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  await expect(page.locator('#tools-section')).toBeFocused();
  const position = await page.evaluate(() => {
    const section = document.getElementById('tools-section')!;
    return {
      search: window.location.search,
      hash: window.location.hash,
      scrollY: window.scrollY,
      top: section.getBoundingClientRect().top,
    };
  });
  expect(position.search).toBe('?source=review');
  expect(position.hash).toBe('#tools-section');
  expect(position.scrollY).toBeGreaterThan(0);
  expect(Math.abs(position.top)).toBeLessThanOrEqual(1);
});

test('language switch updates h1, document language and metadata in both languages', async ({
  page,
}, testInfo) => {
  await gotoHydrated(page);

  const switcher = page.getByRole('button', {
    name: resources['zh-TW'].translation.switchLanguage,
  });
  await expect(switcher).toBeVisible();
  await expect(switcher).toHaveText(/EN/);
  await switcher.focus();
  await page.keyboard.press('Enter');

  const en = siteMetadata.en;
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(await page.title()).toBe(en.title);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText(resources.en.translation.companyName);
  await expect(page.locator('h1')).toContainText(resources.en.translation.tagline);
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', en.description);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', en.ogLocale);
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
    'content',
    'zh_TW'
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', en.ogTitle);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE_CANONICAL);

  const headings = page.locator('#tools-section h3');
  expect(await headings.allTextContents()).toEqual(
    TOOLS.map((tool) => resources.en.translation.tools[tool.id].title)
  );
  const cardLinks = page.locator('#tools-section a[href]');
  expect(await cardLinks.evaluateAll((els) => els.map((el) => el.getAttribute('href')))).toEqual(
    TOOLS.map((tool) => tool.url)
  );

  const enSwitcher = page.getByRole('button', {
    name: resources.en.translation.switchLanguage,
  });
  await expect(enSwitcher).toHaveText(/中文/);
  await expect(enSwitcher.locator('span')).toHaveAttribute('lang', 'zh-TW');
  await page.waitForTimeout(1100);
  await page.screenshot({ path: testInfo.outputPath('en-home.png'), fullPage: true });

  await enSwitcher.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
  expect(await page.title()).toBe(siteMetadata['zh-TW'].title);
  await expect(page.locator('h1')).toContainText(resources['zh-TW'].translation.companyName);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    siteMetadata['zh-TW'].description
  );
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
    'content',
    'en_US'
  );
});

test('skip link, hero scroll and creed reveal work by keyboard with #tools-section', async ({
  page,
}, testInfo) => {
  await gotoHydrated(page);

  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', {
    name: resources['zh-TW'].translation.skipToMainContent,
  });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('#main-content')).toBeFocused();

  const heroButton = page.getByRole('button', {
    name: new RegExp(resources['zh-TW'].translation.exploreTools),
  });
  await heroButton.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#tools-section')).toBeFocused();
  await expect
    .poll(async () =>
      page
        .locator('#tools-section')
        .evaluate((element) => Math.round(element.getBoundingClientRect().top))
    )
    .toBeLessThan(10);
  await page.screenshot({ path: testInfo.outputPath('tools-section.png') });

  const creedButton = page.getByRole('button', {
    name: resources['zh-TW'].translation.clickToSeeOurFaith,
  });
  const creedContent = page.locator('#apostles-creed-content');
  await expect(creedButton).toHaveAttribute('aria-expanded', 'false');
  await expect(creedContent).toHaveAttribute('aria-hidden', 'true');
  await creedButton.scrollIntoViewIfNeeded();
  await creedButton.focus();
  await expect(creedButton).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(creedButton).toHaveAttribute('aria-expanded', 'true');
  await expect(creedContent).toHaveAttribute('aria-hidden', 'false');
  await expect(creedContent).toContainText('我信上帝');
  await expect(creedContent.locator('p').first()).toBeVisible();
  await page.waitForTimeout(2300);
  await page.screenshot({ path: testInfo.outputPath('creed-expanded.png'), fullPage: true });

  await page.keyboard.press('Space');
  await expect(creedButton).toHaveAttribute('aria-expanded', 'false');
  await expect(creedContent).toHaveAttribute('aria-hidden', 'true');
  await creedButton.click();
  await expect(creedButton).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#apostles-creed-content p')).toHaveCount(
    resources['zh-TW'].translation.apostlesCreed.lines.length
  );
});

test('serves static metadata files and genuine 404 responses', async ({ page, request }) => {
  for (const [path, file, mime] of [
    ['/robots.txt', 'public/robots.txt', 'text/plain'],
    ['/sitemap.xml', 'public/sitemap.xml', 'application/xml'],
    ['/llms.txt', 'public/llms.txt', 'text/plain'],
    ['/og-image.png', 'public/og-image.png', 'image/png'],
    ['/favicon.ico', 'public/favicon.ico', 'image/vnd.microsoft.icon'],
  ] as const) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type']?.split(';')[0].trim(), path).toBe(mime);
    expect((await response.body()).equals(await readFile(file)), path).toBe(true);
  }

  const checks = JSON.parse(await readFile('checks.json', 'utf8')) as Array<{
    path: string;
    status: number;
    mime?: string;
  }>;
  for (const entry of checks) {
    const response = await request.get(entry.path, { maxRedirects: 0 });
    expect(response.status(), entry.path).toBe(entry.status);
    if (entry.mime) {
      expect(response.headers()['content-type']?.split(';')[0].trim(), entry.path).toBe(entry.mime);
    }
    expect((await response.body()).length).toBeGreaterThan(0);
  }

  for (const path of ['/missing-page', '/missing-page/', '/deep/path?q=1', '/en/']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    expect(response.headers()['content-type']?.split(';')[0].trim(), path).toBe('text/html');
    const body = await response.text();
    expect(body, path).toContain('找不到頁面');
    expect(body, path).toContain('noindex, follow');
    expect(body, path).not.toContain('data-prerender');
  }

  const missing = await page.goto('/deep/missing/');
  expect(missing?.status()).toBe(404);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('h1')).toContainText('找不到頁面');
  await expect(page.getByRole('link', { name: /返回首頁/ })).toHaveAttribute('href', '/');
});
