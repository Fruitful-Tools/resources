import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { parse } from 'yaml';
import { SITE_ORIGIN, SITE_TAGLINE } from '../../src/lib/site.ts';
import { bough, colors, lettering, place, signature, svg } from './art.mjs';

const chronicle = parse(readFileSync('src/resources/chronicle/resource.yaml', 'utf8'));
const { forest, citrus, paper, linen, bark, line } = colors;

// An arch frames the same public-domain artwork as the featured directory card.
async function windowArt() {
  const painting = await sharp('src/resources/chronicle/assets/citadel.webp')
    .resize(418, 478)
    .png()
    .toBuffer();
  return `<defs><clipPath id="arch"><path d="M695 554V285a209 209 0 0 1 418 0v269Z"/></clipPath></defs>
    <path d="M682 567V285a222 222 0 0 1 444 0v282Z" stroke="${bark}" fill="none" stroke-width="2"/>
    <image x="695" y="76" width="418" height="478" clip-path="url(#arch)" xlink:href="data:image/png;base64,${painting.toString('base64')}"/> `;
}

export async function social(locale, reader = false) {
  const zh = locale === 'zh-TW';
  const title = reader ? chronicle.locales[locale].title : SITE_TAGLINE[locale];
  const ink = reader ? bark : forest;
  const split = zh
    ? title.indexOf('，') + 1
    : title.lastIndexOf(reader ? ' Chronicle' : ' faithful');
  const lines = split > 0 ? [title.slice(0, split), title.slice(split).trim()] : [title];
  const text = lines
    .map((row, i) => {
      const face = lettering(
        row,
        locale,
        zh ? 86 : reader ? 66 : 73,
        zh ? 730 : 565,
        zh ? 2 : -2,
        ink,
      );
      if (face.width > 579) throw new Error(`Check the social card line break in "${row}"`);
      return place(face.body, 87, lines.length === 1 ? 355 : zh ? 300 + 108 * i : 308 + 85 * i);
    })
    .join('');
  const address = new URL(SITE_ORIGIN).hostname + (zh ? '' : '/en') + (reader ? '/chronicle' : '');
  const url = lettering(address, 'body', 22, 510, 0.2, ink);
  return svg(
    1200,
    630,
    `
    <rect width="1200" height="630" fill="${reader ? linen : paper}"/>
    <rect x="26" y="26" width="1148" height="578" rx="20" fill="none" stroke="${reader ? '#d3c2a5' : line}" stroke-width="2"/>
    ${place(signature(locale).body, 86, 79, 0.98)}
    ${text}
    <path d="M90 474h62" stroke="${citrus}" stroke-width="6"/>
    ${place(url.body, 89, 541)}
    ${reader ? await windowArt() : place(bough, 678, 113, 1.82)}`,
  );
}
