import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, readFileSync, readlinkSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { expect, it } from 'vitest';
import { parse } from 'yaml';

const text = (file: string) => readFileSync(file, 'utf8');

it('keeps the approved cross and open vine as the master for every export', () => {
  const mark = text('brand/mark.svg').replaceAll('\r\n', '\n');
  expect(
    createHash('sha256').update(mark).digest('hex'),
    'Restore the approved mark or review a requested redesign before changing the reference.',
  ).toBe('b06eb90d97af345974790c9e91e99d07555f0787188af51080d73c8180bd81ee');
  execFileSync(process.execPath, ['scripts/brand/site.mjs', '--check']);
}, 20000);

it('serves actual 16, 32 and 48 pixel frames in the browser icon', async () => {
  const bytes = readFileSync('public/favicon.ico');
  expect([...bytes.subarray(0, 6)]).toEqual([0, 0, 1, 0, 3, 0]);
  for (const [i, size] of [16, 32, 48].entries()) {
    const entry = 6 + 16 * i;
    expect([bytes[entry], bytes[entry + 1]]).toEqual([size, size]);
    const start = bytes.readUInt32LE(entry + 12);
    const image = bytes.subarray(start, start + bytes.readUInt32LE(entry + 8));
    expect(await sharp(image).metadata()).toMatchObject({
      width: size,
      height: size,
      format: 'png',
    });
  }
});

it('pairs the mobile icons and all six share images with their declared dimensions', async () => {
  const manifest = JSON.parse(text('public/site.webmanifest'));
  expect(manifest).toMatchObject({ theme_color: '#0c4938', background_color: '#fcfaf2' });
  expect(manifest.icons).toHaveLength(3);
  expect(manifest.icons).toContainEqual(
    expect.objectContaining({ purpose: 'maskable', sizes: '512x512' }),
  );
  for (const icon of manifest.icons) {
    const { width, height } = await sharp('public' + icon.src).metadata();
    expect(width + 'x' + height).toBe(icon.sizes);
  }
  expect(await sharp('public/apple-touch-icon.png').metadata()).toMatchObject({
    width: 180,
    height: 180,
  });
  const previews = ['public/', 'public/assets/chronicle/', 'public/assets/bible-reading/'].flatMap(
    (dir) => [dir + 'og-image.png', dir + 'og-image-en.png'],
  );
  for (const preview of previews) {
    expect(await sharp(preview).metadata()).toMatchObject({
      width: 1200,
      height: 630,
      format: 'png',
    });
  }
  expect(
    new Set(previews.map((name) => createHash('sha256').update(readFileSync(name)).digest('hex')))
      .size,
  ).toBe(6);
});

it('uses flat artwork and the shared directory palette', () => {
  const sources = globSync([
    'src/**/*.{astro,css,html,js,ts,tsx,svg}',
    'public/**/*.{svg,css}',
    'brand/**/*.{svg,html,css}',
  ]);
  const effects =
    /(?:linear|radial|conic)-gradient\s*\(|<(?:linear|radial)Gradient\b|create(?:Linear|Radial|Conic)Gradient\s*\(/i;
  const violations = sources.filter((file) => effects.test(text(file)));
  expect(violations, 'Use a solid fill, border or arch. See docs/brand.md.').toEqual([]);
  expect(text('src/styles/site.css'), 'Use the colors in src/styles/brand.css').not.toMatch(
    /#[0-9a-f]{3,8}\b/i,
  );
});

it('exposes the same working design instructions in both project skill locations', () => {
  for (const name of ['fruitful-design', 'fruitful-brand']) {
    const skill = '.agents/skills/' + name + '/SKILL.md';
    expect(readlinkSync('.claude/skills/' + name)).toBe('../../.agents/skills/' + name);
    expect(realpathSync('.claude/skills/' + name + '/SKILL.md')).toBe(resolve(skill));
    const [, frontmatter, body] = text(skill).split(/^---$/m);
    expect(parse(frontmatter)).toMatchObject({ name, description: expect.any(String) });
    const commands = JSON.parse(text('package.json')).scripts;
    for (const [, command] of body.matchAll(/npm run ([\w:-]+)/g))
      expect(commands).toHaveProperty(command);
  }
});
