import type { Locale } from '../../../lib/site';

export interface Copy {
  directoryBack: string;
  yearNav: string;
  sectionNav: string;
  guide: string;
  studyResources: string;
  footer: string;
  viewSwitch: string;
  week: string;
  month: string;
  year: string;
  previousWeek: string;
  nextWeek: string;
  previousMonth: string;
  nextMonth: string;
  today: string;
  todayProgress: string;
  thisWeek: string;
  meditationPrayer: string;
  meditationPrayerBody: string;
  restTitle: string;
  weekLabel: (index: number) => string;
  days: (count: number) => string;
  noReadings: string;
  readNow: string;
  studyBook: string;
  close: string;
  lent: string;
  scripture: string;
  readScripture: string;
  message: string;
  weeklyPractice: string;
  tools: string;
  videoResources: string;
  audioLessons: string;
  noResources: string;
  lessons: (count: number) => string;
  play: string;
  pause: string;
  playbackSpeed: string;
  seek: string;
  chapter: (chapter: number) => string;
  archiveNote: string;
  archiveCredits: string;
  archiveCalendar: string;
  archiveDesign: string;
  calendarAlt: (monthTitle: string) => string;
  designAlt: (monthTitle: string) => string;
  yearView: string;
  monthView: string;
  weekView: string;
}

/** Strings the plan page hands to its client script for the today card and dialogs. */
export interface PlanRuntimeLabels {
  today: string;
  readNow: string;
  guide: string;
  studyBook: string;
  lent: string;
  scripture: string;
  readScripture: string;
  message: string;
  weeklyPractice: string;
  tools: string;
  meditationPrayer: string;
  meditationPrayerBody: string;
  restTitle: string;
  previousWeek: string;
  nextWeek: string;
  previousMonth: string;
  nextMonth: string;
}

export function yearPlanTitle(year: number, locale: Locale): string {
  return locale === 'zh-TW' ? `${year} 讀經計劃` : `${year} Reading Plan`;
}

export const copy: Record<Locale, Copy> = {
  'zh-TW': {
    directoryBack: '返回多果數位',
    yearNav: '年度計劃',
    sectionNav: '靈修與研讀',
    guide: '靈修指引',
    studyResources: '研讀資源',
    footer: '探索更多 Fruitful 工具',
    viewSwitch: '檢視方式',
    week: '週',
    month: '月',
    year: '年',
    previousWeek: '上一週',
    nextWeek: '下一週',
    previousMonth: '上一個月',
    nextMonth: '下一個月',
    today: '今日',
    todayProgress: '今日進度',
    thisWeek: '本週讀經',
    meditationPrayer: '默想與禱告',
    meditationPrayerBody: '安靜心靈，親近神',
    restTitle: '休息/補足',
    weekLabel: (index) => `第 ${index} 週`,
    days: (count) => `${count} 天`,
    noReadings: '此月份無讀經計劃',
    readNow: '前往閱讀',
    studyBook: '研讀本書',
    close: '關閉',
    lent: '大齋期',
    scripture: '經文',
    readScripture: '閱讀經文 →',
    message: '信息',
    weeklyPractice: '本週操練',
    tools: '輔助工具',
    videoResources: '影片資源',
    audioLessons: '有聲課程',
    noResources: '暫無學習資源',
    lessons: (count) => `${count} 課`,
    play: '播放',
    pause: '暫停',
    playbackSpeed: '播放速度',
    seek: '播放進度',
    chapter: (chapter) => `第 ${chapter} 章`,
    archiveNote: '2025 年的月曆與設計圖為中文內容。',
    archiveCredits:
      '設計圖中的文字：T. S. 艾略特《磐石》節錄、艾米莉·狄金生詩作、Murray A. Pura《The Poets of Windhover Marsh》中〈Oregon Beaches〉節錄；其餘出處與署名見圖內文字。',
    archiveCalendar: '閱讀日曆',
    archiveDesign: '設計',
    calendarAlt: (monthTitle) => `${monthTitle} 閱讀日曆`,
    designAlt: (monthTitle) => `${monthTitle} 設計圖`,
    yearView: '年檢視',
    monthView: '月檢視',
    weekView: '週檢視',
  },
  en: {
    directoryBack: 'Back to Fruitful Tools',
    yearNav: 'Reading plans',
    sectionNav: 'Meditation and study',
    guide: 'Meditation Guide',
    studyResources: 'Study Resources',
    footer: 'Explore more Fruitful tools',
    viewSwitch: 'View',
    week: 'Week',
    month: 'Month',
    year: 'Year',
    previousWeek: 'Previous week',
    nextWeek: 'Next week',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    today: 'Today',
    todayProgress: "Today's Reading",
    thisWeek: 'This Week',
    meditationPrayer: 'Meditation & Prayer',
    meditationPrayerBody: 'Quiet your heart, draw near to God',
    restTitle: 'Catch-up/Rest',
    weekLabel: (index) => `Week ${index}`,
    days: (count) => `${count} days`,
    noReadings: 'No readings for this month',
    readNow: 'Read Now',
    studyBook: 'Study the Book',
    close: 'Close',
    lent: 'Lent',
    scripture: 'Scripture',
    readScripture: 'Read Scripture →',
    message: 'Message',
    weeklyPractice: 'Weekly Practice',
    tools: 'Tools',
    videoResources: 'Video Resources',
    audioLessons: 'Audio Lessons',
    noResources: 'No resources available',
    lessons: (count) => `${count} lessons`,
    play: 'Play',
    pause: 'Pause',
    playbackSpeed: 'Playback speed',
    seek: 'Seek',
    chapter: (chapter) => `Chapter ${chapter}`,
    archiveNote: 'The 2025 calendar and design images are in Traditional Chinese.',
    archiveCredits:
      'Text in the designs includes an extract from T. S. Eliot’s The Rock, a poem by Emily Dickinson, and an extract from Oregon Beaches in The Poets of Windhover Marsh by Murray A. Pura. Other credits appear inside the images.',
    archiveCalendar: 'Reading Calendar',
    archiveDesign: 'Design',
    calendarAlt: (monthTitle) => `${monthTitle} reading calendar`,
    designAlt: (monthTitle) => `${monthTitle} design`,
    yearView: 'Year view',
    monthView: 'Month view',
    weekView: 'Week view',
  },
};
