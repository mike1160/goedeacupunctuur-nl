import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type Punt = { slug: string; naam: string; plaats: string; provincie: string; x: number; y: number; prime: boolean };
export type ProvincieVorm = { naam: string; slug: string; ringen: number[][][] };
export type Scherm = { x: number; y: number };
type Opties = {
  canvas: HTMLCanvasElement; punten: Punt[]; provincies: ProvincieVorm[]; stil: boolean;
  bijRaak: (p: Punt | null) => void; bijPlek: (s: Scherm) => void; bijZweef: (provincie: string | null) => void;
  /** aandeel van de breedte dat de kaart naar rechts schuift */
  schuif: () => number;
};

const DIK = 0.34;
const KOBALT = new THREE.Color('#1f3fa8');
const ZEGEL = new THREE.Color('#d23a2a');

const INKT_KOP = `
uniform vec2 uHart; uniform float uStraal; uniform float uKracht; uniform vec3 uInkt; uniform float uZweef;
varying vec2 vVlak; varying float vBoven;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float ruis(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float golf(vec2 p){
  float rij=floor(p.y/.5);
  for(int i=-2;i<=0;i++){
    float r=rij+float(i); float dx=mod(p.x+mod(r,2.)+1.,2.)-1.; float d=length(vec2(dx,p.y-r*.5));
    if(d<=1.){ float b=abs(fract(d*3.2)-.5); return smoothstep(.40,.48,b); }
  }
  return 0.;
}`;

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
        .replace('#include <common>', `#include <common>\n${INKT_KOP}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float af=distance(vVlak,uHart); float rafel=(ruis(vVlak*3.2)-.5)*.7+(ruis(vVlak*11.)-.5)*.22;
          float in1=(1.-smoothstep(uStraal-.16,uStraal+.05,af+rafel*min(uStraal,1.)))*uKracht;
          float motief=golf(vVlak*3.1)*.42*vBoven;
          vec3 verf=mix(uInkt*(.78+.35*ruis(vVlak*1.7)),vec3(.86,.91,1.),motief);
          diffuseColor.rgb=mix(diffuseColor.rgb,uInkt*1.3+.22,uZweef*.28);
          diffuseColor.rgb=mix(diffuseColor.rgb,verf,in1);`);
    };
    pr.ringen.forEach((ring) => {
      const vorm = new THREE.Shape(ring.map(([x, y]) => new THREE.Vector2(x, y)));
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(vorm, { depth: DIK, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.03, bevelOffset: -0.03, bevelSegments: 3 }), mat);
      m.rotation.x = -Math.PI / 2;
      m.castShadow = m.receiveShadow = true;
      m.userData.provincie = pr.slug;
      land.add(m);
      vlakken.push(m);
      const lijn = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring.map(([x, y]) => new THREE.Vector3(x, DIK + 0.036, -y))), randMat);
      land.add(lijn);
    });
  });
  const TOP = DIK + 0.035;

  /* meridianen: drie vloeiende lijnen door het land, zoals op een acupunctuurkaart */
  const opX = [...punten].sort((a, b) => a.x - b.x);
  const derde = Math.ceil(opX.length / 3);
  const pulsen: { bol: THREE.Mesh; baan: THREE.CatmullRomCurve3; fase: number }[] = [];
  const lijnMat = new THREE.MeshBasicMaterial({ color: KOBALT, transparent: true, opacity: 0.42 });
  const pulsMat = new THREE.MeshBasicMaterial({ color: ZEGEL });
  for (let k = 0; k < 3; k++) {
    const uniek = new Map(opX.slice(k * derde, (k + 1) * derde).map((p) => [`${p.x}|${p.y}`, p]));
    const rij = [...uniek.values()].sort((a, b) => b.y - a.y).map((p) => new THREE.Vector3(p.x, TOP + 0.015, -p.y));
    if (rij.length < 2) continue;
    const baan = new THREE.CatmullRomCurve3(rij, false, 'centripetal');
    land.add(new THREE.Mesh(new THREE.TubeGeometry(baan, 160, 0.011, 5), lijnMat));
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
    const s = p.prime ? 1.5 : 1;
    const b = new THREE.Mesh(bord, wit);
    b.position.copy(v).setY(TOP + 0.01);
    b.scale.set(s, 1, s);
    const kn = new THREE.Mesh(kern, p.prime ? rood : donker);
    kn.position.copy(v).setY(TOP + 0.025);
    kn.scale.setScalar(s);
    kn.castShadow = true;
    const raak = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), raakMat);
    raak.position.copy(v);
    raak.userData.punt = p;
    raakbaar.push(raak);
    land.add(b, kn, raak);
  });

  /* de naald: stalen schacht, koperen wikkeling */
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
  naald.scale.setScalar(1.45);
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
  const rustRicht = new THREE.Vector3(0.36, 1, 0.12).normalize();
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();

  const primes = punten.filter((p) => p.prime);
  const rest = punten.filter((p) => !p.prime).sort((a, b) => ((a.slug.length * 7 + a.naam.charCodeAt(0)) % 13) - ((b.slug.length * 7 + b.naam.charCodeAt(0)) % 13));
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
    camera.aspect = breed / hoog;
    const ruimte = (breed * (1 - s * 1.55)) / hoog;
    const half = Math.tan(THREE.MathUtils.degToRad(15));
    const afstand = Math.max(8.7 / (2 * half), (s ? 8.9 : 10.3) / (2 * half * ruimte));
    const kijk = THREE.MathUtils.degToRad(56);
    camera.position.set(0, Math.sin(kijk) * afstand, Math.cos(kijk) * afstand);
    camera.lookAt(0, 0, 0.05);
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
    naald.quaternion.setFromUnitVectors(opw, rustRicht);
    inslag();
    teken();
    meldPlek();
  }

  function meldPlek() {
    tmp.set(0, 4.1, 0).applyQuaternion(naald.quaternion).add(naald.position).project(camera);
    o.bijPlek({ x: ((tmp.x + 1) / 2) * breed, y: ((1 - tmp.y) / 2) * hoog });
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
    land.rotation.y += (muis.x * 0.05 - land.rotation.y) * Math.min(1, dt * 3);
    land.rotation.x += (-muis.y * 0.03 - land.rotation.x) * Math.min(1, dt * 3);
    pulsen.forEach((p) => p.baan.getPoint((klok * 0.055 + p.fase) % 1, p.bol.position));
    inkt.forEach((u, slug) => {
      if (slug === vorige && fase !== 'terug') u.uStraal.value += dt * (0.7 + u.uStraal.value * 1.15) * (u.uStraal.value < 9 ? 1 : 0);
      else u.uKracht.value = Math.max(0, u.uKracht.value - dt * 0.75);
      u.uZweef.value += ((slug === zweef ? 1 : 0) - u.uZweef.value) * Math.min(1, dt * 8);
    });

    if (fase === 'rust' && !pauze && sinds > 0.5) gooi(reeks[beurt++ % reeks.length]);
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
    },
  };
}
