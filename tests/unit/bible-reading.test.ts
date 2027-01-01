import { expect, it } from 'vitest';
import {
  bookBySlug,
  books,
  isBookSlug,
  lentBibleUrl,
  readingBibleUrl,
} from '../../src/resources/bible-reading/data/books';
import {
  dayColumn,
  formatDate,
  parseDateStr,
  weekRangeTitle,
  weekStart,
  weekdayName,
} from '../../src/resources/bible-reading/data/dates';
import { meditationGuide } from '../../src/resources/bible-reading/data/guide';
import { copy, yearPlanTitle } from '../../src/resources/bible-reading/data/labels';
import { plan2025 } from '../../src/resources/bible-reading/data/plan-2025';
import { plan2026 } from '../../src/resources/bible-reading/data/plan-2026';
import {
  buildPlanLayout,
  buildRuntimeData,
} from '../../src/resources/bible-reading/data/plan-view';
import {
  newestPlan,
  planForYear,
  plans,
  plansNewestFirst,
} from '../../src/resources/bible-reading/data/plans';
import {
  resourcesFor,
  studyResources,
  type AudioResource,
} from '../../src/resources/bible-reading/data/study-resources';
import { pages } from '../../src/resources/bible-reading/routes';

const locales = ['zh-TW', 'en'] as const;

it('lists the twenty-seven New Testament books with stable slugs and Bible links', () => {
  expect(books).toHaveLength(27);
  expect(new Set(books.map((book) => book.slug)).size).toBe(27);
  expect(books[0]).toEqual({ slug: 'matthew', nameEn: 'Matthew', nameZh: '馬太福音', code: 'MAT' });
  expect(books.at(-1)?.slug).toBe('revelation');
  for (const book of books) expect(isBookSlug(book.slug)).toBe(true);
  expect(bookBySlug('1-corinthians')?.code).toBe('1CO');
  expect(isBookSlug('missing')).toBe(false);
  const matthew = bookBySlug('matthew')!;
  expect(readingBibleUrl(matthew, 5, 'zh-TW')).toBe(
    'https://www.bible.com/zh-TW/bible/139/MAT.5.RCUV',
  );
  expect(readingBibleUrl(matthew, 5, 'en')).toBe('https://www.bible.com/bible/59/MAT.5.ESV');
  expect(lentBibleUrl(matthew, 4, 'zh-TW')).toBe('https://www.bible.com/bible/46/MAT.4.CUNP');
  expect(lentBibleUrl(matthew, 4, 'en')).toBe('https://www.bible.com/bible/111/MAT.4.NIV');
});

it('keeps the 2026 weekday readings and the final rest day', () => {
  expect(plan2026.readings).toHaveLength(261);
  expect(plan2026.readings[0]).toEqual({ date: '2026-01-01', book: 'james', chapter: 1 });
  expect(plan2026.readings.at(-1)).toEqual({ date: '2026-12-31', book: null, chapter: null });
  const dated = plan2026.readings.filter((entry) => entry.chapter !== null);
  expect(dated).toHaveLength(260);
  for (const entry of dated) expect(isBookSlug(entry.book!)).toBe(true);
  expect(new Set(plan2026.readings.map((entry) => entry.date)).size).toBe(261);
  for (const entry of plan2026.readings) {
    expect(entry.date.slice(0, 4)).toBe('2026');
    const weekday = parseDateStr(entry.date).getDay();
    expect(weekday, entry.date).toBeGreaterThanOrEqual(1);
    expect(weekday, entry.date).toBeLessThanOrEqual(5);
  }
});

it('keeps five Lent weeks on the 2026 weekends with their readings', () => {
  expect(plan2026.lentWeeks.map((week) => week.id)).toEqual([
    'week-1',
    'week-2',
    'week-3',
    'week-4',
    'week-5',
  ]);
  expect(plan2026.lentWeeks.map((week) => [week.book, week.chapter])).toEqual([
    ['matthew', 4],
    ['john', 3],
    ['john', 4],
    ['john', 9],
    ['john', 11],
  ]);
  expect(plan2026.lentWeeks.flatMap((week) => week.dates)).toEqual([
    '2026-02-28',
    '2026-03-01',
    '2026-03-07',
    '2026-03-08',
    '2026-03-14',
    '2026-03-15',
    '2026-03-21',
    '2026-03-22',
    '2026-03-28',
    '2026-03-29',
  ]);
  expect(plan2026.lentWeeks[3].tools).toBeNull();
  expect(plan2026.lentWeeks[3].toolsEn).toBeNull();
  for (const week of plan2026.lentWeeks) {
    for (const date of week.dates) expect([0, 6]).toContain(parseDateStr(date).getDay());
  }
});

it('builds twelve months and fifty-three weeks that cover every day once', () => {
  for (const locale of locales) {
    const layout = buildPlanLayout(plan2026, locale);
    expect(layout.firstDate).toBe('2026-01-01');
    expect(layout.lastDate).toBe('2026-12-31');
    expect(layout.months).toHaveLength(12);
    expect(layout.months.reduce((sum, month) => sum + month.dayCount, 0)).toBe(261);
    expect(layout.months[1].weeks.at(-1)?.entries.map((entry) => entry.date)).toEqual([
      '2026-02-23',
      '2026-02-24',
      '2026-02-25',
      '2026-02-26',
      '2026-02-27',
      '2026-02-28',
      '2026-03-01',
    ]);
    expect(layout.weeks).toHaveLength(53);
    const dates = layout.weeks.flatMap((week) => week.days.map((day) => day.date));
    expect(dates).toHaveLength(365);
    expect(new Set(dates).size).toBe(365);
    expect(dates[0]).toBe('2026-01-01');
    expect(dates.at(-1)).toBe('2026-12-31');
  }
});

it('serializes localized runtime data for the client', () => {
  for (const locale of locales) {
    const layout = buildPlanLayout(plan2026, locale);
    const base = locale === 'en' ? '/en/bible-reading/' : '/bible-reading/';
    const runtime = buildRuntimeData(plan2026, layout, locale, base);
    expect(runtime.months).toHaveLength(12);
    expect(runtime.weeks).toHaveLength(53);
    expect(Object.keys(runtime.readings)).toHaveLength(261);
    expect(runtime.lentWeeks).toHaveLength(5);
    expect(Object.keys(runtime.lentIndex)).toHaveLength(10);
    expect(runtime.lentIndex['2026-03-04']).toBeUndefined();
    expect(runtime.lentIndex['2026-03-01']).toBe(0);
    expect(runtime.readings['2026-03-04']).toMatchObject({
      book: '2-corinthians',
      chapter: 10,
      chapterLabel: locale === 'zh-TW' ? '第 10 章' : 'Chapter 10',
      bibleUrl:
        locale === 'zh-TW'
          ? 'https://www.bible.com/zh-TW/bible/139/2CO.10.RCUV'
          : 'https://www.bible.com/bible/59/2CO.10.ESV',
    });
    expect(runtime.readings['2026-12-31']).toMatchObject({
      book: null,
      chapter: null,
      chapterLabel: null,
      bibleUrl: null,
    });
    expect(runtime.lentWeeks[0].bibleUrl).toBe(
      locale === 'zh-TW'
        ? 'https://www.bible.com/bible/46/MAT.4.CUNP'
        : 'https://www.bible.com/bible/111/MAT.4.NIV',
    );
    expect(runtime.lentWeeks[3]).toMatchObject({
      tools: null,
      bibleUrl:
        locale === 'zh-TW'
          ? 'https://www.bible.com/bible/46/JHN.9.CUNP'
          : 'https://www.bible.com/bible/111/JHN.9.NIV',
    });
    expect(runtime.guideHref).toBe(base + 'meditation-guide/');
    expect(runtime.books.matthew).toBe(locale === 'zh-TW' ? '馬太福音' : 'Matthew');
  }
});

it('keeps the video lists for both locales and the Chinese audio series', () => {
  for (const locale of locales) {
    let videos = 0;
    for (const book of books) {
      const list = resourcesFor(book.slug, locale);
      expect(list.length, `${book.slug} ${locale}`).toBeGreaterThan(0);
      for (const item of list) {
        if (item.type === 'YouTubeVideo') {
          videos += 1;
          expect(item.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/);
        }
      }
    }
    expect(videos).toBe(66);
    const audio = Object.values(studyResources[locale])
      .flat()
      .filter((item): item is AudioResource => item.type === 'Audio');
    if (locale === 'en') {
      expect(audio).toHaveLength(0);
    } else {
      expect(audio).toHaveLength(27);
      expect(audio.reduce((sum, series) => sum + series.items.length, 0)).toBe(393);
      expect(
        audio.reduce((sum, series) => sum + series.items.filter((item) => item.duration).length, 0),
      ).toBe(279);
      for (const series of audio) {
        for (const item of series.items) expect(item.url).toMatch(/^https:\/\//);
      }
    }
  }
});

it('keeps both meditation methods with four steps and two tips each', () => {
  for (const locale of locales) {
    const methods = meditationGuide[locale].methods;
    expect(methods.map((method) => method.id)).toEqual(['lectio-divina', 'ignatian']);
    for (const method of methods) {
      expect(method.steps).toHaveLength(4);
      expect(method.tips).toHaveLength(2);
      for (const step of method.steps) expect(step.blocks.length).toBeGreaterThan(0);
    }
  }
});

it('keeps the 2025 archive months with calendar and design assets', () => {
  expect(plan2025.kind).toBe('archive');
  expect(plan2025.year).toBe(2025);
  expect(plan2025.months.map((month) => month.key)).toEqual([
    '2025-01',
    '2025-02',
    '2025-03',
    '2025-04',
    '2025-05',
    '2025-06',
    '2025-07',
    '2025-08',
    '2025-09',
    '2025-10',
    '2025-11',
    '2025-12',
  ]);
  expect(plan2025.months.map((month) => month.monthIndex)).toEqual([
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
  ]);
  for (const month of plan2025.months) {
    expect(month.calendar, month.key).toBeTruthy();
    expect(month.design, month.key).toBeTruthy();
  }
  expect(copy['zh-TW'].archiveNote).toBe('2025 年的月曆與設計圖為中文內容。');
  expect(copy.en.archiveNote).toBe(
    'The 2025 calendar and design images are in Traditional Chinese.',
  );
  expect(copy['zh-TW'].archiveCalendar).toBe('閱讀日曆');
  expect(copy['zh-TW'].archiveDesign).toBe('設計');
  expect(copy.en.archiveCalendar).toBe('Reading Calendar');
  expect(copy.en.archiveDesign).toBe('Design');
  expect(copy.en.archiveCredits).toContain('T. S. Eliot');
  expect(copy.en.archiveCredits).toContain('Emily Dickinson');
  expect(copy.en.archiveCredits).toContain('Murray A. Pura');
});

it('publishes the plan, guide, index and book routes in both locales', () => {
  expect(pages.map((page) => page.path)).toEqual([
    '2025',
    'meditation-guide',
    'books',
    ...books.map((book) => `books/${book.slug}`),
  ]);
  expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
  for (const page of pages) {
    for (const locale of locales) {
      expect(page.locales[locale]?.title, `${page.path} ${locale}`).toBeTruthy();
      expect(page.locales[locale]?.description, `${page.path} ${locale}`).toBeTruthy();
    }
  }
  expect(pages[0].locales['zh-TW']?.title).toBe('2025 讀經計劃');
  expect(pages[0].locales.en?.title).toBe('2025 Reading Plan');
  expect(pages[1].locales['zh-TW']?.title).toBe('靈修指引');
  expect(pages[2].locales.en?.title).toBe('Study Resources');
  expect(pages[3].locales['zh-TW']?.title).toBe('馬太福音 研讀資源');
  expect(pages[3].locales.en?.title).toBe('Matthew Study Resources');
});

it('sorts plans by year and titles them without archive wording', () => {
  expect(plans).toHaveLength(2);
  expect(newestPlan().year).toBe(2026);
  expect(planForYear(2026)).toBe(plan2026);
  expect(planForYear(2025)).toBe(plan2025);
  expect(planForYear(2024)).toBeUndefined();
  expect(plansNewestFirst().map((plan) => plan.year)).toEqual([2026, 2025]);
  expect(yearPlanTitle(2026, 'zh-TW')).toBe('2026 讀經計劃');
  expect(yearPlanTitle(2026, 'en')).toBe('2026 Reading Plan');
  expect(yearPlanTitle(2025, 'zh-TW')).toBe('2025 讀經計劃');
  expect(yearPlanTitle(2025, 'en')).toBe('2025 Reading Plan');
  const copyStrings: string[] = [];
  const collect = (value: unknown): void => {
    if (typeof value === 'string') copyStrings.push(value);
    else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  collect({ copy, pages, titles: [yearPlanTitle(2025, 'zh-TW'), yearPlanTitle(2025, 'en')] });
  expect(copyStrings.join(' ')).not.toMatch(/存檔|archive/i);
});

it('formats bilingual dates and names weeks from Monday', () => {
  expect(formatDate('2026-03-04', 'zh-TW')).toBe('3月4日');
  expect(formatDate('2026-03-04', 'en')).toBe('Mar 4');
  expect(weekdayName('2026-03-04', 'zh-TW')).toBe('週三');
  expect(weekdayName('2026-03-04', 'en')).toBe('Wed');
  expect(weekStart('2026-03-04')).toBe('2026-03-02');
  expect(dayColumn('2026-03-02')).toBe(1);
  expect(dayColumn('2026-03-08')).toBe(7);
  expect(weekRangeTitle('2026-03-02', 'zh-TW')).toBe('3/2 - 3/8');
  expect(weekRangeTitle('2026-03-02', 'en')).toBe('Mar 2 - Mar 8');
  expect(copy['zh-TW'].lessons(35)).toBe('35 課');
  expect(copy.en.lessons(35)).toBe('35 lessons');
});
