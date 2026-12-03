import { useTranslation } from 'react-i18next';
import { applyDocumentLanguage } from '../utils/i18n';
import { trackEvent } from '../utils/analytics';

export type Language = 'ar' | 'en';

export function useLanguage() {
  const { i18n, t } = useTranslation();
  const currentLang: Language = i18n.language === 'en' ? 'en' : 'ar';
  const isRTL = currentLang === 'ar';

  const toggleLanguage = () => {
    const next: Language = currentLang === 'ar' ? 'en' : 'ar';
    applyDocumentLanguage(next);
    void i18n.changeLanguage(next);
    trackEvent('language_change', { language: next });
  };

  const setLanguage = (lang: Language) => {
    applyDocumentLanguage(lang);
    void i18n.changeLanguage(lang);
  };

  return {
    lang: currentLang,
    isRTL,
    toggleLanguage,
    setLanguage,
    t,
  };
}
