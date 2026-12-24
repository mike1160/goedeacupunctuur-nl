import { ImageResponse } from 'next/og';
import { kader, omtrek } from '@/components/Kaartvorm';
import { KAARTEN } from '@/lib/kaarten';
import { isTaal, THUIS } from '@/lib/talen';
import { TEKST } from '@/teksten';

export const alt = 'Goede Acupunctuur';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Beeld({ params }: { params: Promise<{ taal: string }> }) {
  const { taal: t } = await params;
  const taal = isTaal(t) ? t : 'nl';
  const vormen = KAARTEN[THUIS[taal]];
  const k = kader(vormen, 0.15);
  const [x, y] = [k.x + k.b * 0.52, k.y + k.h * 0.55];
  const n = k.h / 10;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f3f7fc', color: '#0f1d4a', padding: 70, position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 600 }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -3, display: 'flex' }}>{TEKST[taal].home.h1}</div>
          <div style={{ fontSize: 36, marginTop: 34, color: '#4f5d83', display: 'flex' }}>{TEKST[taal].meta.ogRegel}</div>
          <div style={{ fontSize: 32, marginTop: 50, color: '#1f3fa8', display: 'flex' }}>goedeacupunctuur.nl</div>
        </div>
        <svg width="520" height="600" viewBox={`${k.x} ${k.y} ${k.b} ${k.h}`} style={{ position: 'absolute', right: 40, top: 15 }}>
          {vormen.map((v, i) => <path key={v.slug} d={omtrek(v)} fillRule="evenodd" fill={i % 5 === 2 ? '#1f3fa8' : '#dbe6f6'} stroke="#1f3fa8" strokeWidth="0.03" />)}
          <circle cx={x} cy={y} r={0.19 * n} fill="#c93323" />
          <path d={`M${x} ${y} L${x - 1.6 * n} ${y - 2.4 * n}`} stroke="#4f5d83" strokeWidth={0.08 * n} /><path d={`M${x - 1.6 * n} ${y - 2.4 * n} L${x - 2.5 * n} ${y - 3.75 * n}`} stroke="#d98a55" strokeWidth={0.2 * n} />
        </svg>
      </div>
    ),
    size,
  );
}
