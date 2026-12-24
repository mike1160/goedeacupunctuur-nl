import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Rubriek } from './site';
import type { Land } from './talen';

export type Punt = { slug: string; naam: string; plaats: string; provincie: string; land: Land; x: number; y: number; prime: boolean; beurt?: boolean };
/** Alleen vaste en betaalde prime krijgt een grote rode stip; met de gratis plekken erbij zou bijna alles rood zijn. */
export const groot = (p: { prime: boolean; beurt?: boolean }) => p.prime && !p.beurt;
export type ProvincieVorm = { naam: string; slug: string; ringen: number[][][]; gaten?: number[][][] };
export type Scherm = { x: number; y: number; links: boolean };
type Opties = {
  canvas: HTMLCanvasElement; land: Land; pijl: Rubriek; punten: Punt[]; provincies: ProvincieVorm[]; stil: boolean;
  bijRaak: (p: Punt | null) => void; bijPlek: (s: Scherm) => void; bijZweef: (provincie: string | null) => void; /** een provincie of een punt erin is aangetikt */ bijProvincie: (slug: string) => void;
  /** aandeel van de breedte dat de kaart naar rechts schuift */
  schuif: () => number;
  /** telefoon: kleinere naald die in beeld blijft, en een camera die meebeweegt */
  smal: () => boolean;
};

const DIK = 0.34;
const KOBALT = new THREE.Color('#1f3fa8');
const ZEGEL = new THREE.Color('#d23a2a');

const INKT_KOP = `
uniform vec2 uHart; uniform float uStraal; uniform float uKracht; uniform vec3 uInkt; uniform float uZweef;
varying vec2 vVlak; varying float vBoven;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float ruis(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;

/** Elk land heeft zijn eigen motief in de inkt: golven, kant en porseleinruiten. */
const MOTIEF: Record<Land, string> = {
  nl: `
float golf(vec2 p){
  float rij=floor(p.y/.5);
  for(int i=-2;i<=0;i++){
    float r=rij+float(i); float dx=mod(p.x+mod(r,2.)+1.,2.)-1.; float d=length(vec2(dx,p.y-r*.5));
    if(d<=1.){ float b=abs(fract(d*3.2)-.5); return smoothstep(.40,.48,b); }
  }
  return 0.;
}`,
  be: `
float golf(vec2 p){
  vec2 q=fract(p*.62)-.5; float r=length(q); float a=atan(q.y,q.x);
  float bloem=1.-smoothstep(.018,.04,abs(r-.3-.06*cos(a*8.)));
  float hart=1.-smoothstep(.018,.04,abs(r-.13-.03*cos(a*6.)));
  float straal=(1.-smoothstep(.05,.14,abs(sin(a*4.))))*step(.16,r)*step(r,.27);
  float stip=1.-smoothstep(.05,.075,length(abs(q)-.5));
  float net=1.-smoothstep(.012,.03,min(.5-abs(q.x),.5-abs(q.y)));
  return max(max(bloem,hart),max(max(straal,stip),net*.7));
}`,
  de: `
float golf(vec2 p){
  vec2 q=mat2(.7071,-.7071,.7071,.7071)*p*.85; vec2 c=fract(q)-.5; float r=length(c); float a=atan(c.y,c.x);
  float ruit=1.-smoothstep(.02,.05,.5-max(abs(c.x),abs(c.y)));
  float blad=1.-smoothstep(.0,.03,r-.27*abs(cos(a*2.)));
  float hart=1.-smoothstep(.05,.07,r);
  return max(ruit,max(blad*.85,hart)*step(.04,r));
}`,
};

export function maakKaart(o: Opties) {
  const { canvas, punten, provincies, stil } = o;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  const zon = new THREE.DirectionalLight('#ffffff', 2.0);
  zon.position.set(-5, 9, 3.5);
  zon.castShadow = true;
  zon.shadow.mapSize.set(2048, 2048);
  Object.assign(zon.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 24 });
  zon.shadow.radius = 5;
  zon.shadow.bias = -0.0006;
  scene.add(zon);

  const land = new THREE.Group();
  scene.add(land);
  const alleX = provincies.flatMap((p) => p.ringen.flat().map((q) => q[0]));
  const alleY = provincies.flatMap((p) => p.ringen.flat().map((q) => q[1]));
  const [x0, x1, y0, y1] = [Math.min(...alleX), Math.max(...alleX), Math.min(...alleY), Math.max(...alleY)];
  const opkomst: { groep: THREE.Group; na: number }[] = [];
  const grond = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: '#142a78', opacity: 0.17 }));
  grond.rotation.x = -Math.PI / 2;
  grond.position.y = -0.22;
  grond.receiveShadow = true;
  scene.add(grond);

  /* provincies als geglazuurd porselein, met een eigen inktvlek per provincie */
  type Inkt = { uHart: { value: THREE.Vector2 }; uStraal: { value: number }; uKracht: { value: number }; uInkt: { value: THREE.Color }; uZweef: { value: number } };
  const inkt = new Map<string, Inkt>();
  const vlakken: THREE.Mesh[] = [];
  const randMat = new THREE.LineBasicMaterial({ color: KOBALT, transparent: true, opacity: 0.75 });
  provincies.forEach((pr, i) => {
    const u: Inkt = { uHart: { value: new THREE.Vector2() }, uStraal: { value: 0 }, uKracht: { value: 0 }, uInkt: { value: KOBALT }, uZweef: { value: 0 } };
    inkt.set(pr.slug, u);
    const mat = new THREE.MeshPhysicalMaterial({
      color: ['#ffffff', '#d3e1f8', '#eaf1fd', '#c3d5f3'][i % 4], roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12,
    });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vVlak; varying float vBoven;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvVlak=position.xy; vBoven=smoothstep(${(DIK * 0.7).toFixed(3)},${DIK.toFixed(3)},position.z);`);
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\n${INKT_KOP}${MOTIEF[o.land]}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float af=distance(vVlak,uHart); float rafel=(ruis(vVlak*3.2)-.5)*.7+(ruis(vVlak*11.)-.5)*.22;
          float in1=(1.-smoothstep(uStraal-.16,uStraal+.05,af+rafel*min(uStraal,1.)))*uKracht;
          float motief=golf(vVlak*3.1)*.42*vBoven;
          vec3 verf=mix(uInkt*(.78+.35*ruis(vVlak*1.7)),vec3(.86,.91,1.),motief);
          diffuseColor.rgb=mix(diffuseColor.rgb,uInkt*1.3+.22,uZweef*.28);
          diffuseColor.rgb=mix(diffuseColor.rgb,verf,in1);`);
    };
    const groep = new THREE.Group();
    land.add(groep);
    opkomst.push({ groep, na: ((pr.ringen[0].reduce((t, q) => t + q[0], 0) / pr.ringen[0].length - x0) / (x1 - x0)) * 0.75 });
    pr.ringen.forEach((ring, ri) => {
      const vorm = new THREE.Shape(ring.map(([x, y]) => new THREE.Vector2(x, y)));
      if (!ri) vorm.holes.push(...(pr.gaten ?? []).map((g) => new THREE.Path(g.map(([x, y]) => new THREE.Vector2(x, y)))));
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(vorm, { depth: DIK, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.03, bevelOffset: -0.03, bevelSegments: 3 }), mat);
      m.rotation.x = -Math.PI / 2;
      m.castShadow = m.receiveShadow = true;
      m.userData.provincie = pr.slug;
      groep.add(m);
      vlakken.push(m);
      const lijn = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring.map(([x, y]) => new THREE.Vector3(x, DIK + 0.036, -y))), randMat);
      groep.add(lijn);
    });
  });
  const TOP = DIK + 0.035;

  /* meridianen: drie vloeiende lijnen door het land, zoals op een acupunctuurkaart */
  const opX = [...punten].sort((a, b) => a.x - b.x);
  const derde = Math.ceil(opX.length / 3);
  const pulsen: { bol: THREE.Mesh; baan: THREE.CatmullRomCurve3; fase: number }[] = [];
  const buizen: THREE.Mesh[] = [];
  const lijnMat = new THREE.MeshBasicMaterial({ color: KOBALT, transparent: true, opacity: 0.42 });
  const pulsMat = new THREE.MeshBasicMaterial({ color: ZEGEL });
  for (let k = 0; k < 3; k++) {
    const uniek = new Map(opX.slice(k * derde, (k + 1) * derde).map((p) => [`${p.x}|${p.y}`, p]));
    const rij = [...uniek.values()].sort((a, b) => b.y - a.y).map((p) => new THREE.Vector3(p.x, TOP + 0.015, -p.y));
    if (rij.length < 2) continue;
    const baan = new THREE.CatmullRomCurve3(rij, false, 'centripetal');
    const buis = new THREE.Mesh(new THREE.TubeGeometry(baan, 160, 0.011, 5), lijnMat);
    land.add(buis);
    buizen.push(buis);
    const bol = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), pulsMat);
    land.add(bol);
    pulsen.push({ bol, baan, fase: k * 0.33 });
  }

  /* punten */
  const bord = new THREE.CylinderGeometry(0.1, 0.1, 0.02, 24);
  const kern = new THREE.SphereGeometry(0.056, 16, 12);
  const wit = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4 });
  const donker = new THREE.MeshStandardMaterial({ color: '#142a78', roughness: 0.35 });
  const rood = new THREE.MeshStandardMaterial({ color: ZEGEL, roughness: 0.35 });
  const gezien = new Map<string, number>();
  const plek = new Map<string, THREE.Vector3>();
  const raakbaar: THREE.Mesh[] = [];
  const knoppen: { knop: THREE.Group; na: number }[] = [];
  const raakMat = new THREE.MeshBasicMaterial({ visible: false });
  punten.forEach((p) => {
    /* meerdere praktijken in dezelfde plaats: in een kringetje eromheen */
    const sleutel = `${p.x}|${p.y}`;
    const n = gezien.get(sleutel) ?? 0;
    gezien.set(sleutel, n + 1);
    const hoek = n * 2.4;
    const r = n ? 0.12 + 0.07 * Math.sqrt(n) : 0;
    const v = new THREE.Vector3(p.x + Math.cos(hoek) * r, TOP, -p.y + Math.sin(hoek) * r);
    plek.set(p.slug, v);
    const s = groot(p) ? 1.5 : 1;
    const b = new THREE.Mesh(bord, wit);
    b.position.copy(v).setY(TOP + 0.01);
    b.scale.set(s, 1, s);
    const kn = new THREE.Mesh(kern, groot(p) ? rood : donker);
    kn.position.copy(v).setY(TOP + 0.025);
    kn.scale.setScalar(s);
    kn.castShadow = true;
    const raak = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), raakMat);
    raak.position.copy(v);
    raak.userData.punt = p;
    raakbaar.push(raak);
    const knop = new THREE.Group();
    knop.position.copy(v);
    b.position.sub(v);
    kn.position.sub(v);
    knop.add(b, kn);
    knoppen.push({ knop, na: 0.95 + ((p.x - x0) / (x1 - x0)) * 0.6 });
    land.add(knop, raak);
  });

  /* de pijl: standaard een naald met stalen schacht, koperen wikkeling; elke rubriek heeft een eigen vorm */
  const { pijl } = o;
  const naald = new THREE.Group();
  const staal = new THREE.MeshStandardMaterial({ color: '#dfe6ef', metalness: 1, roughness: 0.18 });
  const koper = new THREE.MeshStandardMaterial({ color: '#d98a55', metalness: 1, roughness: 0.28 });
  const deel = (g: THREE.BufferGeometry, m: THREE.Material, y: number) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.y = y;
    mesh.castShadow = true;
    naald.add(mesh);
    return mesh;
  };
  const mat = (color: string, metalness = 0, roughness = 0.35) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const cil = (boven: number, onder: number, van: number, tot: number, m: THREE.Material) => deel(new THREE.CylinderGeometry(boven, onder, tot - van, 28), m, (van + tot) / 2);
  const winding = (straal: number, van: number, tot: number, slagen: number, begin: number) => {
    const punten = Array.from({ length: slagen * 24 + 1 }, (_, i) => { const a = begin + (i / 24) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * straal, van + ((tot - van) * i) / (slagen * 24), Math.sin(a) * straal); });
    return new THREE.CatmullRomCurve3(punten);
  };
  if (pijl === 'schoonheid') {
    const stift = deel(new THREE.CylinderGeometry(0.17, 0.17, 0.75, 28), mat('#c93323', 0, 0.3), 0.5);
    const pos = stift.geometry.getAttribute('position');
    for (let i = 0; i < pos.count; i++) if (pos.getY(i) < 0) pos.setY(i, pos.getY(i) - 0.12 + pos.getX(i) * 0.75);
    stift.geometry.computeVertexNormals();
    stift.position.x = 0.17;
    const huls = new THREE.Group();
    const los = naald.children.length;
    cil(0.21, 0.21, 0.85, 1.35, koper);
    cil(0.26, 0.26, 1.35, 1.45, staal);
    cil(0.26, 0.26, 1.45, 2.7, mat('#1f3fa8', 0.1, 0.25));
    cil(0.26, 0.26, 2.7, 2.78, koper);
    huls.add(...naald.children.slice(los));
    huls.position.x = 0.17;
    naald.add(huls);
  } else if (pijl === 'kappers') {
    const blad = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.17, 1.55), new THREE.Vector2(0.09, 1.9), new THREE.Vector2(-0.03, 1.9)]);
    [1, -1].forEach((kant) => {
      const arm = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.ExtrudeGeometry(blad, { depth: 0.045, bevelEnabled: false }), staal);
      const steel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.75, 12), koper);
      steel.position.set(0.15, 2.15, 0.02);
      steel.rotation.z = -0.32;
      const greep = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.05, 12, 32), koper);
      greep.position.set(0.32, 2.7, 0.02);
      arm.add(b1, steel, greep);
      arm.traverse((o) => { o.castShadow = true; });
      arm.scale.x = kant;
      arm.position.z = kant * 0.03;
      arm.rotation.z = kant * 0.05;
      naald.add(arm);
    });
    const schroef = deel(new THREE.CylinderGeometry(0.07, 0.07, 0.17, 20), koper, 1.75);
    schroef.rotation.x = Math.PI / 2;
  } else if (pijl === 'barbiers') {
    cil(0.05, 0.001, 0, 0.45, staal);
    cil(0.24, 0.1, 0.45, 0.62, koper);
    cil(0.19, 0.19, 0.62, 2.35, mat('#ffffff', 0, 0.25));
    ([['#c93323', 0], ['#1f3fa8', Math.PI]] as const).forEach(([kleur, begin]) => deel(new THREE.TubeGeometry(winding(0.165, 0.68, 2.29, 3, begin), 220, 0.055, 8), mat(kleur, 0, 0.3), 0));
    cil(0.1, 0.24, 2.35, 2.52, koper);
    deel(new THREE.SphereGeometry(0.17, 24, 16), koper, 2.68);
  } else if (pijl === 'massage') {
    const hout = mat('#b97a45', 0, 0.6);
    deel(new THREE.LatheGeometry([[0, 0], [0.09, 0.05], [0.12, 0.16], [0.09, 0.3], [0.07, 0.5], [0.15, 1.1], [0.19, 1.6], [0.13, 2.1], [0.09, 2.3], [0.2, 2.5], [0.24, 2.68], [0.17, 2.86], [0, 2.93]].map(([x, y]) => new THREE.Vector2(x, y)), 32), hout, 0);
    [1.2, 1.4, 1.6, 1.8].forEach((y, i) => { const ring = deel(new THREE.TorusGeometry([0.165, 0.183, 0.19, 0.175][i], 0.018, 8, 32), mat('#7d4a24', 0, 0.6), y); ring.rotation.x = Math.PI / 2; });
  } else {
    deel(new THREE.CylinderGeometry(0.026, 0.026, 1.5, 12), staal, 0.95);
    deel(new THREE.CylinderGeometry(0.026, 0.001, 0.2, 12), staal, 0.1);
    deel(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 14), koper, 2.2);
    class Spiraal extends THREE.Curve<THREE.Vector3> {
      getPoint(t: number, doel = new THREE.Vector3()) {
        const a = t * Math.PI * 2 * 26;
        return doel.set(Math.cos(a) * 0.058, t * 1.1 - 0.55, Math.sin(a) * 0.058);
      }
    }
    deel(new THREE.TubeGeometry(new Spiraal(), 520, 0.017, 6), koper, 2.2);
    const oog = deel(new THREE.TorusGeometry(0.085, 0.02, 10, 28), koper, 2.85);
    oog.rotation.y = 0.6;
  }
  scene.add(naald);
  naald.visible = false;

  /* rimpels rond de inslag */
  const rimpels = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 72), new THREE.MeshBasicMaterial({ color: ZEGEL, transparent: true, opacity: 0, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    scene.add(m);
    return m;
  });

  /* ---- verloop ---- */
  type Fase = 'rust' | 'vlucht' | 'raak' | 'terug';
  let fase: Fase = 'rust';
  let sinds = 0;
  let nu: Punt | null = null;
  let wacht: Punt | null = null;
  let vorige: string | null = null;
  let pauze = false;
  const start = new THREE.Vector3();
  const bocht = new THREE.Vector3();
  const doel = new THREE.Vector3();
  const opw = new THREE.Vector3(0, 1, 0);
  const rustRicht = new THREE.Vector3();
  /* op een telefoon leunt de naald naar het midden, zodat hij in beeld blijft */
  const leun = () => rustRicht.set(o.smal() ? -Math.sign(doel.x || 1) * Math.min(0.55, 0.15 + Math.abs(doel.x) * 0.16) : doel.x > x0 + (x1 - x0) * 0.62 ? -0.36 : 0.36, 1, o.smal() ? 0.35 : 0.12).normalize();
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();

  const primes = punten.filter(groot);
  const rest = punten.filter((p) => !groot(p)).sort((a, b) => ((a.slug.length * 7 + a.naam.charCodeAt(0)) % 13) - ((b.slug.length * 7 + b.naam.charCodeAt(0)) % 13));
  const reeks: Punt[] = [...primes];
  rest.forEach((p, i) => {
    reeks.push(p);
    if (i % 4 === 3 && primes.length) reeks.push(primes[Math.floor(i / 4) % primes.length]);
  });
  let beurt = 0;

  const kwadr = (t: number, uit: THREE.Vector3) =>
    uit.copy(start).multiplyScalar((1 - t) ** 2).addScaledVector(bocht, 2 * (1 - t) * t).addScaledVector(doel, t * t);

  function gooi(p: Punt) {
    nu = p;
    land.updateMatrixWorld();
    doel.copy(plek.get(p.slug)!).applyMatrix4(land.matrixWorld);
    leun();
    /* komt altijd van linksboven, over de titel heen */
    start.set(doel.x - 9, 6.5, doel.z + 7);
    bocht.set(doel.x - 1.2, 5.4, doel.z + 1.6);
    fase = 'vlucht';
    sinds = 0;
    naald.visible = true;
    o.bijRaak(null);
  }
  function inslag() {
    fase = 'raak';
    sinds = 0;
    const p = nu!;
    const u = inkt.get(p.provincie);
    if (u) {
      u.uHart.value.set(p.x, p.y);
      u.uStraal.value = stil ? 6 : 0;
      u.uKracht.value = 1;
    }
    vorige = p.provincie;
    o.bijRaak(p);
  }

  const basis = new THREE.Vector3();
  const blik = new THREE.Vector3();
  const volg = new THREE.Vector3();
  let dichtbij = 0;
  let smal = o.smal();
  function richtCamera() {
    tmp2.copy(blik).add(volg);
    camera.position.copy(basis).add(volg).lerp(tmp2, dichtbij);
    camera.lookAt(tmp2);
  }
  let breed = 1;
  let hoog = 1;
  /* traag apparaat: eerst minder pixels, dan geen schaduw meer berekenen */
  let trap = 0;
  function maat() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    breed = r.width;
    hoog = r.height;
    renderer.setPixelRatio(Math.min(devicePixelRatio, trap ? 1.25 : 2));
    renderer.setSize(breed, hoog, false);
    const s = o.schuif();
    smal = o.smal();
    naald.scale.setScalar(smal ? 1.12 : 1.45);
    camera.aspect = breed / hoog;
    const ruimte = (breed * (1 - s * 1.55)) / hoog;
    const half = Math.tan(THREE.MathUtils.degToRad(15));
    const kijk = THREE.MathUtils.degToRad(smal ? 60 : 56);
    /* hoe groot het land er onder deze kijkhoek uitziet, plus wat lucht */
    const h = (y1 - y0) * Math.sin(kijk) + (smal ? 1.9 : 0.35);
    const w = (x1 - x0) * (s ? 1.06 : 1.15) + 0.2;
    const afstand = Math.max(h / (2 * half), w / (2 * half * ruimte));
    basis.set((x0 + x1) / 2, Math.sin(kijk) * afstand, Math.cos(kijk) * afstand - (y0 + y1) / 2);
    blik.set((x0 + x1) / 2, 0, -(y0 + y1) / 2 + (smal ? (h / half > w / (half * ruimte) ? 0.22 : -0.45) : 0.05));
    richtCamera();
    camera.setViewOffset(breed, hoog, -breed * s * 0.5, 0, breed, hoog);
    camera.updateProjectionMatrix();
  }

  const muis = new THREE.Vector2();
  const straal = new THREE.Raycaster();
  let neer: { x: number; y: number } | null = null;
  const richt = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const wat = (e: PointerEvent) => {
    straal.setFromCamera(richt(e), camera);
    const p = straal.intersectObjects(raakbaar)[0]?.object.userData.punt as Punt | undefined;
    const prov = straal.intersectObjects(vlakken)[0]?.object.userData.provincie as string | undefined;
    return { p, prov: p?.provincie ?? prov };
  };
  let zweef: string | null = null;
  const beweeg = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    muis.copy(richt(e));
    const w = wat(e);
    canvas.style.cursor = w.prov ? 'pointer' : '';
    if ((w.prov ?? null) !== zweef) { zweef = w.prov ?? null; o.bijZweef(zweef); }
    teken();
  };
  const weg = () => { muis.set(0, 0); zweef = null; o.bijZweef(null); };
  const druk = (e: PointerEvent) => { neer = { x: e.clientX, y: e.clientY }; };
  const los = (e: PointerEvent) => {
    if (!neer || Math.hypot(e.clientX - neer.x, e.clientY - neer.y) > 8) return;
    const w = wat(e);
    if (w.prov) o.bijProvincie(w.prov);
    if (w.p) prik(w.p.slug);
    else if (w.prov) prikProvincie(w.prov);
  };
  canvas.addEventListener('pointermove', beweeg);
  canvas.addEventListener('pointerleave', weg);
  canvas.addEventListener('pointerdown', druk);
  canvas.addEventListener('pointerup', los);

  function prik(slug: string) {
    const p = punten.find((q) => q.slug === slug);
    if (!p) return;
    if (stil) { vlak(p); return; }
    if (fase === 'raak') { wacht = p; fase = 'terug'; sinds = 0; o.bijRaak(null); } else gooi(p);
    zet();
  }
  function prikProvincie(slug: string) {
    const lijst = punten.filter((p) => p.provincie === slug);
    if (!lijst.length) return;
    prik(lijst[(lijst.findIndex((p) => p.slug === nu?.slug) + 1) % lijst.length].slug);
  }
  /* zonder beweging: naald staat er meteen */
  function vlak(p: Punt) {
    nu = p;
    inkt.forEach((u) => { u.uKracht.value = 0; });
    land.updateMatrixWorld();
    doel.copy(plek.get(p.slug)!).applyMatrix4(land.matrixWorld);
    naald.visible = true;
    naald.position.copy(doel);
    naald.quaternion.setFromUnitVectors(opw, leun());
    inslag();
    teken();
    meldPlek();
  }

  function meldPlek() {
    tmp.set(0, 2.83 * naald.scale.x, 0).applyQuaternion(naald.quaternion).add(naald.position).project(camera);
    o.bijPlek({ x: ((tmp.x + 1) / 2) * breed, y: ((1 - tmp.y) / 2) * hoog, links: rustRicht.x < 0 });
  }
  const teken = () => { if (!loopt) renderer.render(scene, camera); };

  let traag = 0;
  let geteld = 0;
  function bewaak(ms: number) {
    if (trap > 1 || ms > 200) return;
    traag += ms;
    if (++geteld < 30) return;
    if (traag / geteld > 34) {
      trap++;
      if (trap === 1) maat();
      else { renderer.shadowMap.autoUpdate = false; zon.shadow.radius = 2; }
    }
    traag = geteld = 0;
  }

  let loopt = false;
  let raf = 0;
  let laatst = 0;
  let klok = 0;
  let zicht = false;
  function beeld(t: number) {
    raf = requestAnimationFrame(beeld);
    const dt = Math.max(0, Math.min((t - laatst) / 1000, 0.1));
    bewaak(t - laatst);
    laatst = t;
    klok += dt;
    sinds += dt;
    if (klok < 2.6) {
      const veer = (t: number) => { const q = Math.min(1, Math.max(0, t)) - 1; return 1 + 2.4 * q ** 3 + 1.4 * q ** 2; };
      opkomst.forEach(({ groep, na }) => { const t = (klok - na) / 0.8; groep.visible = t > 0; groep.position.y = (veer(t) - 1) * 1.5; });
      knoppen.forEach(({ knop, na }) => knop.scale.setScalar(Math.max(0.001, veer((klok - na) / 0.5))));
      buizen.forEach((m) => { const n = m.geometry.index!.count; m.geometry.setDrawRange(0, Math.floor((n * Math.min(1, Math.max(0, (klok - 1) / 1.1))) / 6) * 6); });
    }
    if (smal || dichtbij > 0.001) {
      const raakt = smal && (fase === 'raak' || (fase === 'vlucht' && sinds > 0.45));
      const k = Math.min(1, dt * 1.8);
      volg.x += ((raakt ? (doel.x - blik.x) * 0.1 : 0) - volg.x) * k;
      volg.z += ((raakt ? (doel.z - blik.z) * 0.1 : 0) - volg.z) * k;
      dichtbij += ((raakt ? 0.06 : 0) - dichtbij) * k;
      richtCamera();
    }
    land.rotation.y += (muis.x * 0.05 - land.rotation.y) * Math.min(1, dt * 3);
    land.rotation.x += (-muis.y * 0.03 - land.rotation.x) * Math.min(1, dt * 3);
    pulsen.forEach((p) => p.baan.getPoint((klok * 0.055 + p.fase) % 1, p.bol.position));
    inkt.forEach((u, slug) => {
      if (slug === vorige && fase !== 'terug') u.uStraal.value += dt * (0.7 + u.uStraal.value * 1.15) * (u.uStraal.value < 9 ? 1 : 0);
      else u.uKracht.value = Math.max(0, u.uKracht.value - dt * 0.75);
      u.uZweef.value += ((slug === zweef ? 1 : 0) - u.uZweef.value) * Math.min(1, dt * 8);
    });

    if (fase === 'rust' && !pauze && sinds > 0.5 && klok > 1.9) gooi(reeks[beurt++ % reeks.length]);
    else if (fase === 'vlucht') {
      const d = Math.min(1, sinds / 1.05);
      const e = d * d * (1.6 - 0.6 * d);
      kwadr(e, naald.position);
      kwadr(Math.min(1, e + 0.012), tmp).sub(kwadr(Math.max(0, e - 0.012), tmp2)).normalize().negate();
      naald.quaternion.setFromUnitVectors(opw, tmp);
      naald.rotateY(sinds * 14);
      if (d >= 1) inslag();
    } else if (fase === 'raak' && nu) {
      doel.copy(plek.get(nu.slug)!).applyMatrix4(land.matrixWorld);
      leun();
      const uit = Math.exp(-sinds * 3.4);
      tmp.copy(rustRicht);
      const komst = tmp2.copy(bocht).sub(doel).normalize();
      tmp.lerp(komst, uit);
      tmp.x += Math.sin(sinds * 34) * 0.16 * uit;
      tmp.z += Math.cos(sinds * 29) * 0.08 * uit;
      naald.quaternion.setFromUnitVectors(opw, tmp.normalize());
      naald.position.copy(doel).y -= 0.12;
      rimpels.forEach((r, i) => {
        const q = (sinds - i * 0.22) / 1.5;
        r.visible = q > 0 && q < 1;
        r.position.copy(doel).y += 0.03;
        r.scale.setScalar(0.1 + Math.max(0, q) * 1.5);
        (r.material as THREE.MeshBasicMaterial).opacity = r.visible ? (1 - q) * 0.85 : 0;
      });
      meldPlek();
      if (!pauze && sinds > 5.2) { wacht = null; fase = 'terug'; sinds = 0; o.bijRaak(null); }
    } else if (fase === 'terug') {
      tmp.set(0, 1, 0).applyQuaternion(naald.quaternion);
      naald.position.addScaledVector(tmp, dt * (2 + sinds * 42));
      if (sinds > 0.5) {
        if (wacht) { const w = wacht; wacht = null; gooi(w); } else { naald.visible = false; fase = 'rust'; sinds = 0; nu = null; }
      }
    }
    renderer.render(scene, camera);
  }
  function zet() {
    const moet = !stil && zicht && !document.hidden;
    if (moet && !loopt) { loopt = true; laatst = performance.now(); raf = requestAnimationFrame(beeld); }
    if (!moet && loopt) { loopt = false; cancelAnimationFrame(raf); }
  }
  const io = new IntersectionObserver(([e]) => { zicht = e.isIntersecting; zet(); }, { threshold: 0.08 });
  io.observe(canvas);
  document.addEventListener('visibilitychange', zet);
  const ro = new ResizeObserver(() => { maat(); teken(); if (nu) meldPlek(); });
  ro.observe(canvas);
  maat();
  if (stil && reeks[0]) vlak(reeks[0]);
  teken();

  return {
    prik, prikProvincie,
    pauzeer(aan: boolean) { pauze = aan; },
    stop() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', zet);
      canvas.removeEventListener('pointermove', beweeg);
      canvas.removeEventListener('pointerleave', weg);
      canvas.removeEventListener('pointerdown', druk);
      canvas.removeEventListener('pointerup', los);
      scene.traverse((x) => { if (x instanceof THREE.Mesh) { x.geometry.dispose(); [x.material].flat().forEach((m: THREE.Material) => m.dispose()); } });
      pm.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
