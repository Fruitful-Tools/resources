// Local assets for designers. The Worker serves only the public subset.
import { dirname } from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { colors, css, fonts, mark, png, signature, svg, tile } from './art.mjs';
import { siteAssets } from './site.mjs';
import { social } from './social.mjs';
import { LOCALES } from '../../src/lib/site.ts';

function save(name, data) {
  const file = '.local/brand-kit/' + name;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

for (const variant of ['color', 'mono', 'reverse']) {
  for (const name of ['mark', 'both', ...LOCALES]) {
    const logo = name === 'mark' ? { width: 64, body: mark(variant) } : signature(name, variant);
    const vector = svg(logo.width, 64, logo.body);
    const file = 'logos/' + name + '-' + variant;
    save(file + '.svg', vector);
    save(file + '.png', await png(vector, name === 'mark' ? 1024 : 1920));
  }
}
for (const [name, data] of await siteAssets()) save('web/' + name, data);
for (const locale of LOCALES) {
  save('social/home-' + locale + '.svg', await social(locale));
  save('social/chronicle-' + locale + '.svg', await social(locale, 'chronicle'));
  save('social/bible-reading-' + locale + '.svg', await social(locale, 'bible-reading'));
}
for (const name of ['bough', 'prayer', 'nations'])
  save('art/' + name + '.svg', readFileSync('brand/' + name + '.svg'));
save('avatar.png', await png(tile(1024, 166), 1024));
save('palette.json', JSON.stringify(colors, null, 2) + '\n');
save('tokens.css', css);
for (const [name, source] of Object.entries({
  fraunces: fonts.en,
  'noto-serif-tc-subset': fonts['zh-TW'],
  inter: fonts.body,
  'noto-sans-tc-subset': 'src/styles/fonts/interface.woff2',
})) {
  save('fonts/' + name + '.woff2', readFileSync(source));
  const license = name.replace('-subset', '');
  save('fonts/' + license + '.txt', readFileSync('public/licenses/' + license + '.txt'));
}
save(
  'index.html',
  readFileSync('brand/guide.html', 'utf8').replace(
    '<!-- swatches -->',
    ['forest', 'citrus', 'leaf', 'sage', 'paper', 'ink']
      .map(
        (name) =>
          `<div><i style="background:${colors[name]}"></i>${name} <small>${colors[name]}</small></div>`,
      )
      .join(''),
  ),
);
console.log('Open .local/brand-kit/index.html');
