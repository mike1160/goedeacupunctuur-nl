'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { locales, localeNames, type Locale } from '@/i18n/translations';
import { usePathname, useRouter } from 'next/navigation';

export default function LanguageSelector({ variant = 'dropdown', theme = 'dark' }: { variant?: 'dropdown' | 'list'; theme?: 'dark' | 'light' }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: Locale) => {
    const segments = pathname.split('/').filter(Boolean);
    const currentLocale = segments[0];
    const isLocaleInPath = locales.includes(currentLocale as Locale);

    let newPath: string;
    if (isLocaleInPath) {
      segments[0] = newLocale;
      newPath = '/' + segments.join('/');
    } else {
      newPath = `/${newLocale}${pathname}`;
    }

    if (typeof window !== 'undefined' && localStorage.getItem('cookie-consent') === 'accepted') {
      document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`;
    }
    router.push(newPath);
  };

  if (variant === 'list') {
    return (
      <div className="flex flex-wrap gap-2">
        {locales.map((l) => (
          <button
            key={l}
            onClick={() => switchLocale(l)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              l === locale ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {localeNames[l]}
          </button>
        ))}
      </div>
    );
  }

  const buttonClass = theme === 'light'
    ? 'text-slate-700 hover:text-emerald-600'
    : 'text-white/90 hover:text-white';

  return (
    <div className="relative group">
      <button
        className={`flex items-center gap-1 px-2 py-1 text-sm font-medium ${buttonClass}`}
        aria-label="Taal kiezen"
      >
        <span>{localeNames[locale]}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="absolute right-0 top-full mt-1 py-2 bg-white rounded-xl shadow-lg border border-slate-200 min-w-[140px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
        {locales.map((l) => (
          <button
            key={l}
            onClick={() => switchLocale(l)}
            className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 ${
              l === locale ? 'text-emerald-600 font-medium' : 'text-slate-700'
            }`}
          >
            {localeNames[l]}
          </button>
        ))}
      </div>
    </div>
  );
}
