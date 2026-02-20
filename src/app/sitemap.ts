import { MetadataRoute } from 'next';
import { locales } from '@/i18n/translations';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://goedeacupunctuur.nl';

const routes: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: 'behandelingen', priority: 0.9 },
  { path: 'behandelingen/acupunctuur', priority: 0.8 },
  { path: 'behandelingen/tuina', priority: 0.8 },
  { path: 'behandelingen/cupping', priority: 0.8 },
  { path: 'behandelingen/kruidengeneeskunde', priority: 0.8 },
  { path: 'contact', priority: 0.8 },
  { path: 'afspraak', priority: 0.9 },
  { path: 'disclaimer', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const { path, priority } of routes) {
      const urlPath = path ? `${locale}/${path}` : locale;
      entries.push({
        url: `${baseUrl}/${urlPath}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority,
      });
    }
  }
  return entries;
}
