import { afterEach, expect, it, vi } from 'vitest';
import { checkSession, loginHref } from '../../src/lib/account';

afterEach(() => vi.unstubAllGlobals());

it.each([
  new Response('Server error', { status: 500 }),
  new Response('not json'),
  Response.json({}),
  Response.json({ account: null }),
  Response.json({ account: [] }),
  Response.json({ account: { display_name: 42 } }),
])('keeps an inconclusive session neutral', async (response) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));
  await expect(checkSession(new AbortController().signal)).resolves.toEqual({ state: 'neutral' });
});

it('falls back to signed in when a name is absent', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ account: {} })));
  await expect(checkSession(new AbortController().signal)).resolves.toEqual({ state: 'signedIn' });
});

it('preserves a localized target and pins its origin even on preview', () => {
  const source = new URL('http://127.0.0.1:8787/en/chronicle/?view=graph&ref=a%2Bb#main-content');
  const target = new URL(loginHref(source));
  expect(target.searchParams.get('return_to')).toBe(
    'https://resources.fruitful-tools.com/en/chronicle/?view=graph&ref=a%2Bb#main-content',
  );
});
