import PageTemplate from '@/components/layout/PageTemplate';
import { getTranslations } from '@/i18n/server';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default async function KruidengeneeskundePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale).herbs;

  return (
    <PageTemplate title={t.title} subtitle={t.subtitle} imagePath={HERO_IMAGE}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{t.what}</h2>
          <p className="text-slate-600 mb-6">{t.whatDesc}</p>
          <h3 className="text-lg font-semibold text-slate-800 mb-3">{t.forWhat}</h3>
          <p className="text-slate-600 mb-6">{t.forWhatDesc}</p>
          <a
            href="https://shuxin.nl/afspraak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            {getTranslations(locale).home.makeAppointment} →
          </a>
        </div>
      </div>
    </PageTemplate>
  );
}
