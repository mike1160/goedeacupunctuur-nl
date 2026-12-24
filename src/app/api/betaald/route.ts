import { revalidatePath, revalidateTag } from 'next/cache';
import { verwerkBetaling } from '@/lib/betalen';

export const dynamic = 'force-dynamic';
/** allesis.nl meldt hier dat een betaling is veranderd; wij halen de status zelf op. */
export async function POST(req: Request) {
  try {
    const { id } = (await req.json()) as { id?: string };
    const { uitslag, zaak } = await verwerkBetaling(String(id ?? ''));
    if (uitslag === 'nieuw') { revalidateTag('praktijken', { expire: 0 }); revalidatePath('/', 'layout'); }
    return Response.json({ uitslag, zaak }, { status: uitslag === 'open' ? 409 : uitslag === 'onbekend' ? 404 : 200 });
  } catch (e) {
    console.error('Betaling verwerken mislukt', e);
    return Response.json({ uitslag: 'fout' }, { status: 500 });
  }
}
