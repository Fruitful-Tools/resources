import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { SITE_ORIGIN } from '../../src/lib/site';

const root = new URL('../../', import.meta.url);

function read(path: string): string {
  return readFileSync(new URL(path, root), 'utf8');
}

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
      expect.arrayContaining([
        '/en/',
        '/chronicle/',
        '/en/chronicle/',
        '/robots.txt',
        '/sitemap.xml',
        '/llms.txt',
        '/og-image.png',
        '/favicon.ico',
        '/favicon.svg',
        '/apple-touch-icon.png',
        '/site.webmanifest',
        '/brand/icon-192.png',
        '/brand/icon-512.png',
        '/brand/maskable-512.png',
        '/og-image-en.png',
        '/assets/chronicle/og-image.png',
        '/assets/chronicle/og-image-en.png',
      ]),
    );
    for (const entry of checks) {
      expect(Object.keys(entry).sort()).toEqual(expect.arrayContaining(['path', 'status']));
      expect(
        Object.keys(entry).every((key) => ['path', 'status', 'mime', 'location'].includes(key)),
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
      dev: 'astro dev',
      build: 'astro build',
      preview: 'wrangler dev --local --ip 127.0.0.1 --port 8787',
      lint: 'eslint . --max-warnings 0',
      'format:check': 'prettier --check .',
      'hooks:install': 'lefthook install',
      'hooks:run': 'lefthook run pre-commit',
      typecheck: 'astro check --minimumFailingSeverity warning',
      test: 'vitest run',
      'test:e2e': 'playwright test',
    });
    expect(pkg.scripts.validate).toBe(
      'npm run lint && npm run format:check && npm run typecheck && npm run build:fixture && npm run build && npm test && npm run test:e2e',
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
    const pin = '13b4e31d2174bdd7fa22aca65d45f10e049f7336';
    expect(workflow.match(new RegExp(`@${pin}\\b`, 'g'))).toHaveLength(5);
    expect(workflow.match(/worker: fruitful-tools-resources/g)).toHaveLength(5);
    expect(workflow.match(/hostname: resources\.fruitful-tools\.com/g)).toHaveLength(5);
    expect(workflow.match(/profile: astro/g)).toHaveLength(3);
    expect(workflow).toContain('confirm-worker: ${{ inputs.worker }}');
    expect(workflow).toContain('concurrency:');
    expect(workflow).toContain("github.event_name == 'pull_request'");
    expect(workflow).toContain("github.event_name == 'push' && github.ref == 'refs/heads/main'");
    expect(workflow).toContain(
      "github.event_name == 'workflow_dispatch' && github.ref == 'refs/heads/main'",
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
