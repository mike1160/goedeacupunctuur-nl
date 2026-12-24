import { unstable_cache } from 'next/cache';
import { heeftDb, sql } from '@/lib/db';
import { mailOpen } from '@/lib/meldingen';
import { opslagOk } from '@/lib/rem';

export const dynamic = 'force-dynamic';
/* De cache zorgt dat dit hooguit eens per 20 uur echt draait, ook als iemand het adres vaker opent. */
const draai = unstable_cache(async () => {
  await sql("delete from pogingen where gemaakt < now() - interval '1 day'");
  await sql("delete from meldingen where gemaakt < now() - interval '60 days' and (soort <> 'afmelding' or besluit is not null)");
  await sql("update praktijken set ip_hash = null where ip_hash is not null and gemaakt < now() - interval '7 days'");
  await opslagOk();
  await mailOpen();
  return new Date().toISOString();
}, ['dagelijks'], { revalidate: 72000 });

export async function GET() {
  if (!heeftDb()) return Response.json({ ok: false });
  try {
    await draai();
    return Response.json({ ok: true });
  } catch (e) {
    console.error('Dagelijkse controle mislukt', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
