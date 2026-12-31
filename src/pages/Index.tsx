import { useTranslation } from 'react-i18next';
import ApostlesCreedSection from '@/components/ApostlesCreedSection';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ToolsSection from '@/components/ToolsSection';
import { useDocumentMetadata } from '@/hooks/useDocumentMetadata';

const Index = () => {
  const { t } = useTranslation();
  useDocumentMetadata();

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-green-50 via-white to-green-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {t('skipToMainContent')}
      </a>
      <LanguageSwitcher />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <ToolsSection />
        <ApostlesCreedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
