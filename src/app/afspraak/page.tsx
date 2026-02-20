import PageTemplate from '@/components/layout/PageTemplate';
import Link from 'next/link';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default function AfspraakPage() {
  return (
    <PageTemplate
      title="Maak een afspraak"
      subtitle="Plan uw behandeling bij Goede Acupunctuur"
      imagePath={HERO_IMAGE}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Afspraak maken</h2>
          <p className="text-slate-600 mb-6">
            U kunt een afspraak maken door ons te bellen of een e-mail te sturen. 
            Wij nemen zo snel mogelijk contact met u op.
          </p>
          <div className="space-y-4">
            <a
              href="tel:0639854976"
              className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white px-6 py-4 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              Bel 06 39 85 49 76
            </a>
            <a
              href="mailto:info@goedeacupunctuur.nl?subject=Afspraak aanvragen"
              className="flex items-center justify-center gap-2 w-full border-2 border-emerald-600 text-emerald-600 px-6 py-4 rounded-lg font-medium hover:bg-emerald-50 transition-colors"
            >
              E-mail voor afspraak
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            Of ga naar <Link href="https://shuxin.nl/afspraak" className="text-emerald-600 hover:underline">shuxin.nl/afspraak</Link> voor online boeken.
          </p>
        </div>
      </div>
    </PageTemplate>
  );
}
