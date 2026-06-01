
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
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
    <section className="hero-container relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-emerald-400/20 via-green-300/10 to-blue-400/20"></div>
      <InteractiveDots />
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold bg-linear-to-r from-emerald-600 via-green-500 to-emerald-700 bg-clip-text text-transparent mb-6">
            {t('companyName')}
            <span className="block text-2xl md:text-3xl font-medium mt-4 text-emerald-800 bg-none [-webkit-text-fill-color:initial]">
              {t('tagline')}
            </span>
          </h1>
          <p className="sr-only">{t('tagline')}</p>
          <Button 
            onClick={scrollToTools}
            className="bg-linear-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            {t('exploreTools')}
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
        </div>
      </div>
      
      {/* Additional decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-emerald-200 rounded-full opacity-50 animate-pulse"></div>
      <div className="absolute bottom-32 right-20 w-16 h-16 bg-green-300 rounded-full opacity-40 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-10 w-12 h-12 bg-blue-200 rounded-full opacity-30 animate-pulse delay-500"></div>
    </section>
  );
};

export default HeroSection;
