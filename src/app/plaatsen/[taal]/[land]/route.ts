import { plaatsOpties } from '@/lib/plaatsen';
import { isLand, isTaal, LANDEN, TALEN } from '@/lib/talen';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => TALEN.flatMap((taal) => LANDEN.map((land) => ({ taal, land })));
export async function GET(_: Request, { params }: { params: Promise<{ taal: string; land: string }> }) {
  const { taal, land } = await params;
  if (!isTaal(taal) || !isLand(land)) return new Response(null, { status: 404 });
  return Response.json(plaatsOpties(land, taal), { headers: { 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' } });
}
