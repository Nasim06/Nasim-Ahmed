import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const pi = Math.PI,
  V = T.Vector3;

export async function mount(stage: HTMLElement) {
  const loader = new GLTFLoader();
  const [ship, palm] = await Promise.all(
    ['/media/ship.glb?v=2', '/media/palm.glb'].map(async (url) => {
      const { scene } = await loader.loadAsync(url);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.material.flatShading = true;
          o.material.side = T.DoubleSide;
        }
      });
      return scene;
    }),
  );
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: false,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5, 5, 4, -4, 0.1, 80);
  camera.position.set(7, 6.5, 12);
  camera.lookAt(0, 0.92, 0);
  const world = new T.Group(),
    boat = new T.Group();
  scene.add(world);
  world.add(boat);
  const light = new T.DirectionalLight(0xffefd5, 2.15);
  light.position.set(-4, 8, 4);
  scene.add(light, new T.HemisphereLight(0xfffaff, 0xc0e4fc, 1.88));
  let seed = 598;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const materials = new Map<number, T.MeshStandardMaterial>();
  function mesh(parent: T.Group, geo: T.BufferGeometry, c: number, x = 0, y = 0, z = 0) {
    if (!materials.has(c))
      materials.set(
        c,
        new T.MeshStandardMaterial({ color: c, flatShading: true, side: T.DoubleSide }),
      );
    const obj = new T.Mesh(geo, materials.get(c)!);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function box(
    g: T.Group,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    return mesh(g, new T.BoxGeometry(w, h, d), c, x, y, z);
  }
  function rod(g: T.Group, c: number, a: number[], b: number[], r: number, r2 = r) {
    const v = new V(...a),
      dir = new V(...b).sub(v);
    const o = mesh(g, new T.CylinderGeometry(r2, r, dir.length(), 10), c);
    o.position.copy(v.addScaledVector(dir, 0.5));
    o.quaternion.setFromUnitVectors(new V(0, 1, 0), dir.normalize());
    return o;
  }
  function patch(g: T.Group, c: number, pts: number[][]) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3));
    geo.computeVertexNormals();
    return mesh(g, geo, c);
  }
  function rock(
    g: T.Group,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    detail = 0,
  ) {
    const o = mesh(g, new T.DodecahedronGeometry(1, detail), c, x, y, z);
    o.scale.set(w, h, d);
    o.rotation.y = rand() * 6;
    return o;
  }
  // A small patch of sea with a solid, faceted waterline around the cut edges.
  const size = 3.15;
  const surface = new T.PlaneGeometry(size * 2, size * 2, 40, 40).rotateX(-pi / 2);
  const pos = surface.attributes.position,
    colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i);
    if (Math.abs(x) < 3.14 && Math.abs(z) < 3.14)
      pos.setXYZ(i, x + (rand() - 0.5) * 0.13, 0, z + (rand() - 0.5) * 0.13);
    const t = Math.hypot(x - 1.55, z + 1.1);
    const col = new T.Color(0x0298bc).lerp(
      new T.Color(0x40f3df),
      Math.min(1, Math.max(0, 1.25 - t * 0.35) + rand() * 0.24),
    );
    colors.push(col.r, col.g, col.b);
  }
  surface.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  const water = new T.Mesh(
    surface,
    new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.33 }),
  );
  world.add(water);
  const sides = new T.Group();
  world.add(sides);
  for (let k = 0; k < 4; k++) {
    const side = new T.Group();
    side.rotation.y = (k * pi) / 2;
    sides.add(side);
    for (let i = 0; i < 20; i++) {
      const x = -size + (i * size) / 10,
        w = size / 10,
        h = -0.28 - rand() * 0.21;
      const a = [x, 0, size],
        b = [x + w, 0, size],
        c = [x + w, -0.78, size],
        d = [x, -0.78, size],
        m = [x + w * 0.6, h, size + 0.024];
      const shades = [0x00cdd5, 0x00b0ba, 0x008f9d, 0x06b5ba];
      for (const [j, pair] of [
        [a, b],
        [b, c],
        [c, d],
        [d, a],
      ].entries())
        patch(side, shades[j] + Math.floor(rand() * 18) * 256, [...pair, m]);
    }
  }
  box(sides, 0x008ca9, 0, -0.77, 0, 6.3, 0.02, 6.3);
  // Shoreline, boulders and palms.
  const island = new T.Group();
  island.position.set(1.52, 0, -1.12);
  world.add(island);
  rock(island, 0xffd68b, 0, 0.015, 0, 1.52, 0.46, 1.6, 2);
  for (let i = 0; i < 20; i++) {
    const a = rand() * pi * 2,
      r = 0.15 + rand() * 0.36;
    rock(
      island,
      [0x605465, 0x8b7772, 0xad9786][i % 3],
      Math.cos(a) * 1.34,
      0.12,
      Math.sin(a) * 1.43,
      r,
      r * (1 + rand()),
      r,
    );
  }
  for (let i = 0; i < 14; i++) {
    const x = 0.1 + rand() * 0.7,
      z = 0.45 + rand() * 0.45;
    rod(island, 0xffaf13, [x, 0.31, z], [x, 0.41 + rand() * 0.2, z], 0.115);
  }
  const flag = (ship.getObjectByName('PirateFlag') as T.Mesh).geometry.attributes.position;
  const rest = flag.clone();
  boat.position.set(-1.32, 0, 0.58);
  boat.rotation.y = 1.22;
  // Combine static, flat-shaded pieces into a single draw call per moving group.
  function batch(g: T.Group) {
    const shapes: T.BufferGeometry[] = [];
    g.updateWorldMatrix(true, true);
    const inv = g.matrixWorld.clone().invert();
    g.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      geo.deleteAttribute('uv');
      geo.deleteAttribute('normal');
      geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));
      const c = o.material.color,
        values = [];
      for (let i = 0; i < geo.attributes.position.count; i++) values.push(c.r, c.g, c.b);
      geo.setAttribute('color', new T.Float32BufferAttribute(values, 3));
      shapes.push(geo);
      o.geometry.dispose();
    });
    g.clear();
    const geo = mergeGeometries(shapes);
    geo.computeVertexNormals();
    g.add(
      new T.Mesh(
        geo,
        new T.MeshStandardMaterial({ flatShading: true, vertexColors: true, side: T.DoubleSide }),
      ),
    );
  }
  ship.rotation.y = pi / 2;
  ship.scale.setScalar(0.57);
  boat.add(ship);
  batch(island);
  const second = palm.clone();
  palm.scale.setScalar(0.47);
  palm.position.set(0.58, 0.34, -0.22);
  second.scale.setScalar(0.33);
  second.position.set(-0.59, 0.34, -0.46);
  second.rotation.y = pi;
  island.add(palm, second);
  batch(sides);
  const foam = new T.Group();
  world.add(foam);
  // Keep surface highlights clear of the hull as the ship rocks.
  const point = new T.Vector3();
  for (let i = 0; i < 145; i++) {
    const x = rand() * 6 - 3,
      z = rand() * 6 - 3,
      width = 0.03 + rand() * 0.105;
    boat.worldToLocal(point.set(x, 0, z));
    if (Math.abs(point.x) < 2.1 && Math.abs(point.z) < 0.95) continue;
    rock(foam, 0xc5fffb, x, 0.042, z, width, 0.014, 0.022);
  }
  batch(foam);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.normalBias = 0.028;
  light.shadow.bias = -0.0002;
  for (const g of [boat, island, sides])
    g.traverse((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
    });
  water.receiveShadow = true;

  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false,
    angle = 0,
    target = 0,
    drag: number | null = null,
    time = 0,
    last = 0,
    frame = 0;
  function draw() {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i);
      pos.setY(
        i,
        0.05 * Math.sin(x * 4 + z * 3 + time * 1.8) + 0.034 * Math.cos(z * 7 - time * 2 + x),
      );
    }
    pos.needsUpdate = true;
    boat.position.y = 0.045 * Math.sin(time * 1.8);
    boat.rotation.x = 0.04 * Math.cos(time * 1.4);
    boat.rotation.z = 0.03 * Math.sin(time * 1.8);
    // Cloth and skull share vertical cuts in ship.glb. Offset each column
    // together, keeping the edge at the mast fixed.
    for (let i = 0; i < flag.count; i++) {
      const x = rest.getX(i) - 0.12;
      flag.setZ(i, rest.getZ(i) + 0.12 * x * Math.sin(x * 6 - time * 4));
    }
    flag.needsUpdate = true;
    world.rotation.y = angle;
    renderer.render(scene, camera);
  }
  function animate(now: number) {
    frame = 0;
    if (!visible) return;
    if (now - last > 30) {
      time += motion.matches ? 0 : Math.min((now - last) / 1000, 0.06);
      last = now;
      angle += motion.matches ? target - angle : (target - angle) * 0.2;
      draw();
    }
    if (!motion.matches || Math.abs(target - angle) > 0.001) frame = requestAnimationFrame(animate);
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(animate);
  }
  function resize() {
    const w = stage.clientWidth;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, w * 0.8, false);
    draw();
  }
  resize();
  stage.append(canvas);
  stage.querySelector('img')!.style.visibility = 'hidden';
  stage.parentElement!.classList.add('interactive');
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  }).observe(stage);
  motion.addEventListener('change', wake);
  for (const b of stage.parentElement!.querySelectorAll<HTMLButtonElement>('button'))
    b.onclick = () => {
      target += (Number(b.dataset.turn) * pi) / 4;
      wake();
    };
  canvas.onpointerdown = (e) => {
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag !== null) {
      target += ((e.clientX - drag) * 5) / stage.clientWidth;
      drag = e.clientX;
      wake();
    }
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
}
