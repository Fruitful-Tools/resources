import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { applyNotFoundMetadata } from '@/lib/documentMetadata';

const NotFound = () => {
  const { t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    console.error(`404 Error: User attempted to access non-existent route: ${location.pathname}`);
  }, [location.pathname]);

  useEffect(() => applyNotFoundMetadata(), []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-6">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">{t('notFoundHeading')}</h1>
        <p className="mb-4 text-xl text-gray-700">{t('notFoundMessage')}</p>
        <a href="/" className="text-blue-700 underline hover:text-blue-900">
          {t('backToHome')}
        </a>
      </div>
    </main>
  );
};

export default NotFound;
