import { translations, type Locale } from './translations';

export function getTranslations(locale: string) {
  const validLocale = translations[locale as Locale] || translations.nl;
  return validLocale;
}
