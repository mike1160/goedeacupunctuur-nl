import type { ProvincieVorm, Punt } from '@/lib/kaart3d';

export const omtrek = (v: Pick<ProvincieVorm, 'ringen' | 'gaten'>) => [...v.ringen, ...(v.gaten ?? [])].map((r) => `M${r.map(([x, y]) => `${x},${-y}`).join('L')}Z`).join('');
export function kader(vormen: Pick<ProvincieVorm, 'ringen'>[], rand = 0.1) {
  const q = vormen.flatMap((v) => v.ringen.flat());
  const xs = q.map((p) => p[0]);
  const ys = q.map((p) => -p[1]);
  const [x, y] = [Math.min(...xs) - rand, Math.min(...ys) - rand];
  return { x, y, b: Math.max(...xs) + rand - x, h: Math.max(...ys) + rand - y };
}

/** Vlakke kaart: zichtbaar voordat (of als nooit) de 3D-kaart laadt. */
export function VlakkeKaart({ vormen, punten, label }: { vormen: ProvincieVorm[]; punten: Pick<Punt, 'slug' | 'x' | 'y' | 'prime' | 'beurt'>[]; label?: string }) {
  const k = kader(vormen);
  return (
    <svg viewBox={`${k.x} ${k.y} ${k.b} ${k.h}`} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <g fill="#e6eefb" stroke="#1f3fa8" strokeWidth=".025" fillRule="evenodd">{vormen.map((v) => <path key={v.slug} d={omtrek(v)} />)}</g>
      {punten.map((p) => <circle key={p.slug} cx={p.x} cy={-p.y} r={p.prime && !p.beurt ? 0.12 : 0.075} fill={p.prime && !p.beurt ? '#c93323' : '#142a78'} />)}
    </svg>
  );
}
