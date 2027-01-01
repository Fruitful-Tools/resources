import type { Locale } from '../../../lib/site';

export const books = [
  { slug: 'matthew', nameEn: 'Matthew', nameZh: '馬太福音', code: 'MAT' },
  { slug: 'mark', nameEn: 'Mark', nameZh: '馬可福音', code: 'MRK' },
  { slug: 'luke', nameEn: 'Luke', nameZh: '路加福音', code: 'LUK' },
  { slug: 'john', nameEn: 'John', nameZh: '約翰福音', code: 'JHN' },
  { slug: 'acts', nameEn: 'Acts', nameZh: '使徒行傳', code: 'ACT' },
  { slug: 'romans', nameEn: 'Romans', nameZh: '羅馬書', code: 'ROM' },
  { slug: '1-corinthians', nameEn: '1 Corinthians', nameZh: '哥林多前書', code: '1CO' },
  { slug: '2-corinthians', nameEn: '2 Corinthians', nameZh: '哥林多後書', code: '2CO' },
  { slug: 'galatians', nameEn: 'Galatians', nameZh: '加拉太書', code: 'GAL' },
  { slug: 'ephesians', nameEn: 'Ephesians', nameZh: '以弗所書', code: 'EPH' },
  { slug: 'philippians', nameEn: 'Philippians', nameZh: '腓立比書', code: 'PHP' },
  { slug: 'colossians', nameEn: 'Colossians', nameZh: '歌羅西書', code: 'COL' },
  { slug: '1-thessalonians', nameEn: '1 Thessalonians', nameZh: '帖撒羅尼迦前書', code: '1TH' },
  { slug: '2-thessalonians', nameEn: '2 Thessalonians', nameZh: '帖撒羅尼迦後書', code: '2TH' },
  { slug: '1-timothy', nameEn: '1 Timothy', nameZh: '提摩太前書', code: '1TI' },
  { slug: '2-timothy', nameEn: '2 Timothy', nameZh: '提摩太後書', code: '2TI' },
  { slug: 'titus', nameEn: 'Titus', nameZh: '提多書', code: 'TIT' },
  { slug: 'philemon', nameEn: 'Philemon', nameZh: '腓利門書', code: 'PHM' },
  { slug: 'hebrews', nameEn: 'Hebrews', nameZh: '希伯來書', code: 'HEB' },
  { slug: 'james', nameEn: 'James', nameZh: '雅各書', code: 'JAS' },
  { slug: '1-peter', nameEn: '1 Peter', nameZh: '彼得前書', code: '1PE' },
  { slug: '2-peter', nameEn: '2 Peter', nameZh: '彼得後書', code: '2PE' },
  { slug: '1-john', nameEn: '1 John', nameZh: '約翰一書', code: '1JN' },
  { slug: '2-john', nameEn: '2 John', nameZh: '約翰二書', code: '2JN' },
  { slug: '3-john', nameEn: '3 John', nameZh: '約翰三書', code: '3JN' },
  { slug: 'jude', nameEn: 'Jude', nameZh: '猶大書', code: 'JUD' },
  { slug: 'revelation', nameEn: 'Revelation', nameZh: '啟示錄', code: 'REV' },
] as const;

export type Book = (typeof books)[number];
export type BookSlug = Book['slug'];

const bySlug = new Map<string, Book>(books.map((book) => [book.slug, book]));
const byNameEn = new Map<string, Book>(books.map((book) => [book.nameEn, book]));

export function isBookSlug(value: string): value is BookSlug {
  return bySlug.has(value);
}

export function bookBySlug(slug: string): Book | undefined {
  return bySlug.get(slug);
}

export function bookByNameEn(nameEn: string): Book | undefined {
  return byNameEn.get(nameEn);
}

export function bookName(book: Book, locale: Locale): string {
  return locale === 'zh-TW' ? book.nameZh : book.nameEn;
}

/** Daily readings link to RCUV in Chinese and ESV in English, as the source app did. */
export function readingBibleUrl(book: Book, chapter: number, locale: Locale): string {
  return locale === 'zh-TW'
    ? `https://www.bible.com/zh-TW/bible/139/${book.code}.${chapter}.RCUV`
    : `https://www.bible.com/bible/59/${book.code}.${chapter}.ESV`;
}

/** Lent meditations link to CUNP in Chinese and NIV in English, as the source app did. */
export function lentBibleUrl(book: Book, chapter: number, locale: Locale): string {
  return locale === 'zh-TW'
    ? `https://www.bible.com/bible/46/${book.code}.${chapter}.CUNP`
    : `https://www.bible.com/bible/111/${book.code}.${chapter}.NIV`;
}
