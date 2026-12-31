import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const isChinese = i18n.language !== 'en';

  const toggleLanguage = () => {
    void i18n.changeLanguage(isChinese ? 'en' : 'zh-TW');
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t('switchLanguage')}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span className="text-sm font-medium" lang={isChinese ? 'en' : 'zh-TW'}>
        {isChinese ? 'EN' : '中文'}
      </span>
    </button>
  );
};

export default LanguageSwitcher;
