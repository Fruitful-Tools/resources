
import React from 'react';
import { useTranslation } from 'react-i18next';
import ToolCard from './ToolCard';

const ToolsSection = () => {
  const { t } = useTranslation();

  const tools = [
    {
      icon: '🚀',
      title: t('tools.chabod.title'),
      description: t('tools.chabod.description'),
      buttonText: t('tools.chabod.buttonText'),
      url: 'https://chabod.fruitful-tools.com/',
      colorScheme: 'purple' as const
    },
    {
      icon: '🙏',
      title: t('tools.prayer.title'),
      description: t('tools.prayer.description'),
      buttonText: t('tools.prayer.buttonText'),
      url: 'http://prayer.fruitful-tools.com/',
      colorScheme: 'blue' as const
    },
    {
      icon: '📖',
      title: t('tools.bibleReading.title'),
      description: t('tools.bibleReading.description'),
      buttonText: t('tools.bibleReading.buttonText'),
      url: 'https://2025-bible-reading.fruitful-tools.com/',
      colorScheme: 'orange' as const
    },
    {
      icon: '🔗',
      title: t('tools.linkAlchemy.title'),
      description: t('tools.linkAlchemy.description'),
      buttonText: t('tools.linkAlchemy.buttonText'),
      url: 'https://link-alchemy.fruitful-tools.com/',
      colorScheme: 'red' as const
    },
    {
      icon: '🌍',
      title: t('tools.simPrayer.title'),
      description: t('tools.simPrayer.description'),
      buttonText: t('tools.simPrayer.buttonText'),
      url: 'http://prayer.simtaiwan.org/',
      colorScheme: 'green' as const
    },
    {
      icon: '🎵',
      title: t('tools.hymns.title'),
      description: t('tools.hymns.description'),
      buttonText: t('tools.hymns.buttonText'),
      url: 'https://hymns.fruitful-tools.com/',
      colorScheme: 'teal' as const
    },
    {
      icon: '📜',
      title: t('tools.chronicle.title'),
      description: t('tools.chronicle.description'),
      buttonText: t('tools.chronicle.buttonText'),
      url: 'https://chronicle.fruitful-tools.com/',
      colorScheme: 'amber' as const
    },
    {
      icon: '📚',
      title: t('tools.bibleReading2026.title'),
      description: t('tools.bibleReading2026.description'),
      buttonText: t('tools.bibleReading2026.buttonText'),
      url: 'https://2026-bible-reading.fruitful-tools.com/',
      colorScheme: 'indigo' as const
    }
  ];

  return (
    <section id="tools-section" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('ourGarden')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('gardenDescription')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ToolCard {...tool} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
