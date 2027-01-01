import type { Locale } from '../../../lib/site';

const pad2 = (value: number) => String(value).padStart(2, '0');

const MONTHS_FULL: Record<Locale, string[]> = {
  'zh-TW': [
    '一月',
    '二月',
    '三月',
    '四月',
    '五月',
    '六月',
    '七月',
    '八月',
    '九月',
    '十月',
    '十一月',
    '十二月',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
};

const MONTHS_SHORT: Record<Locale, string[]> = {
  'zh-TW': MONTHS_FULL['zh-TW'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const WEEKDAYS: Record<Locale, string[]> = {
  'zh-TW': ['週日', '週一', '週二', '週三', '週四', '週五', '週六'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

/** Local calendar date as yyyy-mm-dd, without the UTC shift of toISOString. */
export function toDateStr(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Parses yyyy-mm-dd as local midnight. */
export function parseDateStr(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(dateStr: string, days: number): string {
  const date = parseDateStr(dateStr);
  date.setDate(date.getDate() + days);
  return toDateStr(date);
}

/** Monday that starts the week containing dateStr. */
export function weekStart(dateStr: string): string {
  const offset = (parseDateStr(dateStr).getDay() + 6) % 7;
  return addDays(dateStr, -offset);
}

/** Monday-first column index, 1 to 7. */
export function dayColumn(dateStr: string): number {
  return ((parseDateStr(dateStr).getDay() + 6) % 7) + 1;
}

export function formatDate(dateStr: string, locale: Locale): string {
  const date = parseDateStr(dateStr);
  if (locale === 'zh-TW') return `${date.getMonth() + 1}月${date.getDate()}日`;
  return `${MONTHS_SHORT.en[date.getMonth()]} ${date.getDate()}`;
}

export function weekdayName(dateStr: string, locale: Locale): string {
  return WEEKDAYS[locale][parseDateStr(dateStr).getDay()];
}

export function weekRangeTitle(weekStartStr: string, locale: Locale): string {
  const end = parseDateStr(addDays(weekStartStr, 6));
  const start = parseDateStr(weekStartStr);
  if (locale === 'zh-TW') {
    return `${start.getMonth() + 1}/${start.getDate()} - ${end.getMonth() + 1}/${end.getDate()}`;
  }
  return `${MONTHS_SHORT.en[start.getMonth()]} ${start.getDate()} - ${MONTHS_SHORT.en[end.getMonth()]} ${end.getDate()}`;
}

export function monthTitle(year: number, monthIndex: number, locale: Locale): string {
  return `${MONTHS_FULL[locale][monthIndex]} ${year}`;
}

export function monthCardName(monthIndex: number, locale: Locale): string {
  return locale === 'zh-TW' ? MONTHS_FULL['zh-TW'][monthIndex] : MONTHS_SHORT.en[monthIndex];
}
