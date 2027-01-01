import { globSync, readFileSync } from 'node:fs';
import { create } from 'fontkitten';
import { expect, it } from 'vitest';
import { parse } from 'yaml';
import { SITE_TAGLINE } from '../../src/lib/site';

function glyphs(name: string) {
  const font = create(readFileSync('src/styles/fonts/' + name + '.woff2'));
  if (!('characterSet' in font)) throw new Error('Expected one font in ' + name);
  return new Set(font.characterSet.map((point) => String.fromCodePoint(point)));
}

it('covers the Chinese masthead and card titles in the display face', () => {
  const titles = globSync('src/resources/*/resource.yaml').map(
    (file) => parse(readFileSync(file, 'utf8')).locales['zh-TW']?.title ?? '',
  );
  const display = glyphs('display');
  const text = SITE_TAGLINE['zh-TW'] + titles.join('');
  const glyphsNeeded = text.match(/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/gu) ?? [];
  expect(
    glyphsNeeded.filter((c) => !display.has(c)),
    'Refresh with npm run fonts:subset',
  ).toEqual([]);
});

it('supports readers without installed Chinese or emoji fonts', () => {
  const ui = glyphs('interface');
  const records = glyphs('records');
  const symbols = glyphs('symbols');
  const locale = glyphs('locale');
  for (const mark of '📅📖📜') expect(symbols.has(mark)).toBe(true);
  for (const letter of '中文') expect(locale.has(letter)).toBe(true);

  for (const file of globSync('src/**/*.{ts,tsx,astro,yaml}')) {
    const text = readFileSync(file, 'utf8');
    const chars = new Set(text.match(/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/gu));
    const missing = [...chars].filter(
      (c) => !ui.has(c) && !(file.endsWith('/timelineData.ts') && records.has(c)),
    );
    expect(missing, file + ' needs a font refresh. See docs/development.md').toEqual([]);
  }
});
