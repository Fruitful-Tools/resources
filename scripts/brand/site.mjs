import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';
import { SITE_NAME, LOCALES } from '../../src/lib/site.ts';
import { colors, favicon, png, tile } from './art.mjs';
import { social } from './social.mjs';

// ICO directory followed by native PNG frames. Each entry stores the frame size and offset.
const sizes = [16, 32, 48];
async function ico() {
  const frames = await Promise.all(sizes.map((size) => png(favicon, size)));
  const header = Buffer.alloc(6 + 16 * frames.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach((frame, i) => {
    const entry = 6 + i * 16;
    header[entry] = header[entry + 1] = sizes[i];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(frame.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += frame.length;
  });
  return Buffer.concat([header, ...frames]);
}

const icons = [
  { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
  { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
  { src: '/brand/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
];

const manifest = {
  name: SITE_NAME['zh-TW'] + ' · ' + SITE_NAME.en,
  short_name: SITE_NAME.en,
  display: 'browser',
  theme_color: colors.forest,
  background_color: colors.paper,
  icons,
};

// Return all outputs in memory so tests can compare them without modifying the checkout.
export async function siteAssets() {
  const files = new Map([
    ['favicon.svg', Buffer.from(favicon)],
    ['favicon.ico', await ico()],
    ['apple-touch-icon.png', await png(tile(180, 23), 180)],
    ['site.webmanifest', Buffer.from(JSON.stringify(manifest, null, 2) + '\n')],
  ]);
  for (const { src, sizes, purpose } of icons) {
    const size = parseInt(sizes, 10);
    // Keep the furthest leaf inside the safe circle on Android launchers.
    const inset = purpose === 'maskable' ? 112 : Math.round(size * 0.13);
    files.set(src.slice(1), await png(tile(size, inset), size));
  }
  for (const locale of LOCALES) {
    const name = locale === 'en' ? 'og-image-en.png' : 'og-image.png';
    files.set(name, await png(await social(locale), 1200));
    for (const kind of ['chronicle', 'bible-reading']) {
      files.set(`assets/${kind}/` + name, await png(await social(locale, kind), 1200));
    }
  }
  return files;
}

async function matches(file, rendered) {
  const saved = readFileSync(file);
  if (saved.equals(rendered)) return true;
  if (!file.endsWith('.png')) return false;
  // libvips may round antialiased edges differently across host architectures.
  const unpack = (data) => sharp(data).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [a, b] = await Promise.all([unpack(saved), unpack(rendered)]);
  if (a.info.width !== b.info.width || a.info.height !== b.info.height) return false;
  let difference = 0;
  for (let i = 0; i < a.data.length; i++) difference += Math.abs(a.data[i] - b.data[i]);
  return difference / a.data.length < 0.15;
}

if (import.meta.main) {
  const check = process.argv.includes('--check');
  for (const [path, bytes] of await siteAssets()) {
    const file = 'public/' + path;
    if (check) {
      if (!(await matches(file, bytes)))
        throw new Error(
          file + ' is out of date. Run npm run brand:generate and inspect the exports.',
        );
      continue;
    }
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, bytes);
    console.log(file, bytes.length);
  }
}
