
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ToolsSection from '@/components/ToolsSection';
import ApostlesCreedSection from '@/components/ApostlesCreedSection';
import Footer from '@/components/Footer';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const Index = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      <Helmet>
        <title>多果數位 | Fruitful Tools - 忠心敬畏</title>
        <meta name="description" content="多果數位，忠心敬畏 - 為教會與信仰社群培育有意義的數位工具，包含 Chabod 教會管理、禱告陪伴、讀經計畫、詩歌查詢等。" />
        <link rel="canonical" href="https://home.fruitful-tools.com/" />
        <meta property="og:title" content="多果數位 | Fruitful Tools" />
        <meta property="og:description" content="為教會與信仰社群培育有意義的數位工具 — Chabod、禱告、讀經、詩歌查詢與更多。" />
        <meta property="og:url" content="https://home.fruitful-tools.com/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="多果數位 | Fruitful Tools" />
        <meta name="twitter:description" content="為教會與信仰社群培育有意義的數位工具。" />
      </Helmet>
      <Header />
      <LanguageSwitcher />
      <main>
        <HeroSection />
        <ToolsSection />
        <ApostlesCreedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
