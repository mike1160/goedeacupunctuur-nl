import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { TEKST } from '@/teksten';
const manifest = (): MetadataRoute.Manifest => ({ name: SITE.naam, short_name: 'Acupunctuur', description: TEKST.nl.meta.omschrijving, lang: 'nl', start_url: '/', display: 'browser', background_color: '#f3f7fc', theme_color: '#f3f7fc', icons: [{ src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }] });
export default manifest;
