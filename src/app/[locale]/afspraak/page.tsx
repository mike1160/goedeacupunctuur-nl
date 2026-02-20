import PageTemplate from '@/components/layout/PageTemplate';
import { getTranslations } from '@/i18n/server';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default async function AfspraakPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale).appointment;

  return (
    <PageTemplate title={t.title} subtitle={t.subtitle} imagePath={HERO_IMAGE}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{t.heading}</h2>
          <p className="text-slate-600 mb-6">{t.intro}</p>
          <div className="space-y-4">
            <a
              href="https://shuxin.nl/afspraak"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
            >
              {t.online}
            </a>
            <a
              href="tel:0639854976"
              className="flex items-center justify-center gap-2 w-full border-2 border-slate-300 text-slate-700 px-6 py-4 rounded-xl font-medium hover:bg-slate-50 transition-colors"
            >
              {t.call}
            </a>
            <a
              href="mailto:info@goedeacupunctuur.nl?subject=Afspraak aanvragen"
              className="flex items-center justify-center gap-2 w-full border-2 border-slate-300 text-slate-700 px-6 py-4 rounded-xl font-medium hover:bg-slate-50 transition-colors"
            >
              {t.email}
            </a>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
