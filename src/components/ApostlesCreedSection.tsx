import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

const creedContentId = 'apostles-creed-content';

const ApostlesCreedSection = () => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);
  const creedLines = t('apostlesCreed.lines', { returnObjects: true }) as string[];

  const handleToggle = () => {
    setIsExpanded((expanded) => !expanded);
  };

  return (
    <section
      className="bg-linear-to-b from-white to-emerald-50 px-4 py-20"
      aria-labelledby="creed-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="creed-heading"
          className="mb-10 text-center text-3xl font-bold text-emerald-800 md:text-4xl"
        >
          {t('apostlesCreed.title')}
        </h2>
        <div className="flex flex-col items-center gap-8">
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isExpanded}
            aria-controls={creedContentId}
            className="flex cursor-pointer flex-col items-center gap-8 rounded-lg focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span
              className="relative block shrink-0 transition-all duration-500"
              aria-hidden="true"
            >
              <span className="absolute inset-0 scale-150 rounded-full bg-yellow-300 opacity-30 blur-lg animate-pulse"></span>
              <span className="relative block h-24 w-24 drop-shadow-lg transition-all duration-300 hover:scale-110">
                <span className="absolute top-0 left-1/2 h-24 w-3 -translate-x-1/2 rounded-sm bg-emerald-600"></span>
                <span className="absolute top-1/3 left-1/2 h-3 w-12 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-emerald-600"></span>
              </span>
            </span>

            <span className="flex animate-bounce flex-col items-center gap-2">
              <ChevronDown
                className={`h-6 w-6 text-emerald-700 transition-all duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-emerald-700">
                {t('clickToSeeOurFaith')}
              </span>
            </span>
          </button>

          <div
            id={creedContentId}
            aria-hidden={!isExpanded}
            className={`w-full overflow-hidden transition-all duration-500 ${
              isExpanded ? 'h-auto opacity-100' : 'h-0 opacity-0'
            }`}
          >
            <div className="mx-auto max-w-4xl text-center">
              <div className="space-y-4 leading-relaxed text-emerald-800">
                {creedLines.map((line, index) => (
                  <div
                    key={line}
                    className={`transform transition-all duration-700 ease-out ${
                      isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                    style={{
                      transitionDelay: isExpanded ? `${index * 150}ms` : '0ms',
                    }}
                  >
                    <p className="text-lg font-medium md:text-xl">{line}</p>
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
