import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { SITE_CANONICAL, SITE_OG_IMAGE, SITE_ORIGIN, siteMetadata } from '../../src/content/site';
import { TOOLS } from '../../src/content/tools';
import { resources } from '../../src/i18n';

const root = new URL('../../', import.meta.url);

function read(path: string): string {
  return readFileSync(new URL(path, root), 'utf8');
}

function decodeEntities(value: string): string {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&nbsp;', ' ');
}

function normalize(value: string): string {
  return decodeEntities(value).replace(/\s+/g, ' ').trim();
}

function tags(html: string, name: 'meta' | 'link'): Record<string, string>[] {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((match) => {
    const attributes: Record<string, string> = {};
    for (const attribute of match[0].matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) {
      attributes[attribute[1]] = decodeEntities(attribute[2]);
    }
    return attributes;
  });
}

const EXPECTED_TOOLS = [
  ['chabod', 'https://chabod.fruitful-tools.com/'],
  ['prayer', 'https://prayer.fruitful-tools.com/'],
  ['bibleReading', 'https://2025-bible-reading.fruitful-tools.com/'],
  ['linkAlchemy', 'https://link-alchemy.fruitful-tools.com/'],
  ['simPrayer', 'https://prayer.simtaiwan.org/'],
  ['hymns', 'https://hymns.fruitful-tools.com/'],
  ['chronicle', 'https://chronicle.fruitful-tools.com/'],
  ['bibleReading2026', 'https://2026-bible-reading.fruitful-tools.com/'],
] as const;

describe('site content', () => {
  test('keeps the eight HTTPS tool destinations in order', () => {
    expect(TOOLS.map((tool) => [tool.id, tool.url])).toEqual(EXPECTED_TOOLS);
    for (const tool of TOOLS) {
      expect(tool.url).toMatch(/^https:\/\//);
    }
  });

  test('provides titles, descriptions and buttons in both languages', () => {
    for (const tool of TOOLS) {
      for (const language of ['zh-TW', 'en'] as const) {
        const entry = resources[language].translation.tools[tool.id];
        expect(entry.title.trim().length).toBeGreaterThan(0);
        expect(entry.description.trim().length).toBeGreaterThan(0);
        expect(entry.buttonText.trim().length).toBeGreaterThan(0);
      }
    }
  });

  test('metadata uses the production origin for every locale', () => {
    for (const metadata of Object.values(siteMetadata)) {
      expect(metadata.title.length).toBeGreaterThan(0);
      expect(metadata.description.length).toBeGreaterThan(0);
      expect(metadata.ogTitle.length).toBeGreaterThan(0);
      expect(metadata.ogDescription.length).toBeGreaterThan(0);
      expect(metadata.twitterTitle.length).toBeGreaterThan(0);
      expect(metadata.twitterDescription.length).toBeGreaterThan(0);
    }
    expect(SITE_ORIGIN).toBe('https://resources.fruitful-tools.com');
    expect(SITE_CANONICAL).toBe('https://resources.fruitful-tools.com/');
    expect(SITE_OG_IMAGE).toBe('https://resources.fruitful-tools.com/og-image.png');
  });
});

describe('static HTML before hydration', () => {
  const html = read('index.html');
  const zh = siteMetadata['zh-TW'];

  test('has a visible h1 and one production canonical before the module script', () => {
    expect(html).toContain('<html lang="zh-TW">');
    const prerenderTag = html.match(/<[^>]*\bdata-prerender\b[^>]*>/)?.[0] ?? '';
    expect(prerenderTag.length).toBeGreaterThan(0);
    const attributeNames = [...prerenderTag.matchAll(/\s([a-zA-Z:-]+)(?==|\s|>|\/)/g)].map(
      (match) => match[1]
    );
    expect(attributeNames).not.toContain('hidden');

    const canonicalLinks = tags(html, 'link').filter((link) => link.rel === 'canonical');
    expect(canonicalLinks).toEqual([{ rel: 'canonical', href: SITE_CANONICAL }]);

    expect(html.match(/<h1\b/g)).toHaveLength(1);
    const heading = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/);
    expect(heading).not.toBeNull();
    expect(normalize(heading![0])).toContain('多果數位');
    expect(normalize(heading![0])).toContain('多果數位，忠心敬畏');

    const moduleScript = html.indexOf('<script type="module"');
    expect(moduleScript).toBeGreaterThan(-1);
    expect(html.indexOf('<h1')).toBeLessThan(moduleScript);
    expect(html.indexOf('rel="canonical"')).toBeLessThan(moduleScript);
  });

  test('mirrors the default language title, description and social metadata', () => {
    expect(normalize(html)).toContain(`<title>${zh.title}</title>`);

    const meta = tags(html, 'meta');
    const byName = (name: string) => meta.find((entry) => entry.name === name);
    const byProperty = (property: string) => meta.find((entry) => entry.property === property);

    expect(byName('description')?.content).toBe(zh.description);
    expect(byName('author')?.content).toBe('Fruitful Tools');
    expect(byName('google-site-verification')?.content).toBe(
      'lIWCJmR9wVy6hsLBbtUcE1pXPxAB3xsob0KX4dLqKvc'
    );
    expect(byProperty('og:title')?.content).toBe(zh.ogTitle);
    expect(byProperty('og:description')?.content).toBe(zh.ogDescription);
    expect(byProperty('og:url')?.content).toBe(SITE_CANONICAL);
    expect(byProperty('og:image')?.content).toBe(SITE_OG_IMAGE);
    expect(byProperty('og:locale')?.content).toBe(zh.ogLocale);
    expect(byProperty('og:locale:alternate')?.content).toBe('en_US');
    expect(byName('twitter:title')?.content).toBe(zh.twitterTitle);
    expect(byName('twitter:description')?.content).toBe(zh.twitterDescription);
    expect(byName('twitter:image')?.content).toBe(SITE_OG_IMAGE);
  });

  test('publishes every tool, description and creed line in crawler HTML', () => {
    const normalized = normalize(html);
    for (const tool of TOOLS) {
      expect(html).toContain(`href="${tool.url}"`);
      for (const language of ['zh-TW', 'en'] as const) {
        const entry = resources[language].translation.tools[tool.id];
        expect(normalized).toContain(normalize(entry.description));
      }
      expect(normalized).toContain(normalize(resources['zh-TW'].translation.tools[tool.id].title));
      expect(normalized).toContain(normalize(resources.en.translation.tools[tool.id].title));
    }

    const zhCreed = normalize(resources['zh-TW'].translation.apostlesCreed.lines.join(''));
    const enCreed = normalize(resources.en.translation.apostlesCreed.lines.join(' '));
    expect(normalized).toContain(zhCreed);
    expect(normalized).toContain(enCreed);
  });

  test('structured data identifies the production origin and all eight tools', () => {
    const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(script).not.toBeNull();
    const graph = JSON.parse(script![1])['@graph'] as Array<Record<string, unknown>>;
    const organization = graph.find((entry) => entry['@type'] === 'Organization');
    const website = graph.find((entry) => entry['@type'] === 'WebSite');
    const apps = graph.filter((entry) => entry['@type'] === 'SoftwareApplication');

    expect(organization).toMatchObject({
      '@id': `${SITE_ORIGIN}/#organization`,
      url: SITE_CANONICAL,
      logo: SITE_OG_IMAGE,
    });
    expect(website).toMatchObject({
      '@id': `${SITE_ORIGIN}/#website`,
      url: SITE_CANONICAL,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    });
    expect(apps.map((app) => app.url)).toEqual(TOOLS.map((tool) => tool.url));
    for (const app of apps) {
      expect(app.publisher).toEqual({ '@id': `${SITE_ORIGIN}/#organization` });
    }
  });

  test('uses only HTTPS destinations in metadata', () => {
    expect(html).not.toContain('http://');
  });
});

describe('public crawler and error files', () => {
  test('robots and sitemap point only at the production hostname', () => {
    const robots = read('public/robots.txt');
    expect(robots).toContain(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`);
    expect(robots).not.toContain('http://');

    const sitemap = read('public/sitemap.xml');
    expect(sitemap.match(/<url>/g)).toHaveLength(1);
    expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual([
      SITE_CANONICAL,
    ]);
  });

  test('llms output lists all eight HTTPS tools and home', () => {
    const llms = read('public/llms.txt');
    const urls = [...llms.matchAll(/\((https?:\/\/[^)]+)\)/g)].map((match) => match[1]);
    expect(urls).toEqual([SITE_CANONICAL, ...TOOLS.map((tool) => tool.url)]);
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  test('404 page is a standalone noindex page with a visible heading and home link', () => {
    const notFound = read('public/404.html');
    expect(notFound).toContain('<html lang="zh-TW">');
    expect(notFound).toMatch(/<h1\b[^>]*>[\s\S]*?找不到頁面[\s\S]*?Page not found[\s\S]*?<\/h1>/);
    expect(notFound).toMatch(/<meta\s+name="robots"\s+content="noindex, follow"\s*\/>/s);
    expect(notFound).toContain('href="/"');
    expect(notFound).not.toContain('rel="canonical"');
    expect(notFound).not.toContain('http://');
  });

  test('social image and favicon are present', () => {
    expect(existsSync(new URL('public/og-image.png', root))).toBe(true);
    expect(existsSync(new URL('public/favicon.ico', root))).toBe(true);
  });
});

describe('deployment contract', () => {
  const wrangler = JSON.parse(read('wrangler.json')) as Record<string, unknown>;

  test('Wrangler serves dist with the expected Worker identity and no routes', () => {
    const { $schema, ...config } = JSON.parse(read('wrangler.json')) as Record<string, unknown>;
    expect($schema).toBe('./node_modules/wrangler/config-schema.json');
    expect(config).toEqual({
      name: 'fruitful-tools-resources',
      compatibility_date: '2026-12-01',
      workers_dev: false,
      preview_urls: false,
      assets: {
        directory: './dist',
        html_handling: 'auto-trailing-slash',
        not_found_handling: '404-page',
      },
    });
    expect(wrangler).not.toHaveProperty('main');
    expect(wrangler).not.toHaveProperty('routes');
    expect(wrangler).not.toHaveProperty('route');
  });

  test('checks.json declares safe public route expectations', () => {
    const checks = JSON.parse(read('checks.json')) as Array<Record<string, unknown>>;
    const paths = checks.map((entry) => entry.path);
    expect(paths).toEqual(
      expect.arrayContaining(['/robots.txt', '/sitemap.xml', '/llms.txt', '/og-image.png'])
    );
    for (const entry of checks) {
      expect(Object.keys(entry).sort()).toEqual(expect.arrayContaining(['path', 'status']));
      expect(
        Object.keys(entry).every((key) => ['path', 'status', 'mime', 'location'].includes(key))
      ).toBe(true);
      expect(String(entry.path)).toMatch(/^\/(?!\/)[A-Za-z0-9_./~-]*$/);
      expect([200, 301, 302, 307, 308, 404]).toContain(entry.status);
    }
  });

  test('package pins Node 24, npm 11 and standard scripts', () => {
    const pkg = JSON.parse(read('package.json')) as {
      engines: Record<string, string>;
      packageManager: string;
      scripts: Record<string, string>;
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    expect(read('.nvmrc').trim()).toBe('24.18.0');
    expect(pkg.engines).toMatchObject({ node: '24.18.0', npm: '11.16.0' });
    expect(pkg.packageManager).toBe('npm@11.16.0');
    expect(pkg.scripts).toMatchObject({
      dev: 'vite',
      build: 'vite build',
      preview: 'wrangler dev --local --ip 127.0.0.1 --port 8787',
      lint: 'eslint .',
      'format:check': 'prettier --check .',
      typecheck: 'tsc --noEmit',
      test: 'vitest run',
      'test:e2e': 'playwright test',
    });
    expect(pkg.scripts.validate).toBe(
      'npm run lint && npm run format:check && npm run typecheck && npm test && npm run build && npm run test:e2e'
    );
    for (const [name, version] of Object.entries({
      ...pkg.dependencies,
      ...pkg.devDependencies,
    })) {
      expect(version, name).toMatch(/^\d+\.\d+\.\d+/);
    }
    expect(existsSync(new URL('package-lock.json', root))).toBe(true);
    expect(existsSync(new URL('bun.lock', root))).toBe(false);
    expect(existsSync(new URL('bun.lockb', root))).toBe(false);
  });

  test('one SHA-pinned workflow owns validation, publishing and rollback', () => {
    const workflowFiles = readdirSync(new URL('.github/workflows', root));
    expect(workflowFiles).toEqual(['ci.yml']);
    const workflow = read('.github/workflows/ci.yml');
    const pin = '16d2f184e40d6f22f7f417ca4b5e8a2b0b1b99a9';
    expect(workflow.match(new RegExp(`@${pin}\\b`, 'g'))).toHaveLength(3);
    expect(workflow.match(/worker: fruitful-tools-resources/g)).toHaveLength(3);
    expect(workflow.match(/hostname: resources\.fruitful-tools\.com/g)).toHaveLength(3);
    expect(workflow.match(/profile: vite/g)).toHaveLength(3);
    expect(workflow).toContain('confirm-worker: ${{ inputs.worker }}');
    expect(workflow).toContain('concurrency:');
    expect(workflow).toContain("github.event_name == 'pull_request'");
    expect(workflow).toContain("github.event_name == 'push' && github.ref == 'refs/heads/main'");
    expect(workflow).toContain(
      "github.event_name == 'workflow_dispatch' && github.ref == 'refs/heads/main'"
    );
    expect(workflow).toContain('CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}');
    expect(workflow).toContain('CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}');
    expect(workflow).not.toContain('wrangler deploy');
  });

  test('required handoff documents exist and state the production origin', () => {
    const documents = [
      'README.md',
      'AGENTS.md',
      'CLAUDE.md',
      'docs/architecture.md',
      'docs/development.md',
      'docs/publishing.md',
      'docs/testing.md',
      'docs/adding-a-resource.md',
      'CONTENT-LICENSE.md',
      'THIRD-PARTY-NOTICES.md',
      'LICENSE',
    ];
    for (const file of documents) {
      expect(existsSync(new URL(file, root)), file).toBe(true);
      expect(read(file).trim().length, file).toBeGreaterThan(0);
    }
    for (const file of ['README.md', 'AGENTS.md', 'docs/architecture.md', 'docs/publishing.md']) {
      expect(read(file), file).toContain(SITE_ORIGIN);
    }
  });
});
