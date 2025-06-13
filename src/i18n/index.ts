
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      companyName: "Fruitful Tools",
      tagline: "Fruitful tools for faithful works.",
      exploreTools: "Explore Our Tools",
      footerDescription: "Cultivating digital solutions that make a difference",
      footerCopyright: "© 2025 Fruitful Tools. Crafted with care for the digital world.",
      tools: {
        chabod: {
          title: "Chabod",
          description: "A comprehensive management platform designed for the modern church — preserving digital assets and streamlining administrative tasks."
        },
        prayer: {
          title: "Prayer",
          description: "A spiritual companion app that helps you maintain your prayer routine."
        },
        bibleReading: {
          title: "2025 Bible Reading",
          description: "A structured Bible reading plan to guide you through Scripture in 2025, helping you stay consistent in your daily devotions."
        },
        linkAlchemy: {
          title: "Link Alchemy",
          description: "Transform long URLs into short, shareable links with QR code generation for easy access and sharing."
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
          title: "Chabod",
          description: "專為現代教會設計的全方位管理平台，傳承數位資產，簡化行政工作。"
        },
        prayer: {
          title: "禱告",
          description: "幫助您維持禱告習慣。"
        },
        bibleReading: {
          title: "2025 聖經閱讀",
          description: "結構化的讀經計畫，引導您在2025年讀完聖經，幫助您維持每日靈修習慣。"
        },
        linkAlchemy: {
          title: "QR Code/短網址產生器",
          description: "將長網址轉換為短網址，並生成QR碼，方便存取和分享。"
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
