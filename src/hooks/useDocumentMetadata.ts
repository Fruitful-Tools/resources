import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { SiteLanguage } from '@/content/site';
import { applySiteMetadata } from '@/lib/documentMetadata';

export function useDocumentMetadata(): void {
  const { i18n } = useTranslation();
  const language: SiteLanguage = i18n.language === 'en' ? 'en' : 'zh-TW';

  useEffect(() => {
    applySiteMetadata(language);
  }, [language]);
}
