
import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-r from-emerald-900 to-green-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-4">{t('companyName')}</h3>
        <p className="text-lg mb-8">{t('footerDescription')}</p>
        <div className="border-t border-white/20 pt-8">
          <p className="text-sm opacity-80">
            {t('footerCopyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
