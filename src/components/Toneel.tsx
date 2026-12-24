import Diepte from './Diepte';

/** Zaken met een eigen bewegende header. De foto's komen van de zaken zelf. */
const TONEEL: Record<string, { foto: string; maten: [number, number]; plek: string; bord?: string; ding: 'naald' | 'lippenstift' }> = {
  'shu-xin-haarlem': { foto: 'shuxin', maten: [1000, 2000], plek: '43% 40%', ding: 'naald' },
  'ren-ji-tang-den-bosch': { foto: 'renjitang', maten: [1000, 2000], plek: '50% 35%', bord: 'renjitang-voor-640', ding: 'naald' },
  'voque-beauty-boutique-boesingheliede': { foto: 'voque', maten: [800, 1140], plek: '50% 78%', bord: 'voque-voor-640', ding: 'lippenstift' },
};
export const heeftToneel = (slug: string) => slug in TONEEL;

const DING = {
  naald: (
    <svg className="toneel__ding toneel__ding--naald" viewBox="0 0 260 40">
      <path d="M0 20 158 18.6v2.8z" fill="#8fa1c4" /><path d="M150 17.6h16v4.8h-16z" fill="#4f5d83" />
      <rect x="164" y="13" width="88" height="14" rx="7" fill="#c93323" /><path d="M176 13v14M188 13v14M200 13v14M212 13v14M224 13v14M236 13v14" stroke="#fff" strokeOpacity=".45" strokeWidth="2.4" />
    </svg>
  ),
  lippenstift: (
    <svg className="toneel__ding toneel__ding--lip" viewBox="0 0 70 190">
      <path d="M21 82V30c0-9 28-26 28-26v78z" fill="#c93323" /><path d="M41 9v73h8V4z" fill="#8f1f13" fillOpacity=".5" />
      <rect x="16" y="78" width="38" height="36" fill="#dbe6f6" /><path d="M16 88h38M16 104h38" stroke="#7f95c9" strokeWidth="2" />
      <rect x="9" y="112" width="52" height="74" rx="4" fill="#1f3fa8" /><path d="M9 126h52M9 172h52" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M35 136c8 7 8 19 0 26-8-7-8-19 0-26Z" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
    </svg>
  ),
};

/** Golvenrand zoals op Delfts blauw: bogen van gelijke breedte, met een lijn erin. */
const boog = (n: number, b: number, h: number) => `M0 ${h}` + Array.from({ length: n }, () => `q${b / 2} ${-h * 1.7} ${b} 0`).join('');
function Golf({ laag, b, vul, lijn }: { laag: string; b: number; vul: string; lijn?: string }) {
  const n = Math.ceil(3000 / b);
  const h = b * 0.36;
  return (
    <svg className={`toneel__golf toneel__golf--${laag}`} viewBox={`0 0 3000 ${h + 90}`} preserveAspectRatio="xMidYMin slice">
      <path d={`${boog(n, b, h)}V${h + 90}H0Z`} fill={vul} />
      {lijn && [16, 32].map((d) => <path key={d} transform={`translate(0 ${d})`} d={boog(n, b, h)} fill="none" stroke={lijn} strokeWidth="2.5" />)}
    </svg>
  );
}

export default function Toneel({ slug, teken }: { slug: string; teken?: string }) {
  const t = TONEEL[slug];
  const bron = (w: number) => `/images/toneel/${t.foto}-${w}.webp`;
  return (
    <Diepte>
      {/* eslint-disable-next-line @next/next/no-img-element -- vaste maten, zo gebruiken we geen beeldbewerking op Vercel */}
      <img className="toneel__achter" src={bron(t.maten[1])} srcSet={t.maten.map((w) => `${bron(w)} ${w}w`).join(', ')} sizes="(max-width: 700px) 180vw, 100vw" alt="" fetchPriority="high" style={{ objectPosition: t.plek }} />
      <Golf laag="ver" b={210} vul="#1f3fa8" lijn="#7f9bdc" />
      <div className="toneel__bord">
        <div className={`toneel__schaal${(teken?.length ?? 0) > 2 ? ' toneel__schaal--drie' : ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- zie boven */}
          {t.bord ? <img src={`/images/toneel/${t.bord}.webp`} width={640} height={640} alt="" /> : <span lang="zh">{teken}</span>}
        </div>
        {DING[t.ding]}
      </div>
      <Golf laag="midden" b={280} vul="#8ea9e0" lijn="#dbe6f6" />
      <Golf laag="voor" b={360} vul="#f3f7fc" lijn="#b9cae8" />
    </Diepte>
  );
}
