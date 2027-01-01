import { expect, test as base } from '@playwright/test';

export const test = base.extend<{ publicSite: void }>({
  publicSite: [
    async ({ context, page, baseURL }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await context.route('**/*', (route) => {
        const request = route.request();
        if (request.url() === 'https://login.fruitful-tools.com/api/v1/me') {
          return route.fulfill({
            status: 401,
            headers: {
              'Access-Control-Allow-Origin': request.headers().origin,
              'Access-Control-Allow-Credentials': 'true',
            },
            json: { error: { code: 'unauthenticated' } },
          });
        }
        const origin = new URL(request.url()).origin;
        if (
          origin === baseURL ||
          origin === 'http://127.0.0.1:8791' ||
          origin === 'http://127.0.0.1:8792'
        )
          return route.continue();
        return route.abort();
      });
      await use();
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };
