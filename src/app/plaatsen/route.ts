import { plaatsOpties } from '@/lib/plaatsen';
export const dynamic = 'force-static';
export const GET = () => Response.json(plaatsOpties, { headers: { 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' } });
