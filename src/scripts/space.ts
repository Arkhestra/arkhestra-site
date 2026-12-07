// Constellation universe: the camera flies forward through space as you scroll.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, ColorManagement, FogExp2, Group,
  LinearSRGBColorSpace, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, PerspectiveCamera,
  Points, PointsMaterial, Scene, SphereGeometry, Sprite, SpriteMaterial, Vector3, WebGLRenderer,
} from 'three';

const FALLBACK = 'radial-gradient(1200px 600px at 70% 20%,#0b140e,#000)';

export function startSpace(canvas: HTMLCanvasElement): void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let R: WebGLRenderer;
  // No GPU (software WebGL) would block the main thread for seconds: use the static background instead.
  try { R = new WebGLRenderer({ canvas, antialias: true, failIfMajorPerformanceCaveat: true }); } catch { canvas.style.background = FALLBACK; return; }

  // Match the design's r128 look: no sRGB conversion.
  ColorManagement.enabled = false;
  R.outputColorSpace = LinearSRGBColorSpace;

  const small = innerWidth < 760;
  R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2)); R.setClearColor(0x000000, 1);
  const scene = new Scene(); scene.fog = new FogExp2(0x000000, .012);
  const cam = new PerspectiveCamera(60, 1, .1, 400);
  const DEPTH = 360;

  // star dust along the whole flight path
  const N = small ? 2500 : 6000, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - .5) * 160; pos[i * 3 + 1] = (Math.random() - .5) * 110; pos[i * 3 + 2] = 40 - Math.random() * (DEPTH + 80);
    const g = .35 + Math.random() * .55, green = Math.random() < .04;
    col[i * 3] = green ? .22 : g; col[i * 3 + 1] = green ? 1 : g; col[i * 3 + 2] = green ? .42 : g;
  }
  const dg = new BufferGeometry(); dg.setAttribute('position', new BufferAttribute(pos, 3)); dg.setAttribute('color', new BufferAttribute(col, 3));
  scene.add(new Points(dg, new PointsMaterial({ size: .22, vertexColors: true, transparent: true, opacity: .9, sizeAttenuation: true })));

  const glow = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!;
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(57,255,106,1)'); r.addColorStop(.22, 'rgba(57,255,106,.55)'); r.addColorStop(1, 'rgba(57,255,106,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new CanvasTexture(c);
  })();

  // one constellation per section, spaced along the flight path
  const shapes: [number, number, number][][] = [
    [[-7, -4, 0], [-3, 4, -1], [1.5, 0, 2], [5, 6, 0], [7, -3, -2]],
    [[-6, 2, 0], [-2, 5, 1], [2, 3, -1], [5, -1, 0], [1, -4, 1], [-3, -2, 0]],
    [[-6, -3, 0], [-2, 1, 1], [2, -1, 0], [6, 3, -1]],
    [[-5, 4, 0], [0, 6, 1], [5, 4, 0], [3, -2, -1], [-3, -2, 1]],
    [[-6, 0, 0], [-2, -4, 1], [2, -1, 0], [4, 4, -1], [7, 1, 0]],
    [[-4, -5, 0], [-5, 1, 1], [0, 5, 0], [5, 1, -1], [4, -5, 0]],
  ];
  const links = [[[0, 1], [1, 2], [2, 3], [2, 4]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]], [[0, 1], [1, 2], [2, 3]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], [[0, 1], [1, 2], [2, 3], [3, 4]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 3]]];
  const groups: Group[] = [];
  const dot = new SphereGeometry(.26, 14, 14), dotMat = new MeshBasicMaterial({ color: 0x39ff6a });
  const glowMat = new SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const lineMat = new LineBasicMaterial({ color: 0x6b6b6b, transparent: true, opacity: .75 });
  shapes.forEach((pts, k) => {
    const G = new Group(); const z = -k * (DEPTH / shapes.length);
    const side = small ? 0 : (k % 2 ? -8 : 8); G.position.set(side, 0, z - 6);
    const V = pts.map(p => new Vector3(...p));
    V.forEach(v => {
      const m = new Mesh(dot, dotMat); m.position.copy(v); G.add(m);
      const s = new Sprite(glowMat); s.scale.setScalar(2.6); s.position.copy(v); G.add(s);
    });
    const seg: Vector3[] = []; links[k]!.forEach(([a, b]) => seg.push(V[a!]!, V[b!]!));
    G.add(new LineSegments(new BufferGeometry().setFromPoints(seg), lineMat));
    scene.add(G); groups.push(G);
  });

  // First constellation: right of the hero text at >=960px, above it (and dimmer) below.
  // Bounds of shape 0 incl. glow and its y-rotation swing: x ±8.6, y -5.5..7.5 (centre y 1).
  const first = groups[0]!, HW = 8.6, HH = 6.5, CY = 1, GAP = 48;
  const hero = ['.eyebrow', '#h1', '.lead', '.cta'].map(q => document.querySelector(q)).filter((e): e is Element => !!e);
  function placeFirst() {
    const w = innerWidth, h = innerHeight, wide = w >= 960;
    const ppu = (h / 2) / (Math.tan(cam.fov * Math.PI / 360) * (24 - first.position.z)); // px per world unit at its depth
    const rects = hero.map(e => e.getBoundingClientRect());
    let sc: number, x: number, y: number;
    if (wide) {
      const left = Math.max(...rects.map(r => r.right)) + GAP, right = w - 32;
      sc = Math.min(1, (right - left) / 2 / ppu / HW);
      x = ((left + right) / 2 - w / 2) / ppu; y = -CY * sc;
    } else {
      const top = 68 + 20, bottom = Math.min(...rects.map(r => r.top + scrollY)) - 20;
      sc = Math.max(0, Math.min(1, (bottom - top) / 2 / ppu / HH, (w / 2 - 16) / ppu / HW));
      x = 0; y = (h / 2 - (top + bottom) / 2) / ppu - CY * sc;
    }
    first.scale.setScalar(sc); first.position.x = x; first.position.y = y;
    const dim = wide ? 1 : .6; // 40% less bright on narrow screens
    dotMat.color.setHex(0x39ff6a).multiplyScalar(dim); glowMat.opacity = dim; lineMat.opacity = .75 * dim;
  }

  function size() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); placeFirst(); }
  size(); addEventListener('resize', size); document.fonts?.ready.then(placeFirst);

  let mx = 0, my = 0, cz = 24;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const progress = () => { const m = document.documentElement.scrollHeight - innerHeight; return m > 0 ? scrollY / m : 0; };
  const t0 = performance.now();
  function frame() {
    const t = (performance.now() - t0) / 1000;
    const target = 24 - progress() * (DEPTH - 20);
    cz += (target - cz) * (reduce ? 1 : .06);
    cam.position.set(mx * 3, -my * 2, cz); cam.lookAt(mx * 1.2, -my * .8, cz - 30);
    groups.forEach((g, i) => { g.rotation.y = Math.sin(t * .12 + i) * .35; g.rotation.x = Math.sin(t * .09 + i) * .12; });
    R.render(scene, cam);
  }
  if (reduce) { frame(); addEventListener('scroll', frame, { passive: true }); addEventListener('resize', frame); return; }
  (function loop() { if (!document.hidden) frame(); requestAnimationFrame(loop); })();
}
