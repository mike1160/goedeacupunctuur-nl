import PageTemplate from '@/components/layout/PageTemplate';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { getTranslations } from '@/i18n/server';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslations(locale).contact;

  return (
    <PageTemplate title={t.title} subtitle={t.subtitle} imagePath={HERO_IMAGE}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">{t.address}</h2>
          <div className="space-y-4 text-slate-600">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800">Goede Acupunctuur</p>
                <p>Kampersingel 2a</p>
                <p>2012 DK Haarlem</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <a href="tel:0639854976" className="hover:text-emerald-600">
                06 39 85 49 76
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <a href="mailto:info@goedeacupunctuur.nl" className="hover:text-emerald-600">
                info@goedeacupunctuur.nl
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <p>{t.openingHours}</p>
            </div>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}
