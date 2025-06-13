
import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ToolsSection from '@/components/ToolsSection';
import ApostlesCreedSection from '@/components/ApostlesCreedSection';
import Footer from '@/components/Footer';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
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
