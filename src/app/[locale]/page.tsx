import Link from 'next/link';
import PageTemplate from '@/components/layout/PageTemplate';
import { getTranslations } from '@/i18n/server';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale);

  return (
    <PageTemplate
      title={t.home.title}
      subtitle={t.home.subtitle}
      imagePath={HERO_IMAGE}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{t.home.welcome}</h2>
          <p className="text-slate-600 mb-6">{t.home.intro}</p>
          <a
            href="https://shuxin.nl/afspraak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            {t.home.makeAppointment}
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-2xl p-6">
            <h3 className="font-bold text-slate-800 mb-2">{t.home.treatments}</h3>
            <p className="text-slate-600 text-sm">{t.home.treatmentsDesc}</p>
            <Link href={`/${locale}/behandelingen`} className="text-emerald-600 font-medium text-sm mt-2 inline-block hover:underline">
              {t.home.moreInfo}
            </Link>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6">
            <h3 className="font-bold text-slate-800 mb-2">{t.home.contact}</h3>
            <p className="text-slate-600 text-sm">{t.home.contactDesc}</p>
            <Link href={`/${locale}/contact`} className="text-emerald-600 font-medium text-sm mt-2 inline-block hover:underline">
              {t.home.contactUs}
            </Link>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
