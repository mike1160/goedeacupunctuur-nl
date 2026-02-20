import Link from 'next/link';
import PageTemplate from '@/components/layout/PageTemplate';
import { getTranslations } from '@/i18n/server';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

const treatmentKeys = ['acupuncture', 'tuina', 'cupping', 'herbs'] as const;

export default async function BehandelingenPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale).treatments;

  const behandelingen = treatmentKeys.map((key) => ({
    href: `/${locale}/behandelingen/${key === 'acupuncture' ? 'acupunctuur' : key === 'herbs' ? 'kruidengeneeskunde' : key}`,
    title: t[`${key}` as keyof typeof t] as string,
    desc: t[`${key}Desc` as keyof typeof t] as string,
  }));

  return (
    <PageTemplate title={t.title} subtitle={t.subtitle} imagePath={HERO_IMAGE}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{t.ourTreatments}</h2>
          <p className="text-slate-600 mb-6">{t.intro}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {behandelingen.map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="block p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border-2 border-transparent hover:border-emerald-200 transition-all group"
              >
                <h3 className="font-bold text-slate-800 group-hover:text-emerald-700 mb-1">{b.title}</h3>
                <p className="text-slate-600 text-sm">{b.desc}</p>
                <span className="text-emerald-600 text-sm font-medium mt-2 inline-block group-hover:underline">
                  {getTranslations(locale).home.moreInfo}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
