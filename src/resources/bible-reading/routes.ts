import type { RoutePage } from '../../lib/manifest';
import { books } from './data/books';

export const pages: RoutePage[] = [
  {
    path: '2025',
    locales: {
      'zh-TW': {
        title: '2025 讀經計劃',
        description: '2025 年讀經計劃的月曆與設計圖。',
      },
      en: {
        title: '2025 Reading Plan',
        description: 'The 2025 reading plan calendars and designs.',
      },
    },
  },
  {
    path: 'meditation-guide',
    locales: {
      'zh-TW': {
        title: '靈修指引',
        description: '兩種靈修方法：聖言誦讀與錨點經文法、依納爵默想，逐步引導與提示。',
      },
      en: {
        title: 'Meditation Guide',
        description:
          'Two ways to meditate on Scripture: Lectio Divina with anchored verses, and Ignatian contemplation, with timed steps and tips.',
      },
    },
  },
  {
    path: 'books',
    locales: {
      'zh-TW': {
        title: '研讀資源',
        description: '新約 27 卷書的影片與有聲課程研讀資源。',
      },
      en: {
        title: 'Study Resources',
        description: 'Video and audio study resources for the 27 New Testament books.',
      },
    },
  },
  ...books.map((book): RoutePage => ({
    path: `books/${book.slug}`,
    locales: {
      'zh-TW': {
        title: `${book.nameZh} 研讀資源`,
        description: `${book.nameZh}的影片與有聲課程資源。`,
      },
      en: {
        title: `${book.nameEn} Study Resources`,
        description: `Video study resources for ${book.nameEn}.`,
      },
    },
  })),
];
