import type { Locale } from '../../../lib/site';
import { bookBySlug, bookName, books, lentBibleUrl, readingBibleUrl, type BookSlug } from './books';
import {
  addDays,
  formatDate,
  monthCardName,
  monthTitle,
  parseDateStr,
  weekRangeTitle,
  weekStart,
  weekdayName,
} from './dates';
import { copy, type PlanRuntimeLabels } from './labels';
import { lentText, type DailyPlan, type LentWeek, type ReadingEntry } from './plan';

export type ViewName = 'week' | 'month' | 'year';

export interface DayEntry {
  date: string;
  reading?: ReadingEntry;
  lent?: LentWeek;
}

export interface MonthWeek {
  label: string;
  entries: DayEntry[];
}

export interface MonthLayout {
  key: string;
  monthIndex: number;
  name: string;
  title: string;
  firstDate: string;
  dayCount: number;
  bookNames: string[];
  weeks: MonthWeek[];
}

export interface WeekLayout {
  start: string;
  title: string;
  days: DayEntry[];
}

export interface PlanLayout {
  months: MonthLayout[];
  weeks: WeekLayout[];
  firstDate: string;
  lastDate: string;
}

export interface RuntimeReading {
  book: BookSlug | null;
  chapter: number | null;
  dateLabel: string;
  weekday: string;
  chapterLabel: string | null;
  bibleUrl: string | null;
}

export interface RuntimeLentWeek {
  week: string;
  theme: string;
  scripture: string;
  message: string;
  action: string;
  tools: string | null;
  bibleUrl: string;
}

export interface RuntimePlanData {
  year: number;
  locale: Locale;
  views: ViewName[];
  firstDate: string;
  lastDate: string;
  base: string;
  guideHref: string;
  months: { key: string; title: string }[];
  weeks: { start: string; title: string }[];
  readings: Record<string, RuntimeReading>;
  lentIndex: Record<string, number>;
  lentWeeks: RuntimeLentWeek[];
  books: Record<string, string>;
  labels: PlanRuntimeLabels;
}

function nameFor(entry: ReadingEntry, locale: Locale): string {
  const book = entry.book ? bookBySlug(entry.book) : undefined;
  return book ? bookName(book, locale) : copy[locale].restTitle;
}

/** Groups a daily plan into the month and week sections the page renders. */
export function buildPlanLayout(plan: DailyPlan, locale: Locale): PlanLayout {
  const text = copy[locale];
  const readings = [...plan.readings].sort((a, b) => a.date.localeCompare(b.date));
  const readingsByDate = new Map(readings.map((entry) => [entry.date, entry]));
  const lentByDate = new Map<string, LentWeek>();
  for (const week of plan.lentWeeks) {
    for (const date of week.dates) lentByDate.set(date, week);
  }

  const months: MonthLayout[] = [];
  for (let monthIndex = 0; monthIndex < 12; monthIndex += 1) {
    const key = `${plan.year}-${String(monthIndex + 1).padStart(2, '0')}`;
    const monthReadings = readings.filter((entry) => entry.date.startsWith(key));
    const bookNames: string[] = [];
    for (const entry of monthReadings) {
      const name = nameFor(entry, locale);
      if (!bookNames.includes(name)) bookNames.push(name);
    }

    const weeks: MonthWeek[] = [];
    let current: DayEntry[] = [];
    monthReadings.forEach((entry, index) => {
      current.push({ date: entry.date, reading: entry });
      const friday = parseDateStr(entry.date).getDay() === 5;
      if (friday || index === monthReadings.length - 1) {
        if (friday) {
          for (const offset of [1, 2]) {
            const date = addDays(entry.date, offset);
            const lent = lentByDate.get(date);
            if (lent) current.push({ date, lent });
          }
        }
        weeks.push({ label: text.weekLabel(weeks.length + 1), entries: current });
        current = [];
      }
    });

    months.push({
      key,
      monthIndex,
      name: monthCardName(monthIndex, locale),
      title: monthTitle(plan.year, monthIndex, locale),
      firstDate: `${key}-01`,
      dayCount: monthReadings.length,
      bookNames,
      weeks,
    });
  }

  const firstDate = readings[0]?.date ?? `${plan.year}-01-01`;
  const lastDate = readings[readings.length - 1]?.date ?? `${plan.year}-12-31`;
  const weeks: WeekLayout[] = [];
  for (let start = weekStart(firstDate); start <= lastDate; start = addDays(start, 7)) {
    const days: DayEntry[] = [];
    for (let offset = 0; offset < 7; offset += 1) {
      const date = addDays(start, offset);
      if (date < firstDate || date > lastDate) continue;
      days.push({ date, reading: readingsByDate.get(date), lent: lentByDate.get(date) });
    }
    weeks.push({ start, title: weekRangeTitle(start, locale), days });
  }

  return { months, weeks, firstDate, lastDate };
}

/** Serializes what the client script needs for the today card and detail dialogs. */
export function buildRuntimeData(
  plan: DailyPlan,
  layout: PlanLayout,
  locale: Locale,
  base: string,
): RuntimePlanData {
  const text = copy[locale];
  const readings: Record<string, RuntimeReading> = {};
  for (const entry of plan.readings) {
    const book = entry.book ? bookBySlug(entry.book) : undefined;
    readings[entry.date] = {
      book: entry.book,
      chapter: entry.chapter,
      dateLabel: formatDate(entry.date, locale),
      weekday: weekdayName(entry.date, locale),
      chapterLabel: entry.chapter !== null ? text.chapter(entry.chapter) : null,
      bibleUrl:
        book && entry.chapter !== null ? readingBibleUrl(book, entry.chapter, locale) : null,
    };
  }

  const lentIndex: Record<string, number> = {};
  const lentWeeks: RuntimeLentWeek[] = plan.lentWeeks.map((week, index) => {
    for (const date of week.dates) lentIndex[date] = index;
    const localized = lentText(week, locale);
    const book = bookBySlug(week.book)!;
    return {
      week: localized.week,
      theme: localized.theme,
      scripture: localized.scripture,
      message: localized.message,
      action: localized.action,
      tools: localized.tools,
      bibleUrl: lentBibleUrl(book, week.chapter, locale),
    };
  });

  return {
    year: plan.year,
    locale,
    views: ['week', 'month', 'year'],
    firstDate: layout.firstDate,
    lastDate: layout.lastDate,
    base,
    guideHref: `${base}meditation-guide/`,
    months: layout.months.map((month) => ({ key: month.key, title: month.title })),
    weeks: layout.weeks.map((week) => ({ start: week.start, title: week.title })),
    readings,
    lentIndex,
    lentWeeks,
    books: Object.fromEntries(books.map((book) => [book.slug, bookName(book, locale)])),
    labels: {
      today: text.today,
      readNow: text.readNow,
      guide: text.guide,
      studyBook: text.studyBook,
      lent: text.lent,
      scripture: text.scripture,
      readScripture: text.readScripture,
      message: text.message,
      weeklyPractice: text.weeklyPractice,
      tools: text.tools,
      meditationPrayer: text.meditationPrayer,
      meditationPrayerBody: text.meditationPrayerBody,
      restTitle: text.restTitle,
      previousWeek: text.previousWeek,
      nextWeek: text.nextWeek,
      previousMonth: text.previousMonth,
      nextMonth: text.nextMonth,
    },
  };
}
