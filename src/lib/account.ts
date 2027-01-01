import { SITE_ORIGIN } from './site';

const loginOrigin = 'https://login.fruitful-tools.com';
export const accountUrl = loginOrigin + '/account';

export const accountCopy = {
  'zh-TW': {
    neutral: '帳號',
    signedOut: '登入',
    signedIn: '已登入',
    loginHint: '登入或建立 Fruitful 帳號',
    accountHint: '前往 Fruitful 帳號',
  },
  en: {
    neutral: 'Account',
    signedOut: 'Sign in',
    signedIn: 'Signed in',
    loginHint: 'Sign in or create a Fruitful account',
    accountHint: 'Go to your Fruitful account',
  },
};

export type Session = { state: 'neutral' | 'signedOut' } | { state: 'signedIn'; name?: string };

export function loginHref({ pathname, search, hash }: Pick<URL, 'pathname' | 'search' | 'hash'>) {
  const returnTo = SITE_ORIGIN + pathname + search + hash;
  return loginOrigin + '/login?return_to=' + encodeURIComponent(returnTo);
}

export async function checkSession(signal: AbortSignal): Promise<Session> {
  const neutral: Session = { state: 'neutral' };
  try {
    const response = await fetch(loginOrigin + '/api/v1/me', { credentials: 'include', signal });
    if (response.status === 401) return { state: 'signedOut' };
    if (response.status !== 200) return neutral;
    const body: unknown = await response.json();
    if (!body || typeof body !== 'object' || !('account' in body)) return neutral;
    const { account } = body;
    if (!account || typeof account !== 'object' || Array.isArray(account)) return neutral;
    const name = 'display_name' in account ? account.display_name : null;
    if (name != null && typeof name !== 'string') return neutral;
    return { state: 'signedIn', name: name?.trim() || undefined };
  } catch {
    return neutral;
  }
}
