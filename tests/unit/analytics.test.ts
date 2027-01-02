import { describe, expect, test } from 'vitest';
import {
  ANALYTICS_CONSENT_KEY,
  buildGtagConfig,
  isAnalyticsConsent,
  parseGaId,
  sanitizePageLocation,
} from '../../src/lib/analytics';
import {
  hasPrivacySignal,
  initAnalyticsConsent,
  loadAnalytics,
} from '../../src/lib/analytics-client';

interface FakeOptions {
  gaId?: string;
  stored?: string | null;
  gpc?: boolean;
  dnt?: string;
  href?: string;
  referrer?: string;
}

function makeEnv(options: FakeOptions = {}) {
  const state: {
    storage: Map<string, string>;
    appended: { async?: boolean; src?: string }[];
    accept?: () => void;
    decline?: () => void;
    settingsClick?: () => void;
    focused?: boolean;
    settingsFocused?: boolean;
    keydown?: (key: string) => void;
  } = {
    storage: new Map(),
    appended: [],
  };
  if (options.stored !== null && options.stored !== undefined) {
    state.storage.set(ANALYTICS_CONSENT_KEY, options.stored);
  }

  const accept = {
    focus: () => {
      state.focused = true;
    },
    addEventListener: (_type: string, listener: () => void) => {
      state.accept = listener;
    },
  };
  const decline = {
    addEventListener: (_type: string, listener: () => void) => {
      state.decline = listener;
    },
  };
  const settings = {
    hidden: true,
    focus: () => {
      state.settingsFocused = true;
    },
    addEventListener: (_type: string, listener: () => void) => {
      state.settingsClick = listener;
    },
  };
  const banner = {
    hidden: true,
    dataset: { gaId: options.gaId ?? 'G-TEST1234' },
    querySelector: (selector: string) =>
      selector === '[data-analytics-accept]' ? accept : decline,
  };
  const listeners = new Map<string, ((event: { key: string }) => void)[]>();
  state.keydown = (key) => {
    for (const listener of listeners.get('keydown') ?? []) listener({ key });
  };

  const doc = {
    title: 'Fruitful Tools',
    referrer: options.referrer ?? '',
    querySelector: (selector: string) =>
      selector === '[data-analytics-consent]'
        ? banner
        : selector === '[data-analytics-settings]'
          ? settings
          : null,
    addEventListener: (type: string, listener: (event: { key: string }) => void) => {
      listeners.set(type, [...(listeners.get(type) ?? []), listener]);
    },
    createElement: () => ({}),
    head: { appendChild: (element: unknown) => state.appended.push(element as never) },
  } as unknown as Document;

  const win = {
    location: { href: options.href ?? 'https://resources.fruitful-tools.com/en/?q=secret#frag' },
    navigator: {
      globalPrivacyControl: options.gpc,
      doNotTrack: options.dnt,
    },
    localStorage: {
      getItem: (key: string) => state.storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        state.storage.set(key, value);
      },
    },
  } as unknown as Window;

  return { banner, settings, doc, win, state };
}

function dataLayerEntries(win: Window): unknown[][] {
  const dataLayer = (win as unknown as { dataLayer: unknown[] }).dataLayer;
  return dataLayer
    .filter((entry) => entry !== null && typeof entry === 'object' && 'length' in entry)
    .map((entry) => Array.from(entry as ArrayLike<unknown>));
}

describe('analytics helpers', () => {
  test('accepts only a trimmed GA4 measurement id', () => {
    expect(parseGaId('G-ABCDEF12')).toBe('G-ABCDEF12');
    expect(parseGaId('  G-TESTFIXTURE1  ')).toBe('G-TESTFIXTURE1');
    expect(parseGaId('G-abc123')).toBeNull();
    expect(parseGaId('UA-12345-1')).toBeNull();
    expect(parseGaId('G-AB')).toBeNull();
    expect(parseGaId('')).toBeNull();
    expect(parseGaId(undefined)).toBeNull();
  });

  test('strips query strings and fragments from reported locations', () => {
    expect(sanitizePageLocation('https://resources.fruitful-tools.com/en/?q=secret#frag')).toBe(
      'https://resources.fruitful-tools.com/en/',
    );
    expect(sanitizePageLocation('http://site.test/')).toBe('http://site.test/');
    expect(sanitizePageLocation('javascript:alert(1)')).toBeUndefined();
    expect(sanitizePageLocation('not a url')).toBeUndefined();
    expect(sanitizePageLocation('')).toBeUndefined();
    expect(sanitizePageLocation(undefined)).toBeUndefined();
  });

  test('disables Google signals and ad personalization with hardened cookies', () => {
    expect(buildGtagConfig()).toEqual({
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: 'SameSite=Lax;Secure',
    });
    expect(isAnalyticsConsent('granted')).toBe(true);
    expect(isAnalyticsConsent('denied')).toBe(true);
    expect(isAnalyticsConsent('yes')).toBe(false);
    expect(isAnalyticsConsent(undefined)).toBe(false);
  });

  test('detects Global Privacy Control and Do Not Track', () => {
    expect(
      hasPrivacySignal({ navigator: { globalPrivacyControl: true } } as unknown as Window),
    ).toBe(true);
    expect(hasPrivacySignal({ navigator: { doNotTrack: '1' } } as unknown as Window)).toBe(true);
    expect(hasPrivacySignal({ navigator: { msDoNotTrack: 'yes' } } as unknown as Window)).toBe(
      true,
    );
    expect(hasPrivacySignal({ navigator: { doNotTrack: '0' } } as unknown as Window)).toBe(false);
    expect(hasPrivacySignal({ navigator: {} } as unknown as Window)).toBe(false);
  });

  test('loads gtag once with a single sanitized page_view', () => {
    const env = makeEnv({
      href: 'https://resources.fruitful-tools.com/en/?q=secret#frag',
      referrer: 'https://ref.test/notes?token=abc#section',
    });
    loadAnalytics('G-TEST1234', env.win, env.doc);
    loadAnalytics('G-TEST1234', env.win, env.doc);

    expect(env.state.appended).toEqual([
      { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-TEST1234' },
    ]);
    expect((env.win as unknown as { dataLayer: unknown[] }).dataLayer[0]).toEqual({
      site_page_location: 'https://resources.fruitful-tools.com/en/',
      site_page_referrer: 'https://ref.test/notes',
    });
    const entries = dataLayerEntries(env.win);
    expect(entries).toHaveLength(3);
    expect(entries[0]?.[0]).toBe('js');
    expect(entries[0]?.[1]).toBeInstanceOf(Date);
    expect(entries[1]).toEqual([
      'config',
      'G-TEST1234',
      buildGtagConfig('https://resources.fruitful-tools.com/en/', 'https://ref.test/notes'),
    ]);
    expect(entries[2]).toEqual([
      'event',
      'page_view',
      {
        page_title: 'Fruitful Tools',
        page_location: 'https://resources.fruitful-tools.com/en/',
        page_referrer: 'https://ref.test/notes',
      },
    ]);
  });
});

describe('initAnalyticsConsent', () => {
  test('shows the notice and loads nothing before a decision', () => {
    const env = makeEnv();
    initAnalyticsConsent(env.doc, env.win);
    expect(env.banner.hidden).toBe(false);
    expect(env.settings.hidden).toBe(true);
    expect(env.state.appended).toEqual([]);
  });

  test('loads after acceptance and remembers the decision', () => {
    const env = makeEnv();
    initAnalyticsConsent(env.doc, env.win);
    env.state.accept?.();
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(false);
    expect(env.state.storage.get(ANALYTICS_CONSENT_KEY)).toBe('granted');
    expect(env.state.appended).toHaveLength(1);
  });

  test('never loads after decline and disables the provider', () => {
    const env = makeEnv();
    initAnalyticsConsent(env.doc, env.win);
    env.state.decline?.();
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(false);
    expect(env.state.storage.get(ANALYTICS_CONSENT_KEY)).toBe('denied');
    expect(env.state.appended).toEqual([]);
    expect((env.win as unknown as Record<string, unknown>)['ga-disable-G-TEST1234']).toBe(true);
  });

  test('reopens settings and applies a changed decision', () => {
    const env = makeEnv();
    initAnalyticsConsent(env.doc, env.win);
    env.state.decline?.();
    env.state.settingsClick?.();
    expect(env.banner.hidden).toBe(false);
    expect(env.settings.hidden).toBe(true);
    expect(env.state.focused).toBe(true);

    env.state.accept?.();
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(false);
    expect(env.state.storage.get(ANALYTICS_CONSENT_KEY)).toBe('granted');
    expect(env.state.appended).toHaveLength(1);
    expect((env.win as unknown as Record<string, unknown>)['ga-disable-G-TEST1234']).toBe(false);

    env.state.settingsClick?.();
    env.state.decline?.();
    expect(env.state.storage.get(ANALYTICS_CONSENT_KEY)).toBe('denied');
    expect(env.state.appended).toHaveLength(1);
    expect((env.win as unknown as Record<string, unknown>)['ga-disable-G-TEST1234']).toBe(true);
  });

  test('reopened notice takes focus and only Escape on a reopen dismisses it', () => {
    const env = makeEnv();
    initAnalyticsConsent(env.doc, env.win);
    env.state.keydown?.('Escape');
    expect(env.banner.hidden).toBe(false);
    expect(env.settings.hidden).toBe(true);
    expect(env.state.settingsFocused).toBeUndefined();

    env.state.decline?.();
    env.state.settingsClick?.();
    expect(env.banner.hidden).toBe(false);
    expect(env.settings.hidden).toBe(true);
    expect(env.state.focused).toBe(true);

    env.state.keydown?.('Enter');
    expect(env.banner.hidden).toBe(false);

    env.state.keydown?.('Escape');
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(false);
    expect(env.state.settingsFocused).toBe(true);
    expect(env.state.storage.get(ANALYTICS_CONSENT_KEY)).toBe('denied');
    expect(env.state.appended).toEqual([]);

    env.state.keydown?.('Escape');
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(false);
  });

  test('honours a stored decision on later page views', () => {
    const granted = makeEnv({ stored: 'granted' });
    initAnalyticsConsent(granted.doc, granted.win);
    expect(granted.banner.hidden).toBe(true);
    expect(granted.settings.hidden).toBe(false);
    expect(granted.state.appended).toHaveLength(1);

    const denied = makeEnv({ stored: 'denied' });
    initAnalyticsConsent(denied.doc, denied.win);
    expect(denied.banner.hidden).toBe(true);
    expect(denied.settings.hidden).toBe(false);
    expect(denied.state.appended).toEqual([]);
    expect((denied.win as unknown as Record<string, unknown>)['ga-disable-G-TEST1234']).toBe(true);
  });

  test('privacy signals override stored consent and hide the controls', () => {
    for (const options of [{ gpc: true }, { dnt: '1' }] as FakeOptions[]) {
      const env = makeEnv({ ...options, stored: 'granted' });
      initAnalyticsConsent(env.doc, env.win);
      expect(env.banner.hidden).toBe(true);
      expect(env.settings.hidden).toBe(true);
      expect(env.state.appended).toEqual([]);
      expect((env.win as unknown as Record<string, unknown>)['ga-disable-G-TEST1234']).toBe(true);
    }
  });

  test('ignores an invalid measurement id', () => {
    const env = makeEnv({ gaId: 'not-a-ga-id' });
    initAnalyticsConsent(env.doc, env.win);
    expect(env.banner.hidden).toBe(true);
    expect(env.settings.hidden).toBe(true);
    expect(env.state.appended).toEqual([]);
  });
});
