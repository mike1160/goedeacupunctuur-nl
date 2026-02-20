'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/i18n/translations';

export default function Footer() {
  const locale = useLocale();
  const t = translations[locale] || translations.nl;

  return (
    <footer className="bg-slate-800 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.name}</h3>
            <p className="text-slate-300 text-sm">{t.footer.desc}</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.contact}</h3>
            <p className="text-slate-300 text-sm">Kampersingel 2a</p>
            <p className="text-slate-300 text-sm">2012 DK Haarlem</p>
            <p className="text-slate-300 text-sm mt-2">
              <a href="tel:0639854976" className="hover:text-white">06 39 85 49 76</a>
            </p>
            <p className="text-slate-300 text-sm">
              <a href="mailto:info@goedeacupunctuur.nl" className="hover:text-white">
                info@goedeacupunctuur.nl
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.links}</h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://shuxin.nl/afspraak"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white text-sm"
              >
                {t.footer.makeAppointment}
              </a>
              <Link href={`/${locale}/contact`} className="text-slate-300 hover:text-white text-sm">
                {t.footer.contact}
              </Link>
              <Link href={`/${locale}/disclaimer`} className="text-slate-300 hover:text-white text-sm">
                {t.footer.disclaimer}
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400 text-sm space-y-2">
          <p>© {new Date().getFullYear()} Goede Acupunctuur. {t.footer.rights}</p>
          <p>
            <a href="#cookie-settings" className="hover:text-white transition-colors">
              {t.footer.cookieSettings}
            </a>
          </p>
          <p>
            {t.footer.webdesign}{' '}
            <a href="https://allesis.nl" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              allesis.nl
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
