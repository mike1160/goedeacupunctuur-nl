import Link from 'next/link';
import PageTemplate from '@/components/layout/PageTemplate';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default function Home() {
  return (
    <PageTemplate
      title="Goede Acupunctuur"
      subtitle="Acupunctuur en Traditionele Chinese Geneeskunde in Haarlem"
      imagePath={HERO_IMAGE}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Welkom</h2>
          <p className="text-slate-600 mb-6">
            Bij Goede Acupunctuur bieden we professionele acupunctuur en Traditionele Chinese Geneeskunde 
            in een rustige omgeving in het centrum van Haarlem. Behandeling voor pijn, stress, 
            vermoeidheid en diverse andere klachten.
          </p>
          <Link
            href="/afspraak"
            className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
          >
            Maak een afspraak
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-bold text-slate-800 mb-2">Behandelingen</h3>
            <p className="text-slate-600 text-sm">
              Acupunctuur, tuina massage, cupping en kruidengeneeskunde.
            </p>
            <Link href="/behandelingen" className="text-emerald-600 font-medium text-sm mt-2 inline-block hover:underline">
              Meer informatie →
            </Link>
          </div>
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-bold text-slate-800 mb-2">Contact</h3>
            <p className="text-slate-600 text-sm">
              Kampersingel 2a, Haarlem. Ma-vr 9:30-20:00
            </p>
            <Link href="/contact" className="text-emerald-600 font-medium text-sm mt-2 inline-block hover:underline">
              Neem contact op →
            </Link>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
