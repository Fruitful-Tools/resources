// Render lettering as paths so exports work without any system fonts.
import { readFileSync } from 'node:fs';
import fontverter from 'fontverter';
import * as hb from 'harfbuzzjs';
import sharp from 'sharp';
import { SITE_NAME } from '../../src/lib/site.ts';

const read = (file) => readFileSync(file, 'utf8');
export const css = read('src/styles/brand.css');
export const colors = Object.fromEntries(
  [...css.matchAll(/--ft-([a-z]+): (#[a-f0-9]{6});/g)].map(([, name, value]) => [name, value]),
);
const { forest, citrus, paper } = colors;
const artwork = (name) =>
  read('brand/' + name + '.svg')
    .trim()
    .replace(/^<svg[^>]+>|<\/svg>$/g, '');
export const bough = '<g fill="none">' + artwork('bough') + '</g>';
const vine = artwork('mark');

export function svg(width, height, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>\n`;
}

export function place(content, x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
}

export function mark(variant = 'color') {
  if (variant === 'reverse') return vine.replaceAll(forest, paper);
  if (variant === 'mono') return vine.replaceAll(citrus, forest);
  return vine;
}

export function tile(size, inset, radius = 0) {
  const ground = `<rect width="${size}" height="${size}" rx="${radius}" fill="${forest}"/>`;
  return svg(size, size, ground + place(mark('reverse'), inset, inset, (size - 2 * inset) / 64));
}

export const favicon = tile(64, 5, 13);

export function png(source, width) {
  const intrinsic = Number(source.match(/width="(\d+)"/)[1]);
  const density = Math.max(72, Math.ceil((72 * width) / intrinsic));
  return sharp(Buffer.from(source), { density })
    .resize({ width })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

export const fonts = {
  en: 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2',
  'zh-TW': 'src/styles/fonts/display.woff2',
  body: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
};

async function typeface(path) {
  const bytes = await fontverter.convert(readFileSync(path), 'sfnt');
  const blob = new hb.Blob(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  );
  return new hb.Font(new hb.Face(blob));
}

// The WOFF2 decoder reuses a shared WASM buffer. Copy each font before decoding the next.
const faces = {};
for (const [name, file] of Object.entries(fonts)) faces[name] = await typeface(file);

export function lettering(text, family, size, weight, tracking = 0, ink = forest) {
  const font = faces[family];
  const scale = size / font.face.upem;
  font.setVariations([new hb.Variation('wght', weight)]);
  const buffer = new hb.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  hb.shape(font, buffer);
  const pos = buffer.getGlyphPositions();
  let advance = 0;
  const paths = buffer
    .getGlyphInfos()
    .map(({ codepoint }, i) => {
      if (!codepoint) throw new Error(`Refresh fonts for "${text}" using npm run fonts:subset`);
      const { xAdvance, xOffset, yOffset } = pos[i];
      const x = Math.round(advance + xOffset);
      advance += xAdvance + tracking / scale;
      const path = font
        .glyphToPath(codepoint)
        .replace(/-?\d+\.\d+/g, (n) => String(Math.round(+n)));
      return path ? `<path transform="translate(${x} ${yOffset})" d="${path}"/>` : '';
    })
    .join('');
  return {
    width: Math.ceil(advance * scale - tracking),
    body: `<g fill="${ink}" transform="scale(${scale} ${-scale})">${paths}</g>`,
  };
}

// All horizontal signatures have a 64-unit symbol and the same clear gap.
export function signature(locale, variant) {
  const ink = variant === 'reverse' ? paper : forest;
  const zh = lettering(SITE_NAME['zh-TW'], 'zh-TW', 39, 760, 1.5, ink);
  const en = lettering(SITE_NAME.en, 'en', 39, 645, -1.25, ink);
  const subline = lettering(SITE_NAME.en, 'en', 18.5, 600, 0.45, ink);
  const stacked = lettering(SITE_NAME['zh-TW'], 'zh-TW', 31, 750, 2.4, ink);
  const word = locale === 'en' ? en : locale === 'zh-TW' ? zh : stacked;
  let body = mark(variant) + place(word.body, 76, locale === 'both' ? 31 : 46);
  if (locale === 'both') body += place(subline.body, 77, 57);
  return { width: word.width + 78, body };
}
