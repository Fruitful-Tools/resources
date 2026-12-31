import { useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TOOLS } from '@/content/tools';
import ToolCard from './ToolCard';

const ToolsSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.location.hash !== '#tools-section') return;
    const section = sectionRef.current;
    if (!section) return;
    section.scrollIntoView({ block: 'start' });
    section.focus({ preventScroll: true });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tools-section"
      tabIndex={-1}
      aria-labelledby="tools-heading"
      className="px-6 py-20 focus:outline-none"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 id="tools-heading" className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
            {t('ourGarden')}
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-700">{t('gardenDescription')}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {TOOLS.map((tool, index) => (
            <div
              key={tool.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ToolCard
                icon={tool.icon}
                title={t(`tools.${tool.id}.title`)}
                description={t(`tools.${tool.id}.description`)}
                buttonText={t(`tools.${tool.id}.buttonText`)}
                url={tool.url}
                colorScheme={tool.colorScheme}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
