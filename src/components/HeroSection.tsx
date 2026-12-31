import { useTranslation } from 'react-i18next';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InteractiveDots from './InteractiveDots';

const HeroSection = () => {
  const { t } = useTranslation();

  const scrollToTools = () => {
    const toolsSection = document.getElementById('tools-section');
    if (!toolsSection) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    toolsSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    toolsSection.focus({ preventScroll: true });
  };

  return (
    <section
      className="hero-container relative flex min-h-screen items-center justify-center overflow-hidden px-4"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 bg-linear-to-br from-emerald-400/20 via-green-300/10 to-blue-400/20"
        aria-hidden="true"
      ></div>
      <InteractiveDots />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="animate-fade-in">
          <h1
            id="hero-heading"
            className="mb-6 bg-linear-to-r from-emerald-700 via-green-700 to-emerald-800 bg-clip-text text-6xl font-bold text-transparent md:text-8xl"
          >
            {t('companyName')}
            <span className="mt-4 block bg-none text-2xl font-medium text-emerald-800 [-webkit-text-fill-color:initial] md:text-3xl">
              {t('tagline')}
            </span>
          </h1>

          <Button
            type="button"
            onClick={scrollToTools}
            className="transform rounded-full bg-linear-to-r from-emerald-700 to-green-800 px-8 py-6 text-lg text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-emerald-800 hover:to-green-900 hover:shadow-xl"
          >
            {t('exploreTools')}
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        className="absolute top-20 left-10 h-20 w-20 animate-pulse rounded-full bg-emerald-200 opacity-50"
        aria-hidden="true"
      ></div>
      <div
        className="absolute right-20 bottom-32 h-16 w-16 animate-pulse rounded-full bg-green-300 opacity-40 delay-1000"
        aria-hidden="true"
      ></div>
      <div
        className="absolute top-1/2 right-10 h-12 w-12 animate-pulse rounded-full bg-blue-200 opacity-30 delay-500"
        aria-hidden="true"
      ></div>
    </section>
  );
};

export default HeroSection;
