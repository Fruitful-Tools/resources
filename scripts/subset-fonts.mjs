// Optional asset refresh after a production build. CI and regular builds use the checked-in files.
import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import subsetFont from 'subset-font';
import { parse } from 'yaml';
import { SITE_TAGLINE } from '../src/lib/site.ts';

async function font(path, expected) {
  const response = await fetch('https://raw.githubusercontent.com/google/fonts/' + path);
  if (!response.ok) throw new Error(`Font download failed (${response.status})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(bytes).digest('hex') !== expected) {
    throw new Error('The font differs from the reviewed source.');
  }
  return bytes;
}

async function subset(name, source, text) {
  const bytes = await subsetFont(source, text, {
    targetFormat: 'woff2',
    preserveNameIds: [0, 13, 14],
  });
  writeFileSync(`src/styles/fonts/${name}.woff2`, bytes);
}

function chinese(text) {
  return [...new Set(text.match(/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/gu))].sort().join('');
}

// Include names on the timeline with the interface. Other glyphs can wait for a dialog.
const { document } = new JSDOM(readFileSync('dist/chronicle/index.html', 'utf8')).window;
document.querySelectorAll('dialog, script, style').forEach((element) => element.remove());
const records = 'src/resources/chronicle/data/timelineData.ts';
const source = globSync('src/**/*.{ts,tsx,astro,yaml}', { exclude: [records] })
  .map((file) => readFileSync(file, 'utf8'))
  .join('');
const labels = chinese(source + document.body.textContent);
const details = [...chinese(readFileSync(records, 'utf8'))].filter((c) => !labels.includes(c));

const text = await font(
  '3be1884c48c3e45b52ecc725676a08f87776373e/ofl/notosanstc/NotoSansTC%5Bwght%5D.ttf',
  '864727d210d54f2537bbe23b3a839436c3992af72de9322af5270897246bd44f',
);
const emoji = await font(
  '8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoemoji/NotoEmoji%5Bwght%5D.ttf',
  'de6c18832938afc99caf132b39d6a30a19bac7f2e812e28db2535b4608d27551',
);
const serif = await font(
  '8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoseriftc/NotoSerifTC%5Bwght%5D.ttf',
  '0077e18f57c6908f4a000969880940bdb0dad057c0e8d98b49dc364c3d1b09c6',
);
const titles = globSync('src/resources/*/resource.yaml').map(
  (file) => parse(readFileSync(file, 'utf8')).locales['zh-TW']?.title ?? '',
);
await subset('display', serif, chinese(SITE_TAGLINE['zh-TW'] + titles.join('')));
await subset('locale', text, '中文');
await subset('interface', text, labels);
await subset('records', text, details.join(''));
await subset('symbols', emoji, '📅📖📜');
