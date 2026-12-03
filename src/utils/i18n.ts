import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from '../locales/ar.json';
import en from '../locales/en.json';

const STORAGE_KEY = 'mm_lang';

const META_DESCRIPTIONS: Record<'ar' | 'en', string> = {
  ar: 'محمود ماضي (Mahmoud Madi) — مطور تطبيقات ويب متكاملة Full Stack Developer، خريج الجامعة الإسلامية بغزة، متخصص في React وTypeScript وLaravel وNode.js.',
  en: 'Mahmoud Madi — Full Stack Developer and IT graduate from the Islamic University of Gaza, building modern web applications with React, TypeScript, Laravel, and Node.js.',
};

const getInitialLanguage = (): 'ar' | 'en' => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ar';
};

export const applyDocumentLanguage = (lang: 'ar' | 'en') => {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', META_DESCRIPTIONS[lang]);
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
};

const initialLang = getInitialLanguage();
applyDocumentLanguage(initialLang);

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
