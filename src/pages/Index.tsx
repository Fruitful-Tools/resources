
import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ToolsSection from '@/components/ToolsSection';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      <FloatingElements />
      <Header />
      <LanguageSwitcher />
      <main>
        <HeroSection />
        <ToolsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
