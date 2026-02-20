import { LocaleProvider } from '@/contexts/LocaleContext';
import LocaleHtml from '@/components/LocaleHtml';
import CookieBanner from '@/components/CookieBanner';
import { locales, type Locale } from '@/i18n/translations';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <LocaleProvider locale={locale as Locale}>
      <LocaleHtml />
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        {children}
      </div>
      <CookieBanner />
    </LocaleProvider>
  );
}
