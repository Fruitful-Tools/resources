
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const scrollToTools = () => {
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="text-center animate-fade-in">
        <h1 className="text-6xl md:text-8xl font-bold text-fruitful-green mb-6">
          多果數位
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-12 font-medium">
          多果數位，忠心敬畏
        </p>
        <Button 
          onClick={scrollToTools}
          className="bg-fruitful-green hover:bg-fruitful-green/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          探索我們的工具
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
