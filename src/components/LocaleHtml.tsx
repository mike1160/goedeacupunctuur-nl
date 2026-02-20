'use client';

import { useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';

const localeToLang: Record<string, string> = {
  nl: 'nl',
  en: 'en',
  es: 'es',
  tr: 'tr',
  ar: 'ar',
};

export default function LocaleHtml() {
  const locale = useLocale();
  const lang = localeToLang[locale] || 'nl';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale, lang]);

  return null;
}
