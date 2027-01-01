import { expect, it } from 'vitest';
import { content } from '../../src/resources/scribal-tradition/content';

function structure(locale: 'zh-TW' | 'en') {
  return content[locale].sections.map((section) => ({
    id: section.id,
    details: section.items.filter((item) => item.kind === 'detail').length,
    bullets: section.items.filter((item) => item.kind === 'bullet').length,
  }));
}

it('keeps both locales on the same six sections and thirteen details', () => {
  expect(structure('zh-TW')).toEqual([
    { id: 'rediscovery', details: 1, bullets: 2 },
    { id: 'vatican', details: 3, bullets: 0 },
    { id: 'collectors', details: 2, bullets: 0 },
    { id: 'printing', details: 2, bullets: 0 },
    { id: 'criticism', details: 2, bullets: 0 },
    { id: 'union-version', details: 3, bullets: 0 },
  ]);
  expect(structure('en')).toEqual(structure('zh-TW'));
});
