import type { Page } from '@playwright/test';
import { expect, test } from './public';

const GA_URL = 'http://127.0.0.1:8792';
const GA_ID = 'G-TESTFIXTURE1';
const FIXTURE_URL = 'http://127.0.0.1:8791';

function trackExternal(page: Page): string[] {
  const external: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (
      url.hostname === '127.0.0.1' ||
      url.hostname === 'localhost' ||
      url.href === 'https://login.fruitful-tools.com/api/v1/me'
    )
      return;
    external.push(url.href);
  });
  return external;
}

async function dataLayerEntries(page: Page): Promise<unknown[][]> {
  return page.evaluate(() => {
    const dataLayer = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
    return dataLayer
      .filter((entry) => entry !== null && typeof entry === 'object' && 'length' in entry)
      .map((entry) => Array.from(entry as ArrayLike<unknown>));
  });
}

async function waitForAnalytics(page: Page): Promise<void> {
  await page.waitForFunction(
    () => (window as unknown as { __siteAnalyticsLoaded?: boolean }).__siteAnalyticsLoaded === true,
  );
}

async function disableFlag(page: Page): Promise<unknown> {
  return page.evaluate(
    (id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`],
    GA_ID,
  );
}

test('shows the consent notice, loads only after acceptance and strips query strings', async ({
  page,
}) => {
  const external = trackExternal(page);
  await page.goto(`${GA_URL}/en/?q=secret-term#frag`, {
    referer: `${GA_URL}/?q=previous-secret#frag`,
  });
  const notice = page.locator('[data-analytics-consent]');
  const settings = page.locator('[data-analytics-settings]');
  await expect(notice).toBeVisible();
  await expect(notice).toContainText(
    'This site uses Google Analytics to understand how the site is used.',
  );
  await expect(notice.getByRole('button', { name: 'Allow analytics' })).toBeVisible();
  await expect(notice.getByRole('button', { name: 'Decline', exact: true })).toBeVisible();
  await expect(settings).toBeHidden();
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  expect(await dataLayerEntries(page)).toEqual([]);
  expect(external).toEqual([]);

  await notice.getByRole('button', { name: 'Allow analytics' }).click();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  await waitForAnalytics(page);
  expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBe('granted');
  expect(external).toEqual([`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`]);

  expect(
    await page.evaluate(() => {
      const dataLayer = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
      return dataLayer.find(
        (entry) => entry !== null && typeof entry === 'object' && !('length' in entry),
      );
    }),
  ).toEqual({
    site_page_location: `${GA_URL}/en/`,
    site_page_referrer: `${GA_URL}/`,
  });
  const entries = await dataLayerEntries(page);
  expect(entries.filter((entry) => entry[0] === 'config')).toEqual([
    [
      'config',
      GA_ID,
      {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_flags: 'SameSite=Lax;Secure',
        page_location: `${GA_URL}/en/`,
        page_referrer: `${GA_URL}/`,
      },
    ],
  ]);
  const pageViews = entries.filter((entry) => entry[0] === 'event' && entry[1] === 'page_view');
  expect(pageViews).toHaveLength(1);
  expect(pageViews[0]?.[2]).toMatchObject({
    page_location: `${GA_URL}/en/`,
    page_referrer: `${GA_URL}/`,
  });
  expect(JSON.stringify(entries)).not.toContain('secret-term');
  expect(JSON.stringify(entries)).not.toContain('previous-secret');
  expect(JSON.stringify(entries)).not.toContain('#frag');

  await page.goto(`${GA_URL}/en/word-counter/?q=next-secret#frag`, {
    referer: `${GA_URL}/?q=previous-secret#frag`,
  });
  await waitForAnalytics(page);
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  expect(external).toHaveLength(2);
  const nextEntries = await dataLayerEntries(page);
  expect(nextEntries.filter((entry) => entry[0] === 'config')).toHaveLength(1);
  const nextViews = nextEntries.filter((entry) => entry[0] === 'event' && entry[1] === 'page_view');
  expect(nextViews).toHaveLength(1);
  expect(nextViews[0]?.[2]).toMatchObject({
    page_location: `${GA_URL}/en/word-counter/`,
    page_referrer: `${GA_URL}/`,
  });
  expect(JSON.stringify(nextEntries)).not.toContain('next-secret');
  expect(JSON.stringify(nextEntries)).not.toContain('previous-secret');
  expect(JSON.stringify(nextEntries)).not.toContain('#frag');
});

test('never loads after decline and reopens settings to change the decision', async ({ page }) => {
  const external = trackExternal(page);
  await page.goto(`${GA_URL}/`);
  const notice = page.locator('[data-analytics-consent]');
  const settings = page.locator('[data-analytics-settings]');
  await expect(notice).toBeVisible();
  await expect(notice).toContainText(
    '這個網站使用 Google Analytics 了解使用狀況，不會傳送搜尋字詞或頁面內容。',
  );
  await expect(notice.getByRole('button', { name: '允許分析' })).toBeVisible();
  await expect(notice.getByRole('button', { name: '拒絕', exact: true })).toBeVisible();
  await expect(settings).toBeHidden();

  await notice.getByRole('button', { name: '拒絕', exact: true }).click();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  await expect(settings).toHaveText('分析設定');
  expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBe('denied');
  expect(await disableFlag(page)).toBe(true);
  await page.waitForTimeout(200);
  expect(external).toEqual([]);
  expect(await dataLayerEntries(page)).toEqual([]);

  await page.reload();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  expect(await disableFlag(page)).toBe(true);
  await page.waitForTimeout(200);
  expect(external).toEqual([]);

  await settings.click();
  await expect(notice).toBeVisible();
  await expect(settings).toBeHidden();
  await expect(notice.getByRole('button', { name: '允許分析' })).toBeFocused();
  await notice.getByRole('button', { name: '允許分析' }).click();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBe('granted');
  expect(await disableFlag(page)).toBe(false);
  expect(external).toEqual([`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`]);
  expect(
    (await dataLayerEntries(page)).filter(
      (entry) => entry[0] === 'event' && entry[1] === 'page_view',
    ),
  ).toHaveLength(1);

  await settings.click();
  await notice.getByRole('button', { name: '拒絕', exact: true }).click();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBe('denied');
  expect(await disableFlag(page)).toBe(true);
  expect(external).toHaveLength(1);
});

test('reopened consent notice focuses Accept and dismisses on Escape', async ({ page }) => {
  const external = trackExternal(page);
  await page.goto(`${GA_URL}/`);
  const notice = page.locator('[data-analytics-consent]');
  const settings = page.locator('[data-analytics-settings]');
  await expect(notice).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(notice).toBeVisible();
  await expect(settings).toBeHidden();

  await notice.getByRole('button', { name: '拒絕', exact: true }).click();
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  await settings.click();
  await expect(notice).toBeVisible();
  await expect(notice.getByRole('button', { name: '允許分析' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(notice).toBeHidden();
  await expect(settings).toBeVisible();
  await expect(settings).toBeFocused();
  expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBe('denied');
  await page.waitForTimeout(200);
  expect(external).toEqual([]);
});

test('suppresses the notice and analytics for GPC and DNT', async ({ browser }) => {
  const scripts: (() => void)[] = [
    () => {
      Object.defineProperty(navigator, 'globalPrivacyControl', {
        get: () => true,
        configurable: true,
      });
    },
    () => {
      Object.defineProperty(navigator, 'doNotTrack', {
        get: () => '1',
        configurable: true,
      });
    },
  ];
  const origin = new URL(GA_URL).origin;
  for (const initScript of scripts) {
    const context = await browser.newContext({ baseURL: GA_URL });
    await context.addInitScript(initScript);
    await context.route('**/*', (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    try {
      const external = trackExternal(page);
      await page.goto('/');
      await expect.poll(() => disableFlag(page)).toBe(true);
      await expect(page.locator('[data-analytics-consent]')).toBeHidden();
      await expect(page.locator('[data-analytics-settings]')).toBeHidden();
      await page.waitForTimeout(200);
      expect(external).toEqual([]);
      expect(await dataLayerEntries(page)).toEqual([]);
      expect(await page.evaluate(() => localStorage.getItem('site-analytics-consent'))).toBeNull();
    } finally {
      await context.close();
    }
  }
});

test('the non-analytics fixture ships no consent UI or external requests', async ({ page }) => {
  const external = trackExternal(page);
  await page.goto(`${FIXTURE_URL}/en/`);
  await expect(page.locator('[data-analytics-consent]')).toHaveCount(0);
  await expect(page.locator('[data-analytics-settings]')).toHaveCount(0);
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  await page.waitForTimeout(200);
  expect(external).toEqual([]);
  expect(await dataLayerEntries(page)).toEqual([]);
});
