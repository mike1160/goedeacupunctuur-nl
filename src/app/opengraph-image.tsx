import { ImageResponse } from 'next/og';
import kaart from '@/data/kaart.json';

export const alt = 'Goede Acupunctuur, vind een acupuncturist in heel Nederland';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Beeld() {
  const d = (r: number[][][]) => r.map((k) => `M${k.map(([x, y]) => `${x},${-y}`).join('L')}Z`).join('');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f3f7fc', color: '#0f1d4a', padding: 70, position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 620 }}>
          <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -3, display: 'flex' }}>Raak het juiste punt.</div>
          <div style={{ fontSize: 36, marginTop: 34, color: '#4f5d83', display: 'flex' }}>Vind een acupuncturist in heel Nederland</div>
          <div style={{ fontSize: 32, marginTop: 50, color: '#1f3fa8', display: 'flex' }}>goedeacupunctuur.nl</div>
        </div>
        <svg width="520" height="600" viewBox="-4.4 -5.2 8.9 10.4" style={{ position: 'absolute', right: 40, top: 15 }}>
          {kaart.map((k) => <path key={k.slug} d={d(k.ringen)} fill={k.slug === 'noord-holland' || k.slug === 'noord-brabant' ? '#1f3fa8' : '#dbe6f6'} stroke="#1f3fa8" strokeWidth="0.03" />)}
          <circle cx="-1.404" cy="-0.825" r="0.17" fill="#c93323" /><circle cx="0.01" cy="1.562" r="0.17" fill="#c93323" />
          <path d="M-1.404 -0.825 L-3 -3.2" stroke="#4f5d83" strokeWidth="0.07" /><path d="M-3 -3.2 L-3.9 -4.55" stroke="#d98a55" strokeWidth="0.19" />
        </svg>
      </div>
    ),
    size,
  );
}
