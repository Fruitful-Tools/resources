import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-linear-to-r from-emerald-900 to-green-800 py-12 text-white">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mb-4 text-2xl font-bold">{t('companyName')}</p>
        <p className="mb-8 text-lg">{t('footerDescription')}</p>
        <div className="border-t border-white/20 pt-8">
          <p className="text-sm opacity-90">{t('footerCopyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
