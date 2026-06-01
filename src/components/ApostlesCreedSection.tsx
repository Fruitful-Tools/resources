
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

const ApostlesCreedSection = () => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  const creedLines = t('apostlesCreed.lines', { returnObjects: true }) as string[];

  const handleCrossClick = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <section className="py-20 px-4 bg-linear-to-b from-white to-emerald-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-800 mb-10">
          {t('apostlesCreed.title')}
        </h2>
        <div className="flex flex-col items-center gap-8">
          {/* Christian Cross with Golden Glow */}
          <div className="shrink-0 transition-all duration-500 cursor-pointer relative" onClick={handleCrossClick}>
            {/* Golden glow background */}
            <div className="absolute inset-0 bg-yellow-300 rounded-full blur-lg opacity-30 animate-pulse scale-150"></div>
            
            {/* Cross container with hover effect */}
            <div className="relative w-24 h-24 hover:scale-110 transition-all duration-300 drop-shadow-lg">
              {/* Vertical beam */}
              <div className="absolute left-1/2 top-0 w-3 h-24 bg-emerald-600 transform -translate-x-1/2 rounded-sm"></div>
              {/* Horizontal beam */}
              <div className="absolute top-1/3 left-1/2 w-12 h-3 bg-emerald-600 transform -translate-x-1/2 -translate-y-1/2 rounded-sm"></div>
            </div>
          </div>
          
          {/* Bouncing Arrow with Label */}
          <div className="flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={handleCrossClick}>
            <ChevronDown 
              className={`w-6 h-6 text-emerald-600 transition-all duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
            <p className="text-sm text-emerald-600 font-medium">{t('clickToSeeOurFaith')}</p>
          </div>
          
          {/* Apostle's Creed Text */}
          <div className={`w-full transition-all duration-500 overflow-hidden ${
            isExpanded ? 'opacity-100 h-auto' : 'opacity-0 h-0'
          }`}>
            <div className="text-center max-w-4xl mx-auto">
              <div className="text-emerald-800 leading-relaxed space-y-4">
                {creedLines.map((line, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ease-out ${
                      isExpanded 
                        ? 'opacity-100 transform translate-y-0' 
                        : 'opacity-0 transform translate-y-8'
                    }`}
                    style={{
                      transitionDelay: isExpanded ? `${index * 150}ms` : '0ms'
                    }}
                  >
                    <p className="text-lg md:text-xl font-medium">
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApostlesCreedSection;
