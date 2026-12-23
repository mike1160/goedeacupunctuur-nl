import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
const manifest = (): MetadataRoute.Manifest => ({ name: SITE.naam, short_name: 'Acupunctuur', description: SITE.omschrijving, lang: 'nl', start_url: '/', display: 'browser', background_color: '#f3f7fc', theme_color: '#f3f7fc', icons: [{ src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }] });
export default manifest;
