
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      companyName: "Fruitful Tools",
      tagline: "Faithful and Reverent",
      exploreTools: "Explore Our Tools",
      footerDescription: "Cultivating digital solutions that make a difference",
      footerCopyright: "© 2025 Fruitful Tools. Crafted with care for the digital world.",
      tools: {
        chabod: {
          title: "Chabod",
          description: "Digital discipleship tools for spiritual growth"
        },
        prayer: {
          title: "Prayer",
          description: "Interactive prayer companion and tracker"
        },
        bibleReading: {
          title: "2025 Bible Reading",
          description: "Structured Bible reading plan for the year"
        },
        linkAlchemy: {
          title: "Link Alchemy",
          description: "Transform and optimize your link management"
        }
      }
    }
  },
  "zh-TW": {
    translation: {
      companyName: "多果數位",
      tagline: "多果數位，忠心敬畏",
      exploreTools: "探索我們的工具",
      footerDescription: "培育有意義的數位解決方案",
      footerCopyright: "© 2025 多果數位．為數位世界精心製作．",
      tools: {
        chabod: {
          title: "查博德",
          description: "數位門徒訓練工具，促進靈性成長"
        },
        prayer: {
          title: "禱告",
          description: "互動式禱告伴侶和追蹤器"
        },
        bibleReading: {
          title: "2025 聖經閱讀",
          description: "年度結構化聖經閱讀計劃"
        },
        linkAlchemy: {
          title: "連結煉金術",
          description: "轉換和優化您的連結管理"
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh-TW',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
