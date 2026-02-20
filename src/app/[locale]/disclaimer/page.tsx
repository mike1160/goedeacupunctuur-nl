import PageTemplate from '@/components/layout/PageTemplate';
import { getTranslations } from '@/i18n/server';
import { IMAGES } from '@/lib/images';

export default async function DisclaimerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale).disclaimer;

  return (
    <PageTemplate title={t.title} subtitle={t.subtitle} imagePath={IMAGES.praktijk}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 prose prose-slate max-w-none">
          <div className="space-y-6 text-slate-600 text-sm">
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.medical}</h2>
              <p>{t.medicalText}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.accuracy}</h2>
              <p>{t.accuracyText}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.typos}</h2>
              <p>{t.typosText}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.links}</h2>
              <p>{t.linksText}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.liability}</h2>
              <p>{t.liabilityText}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-2">{t.contact}</h2>
              <p>{t.contactText}</p>
            </section>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
