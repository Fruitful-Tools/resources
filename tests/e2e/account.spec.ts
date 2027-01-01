import { expect, test, type Route } from '@playwright/test';

const origin = 'https://resources.fruitful-tools.com';
const login = 'https://login.fruitful-tools.com';
const me = login + '/api/v1/me';
const account = login + '/account';
const returnPath = '/en/chronicle/?view=graph#main-content';
const loginLink = (path: string) => login + '/login?return_to=' + encodeURIComponent(origin + path);

async function respond(route: Route, status: number, json: unknown) {
  expect(route.request().method()).toBe('GET');
  await route.fulfill({
    status,
    json,
    headers: {
      'Access-Control-Allow-Origin': route.request().headers().origin,
      'Access-Control-Allow-Credentials': 'true',
    },
  });
}

test.beforeEach(async ({ context, baseURL }) => {
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort(),
  );
});

for (const path of ['/', '/en/', '/chronicle/', '/en/chronicle/']) {
  const en = path.startsWith('/en/');
  test('pending, signed-out and restored sessions on ' + path, async ({ page }) => {
    const gate = Promise.withResolvers<void>();
    let active = false;
    await page.route(me, async (route) => {
      await gate.promise;
      if (!active) return respond(route, 401, { error: { code: 'unauthenticated' } });
      return respond(route, 200, {
        account: { display_name: en ? null : '  ', email: 'hidden@example.org' },
      });
    });
    const target =
      path + (path.includes('chronicle') ? '?view=graph#main-content' : '?from=home#tools-section');
    await page.goto(target);
    const hint = page.locator('[data-account]');
    await expect(hint).toHaveCount(1);
    await expect(hint).toBeVisible();
    await expect(hint).toHaveAccessibleName(en ? 'Account' : '帳號');
    await expect(hint).toHaveAttribute('href', loginLink(target));
    await expect(page.locator('h1')).toBeVisible();

    gate.resolve();
    await expect(hint).toHaveText(en ? 'Sign in' : '登入');
    await expect(hint).toHaveAttribute('href', loginLink(target));
    active = true;
    await page.evaluate(() =>
      window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })),
    );
    await expect(hint).toHaveAccessibleName(en ? 'Signed in' : '已登入');
    await expect(hint).toHaveAttribute('href', account);
  });
}

test('login round trip returns to the localized graph and account navigation is hosted', async ({
  page,
  baseURL,
}) => {
  let signedIn = false;
  const name = '<b>A Reader</b>';
  await page.addInitScript(() => {
    const original = window.fetch;
    window.fetch = function (input, options) {
      if (String(input).endsWith('/api/v1/me'))
        document.documentElement.dataset.credentials = options?.credentials;
      return original(input, options);
    };
  });
  await page.route(me, (route) =>
    signedIn
      ? respond(route, 200, {
          account: { display_name: name, email: 'private@example.com' },
          csrf_token: 'private-token',
        })
      : respond(route, 401, { error: { code: 'unauthenticated' } }),
  );
  await page.route(login + '/login?**', async (route) => {
    const target = new URL(route.request().url()).searchParams.get('return_to');
    expect(target).toBe(origin + returnPath);
    signedIn = true;
    await route.fulfill({ status: 302, headers: { location: target!.replace(origin, baseURL!) } });
  });
  await page.route(account, (route) => route.fulfill({ body: 'Hosted account' }));
  await page.goto(returnPath);
  await expect(page.locator('html')).toHaveAttribute('data-credentials', 'include');
  const link = page.locator('[data-account]');
  await expect(link).toHaveText('Sign in');
  await link.click();
  await expect(link).toHaveText(name);
  await expect(link.locator('b')).toHaveCount(0);
  await expect(page).toHaveURL(returnPath);
  await expect(page.locator('#chronicle-graph canvas')).toBeVisible();
  const saved = await page.evaluate(() =>
    JSON.stringify([localStorage, sessionStorage, document.cookie, document.body.innerText]),
  );
  expect(saved).not.toMatch(/private@example|private-token/);
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toContain(
    'A Reader',
  );
  await link.click();
  await expect(page).toHaveURL(account);
});

test('unavailable login keeps public content and a usable return link', async ({ page }) => {
  await page.route(me, (route) => route.abort());
  const failure = page.waitForEvent('requestfailed', (request) => request.url() === me);
  await page.goto('/en/?from=test#tools-section');
  await failure;
  const link = page.locator('[data-account]');
  await expect(link).toHaveText('Account');
  await expect(link).toHaveAttribute('href', loginLink('/en/?from=test#tools-section'));
  await page.locator('[data-resource="chronicle"]').click();
  await expect(page.locator('#kings')).toBeVisible();
});

test('a timed-out session check stays neutral even if a response arrives late', async ({
  page,
}) => {
  await page.clock.install();
  await page.addInitScript(() => {
    const original = window.fetch;
    window.fetch = function (input, options) {
      if (!String(input).endsWith('/api/v1/me')) return original(input, options);
      return new Promise((resolve) => {
        options?.signal?.addEventListener('abort', () => {
          document.documentElement.dataset.timedOut = 'true';
          resolve(Response.json({ account: { display_name: 'Late' } }));
        });
      });
    };
  });
  await page.goto('/chronicle/#main-content');
  await page.clock.fastForward(5001);
  await expect(page.locator('html')).toHaveAttribute('data-timed-out', 'true');
  const link = page.locator('[data-account]');
  await expect(link).toHaveText('帳號');
  await expect(link).toHaveAttribute('href', loginLink('/chronicle/#main-content'));
  await expect(page.locator('#kings')).toBeVisible();
});

test('long display names keep the language and menu accessible at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  const name = 'A reader with a very long display name';
  await page.route(me, (route) => respond(route, 200, { account: { display_name: name } }));
  await page.goto('/en/chronicle/');
  const accountLink = page.locator('[data-account]');
  await expect(accountLink).toHaveAccessibleName(name);
  const menu = page.locator('.mobile-toggle');
  const [linkBox, menuBox] = await Promise.all([accountLink.boundingBox(), menu.boundingBox()]);
  expect(Math.abs(linkBox!.y - menuBox!.y)).toBeLessThan(4);
  await expect(page.locator('[data-locale-switch]')).toBeInViewport();
  await menu.click();
  await expect(page.locator('[data-view="scroll"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
});
