export const SITE_ORIGIN = 'https://resources.fruitful-tools.com';
export const SITE_CANONICAL = `${SITE_ORIGIN}/`;
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

export type SiteLanguage = 'zh-TW' | 'en';

export interface SiteMetadata {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  ogLocale: string;
}

export const siteMetadata: Record<SiteLanguage, SiteMetadata> = {
  'zh-TW': {
    title: '多果數位 | Fruitful Tools - 忠心敬畏',
    description:
      '多果數位 (Fruitful Tools) 為教會與信仰社群培育有意義的數位工具，包含 Chabod 教會管理平台、禱告陪伴、2025 與 2026 讀經計畫、短網址產生器、SIM 每週為萬國禱告、詩歌查詢系統與先知列王圖解。',
    ogTitle: '多果數位 | Fruitful Tools',
    ogDescription: '多果數位，忠心敬畏 — 為教會與信仰社群培育有意義的數位工具。',
    twitterTitle: '多果數位 | Fruitful Tools',
    twitterDescription: '多果數位，忠心敬畏 — 為教會與信仰社群培育有意義的數位工具。',
    ogLocale: 'zh_TW',
  },
  en: {
    title: 'Fruitful Tools | 多果數位 - Fruitful tools for faithful works',
    description:
      'Fruitful Tools (多果數位) cultivates meaningful digital tools for churches and faith communities, including Chabod church management, Prayer, 2025 and 2026 Bible reading plans, Link Alchemy, SIM Weekly Prayer, Hymns Search, and Prophets & Kings Chronicle.',
    ogTitle: 'Fruitful Tools | 多果數位',
    ogDescription:
      'Fruitful tools for faithful works — meaningful digital tools for churches and faith communities.',
    twitterTitle: 'Fruitful Tools | 多果數位',
    twitterDescription:
      'Fruitful tools for faithful works — meaningful digital tools for churches and faith communities.',
    ogLocale: 'en_US',
  },
};
