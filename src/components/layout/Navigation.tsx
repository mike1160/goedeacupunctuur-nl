'use client';

import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/i18n/translations';
import LanguageSelector from './LanguageSelector';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = translations[locale] || translations.nl;

  const navLinks = [
    { href: `/${locale}`, path: `/${locale}`, label: t.nav.home, external: false },
    { href: `/${locale}/behandelingen`, path: '/behandelingen', label: t.nav.treatments, external: false },
    { href: 'https://shuxin.nl/afspraak', path: '', label: t.nav.appointment, external: true },
    { href: `/${locale}/contact`, path: '/contact', label: t.nav.contact, external: false },
  ];

  const isActive = (link: (typeof navLinks)[0]) => {
    if (link.external) return false;
    if (link.path === `/${locale}`) return pathname === `/${locale}` || pathname === `/${locale}/`;
    return pathname.startsWith(`/${locale}${link.path}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full shadow-lg">
      <div className="relative z-30 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-white/10 px-4 py-1">
            <div className="flex items-center justify-end gap-4 text-sm flex-wrap">
              <a href="tel:0639854976" className="flex items-center gap-2 hover:text-slate-200">
                <Phone className="w-4 h-4" />
                <span>06 39 85 49 76</span>
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Kampersingel 2a, Haarlem
              </span>
              <a href="mailto:info@goedeacupunctuur.nl" className="flex items-center gap-2 hover:text-slate-200">
                <Mail className="w-4 h-4" />
                info@goedeacupunctuur.nl
              </a>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Ma-Vr: 9:30-20:00
              </span>
            </div>
          </div>
        </div>
      </div>

      <nav className="relative z-20 bg-white/90 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href={`/${locale}`} className="text-xl font-bold text-slate-800">
              Goede Acupunctuur
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <LanguageSelector theme="light" />
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium transition-colors text-slate-700 hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-medium transition-colors ${
                      isActive(link) ? 'text-emerald-600' : 'text-slate-700 hover:text-emerald-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            <button
              className="md:hidden p-2 text-slate-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 py-4 px-4">
            <div className="mb-4 pb-4 border-b border-slate-200">
              <p className="text-xs text-slate-500 mb-2">Taal / Language</p>
              <LanguageSelector variant="list" />
            </div>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className="py-2 font-medium text-slate-700"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`py-2 font-medium ${isActive(link) ? 'text-emerald-600' : 'text-slate-700'}`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
