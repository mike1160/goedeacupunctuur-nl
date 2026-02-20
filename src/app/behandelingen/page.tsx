import PageTemplate from '@/components/layout/PageTemplate';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default function BehandelingenPage() {
  return (
    <PageTemplate
      title="Behandelingen"
      subtitle="Acupunctuur, tuina, cupping en kruidengeneeskunde"
      imagePath={HERO_IMAGE}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Onze behandelingen</h2>
          <p className="text-slate-600 mb-6">
            Wij bieden diverse behandelingen vanuit de Traditionele Chinese Geneeskunde. 
            Elke behandeling wordt afgestemd op uw persoonlijke situatie en klachten.
          </p>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Acupunctuur</strong> – Behandeling met dunne naaldjes op energiepunten</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Tuina massage</strong> – Chinese therapeutische massage</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Cupping</strong> – Therapie met cups voor doorbloeding en ontspanning</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Kruidengeneeskunde</strong> – Chinese kruiden als aanvulling</span>
            </li>
          </ul>
        </div>
      </div>
    </PageTemplate>
  );
}
