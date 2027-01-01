import type { Page } from '@playwright/test';
import { expect, test } from './public';

async function openActions(page: Page) {
  const toggle = page.locator('.mobile-toggle');
  if ((await toggle.isVisible()) && (await toggle.getAttribute('aria-expanded')) === 'false')
    await toggle.click();
}

async function chooseView(page: Page, view: 'graph' | 'scroll') {
  await openActions(page);
  await page.locator('[data-view="' + view + '"]').click();
  await expect(page.locator('#chronicle-' + view)).toBeVisible();
}

function positions(page: Page) {
  return page
    .locator('.timeline-track')
    .evaluateAll((tracks) => tracks.map((track) => Math.round(track.scrollLeft)));
}

async function expectSynchronized(page: Page) {
  await expect.poll(async () => new Set(await positions(page)).size).toBe(1);
}

test.use({ reducedMotion: 'reduce' });
for (const [home, language] of [
  ['/', 'zh-TW'],
  ['/en/', 'en'],
] as const) {
  const zh = language === 'zh-TW';
  const path = home + 'chronicle/';
  const alternate = zh ? '/en/chronicle/' : '/chronicle/';

  test(
    language + ' synchronized timelines, collapse and record dialogs',
    async ({ page }, testInfo) => {
      await page.goto(path);
      await expect.poll(() => positions(page)).toEqual([1040, 1040, 1040]);
      await page.locator('#kings').focus();
      await page.keyboard.press('ArrowRight');
      await expect.poll(async () => (await positions(page))[2]).toBeGreaterThan(1040);
      await expectSynchronized(page);

      const king = page.locator('[commandfor="record-solomon"]');
      await king.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toHaveAccessibleName(zh ? '所羅門' : 'Solomon');
      await expect(dialog).toContainText(zh ? '王上 1–11' : '1 Kgs 1–11');
      await expect(dialog).toContainText(zh ? '拿單, 亞希雅' : 'Nathan, Ahijah');
      await dialog.locator('summary').click();
      await expect(dialog.locator('details p')).toBeVisible();
      await page.screenshot({ path: testInfo.outputPath('chronicle-detail.png') });
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(king).toBeFocused();

      for (const [id, title] of [
        ['nathan', zh ? '拿單' : 'Nathan'],
        ['united-monarchy', zh ? '聯合王國時期' : 'United Monarchy'],
      ]) {
        await page.locator('[commandfor="record-' + id + '"]').click();
        await expect(dialog).toHaveAccessibleName(title);
        await expect(dialog.locator('.description')).not.toBeEmpty();
        await dialog.locator('button').click();
      }

      const collapse = page.locator('[data-collapse][aria-controls="periods"]');
      await collapse.click();
      await expect(page.locator('#periods')).toBeHidden();
      await expect(collapse).toHaveAttribute('aria-expanded', 'false');
      const before = (await positions(page))[0];
      await page.locator('[aria-controls="kings"][data-direction="1"]').click();
      await expect.poll(async () => (await positions(page))[0]).toBeGreaterThan(before);
      await collapse.click();
      await expect(page.locator('#periods')).toBeVisible();
      await expectSynchronized(page);
      await page.locator('[aria-controls="prophets"][data-direction="-1"]').click();
      await expect.poll(async () => (await positions(page))[1]).toBeLessThanOrEqual(before + 1);
      await expectSynchronized(page);

      await page.locator('.directory').click();
      await expect(page).toHaveURL(home + '#tools-section');
      await expect(page.locator('#tools-section')).toBeFocused();
    },
  );

  test(
    language + ' graph filters, zoom, sharing and language switching',
    async ({ page, context, baseURL }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: baseURL });
      await page.goto(path + '?ref=study#main-content');
      await chooseView(page, 'graph');
      const suffix = '?ref=study&view=graph#main-content';
      await expect(page).toHaveURL(path + suffix);
      await expect(page.locator('[data-locale-switch]')).toHaveJSProperty(
        'href',
        new URL(alternate + suffix, baseURL).href,
      );
      await expect(page.locator('[data-account]')).toHaveAttribute(
        'href',
        'https://login.fruitful-tools.com/login?return_to=' +
          encodeURIComponent('https://resources.fruitful-tools.com' + path + suffix),
      );

      await expect(page.locator('.graph-stage canvas')).toBeVisible();
      const counts = page.locator('.graph-list summary');
      const initial = await counts.innerText();
      await page.locator('[name="overlap"]').check();
      await page.locator('[name="isolated"]').uncheck();
      await expect(counts).toContainText(/99.+579/);
      await page.locator('[name="Book"]').uncheck();
      await expect(counts).not.toHaveText(initial);
      await counts.click();
      await expect(page.locator('.graph-list ul')).toContainText('Family (Father)');
      await expect(page.locator('.graph-list ul')).not.toContainText('Prophet-Book');
      await page.locator('[name="family"]').uncheck();
      await expect(page.locator('.graph-list ul')).not.toContainText('Family (Father)');
      await page.locator('.graph-zoom button').first().click();
      await page.locator('.graph-zoom button').last().click();

      await openActions(page);
      await page.locator('.share summary').click();
      await expect(page.locator('.share a')).toHaveCount(6);
      const shared = page.url();
      for (const href of await page
        .locator('.share a')
        .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href))) {
        expect(decodeURIComponent(href)).toContain(shared);
      }
      await page.locator('.share button').click();
      await expect(page.locator('.share button')).toHaveText(zh ? '已複製！' : 'Copied!');
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(shared);
      await page.keyboard.press('Escape');
      await page.locator('[data-locale-switch]').click();
      await expect(page).toHaveURL(alternate + suffix);
      await expect(page.locator('#chronicle-graph canvas')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', zh ? 'en' : 'zh-TW');
      await chooseView(page, 'scroll');
      await expect(page).toHaveURL(alternate + '?ref=study#main-content');
      await expect.poll(() => positions(page)).toEqual([1040, 1040, 1040]);
      await expect(page.locator('[data-locale-switch]')).toHaveJSProperty(
        'href',
        new URL(path + '?ref=study#main-content', baseURL).href,
      );
    },
  );
}

async function dragLeft(page: Page, isMobile: boolean, x: number, y: number) {
  if (isMobile) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: x - i * 24, y }],
      });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 180, y, { steps: 8 });
    await page.mouse.up();
  }
}

test('dragging or swiping any timeline moves all three rolls', async ({ page, isMobile }) => {
  await page.goto('/en/chronicle/');
  const track = page.locator('#kings');
  const box = (await track.boundingBox())!;
  await dragLeft(page, isMobile, Math.round(box.x + box.width * 0.76), Math.round(box.y + 26));
  await expect.poll(async () => (await positions(page))[2]).toBeGreaterThan(1100);
  await expectSynchronized(page);
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('the graph responds to pan, zoom and fit', async ({ page, isMobile }) => {
  await page.goto('/en/chronicle/?view=graph');
  const graph = page.locator('.graph-stage canvas');
  await graph.scrollIntoViewIfNeeded();
  const transform = () =>
    graph.evaluate((node: HTMLCanvasElement) => {
      const { a, e } = node.getContext('2d')!.getTransform();
      return { scale: a, x: e };
    });
  await expect.poll(async () => (await transform()).x).toBeGreaterThan(0);
  const start = await transform();
  const box = (await graph.boundingBox())!;
  const x = Math.round(box.x + box.width - 24);
  const y = Math.round(box.y + 46);
  await dragLeft(page, isMobile, x, y);
  await expect.poll(async () => (await transform()).x).toBeLessThan(start.x - 40);
  if (isMobile) {
    await page.getByRole('button', { name: 'Zoom in' }).click();
  } else {
    await page.mouse.wheel(0, -180);
  }
  await expect.poll(async () => (await transform()).scale).toBeGreaterThan(start.scale);
  const zoomed = await transform();
  await page.getByRole('button', { name: 'Zoom out' }).click();
  await expect.poll(async () => (await transform()).scale).toBeLessThan(zoomed.scale);
  const beforeFit = await transform();
  await page.getByRole('button', { name: 'Fit' }).click();
  await expect.poll(transform).not.toEqual(beforeFit);
});

test('direct URLs take priority over saved preferences and work with storage blocked', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Storage unavailable');
      },
    });
  });
  await page.goto('/en/chronicle/?lang=zh-TW&view=graph');
  await expect(page.locator('h1')).toHaveText('Biblical Timeline');
  await expect(page.locator('canvas')).toBeVisible();
  await chooseView(page, 'scroll');
  await expect(page.locator('#kings')).toBeVisible();
});

test('sharing the timeline overrides a saved graph preference, including manual copy', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
  });
  await page.goto('/en/chronicle/?ref=study#main-content');
  await openActions(page);
  await page.locator('.share summary').click();
  const shareUrl = new URL('/en/chronicle/?ref=study&view=scroll#main-content', page.url()).href;
  await expect(page.locator('[data-service="facebook"]')).toHaveAttribute(
    'href',
    'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl),
  );
  await page.locator('.share button').click();
  await expect(page.locator('.share input')).toHaveValue(shareUrl);
  await expect(page.locator('.share input')).toBeVisible();
  await page.evaluate(() => localStorage.setItem('chronicle.view', 'graph'));
  await page.goto('/en/chronicle/');
  await expect(page.locator('#chronicle-graph canvas')).toBeVisible();
  await page.goto(shareUrl);
  await expect(page.locator('#kings')).toBeVisible();
  await expect(page.locator('#chronicle-graph')).toBeHidden();
});
