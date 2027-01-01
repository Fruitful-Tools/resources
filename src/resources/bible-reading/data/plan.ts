import type { ImageMetadata } from 'astro';
import type { BookSlug } from './books';

export interface ReadingEntry {
  date: string;
  /** Null marks the catch-up/rest day at the end of the plan. */
  book: BookSlug | null;
  chapter: number | null;
}

export interface LentWeek {
  id: string;
  week: string;
  weekEn: string;
  theme: string;
  themeEn: string;
  scripture: string;
  scriptureEn: string;
  book: BookSlug;
  chapter: number;
  dates: string[];
  message: string;
  messageEn: string;
  action: string;
  actionEn: string;
  tools: string | null;
  toolsEn: string | null;
}

export interface DailyPlan {
  kind: 'daily';
  year: number;
  readings: ReadingEntry[];
  lentWeeks: LentWeek[];
}

export interface ArchiveMonth {
  monthIndex: number;
  key: string;
  calendar: ImageMetadata;
  design: ImageMetadata;
}

export interface ArchivePlan {
  kind: 'archive';
  year: number;
  months: ArchiveMonth[];
}

export type YearPlan = DailyPlan | ArchivePlan;

export function lentText(week: LentWeek, locale: 'zh-TW' | 'en') {
  return locale === 'zh-TW'
    ? {
        week: week.week,
        theme: week.theme,
        scripture: week.scripture,
        message: week.message,
        action: week.action,
        tools: week.tools,
      }
    : {
        week: week.weekEn,
        theme: week.themeEn,
        scripture: week.scriptureEn,
        message: week.messageEn,
        action: week.actionEn,
        tools: week.toolsEn,
      };
}
