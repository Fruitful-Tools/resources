
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import InteractiveDots from './InteractiveDots';

const HeroSection = () => {
  const { t } = useTranslation();

  const scrollToTools = () => {
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-200">
      <InteractiveDots />
      <div className="text-center animate-fade-in relative z-10">
        <h1 className="text-6xl md:text-8xl font-bold text-green-700 mb-6">
          {t('companyName')}
        </h1>
        <p className="text-xl md:text-2xl text-green-600 mb-12 font-medium">
          {t('tagline')}
        </p>
        <Button 
          onClick={scrollToTools}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {t('exploreTools')}
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
