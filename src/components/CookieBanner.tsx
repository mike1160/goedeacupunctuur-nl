'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';

const CONSENT_KEY = 'cookie-consent';

const messages: Record<string, { text: string; accept: string; decline: string; more: string }> = {
  nl: {
    text: 'Wij gebruiken een cookie om uw taalvoorkeur te onthouden. Dit helpt u de site in uw gekozen taal te bekijken. Geen tracking of advertenties.',
    accept: 'Accepteren',
    decline: 'Alleen noodzakelijk',
    more: 'Meer informatie',
  },
  en: {
    text: 'We use a cookie to remember your language preference. This helps you view the site in your chosen language. No tracking or advertising.',
    accept: 'Accept',
    decline: 'Essential only',
    more: 'More information',
  },
  es: {
    text: 'Usamos una cookie para recordar su preferencia de idioma. Sin seguimiento ni publicidad.',
    accept: 'Aceptar',
    decline: 'Solo esenciales',
    more: 'Más información',
  },
  tr: {
    text: 'Dil tercihinizi hatırlamak için bir çerez kullanıyoruz. Takip veya reklam yok.',
    accept: 'Kabul',
    decline: 'Sadece gerekli',
    more: 'Daha fazla bilgi',
  },
  ar: {
    text: 'نستخدم ملف تعريف ارتباط لتذكر تفضيل لغتك. لا تتبع أو إعلانات.',
    accept: 'قبول',
    decline: 'الأساسية فقط',
    more: 'المزيد من المعلومات',
  },
};

export default function CookieBanner() {
  const locale = useLocale();
  const t = messages[locale] || messages.nl;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const consent = localStorage.getItem(CONSENT_KEY);
      const hash = typeof window !== 'undefined' ? window.location.hash : '';
      if (!consent || hash === '#cookie-settings') setShow(true);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setShow(false);
    if (typeof window !== 'undefined' && window.location.hash === '#cookie-settings') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    document.cookie = 'NEXT_LOCALE=;path=/;max-age=0';
    setShow(false);
    if (typeof window !== 'undefined' && window.location.hash === '#cookie-settings') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 bg-slate-800 text-white shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm">
            {t.text}{' '}
            <Link href={`/${locale}/contact`} className="underline hover:text-emerald-300">
              {t.more}
            </Link>
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={handleDecline}
            className="px-4 py-2 text-sm font-medium border border-white/30 rounded-xl hover:bg-white/10 transition-colors"
          >
            {t.decline}
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 text-sm font-medium bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-colors"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
