// The 3D study abroad world: a central airport island joined by arched bridges to four country islands.
// Everything is procedural clay-style geometry (no downloaded assets). Three.js r128.
// NSW.buildWorld(scene, { quality }) returns { dests, hub, pickables, update(dt, t), setPaused(b) }.
window.NSW = window.NSW || {};
(function (NS) {
if (!window.THREE) return;
const T = THREE, V3 = (x, y, z) => new T.Vector3(x, y, z);
const TOP = 0.6; // island surface height
const cache = {};
const mat = (hex, rough = 0.85, extra) => { const k = hex + '|' + rough + (extra ? JSON.stringify(extra) : ''); return cache[k] || (cache[k] = new T.MeshStandardMaterial(Object.assign({ color: hex, roughness: rough, metalness: 0 }, extra || {}))); };
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); // seeded, so the world is the same every visit
const R = (a, b) => a + (b - a) * rnd();
function add(parent, geo, m, x, y, z, o = {}) {
  const me = new T.Mesh(geo, m); me.position.set(x, y, z);
  if (o.rx) me.rotation.x = o.rx; if (o.ry) me.rotation.y = o.ry; if (o.rz) me.rotation.z = o.rz;
  if (o.s) Array.isArray(o.s) ? me.scale.set(...o.s) : me.scale.setScalar(o.s);
  me.castShadow = o.cast !== false; me.receiveShadow = !!o.recv; parent.add(me); return me;
}
function label(text, bg, w = 512, h = 200) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const draw = () => {
    g.clearRect(0, 0, w, h); g.fillStyle = bg; const r = 56;
    g.beginPath(); g.moveTo(r, 8); g.arcTo(w - 8, 8, w - 8, h - 8, r); g.arcTo(w - 8, h - 8, 8, h - 8, r); g.arcTo(8, h - 8, 8, 8, r); g.arcTo(8, 8, w - 8, 8, r); g.fill();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(30, 18, w - 60, 10);
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('\n'), fs = lines.length > 1 ? 68 : 84;
    g.font = `800 ${fs}px Manrope, "Hind Siliguri", system-ui, sans-serif`;
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.02));
    tex.needsUpdate = true;
  };
  const tex = new T.CanvasTexture(c); tex.anisotropy = 4; draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  return tex;
}
function blob(cx, cz, rx, rz, wob = 0.08, n = 26, seed = 1) {
  const pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 + Math.sin(a * 3 + seed) * wob + Math.sin(a * 5 + seed * 2) * wob * 0.5; pts.push(new T.Vector2(cx + Math.cos(a) * rx * k, -(cz + Math.sin(a) * rz * k))); }
  return pts;
}
const inside = (pts, x, z) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const xi = pts[i].x, zi = -pts[i].y, xj = pts[j].x, zj = -pts[j].y; if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) c = !c; } return c; };

NS.buildWorld = function (scene, opts = {}) {
  const hq = opts.quality !== 'low';
  const world = new T.Group(); scene.add(world);
  const actors = [], pickables = [], reserved = [];
  let paused = false;

  /* ---------- sea ---------- */
  const seaG = new T.PlaneGeometry(220, 220, hq ? 70 : 36, hq ? 70 : 36); seaG.rotateX(-Math.PI / 2);
  const sea = add(world, seaG, new T.MeshStandardMaterial({ color: 0x35c3d6, roughness: 0.35, metalness: 0.05 }), 0, 0, 0, { cast: false, recv: true });
  const seaPos = seaG.attributes.position, seaBase = Float32Array.from(seaPos.array);
  actors.push((dt, t) => {
    for (let i = 0; i < seaPos.count; i++) { const x = seaBase[i * 3], z = seaBase[i * 3 + 2]; seaPos.array[i * 3 + 1] = Math.sin(x * 0.35 + t * 1.1) * 0.06 + Math.cos(z * 0.3 + t * 0.8) * 0.06; }
    seaPos.needsUpdate = true; seaG.computeVertexNormals();
  });

  /* ---------- islands ---------- */
  const grass = mat(0x5fb847), cliff = mat(0xd9b98a, 0.95), rock = mat(0xcfae7c, 0.95), sand = mat(0xf2deac, 0.95), pave = mat(0xe7e2d8, 0.9);
  const islands = {};
  function island(key, cx, cz, rx, rz, seed, g = grass) {
    const pts = blob(cx, cz, rx, rz, 0.07, 30, seed);
    const shape = new T.Shape(); shape.splineThru ? shape.setFromPoints(pts) : shape.setFromPoints(pts);
    const geo = new T.ExtrudeGeometry(shape, { depth: TOP - 0.15, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.35, bevelSegments: 3, curveSegments: 18 });
    geo.rotateX(-Math.PI / 2);
    const me = new T.Mesh(geo, [g, cliff]); me.receiveShadow = true; me.castShadow = false; me.position.y = 0.0; world.add(me);
    // boulder ring along the shore
    const rk = new T.InstancedMesh(new T.SphereGeometry(0.5, 10, 8), rock, pts.length * 3), m4 = new T.Matrix4(), q = new T.Quaternion();
    let n = 0;
    for (let i = 0; i < pts.length; i++) for (let j = 0; j < 3; j++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], f = j / 3, x = a.x + (b.x - a.x) * f, z = -(a.y + (b.y - a.y) * f);
      const dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz) || 1;
      m4.compose(V3(x + dx / l * 0.35, 0.22, z + dz / l * 0.35), q.setFromEuler(new T.Euler(0, R(0, 6), 0)), V3(R(0.7, 1.15), R(0.55, 0.8), R(0.7, 1.1)));
      rk.setMatrixAt(n++, m4);
    }
    rk.castShadow = true; rk.receiveShadow = true; world.add(rk);
    islands[key] = { pts, cx, cz };
    return islands[key];
  }
  island('hub', 0, -0.6, 7.2, 6.2, 1);
  island('uk', -16, -11.5, 8.4, 6.2, 2);
  island('ca', 16, -11.5, 8.4, 6.2, 3);
  island('au', -15.5, 10, 8.4, 6.4, 4);
  island('nz', 15.5, 10, 8.4, 6.4, 5);

  /* ---------- paths: one curve per destination drives the walkway, the bridge and the character ---------- */
  const bridgeCol = mat(0xffffff, 0.7), deckCol = mat(0x6ea8e8, 0.7);
  function ribbon(points, width, m, lift = 0.03) {
    const pos = [], idx = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i], q = points[Math.min(i + 1, points.length - 1)], o = points[Math.max(i - 1, 0)];
      const tx = q.x - o.x, tz = q.z - o.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l * width / 2, nz = tx / l * width / 2;
      pos.push(p.x + nx, p.y + lift, p.z + nz, p.x - nx, p.y + lift, p.z - nz);
      if (i < points.length - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const me = new T.Mesh(g, m); me.receiveShadow = true; world.add(me); return me;
  }
  function makeRoute(key, pts2d, bridgeFrom, bridgeTo) {
    // pts2d: [x, z] waypoints; the segment between indices bridgeFrom..bridgeTo is the bridge (arched)
    const raw = pts2d.map(([x, z]) => V3(x, TOP, z));
    const curve2 = new T.CatmullRomCurve3(raw, false, 'centripetal');
    const L = curve2.getLength(), N = Math.ceil(L * 6);
    const pts = curve2.getSpacedPoints(N);
    // arch over the bridge span
    const a = raw[bridgeFrom], b = raw[bridgeTo];
    const span = (p) => { const ab = V3(b.x - a.x, 0, b.z - a.z), ap = V3(p.x - a.x, 0, p.z - a.z); return ab.dot(ap) / ab.lengthSq(); };
    const onBridge = [];
    pts.forEach((p, i) => { const s = span(p); if (s > 0 && s < 1) { p.y = TOP + Math.sin(Math.PI * s) * 0.7; onBridge.push(i); } });
    const curve = new T.CatmullRomCurve3(pts, false, 'centripetal');
    // walkway on land, deck on the bridge
    const land1 = pts.slice(0, onBridge[0] + 1), land2 = pts.slice(onBridge[onBridge.length - 1]), deck = pts.slice(Math.max(0, onBridge[0] - 1), onBridge[onBridge.length - 1] + 2);
    ribbon(land1, 1.5, pave); ribbon(land2, 1.5, pave);
    ribbon(deck, 1.8, deckCol, 0.05);
    // bridge structure: rails, posts, arched sides and piers
    const railG = new T.BoxGeometry(0.08, 0.08, 1), postG = new T.CylinderGeometry(0.06, 0.07, 0.5, 8);
    for (const side of [-1, 1]) {
      for (let i = 0; i < deck.length - 1; i++) {
        const p = deck[i], q = deck[i + 1], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz), nx = -tz / l * 0.92 * side, nz = tx / l * 0.92 * side;
        const r = add(world, railG, bridgeCol, (p.x + q.x) / 2 + nx, (p.y + q.y) / 2 + 0.55, (p.z + q.z) / 2 + nz, { s: [1, 1, Math.hypot(l, q.y - p.y) + 0.02] });
        r.lookAt(q.x + nx, q.y + 0.55, q.z + nz);
        if (i % 3 === 0) add(world, postG, bridgeCol, p.x + nx, p.y + 0.3, p.z + nz);
      }
      // white arch skirt under the deck
      const sk = [];
      for (const p of deck) sk.push(p);
      const pos = [], idx = [];
      sk.forEach((p, i) => {
        const q = sk[Math.min(i + 1, sk.length - 1)], o = sk[Math.max(i - 1, 0)], tx = q.x - o.x, tz = q.z - o.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l * 0.95 * side, nz = tx / l * 0.95 * side;
        pos.push(p.x + nx, p.y + 0.04, p.z + nz, p.x + nx, Math.max(0.05, p.y - 0.35 - Math.sin(Math.PI * Math.max(0, Math.min(1, span(p)))) * 0.25), p.z + nz);
        if (i < sk.length - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const sm = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide })); sm.castShadow = true; world.add(sm);
    }
    for (const f of [0.25, 0.75]) { const p = curve.getPointAt(f); }
    const mid = deck[Math.floor(deck.length / 2)];
    for (const s of [0.2, 0.8]) { const i = Math.floor(deck.length * s), p = deck[i]; add(world, new T.CylinderGeometry(0.3, 0.38, p.y, 12), bridgeCol, p.x, p.y / 2 - 0.1, p.z); }
    // keep scenery off the path
    pts.forEach(p => reserved.push([p.x, p.z, 1.6]));
    return { curve, length: curve.getLength(), mid };
  }

  /* ---------- trees, flowers (instanced) ---------- */
  const treeSets = {};
  function trees(kind, list) {
    const n = list.length; if (!n) return;
    const m4 = new T.Matrix4(), q = new T.Quaternion();
    const defs = {
      round: { trunk: 0x8a5a3a, crown: [0x4fa83f, 0x5fbb4a, 0x3f9a3a], geo: () => new T.IcosahedronGeometry(0.85, 1) },
      maple: { trunk: 0x7a4a2c, crown: [0xe0442f, 0xf07a2f, 0xd6332a], geo: () => new T.IcosahedronGeometry(0.85, 1) },
      euc: { trunk: 0xd9cfc0, crown: [0x8fb28a, 0x7ea67a], geo: () => new T.IcosahedronGeometry(0.75, 1) },
      pine: { trunk: 0x6b4a2e, crown: [0x2f7a4a, 0x2a6c42], geo: () => new T.ConeGeometry(0.75, 1.9, 9) },
      palm: { trunk: 0xb08a5a, crown: [0x3f9a3a], geo: () => new T.ConeGeometry(1.1, 0.35, 7) }
    }[kind];
    const trunk = new T.InstancedMesh(new T.CylinderGeometry(0.12, 0.18, 1, 8), mat(defs.trunk), n);
    const crowns = defs.crown.map(c => new T.InstancedMesh(defs.geo(), mat(c, 0.9), n));
    const counts = defs.crown.map(() => 0);
    list.forEach(([x, z, s], i) => {
      const h = kind === 'palm' ? 1.9 * s : kind === 'euc' ? 1.5 * s : 0.9 * s;
      m4.compose(V3(x, TOP + h / 2, z), q.identity(), V3(s, h, s)); trunk.setMatrixAt(i, m4);
      const ci = i % crowns.length, ry = R(0, 6);
      const y = kind === 'pine' ? TOP + h + 0.7 * s : kind === 'palm' ? TOP + h + 0.1 : TOP + h + 0.55 * s;
      m4.compose(V3(x, y, z), q.setFromEuler(new T.Euler(0, ry, kind === 'palm' ? 0.1 : 0)), V3(s * (kind === 'euc' ? 0.9 : 1), s * (kind === 'euc' ? 1.25 : 1), s));
      crowns[ci].setMatrixAt(counts[ci]++, m4);
    });
    crowns.forEach((c, i) => { c.count = counts[i]; c.castShadow = true; world.add(c); });
    trunk.castShadow = true; world.add(trunk);
    treeSets[kind] = crowns;
  }
  const flowers = [];
  function scatter(isl, count, minD = 1.4, rect) {
    const out = [], P = islands[isl];
    for (let tries = 0; out.length < count && tries < count * 60; tries++) {
      const x = R(P.cx - 9, P.cx + 9), z = R(P.cz - 7, P.cz + 7);
      if (rect && !(x > rect[0] && x < rect[1] && z > rect[2] && z < rect[3])) continue;
      // stay inside with a margin
      if (!inside(P.pts, x, z) || !inside(P.pts, x + 0.9, z) || !inside(P.pts, x - 0.9, z) || !inside(P.pts, x, z + 0.9) || !inside(P.pts, x, z - 0.9)) continue;
      if (reserved.some(([rx, rz, rr]) => Math.hypot(x - rx, z - rz) < rr)) continue;
      if (out.some(([ox, oz]) => Math.hypot(x - ox, z - oz) < minD)) continue;
      out.push([x, z, R(0.75, 1.15)]);
    }
    out.forEach(([x, z]) => reserved.push([x, z, 0.8]));
    return out;
  }
  const reserve = (x, z, r) => reserved.push([x, z, r]);

  /* ---------- signs ---------- */
  function sign(dest, text, color, x, z, ry = 0) {
    const g = new T.Group(); g.position.set(x, TOP, z); g.rotation.y = Math.atan2(-x, 40 - z) * 0.85; g.scale.setScalar(1.35); world.add(g);
    const board = new T.Mesh(new T.BoxGeometry(3.4, 1.35, 0.22), [mat(color), mat(color), mat(color), mat(color), new T.MeshBasicMaterial({ map: label(text, color) }), mat(color)]);
    board.position.y = 1.55; board.castShadow = true; g.add(board);
    for (const s of [-1, 1]) add(g, new T.CylinderGeometry(0.08, 0.1, 1.2, 8), mat(0x8a5a3a), s * 1.1, 0.6, -0.02);
    g.userData.dest = dest; pickables.push(g); reserve(x, z, 2.6);
    return g;
  }

  /* ---------- small builders ---------- */
  const win = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#9fd3ef'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffffff'; for (let i = 0; i < 64; i += 16) { g.fillRect(i, 0, 3, 64); g.fillRect(0, i, 64, 3); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
  const glassMat = (rx, ry) => { const t = win.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new T.MeshStandardMaterial({ map: t, roughness: 0.25, metalness: 0.1 }); };
  function house(x, z, w, d, h, wall, roof, ry = 0) {
    const g = new T.Group(); g.position.set(x, TOP, z); g.rotation.y = Math.atan2(-x, 40 - z) * 0.85; g.scale.setScalar(1.35); world.add(g);
    add(g, new T.BoxGeometry(w, h, d), mat(wall), 0, h / 2, 0, { recv: true });
    const rf = new T.CylinderGeometry(0.01, w * 0.62, 0.8, 4, 1); rf.rotateY(Math.PI / 4);
    add(g, rf, mat(roof), 0, h + 0.4, 0, { s: [1, 1, d / w] });
    for (const s of [-1, 1]) add(g, new T.BoxGeometry(0.28, 0.32, 0.03), mat(0x9fd3ef, 0.3), s * w * 0.25, h * 0.55, d / 2 + 0.01, { cast: false });
    add(g, new T.BoxGeometry(0.3, 0.5, 0.03), mat(0x7a4a2c), 0, 0.25, d / 2 + 0.01, { cast: false });
    reserve(x, z, Math.max(w, d) * 0.75 + 0.3);
    return g;
  }
  function smoke(x, y, z) {
    const puffs = [];
    for (let i = 0; i < 4; i++) { const p = add(world, new T.SphereGeometry(0.16, 8, 6), new T.MeshStandardMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.6, roughness: 1 }), x, y, z, { cast: false }); p.userData.o = i / 4; puffs.push(p); }
    actors.push((dt, t) => puffs.forEach(p => { const u = (t * 0.18 + p.userData.o) % 1; p.position.set(x + Math.sin(u * 6) * 0.15 + u * 0.4, y + u * 1.6, z); p.scale.setScalar(0.6 + u * 1.4); p.material.opacity = 0.55 * (1 - u); }));
  }
  function flag(x, z, h, colors) {
    add(world, new T.CylinderGeometry(0.04, 0.05, h, 8), mat(0xe8e8e8, 0.4), x, TOP + h / 2, z);
    const c = document.createElement('canvas'); c.width = 96; c.height = 64; const g = c.getContext('2d'); colors(g);
    const geo = new T.PlaneGeometry(0.9, 0.6, 10, 1), f = add(world, geo, new T.MeshStandardMaterial({ map: new T.CanvasTexture(c), side: T.DoubleSide, roughness: 0.8 }), x + 0.45, TOP + h - 0.32, z, { cast: false });
    const pa = geo.attributes.position, base = Float32Array.from(pa.array);
    actors.push((dt, t) => { for (let i = 0; i < pa.count; i++) { const u = (base[i * 3] + 0.45) / 0.9; pa.array[i * 3 + 2] = Math.sin(u * 5 - t * 4) * 0.06 * u; } pa.needsUpdate = true; });
    reserve(x, z, 0.6);
  }
  function clock(parent, y, z, size) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#fbf6e8'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#3b3020'; g.lineWidth = 5; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#3b3020'; g.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); }
    add(parent, new T.CircleGeometry(size, 24), new T.MeshStandardMaterial({ map: new T.CanvasTexture(c) }), 0, y, z, { cast: false });
    const hh = add(parent, new T.BoxGeometry(0.05, size * 0.5, 0.02), mat(0x222222), 0, y, z + 0.02, { cast: false }), mh = add(parent, new T.BoxGeometry(0.035, size * 0.8, 0.02), mat(0x222222), 0, y, z + 0.03, { cast: false });
    for (const h of [hh, mh]) h.geometry.translate(0, h === hh ? size * 0.25 : size * 0.4, 0);
    actors.push((dt, t) => { mh.rotation.z = -t * 0.35; hh.rotation.z = -t * 0.35 / 12 - 1; });
  }

  /* =================== CENTRAL AIRPORT =================== */
  const hub = new T.Group(); world.add(hub);
  const plaza = add(world, new T.CylinderGeometry(3.2, 3.2, 0.06, 48), pave, 0, TOP + 0.02, 0.4, { cast: false, recv: true });
  reserve(0, 0.4, 3.9);
  const ringG = new T.RingGeometry(2.4, 2.55, 48); ringG.rotateX(-Math.PI / 2); add(world, ringG, mat(0xd2cbbd), 0, TOP + 0.06, 0.4, { cast: false });
  // terminal: glass front under a curved white roof
  const term = new T.Group(); term.position.set(-0.6, TOP, -4.3); world.add(term);
  add(term, new T.BoxGeometry(6.4, 1.7, 2.4), glassMat(8, 2), 0, 0.85, 0, { recv: true });
  const roof = new T.CylinderGeometry(1.6, 1.6, 6.9, 28, 1, false, 0, Math.PI); roof.rotateZ(Math.PI / 2); roof.rotateX(-Math.PI / 2);
  add(term, roof, mat(0xf7f7f4, 0.6), 0, 1.7, 0, { s: [1, 0.5, 1] });
  add(term, new T.BoxGeometry(6.6, 0.12, 2.7), mat(0xf7f7f4, 0.6), 0, 1.72, 0);
  add(term, new T.BoxGeometry(1.2, 1.1, 0.05), mat(0x6ea8e8, 0.3), 0, 0.55, 1.21, { cast: false });
  reserve(-0.6, -4.3, 3.6); reserve(-3.2, -4.3, 2); reserve(2, -4.3, 2);
  // control tower
  const tw = new T.Group(); tw.position.set(3.4, TOP, -4.6); world.add(tw);
  add(tw, new T.CylinderGeometry(0.42, 0.55, 3.4, 16), mat(0xf4f1ea), 0, 1.7, 0);
  add(tw, new T.CylinderGeometry(0.85, 0.65, 0.7, 16), glassMat(6, 1), 0, 3.7, 0);
  add(tw, new T.CylinderGeometry(0.95, 0.95, 0.12, 16), mat(0xf4f1ea), 0, 4.1, 0);
  add(tw, new T.CylinderGeometry(0.04, 0.04, 0.7, 6), mat(0xd9d9d9), 0, 4.5, 0);
  reserve(3.4, -4.6, 1.3);
  // apron and aircraft
  const apron = add(world, new T.BoxGeometry(4.2, 0.04, 3), mat(0xd7d9de, 0.9), 4.3, TOP + 0.02, -0.9, { cast: false, recv: true });
  reserve(4.3, -0.9, 2.2);
  const plane = new T.Group(); plane.position.set(4.3, TOP + 0.45, -0.9); plane.rotation.y = Math.PI / 2; world.add(plane);
  const fus = add(plane, new T.CylinderGeometry(0.32, 0.26, 3, 14), mat(0xffffff, 0.5), 0, 0, 0, { rx: Math.PI / 2 });
  add(plane, new T.SphereGeometry(0.32, 14, 10), mat(0xffffff, 0.5), 0, 0, 1.5, { s: [1, 1, 1.4] });
  add(plane, new T.BoxGeometry(3.2, 0.06, 0.7), mat(0xe9eef4, 0.5), 0, -0.05, 0.1);
  add(plane, new T.BoxGeometry(1.2, 0.05, 0.4), mat(0xe9eef4, 0.5), 0, 0.05, -1.35);
  add(plane, new T.BoxGeometry(0.06, 0.7, 0.5), mat(0x3aa0d8, 0.5), 0, 0.35, -1.3);
  add(plane, new T.BoxGeometry(0.66, 0.1, 2.2), mat(0x3aa0d8, 0.5), 0, 0.05, 0.1, { s: [1, 1, 1] }).position.y = 0.12;
  for (const s of [-1, 1]) add(plane, new T.CylinderGeometry(0.12, 0.12, 0.45, 10), mat(0xcfd6de), 0.75 * s, -0.2, 0.25, { rx: Math.PI / 2 });
  for (const [x, z] of [[-0.5, 0.2], [0.5, 0.2], [0, 1.2]]) add(plane, new T.CylinderGeometry(0.08, 0.08, 0.06, 10), mat(0x222222), x, -0.38, z, { rz: Math.PI / 2 });
  const planeHome = plane.position.clone();
  let pState = 'park', pT = 0, pNext = R(25, 40);
  actors.push((dt) => {
    pT += dt;
    if (pState === 'park' && pT > pNext) { pState = 'fly'; pT = 0; }
    if (pState === 'fly') {
      const u = pT / 22; // takeoff east, loop wide around the world, land back
      if (u >= 1) { pState = 'park'; pT = 0; pNext = R(30, 60); plane.position.copy(planeHome); plane.rotation.set(0, Math.PI / 2, 0); return; }
      let x, y, z, yaw, roll = 0;
      if (u < 0.15) { const k = u / 0.15; x = planeHome.x + k * k * 14; y = planeHome.y + Math.max(0, k - 0.4) * 9; z = planeHome.z; yaw = Math.PI / 2; }
      else if (u < 0.85) { const k = (u - 0.15) / 0.7, a = -Math.PI / 2 + k * Math.PI * 2; x = Math.cos(a) * 34 * -1 + 0; z = Math.sin(a) * 26; x = 18 + 16 * Math.sin(k * Math.PI * 2) * 0 + Math.cos(a + Math.PI) * 0; x = Math.sin(k * Math.PI * 2) * 34; z = -Math.cos(k * Math.PI * 2) * 26 + 26 - 0.9 - 26 * (1 - Math.cos(k * Math.PI * 2)) * 0; y = planeHome.y + 5.4 + Math.sin(k * Math.PI) * 4; yaw = Math.atan2(Math.cos(k * Math.PI * 2) * 34, Math.sin(k * Math.PI * 2) * 26); roll = -0.35; }
      else { const k = (u - 0.85) / 0.15; x = planeHome.x + (1 - k) * (1 - k) * 14 * 0 + (1 - k) * 0; y = planeHome.y + (1 - k) * 5.4; z = planeHome.z - (1 - k) * 0; x = planeHome.x - (1 - k) * 16; yaw = Math.PI / 2; }
      plane.position.set(x, y, z); plane.rotation.set(0, yaw, roll);
    }
  });
  // plaza details: planters and lamps
  for (const [x, z] of [[-2.9, 2.4], [2.9, 2.4], [-3.6, -1.4], [-2, -2.3]]) { add(world, new T.CylinderGeometry(0.55, 0.6, 0.35, 16), mat(0xd9b98a), x, TOP + 0.17, z); add(world, new T.IcosahedronGeometry(0.5, 1), mat(0x5fbb4a), x, TOP + 0.6, z); reserve(x, z, 0.9); }
  trees('round', scatter('hub', 6, 1.8));

  /* =================== ROUTES =================== */
  const routes = {
    au: makeRoute('au', [[0, 0.4], [-2.4, 2.1], [-4.6, 3.5], [-8.9, 6.1], [-10.8, 7.4], [-12.4, 8.2]], 2, 3),
    nz: makeRoute('nz', [[0, 0.4], [2.4, 2.1], [4.6, 3.5], [8.9, 6.1], [10.8, 7.4], [12.4, 8.2]], 2, 3),
    uk: makeRoute('uk', [[0, 0.4], [-2.6, -1.3], [-4.9, -2.9], [-8.7, -6.3], [-10.6, -7.6], [-12.2, -8.6]], 2, 3),
    ca: makeRoute('ca', [[0, 0.4], [2.6, -1.3], [4.9, -2.9], [8.7, -6.3], [10.6, -7.6], [12.2, -8.6]], 2, 3)
  };
  // destination plazas
  for (const k of Object.keys(routes)) { const e = routes[k].curve.getPointAt(1); add(world, new T.CylinderGeometry(1.35, 1.35, 0.05, 32), pave, e.x, TOP + 0.02, e.z, { cast: false, recv: true }); reserve(e.x, e.z, 3.2); }

  /* =================== AUSTRALIA (bottom left) =================== */
  const au = new T.Group(); world.add(au);
  // harbour inlet with sand beach
  const harb = new T.Mesh(new T.CircleGeometry(2.6, 32), new T.MeshStandardMaterial({ color: 0x2fb3cf, roughness: 0.3 })); harb.rotation.x = -Math.PI / 2; harb.position.set(-17.5, TOP + 0.03, 13.2); harb.scale.set(1.5, 1, 1); world.add(harb);
  const beach = new T.Mesh(new T.RingGeometry(2.6, 3.3, 32), sand); beach.rotation.x = -Math.PI / 2; beach.position.set(-17.5, TOP + 0.025, 13.2); beach.scale.set(1.5, 1, 1); world.add(beach);
  reserve(-17.5, 13.2, 4.6); reserve(-14, 13.2, 1.8);
  // Opera House-inspired shells on a sandstone podium
  const op = new T.Group(); op.position.set(-19.2, TOP, 8.4); op.rotation.y = 0.5; world.add(op);
  add(op, new T.BoxGeometry(4.2, 0.45, 2.4), mat(0xd9b98a), 0, 0.22, 0, { recv: true });
  // sail shells: spherical wedges (apex up, curved base on the podium), in rows that face the harbour
  const shellMat = new T.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.45, side: T.DoubleSide });
  const shell = (x, z, size, face, lean) => {
    const g = new T.SphereGeometry(1, 20, 12, -Math.PI / 4.2, Math.PI / 2.1, 0, Math.PI / 2);
    const m = add(op, g, shellMat, x, 0.44, z, { s: [size * 0.95, size * 1.45, size * 0.95] });
    m.rotation.set(0, face, lean); return m;
  };
  [[-1.45, 0.35, 1.05], [-0.55, 0.35, 1.25], [0.4, 0.35, 1.05], [1.2, 0.35, 0.8]].forEach(([x, z, sz]) => { shell(x, z, sz, 0, -0.18); shell(x + 0.25, z, sz * 0.82, Math.PI, 0.18); });
  [[-0.9, -0.65, 0.8], [0.05, -0.65, 0.66]].forEach(([x, z, sz]) => { shell(x, z, sz, 0, -0.18); shell(x + 0.2, z, sz * 0.8, Math.PI, 0.18); });
  reserve(-19.2, 8.4, 3.1); pickables.push(Object.assign(op, { userData: { dest: 'au' } }));
  // Harbour Bridge-inspired arch over the inlet
  const hb = new T.Group(); hb.position.set(-17.5, TOP, 13.2); world.add(hb);
  add(hb, new T.TorusGeometry(2.9, 0.12, 8, 40, Math.PI), mat(0x8a96a3, 0.6), 0, -0.2, 0);
  add(hb, new T.TorusGeometry(2.6, 0.08, 8, 40, Math.PI), mat(0x8a96a3, 0.6), 0, -0.2, 0.0, { s: [1, 0.86, 1] });
  add(hb, new T.BoxGeometry(6.6, 0.12, 0.7), mat(0x9aa6b2, 0.6), 0, 0.9, 0);
  for (let i = -5; i <= 5; i++) add(hb, new T.BoxGeometry(0.04, Math.max(0.05, 2.7 * Math.sqrt(Math.max(0, 1 - (i / 5.5) ** 2)) - 1.1), 0.04), mat(0x8a96a3), i * 0.5, 0.95 + Math.max(0, 2.7 * Math.sqrt(Math.max(0, 1 - (i / 5.5) ** 2)) - 1.1) / 2, 0, { cast: false });
  for (const s of [-1, 1]) add(hb, new T.BoxGeometry(0.5, 1.3, 0.8), mat(0xd9b98a), s * 3.2, 0.5, 0);
  // boats in the harbour and at sea
  function boat(px, pz, radius, speed, hull = 0xffffff, sail = 0xffffff) {
    const b = new T.Group(); world.add(b);
    add(b, new T.CylinderGeometry(0.28, 0.18, 0.9, 10, 1), mat(hull), 0, 0.12, 0, { rx: Math.PI / 2, s: [1, 1, 0.6] });
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute([0, 0.15, -0.25, 0, 1.0, -0.05, 0, 0.15, 0.35], 3)); sg.computeVertexNormals();
    add(b, sg, new T.MeshStandardMaterial({ color: sail, side: T.DoubleSide, roughness: 0.6 }), 0, 0.05, 0);
    add(b, new T.CylinderGeometry(0.02, 0.02, 0.9, 6), mat(0x8a5a3a), 0, 0.6, 0.0);
    const ph = R(0, 6);
    actors.push((dt, t) => { const a = ph + t * speed; b.position.set(px + Math.cos(a) * radius, 0.05 + Math.sin(t * 2 + ph) * 0.04, pz + Math.sin(a) * radius * 0.6); b.rotation.y = -a + (speed > 0 ? 0 : Math.PI); b.rotation.z = Math.sin(t * 1.7 + ph) * 0.06; });
    return b;
  }
  boat(-17.5, 13.4, 1.6, 0.18); boat(-6, 16, 4, -0.06, 0xffffff, 0xf4f4f4); boat(9, -20, 5, 0.05, 0xe84a3a); boat(27, 0, 3, -0.07); boat(-28, -1, 3, 0.08);
  // kangaroo that hops now and then
  function kangaroo(x, z) {
    const k = new T.Group(); k.position.set(x, TOP, z); world.add(k);
    const fur = mat(0xc98a4f), light = mat(0xe8c29a);
    const body = add(k, new T.SphereGeometry(0.38, 14, 10), fur, 0, 0.62, 0, { s: [0.85, 1.15, 1] });
    add(k, new T.SphereGeometry(0.24, 12, 10), light, 0, 0.58, 0.18, { s: [0.8, 1, 0.6], cast: false });
    const head = new T.Group(); head.position.set(0, 1.08, 0.12); k.add(head);
    add(head, new T.SphereGeometry(0.17, 12, 10), fur, 0, 0, 0, { s: [0.9, 0.95, 1.25] });
    const ears = [-1, 1].map(s => add(head, new T.ConeGeometry(0.06, 0.24, 8), fur, 0.08 * s, 0.2, -0.04, { rz: -0.2 * s }));
    for (const s of [-1, 1]) add(head, new T.SphereGeometry(0.025, 6, 6), mat(0x222222), 0.07 * s, 0.04, 0.17, { cast: false });
    add(k, new T.ConeGeometry(0.12, 1.0, 8), fur, 0, 0.35, -0.55, { rx: -1.15 });
    const legs = [-1, 1].map(s => add(k, new T.SphereGeometry(0.17, 10, 8), fur, 0.18 * s, 0.22, 0, { s: [0.7, 0.6, 1.6] }));
    for (const s of [-1, 1]) add(k, new T.SphereGeometry(0.06, 8, 6), fur, 0.14 * s, 0.68, 0.32, { s: [1, 1.6, 1] });
    let next = R(4, 7), hopT = -1, dir = R(0, 6), look = 0;
    actors.push((dt, t) => {
      next -= dt; ears.forEach((e, i) => e.rotation.x = Math.sin(t * 2.3 + i) * 0.15);
      if (hopT < 0 && next <= 0) { hopT = 0; next = R(5, 9); dir += R(-1.2, 1.2); }
      if (hopT >= 0) {
        hopT += dt; const u = Math.min(1, hopT / 0.6);
        k.position.y = TOP + Math.sin(u * Math.PI) * 0.55; const nx = k.position.x + Math.sin(dir) * dt * 1.6, nz = k.position.z + Math.cos(dir) * dt * 1.6;
        if (inside(islands.au.pts, nx, nz) && Math.hypot(nx - x, nz - z) < 2.6) { k.position.x = nx; k.position.z = nz; } else dir += Math.PI * dt * 3;
        k.rotation.y = dir; body.rotation.x = Math.sin(u * Math.PI) * 0.25; legs.forEach(l => l.rotation.x = -Math.sin(u * Math.PI) * 0.6);
        if (u >= 1) { hopT = -1; k.position.y = TOP; }
      } else { look = Math.sin(t * 0.6) * 0.5; head.rotation.y = look; }
    });
    reserve(x, z, 3);
  }
  kangaroo(-13.5, 13.2);
  // campus and skyline
  const auUni = new T.Group(); auUni.position.set(-21.3, TOP, 11.6); world.add(auUni);
  add(auUni, new T.BoxGeometry(2.2, 1.2, 1.4), glassMat(4, 2), 0, 0.6, 0); add(auUni, new T.BoxGeometry(2.4, 0.12, 1.6), mat(0xf4f1ea), 0, 1.25, 0); reserve(-21.3, 11.6, 1.8);
  [[-20, 5.8, 1.6], [-18.6, 5.2, 2.3], [-17.3, 5.6, 1.4]].forEach(([x, z, h]) => { add(world, new T.BoxGeometry(0.9, h, 0.9), glassMat(2, Math.ceil(h * 2)), x, TOP + h / 2, z); reserve(x, z, 1); });
  flag(-11.6, 11.4, 2.2, g => { g.fillStyle = '#012169'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#ffffff'; for (const [x, y] of [[70, 18], [80, 32], [70, 48], [60, 30], [24, 50]]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } g.fillStyle = '#c8102e'; g.fillRect(0, 13, 48, 6); g.fillRect(21, 0, 6, 32); });
  trees('euc', scatter('au', 7, 1.6)); trees('palm', scatter('au', 5, 1.6)); trees('round', scatter('au', 6, 1.6));
  sign('au', 'Australia', '#3f6fe0', -12.6, 13.2, 0.15);

  /* =================== NEW ZEALAND (bottom right) =================== */
  // mountains with snow caps
  [[20.5, 5.2, 2.6, 3.4], [22.6, 6.6, 2.1, 2.6], [18.4, 5.0, 1.8, 2.2]].forEach(([x, z, r, h]) => {
    add(world, new T.ConeGeometry(r, h, 18), mat(0x7d9a8c), x, TOP + h / 2, z);
    add(world, new T.ConeGeometry(r * 0.42, h * 0.42, 18), mat(0xffffff, 0.6), x, TOP + h - h * 0.21 + 0.01, z, { cast: false });
    reserve(x, z, r + 0.4);
  });
  // rolling hills
  [[13.5, 14.2, 2.2], [17.2, 14.5, 1.8], [21, 11.8, 1.6]].forEach(([x, z, r]) => { add(world, new T.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x6cc251), x, TOP - 0.1, z, { s: [1, 0.35, 1], recv: true }); });
  // lake and waterfall
  const lake = new T.Mesh(new T.CircleGeometry(1.7, 28), new T.MeshStandardMaterial({ color: 0x34c5d4, roughness: 0.25 })); lake.rotation.x = -Math.PI / 2; lake.position.set(19.6, TOP + 0.03, 8.6); lake.scale.set(1.3, 1, 1); world.add(lake); reserve(19.6, 8.6, 2.4);
  const wfTex = (() => { const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d'); for (let y = 0; y < 64; y += 8) { g.fillStyle = y % 16 ? '#bff1f7' : '#7fdbe8'; g.fillRect(0, y, 32, 8); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
  const wf = add(world, new T.PlaneGeometry(0.7, 1.6), new T.MeshStandardMaterial({ map: wfTex, transparent: true, opacity: 0.9, roughness: 0.2 }), 20.6, TOP + 0.85, 7.25, { cast: false, rx: -0.25 });
  actors.push((dt) => { wfTex.offset.y += dt * 1.2; });
  // Sky Tower-inspired landmark
  const sky = new T.Group(); sky.position.set(16.6, TOP, 5.6); world.add(sky);
  add(sky, new T.CylinderGeometry(0.16, 0.3, 5.2, 12), mat(0xe9edf0), 0, 2.6, 0);
  add(sky, new T.CylinderGeometry(0.55, 0.45, 0.55, 16), glassMat(6, 1), 0, 4.6, 0);
  add(sky, new T.CylinderGeometry(0.62, 0.62, 0.1, 16), mat(0xe9edf0), 0, 4.95, 0);
  add(sky, new T.CylinderGeometry(0.03, 0.05, 1.4, 6), mat(0xd9d9d9), 0, 5.8, 0);
  reserve(16.6, 5.6, 1); pickables.push(Object.assign(sky, { userData: { dest: 'nz' } }));
  // campus and countryside houses
  const nzUni = new T.Group(); nzUni.position.set(21.5, TOP, 13.6); world.add(nzUni);
  add(nzUni, new T.BoxGeometry(2.6, 1.1, 1.3), mat(0xf1e6cf), 0, 0.55, 0); const nzr = new T.CylinderGeometry(0.01, 1.7, 0.7, 4); nzr.rotateY(Math.PI / 4); add(nzUni, nzr, mat(0x4d6fb3), 0, 1.45, 0, { s: [1, 1, 0.55] });
  for (let i = -2; i <= 2; i++) add(nzUni, new T.BoxGeometry(0.28, 0.4, 0.03), mat(0x9fd3ef, 0.3), i * 0.48, 0.6, 0.66, { cast: false });
  reserve(21.5, 13.6, 1.9);
  house(12.6, 13.6, 1.1, 1, 0.8, 0xfff3e0, 0xd2694a, 0.2); house(17.6, 11.6, 1, 0.9, 0.7, 0xf6efe4, 0x4d6fb3, -0.3);
  // farm fence
  const fence = new T.Group(); world.add(fence);
  for (let i = 0; i <= 10; i++) { const a = -0.4 + i * 0.16, x = 15.8 + Math.cos(a) * 3.6, z = 13.6 + Math.sin(a) * 1.4; add(fence, new T.BoxGeometry(0.08, 0.5, 0.08), mat(0xc9a06e), x, TOP + 0.25, z); }
  // sheep: graze, look up, take small steps
  function sheep(x, z) {
    const s = new T.Group(); s.position.set(x, TOP, z); s.rotation.y = R(0, 6); world.add(s);
    const wool = mat(0xfbfaf6, 0.95), face = mat(0x2b2623);
    for (let i = 0; i < 7; i++) add(s, new T.SphereGeometry(0.22, 10, 8), wool, R(-0.18, 0.18), 0.45 + R(-0.05, 0.08), R(-0.25, 0.25));
    const head = new T.Group(); head.position.set(0, 0.48, 0.38); s.add(head);
    add(head, new T.SphereGeometry(0.13, 10, 8), face, 0, 0, 0.05, { s: [0.85, 1, 1.25] });
    const ears = [-1, 1].map(k => add(head, new T.SphereGeometry(0.06, 8, 6), face, 0.12 * k, 0.04, 0, { s: [1.6, 0.6, 0.8] }));
    for (const [a, b] of [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]]) add(s, new T.CylinderGeometry(0.04, 0.04, 0.3, 6), face, a, 0.15, b);
    let mode = 'graze', mt = R(3, 7), stepT = 0, dir = s.rotation.y;
    actors.push((dt, t) => {
      mt -= dt; ears.forEach((e, i) => e.rotation.z = Math.sin(t * 3 + i + x) * 0.25);
      if (mt <= 0) { const r = rnd(); mode = r < 0.5 ? 'graze' : r < 0.8 ? 'look' : 'walk'; mt = mode === 'walk' ? R(1.2, 2.2) : R(3, 7); dir += R(-1, 1); }
      head.rotation.x += ((mode === 'graze' ? 0.75 + Math.sin(t * 6) * 0.05 : -0.1) - head.rotation.x) * Math.min(1, dt * 3);
      if (mode === 'walk') { const nx = s.position.x + Math.sin(dir) * dt * 0.35, nz = s.position.z + Math.cos(dir) * dt * 0.35; if (Math.hypot(nx - x, nz - z) < 1.4) { s.position.x = nx; s.position.z = nz; } s.rotation.y += (dir - s.rotation.y) * dt * 2; s.position.y = TOP + Math.abs(Math.sin(t * 9)) * 0.02; }
    });
    reserve(x, z, 1.6);
  }
  sheep(14.8, 12.6); sheep(16.6, 12.9); sheep(15.4, 14.4);
  // kiwi bird
  const kiwi = new T.Group(); kiwi.position.set(19, TOP, 12.6); world.add(kiwi);
  add(kiwi, new T.SphereGeometry(0.2, 12, 10), mat(0x7a5a3a, 0.95), 0, 0.2, 0, { s: [1, 0.85, 1.15] });
  add(kiwi, new T.SphereGeometry(0.09, 10, 8), mat(0x7a5a3a, 0.95), 0, 0.3, 0.2);
  add(kiwi, new T.CylinderGeometry(0.012, 0.02, 0.28, 6), mat(0xd9c08a), 0, 0.24, 0.37, { rx: 1.2 });
  actors.push((dt, t) => { const a = t * 0.12; kiwi.position.x = 19 + Math.cos(a) * 1.1; kiwi.position.z = 11.6 + Math.sin(a) * 0.7; kiwi.rotation.y = -a; kiwi.position.y = TOP + Math.abs(Math.sin(t * 8)) * 0.03; });
  reserve(19, 11.6, 1.8);
  flag(11.6, 11.6, 2.2, g => { g.fillStyle = '#012169'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#c8102e'; for (const [x, y] of [[66, 18], [78, 30], [66, 48], [56, 32]]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } g.fillRect(0, 13, 48, 6); g.fillRect(21, 0, 6, 32); });
  trees('round', scatter('nz', 9, 1.6));
  sign('nz', 'New\nZealand', '#8a5fd0', 13.2, 15.2, -0.15);

  /* =================== UNITED KINGDOM (top left) =================== */
  // university: red brick, slate roofs, a clock tower
  const ukU = new T.Group(); ukU.position.set(-17.4, TOP, -14.6); world.add(ukU);
  const brick = mat(0xb5553d), stone = mat(0xe3cfa8), slate = mat(0x4b5468);
  add(ukU, new T.BoxGeometry(5.2, 1.5, 1.6), brick, 0, 0.75, 0, { recv: true });
  const sr = new T.CylinderGeometry(0.01, 1.3, 0.9, 4); sr.rotateY(Math.PI / 4); add(ukU, sr, slate, 0, 1.95, 0, { s: [2.85, 1, 0.9] });
  for (let i = -4; i <= 4; i++) if (i) { add(ukU, new T.BoxGeometry(0.28, 0.45, 0.04), mat(0xbfe3f5, 0.3), i * 0.52, 0.95, 0.81, { cast: false }); add(ukU, new T.BoxGeometry(0.34, 0.06, 0.06), stone, i * 0.52, 0.7, 0.82, { cast: false }); }
  for (const s of [-1, 1]) { add(ukU, new T.BoxGeometry(0.25, 0.7, 0.25), brick, s * 2.1, 2.2, -0.2); }
  smoke(-19.5, TOP + 2.6, -14.8); smoke(-15.3, TOP + 2.6, -14.8);
  const tower = new T.Group(); tower.position.set(0, 0, 0.6); ukU.add(tower);
  add(tower, new T.BoxGeometry(1.1, 3.6, 1.1), stone, 0, 1.8, 0);
  add(tower, new T.BoxGeometry(0.6, 1, 0.08), mat(0x6a3a28), 0, 0.5, 0.56, { cast: false });
  clock(tower, 2.85, 0.56, 0.36);
  const sp = new T.ConeGeometry(0.75, 1.5, 4); sp.rotateY(Math.PI / 4); add(tower, sp, slate, 0, 4.35, 0);
  reserve(-17.4, -14.6, 3.4); pickables.push(Object.assign(ukU, { userData: { dest: 'uk' } }));
  // Elizabeth Tower-inspired clock tower
  const et = new T.Group(); et.position.set(-21.6, TOP, -10.2); world.add(et);
  add(et, new T.BoxGeometry(0.9, 4.2, 0.9), mat(0xd9c08a), 0, 2.1, 0);
  add(et, new T.BoxGeometry(1.05, 1.0, 1.05), mat(0xcdb07a), 0, 4.5, 0);
  clock(et, 4.5, 0.53, 0.38);
  const etSp = new T.ConeGeometry(0.62, 1.7, 4); etSp.rotateY(Math.PI / 4); add(et, etSp, mat(0x4b5468), 0, 5.85, 0);
  reserve(-21.6, -10.2, 1.2); pickables.push(Object.assign(et, { userData: { dest: 'uk' } }));
  // canal with a Tower Bridge-inspired crossing
  const canal = ribbon([V3(-23.5, TOP, -7.8), V3(-20, TOP, -6.9), V3(-16.5, TOP, -6.4), V3(-13.8, TOP, -6.9)], 1.1, new T.MeshStandardMaterial({ color: 0x2fb3cf, roughness: 0.25 }), 0.02);
  reserve(-20, -6.9, 1.3); reserve(-16.5, -6.4, 1.3); reserve(-22.5, -7.6, 1.2);
  const tb = new T.Group(); tb.position.set(-19.2, TOP, -6.75); tb.rotation.y = -0.15; world.add(tb);
  for (const s of [-1, 1]) { add(tb, new T.BoxGeometry(0.55, 1.9, 0.55), stone, 0, 0.95, s * 0.8); const c = new T.ConeGeometry(0.4, 0.6, 4); c.rotateY(Math.PI / 4); add(tb, c, slate, 0, 2.2, s * 0.8); }
  add(tb, new T.BoxGeometry(0.4, 0.12, 1.1), mat(0x6ea8e8), 0, 1.6, 0); add(tb, new T.BoxGeometry(0.45, 0.12, 1.1), mat(0x9aa6b2), 0, 0.3, 0);
  // bus loop road and a red double-decker that stops at a bus stop
  const busCurve = new T.CatmullRomCurve3([V3(-14.2, TOP, -12.2), V3(-12, TOP, -13.8), V3(-13.2, TOP, -16.2), V3(-16.6, TOP, -17.2), V3(-20.5, TOP, -16.6), V3(-22.4, TOP, -13.4), V3(-20.6, TOP, -11.6), V3(-17.2, TOP, -11.8)], true, 'centripetal');
  const busPts = busCurve.getSpacedPoints(160); ribbon(busPts, 1.0, mat(0x9aa9bb, 0.9), 0.025);
  busPts.forEach(p => reserved.push([p.x, p.z, 0.9]));
  const bus = new T.Group(); world.add(bus);
  const red = mat(0xd9302c, 0.6);
  add(bus, new T.BoxGeometry(0.55, 0.9, 1.4), red, 0, 0.6, 0);
  for (const y of [0.45, 0.85]) for (const s of [-1, 1]) add(bus, new T.BoxGeometry(0.02, 0.2, 1.15), mat(0xcfeaf7, 0.3), s * 0.28, y, 0, { cast: false });
  add(bus, new T.BoxGeometry(0.5, 0.2, 0.02), mat(0xcfeaf7, 0.3), 0, 0.85, 0.71, { cast: false });
  const wheels = [];
  for (const [x, z] of [[-0.28, 0.45], [0.28, 0.45], [-0.28, -0.45], [0.28, -0.45]]) wheels.push(add(bus, new T.CylinderGeometry(0.14, 0.14, 0.1, 12), mat(0x222222), x, 0.15, z, { rz: Math.PI / 2 }));
  const stopU = 0.32, stopP = busCurve.getPointAt(stopU);
  const shelter = new T.Group(); shelter.position.set(stopP.x - 1, TOP, stopP.z + 0.2); world.add(shelter);
  add(shelter, new T.BoxGeometry(0.8, 0.06, 0.45), red, 0, 0.75, 0); add(shelter, new T.BoxGeometry(0.05, 0.75, 0.05), mat(0x333333), 0.35, 0.37, 0); add(shelter, new T.BoxGeometry(0.05, 0.75, 0.05), mat(0x333333), -0.35, 0.37, 0);
  let busU = 0.05, busV = 0, busWait = 0;
  actors.push((dt) => {
    const L = busCurve.getLength(), max = 1.2;
    const d = (stopU - busU + 1) % 1;
    if (busWait > 0) { busWait -= dt; busV = 0; }
    else { const target = d < 0.06 ? Math.max(0.1, d / 0.06 * max) : max; busV += (target - busV) * Math.min(1, dt * 1.5); if (d < 0.003) { busWait = R(2, 4); busU = stopU + 0.004; } }
    busU = (busU + busV * dt / L) % 1;
    const p = busCurve.getPointAt(busU), tg = busCurve.getTangentAt(busU);
    bus.position.set(p.x, TOP, p.z); bus.rotation.y = Math.atan2(tg.x, tg.z);
    wheels.forEach(w => w.rotation.x -= busV * dt / 0.14);
  });
  // phone box, lamps, townhouses
  const pb = new T.Group(); pb.position.set(-13.6, TOP, -10.9); world.add(pb);
  add(pb, new T.BoxGeometry(0.4, 0.95, 0.4), red, 0, 0.48, 0); add(pb, new T.BoxGeometry(0.45, 0.08, 0.45), red, 0, 1.0, 0); add(pb, new T.BoxGeometry(0.3, 0.45, 0.02), mat(0xcfeaf7, 0.3), 0, 0.55, 0.21, { cast: false });
  reserve(-13.6, -10.9, 0.6);
  for (const [x, z] of [[-11.8, -9.6], [-14.4, -8.4]]) { add(world, new T.CylinderGeometry(0.04, 0.05, 1.4, 6), mat(0x2f3540), x, TOP + 0.7, z); add(world, new T.SphereGeometry(0.12, 8, 6), mat(0xfff2c4, 0.3, { emissive: 0x332200 }), x, TOP + 1.45, z, { cast: false }); reserve(x, z, 0.4); }
  house(-23.2, -13.6, 1, 0.9, 1.0, 0xb5553d, 0x4b5468, 0.4); house(-11.6, -14.4, 1, 0.9, 1.0, 0xc8684e, 0x4b5468, -0.4);
  flag(-13.4, -16.4, 2.2, g => { g.fillStyle = '#012169'; g.fillRect(0, 0, 96, 64); g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(96, 64); g.moveTo(96, 0); g.lineTo(0, 64); g.stroke(); g.strokeStyle = '#c8102e'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(40, 0, 16, 64); g.fillRect(0, 24, 96, 16); g.fillStyle = '#c8102e'; g.fillRect(43, 0, 10, 64); g.fillRect(0, 27, 96, 10); });
  trees('round', scatter('uk', 8, 1.6));
  sign('uk', 'United\nKingdom', '#ec5a4a', -22.4, -8.0, 0.2);

  /* =================== CANADA (top right) =================== */
  // mountains
  [[22.5, -16.2, 2.8, 3.8], [19.6, -17.2, 2.2, 2.8]].forEach(([x, z, r, h]) => { add(world, new T.ConeGeometry(r, h, 18), mat(0x86939e), x, TOP + h / 2, z); add(world, new T.ConeGeometry(r * 0.45, h * 0.45, 18), mat(0xffffff, 0.6), x, TOP + h - h * 0.225 + 0.01, z, { cast: false }); reserve(x, z, r + 0.3); });
  // CN Tower-inspired landmark and skyline
  const cn = new T.Group(); cn.position.set(17.4, TOP, -15.6); world.add(cn);
  add(cn, new T.CylinderGeometry(0.14, 0.42, 6.4, 12), mat(0xe3e5e8), 0, 3.2, 0);
  add(cn, new T.TorusGeometry(0.48, 0.16, 10, 24), mat(0xd2d6db), 0, 4.6, 0, { rx: Math.PI / 2 });
  add(cn, new T.SphereGeometry(0.42, 16, 12), glassMat(6, 1), 0, 4.75, 0, { s: [1, 0.7, 1] });
  add(cn, new T.CylinderGeometry(0.03, 0.08, 2.2, 6), mat(0xcfd3d8), 0, 7.4, 0);
  reserve(17.4, -15.6, 1); pickables.push(Object.assign(cn, { userData: { dest: 'ca' } }));
  [[15.6, -16.4, 1.8], [16.4, -17.2, 2.6], [18.8, -16.6, 2.1], [14.6, -15.4, 1.3]].forEach(([x, z, h]) => { add(world, new T.BoxGeometry(0.85, h, 0.85), glassMat(2, Math.ceil(h * 2)), x, TOP + h / 2, z); reserve(x, z, 0.9); });
  // glass campus
  const caU = new T.Group(); caU.position.set(13.4, TOP, -12.6); world.add(caU);
  add(caU, new T.BoxGeometry(2.6, 1.3, 1.5), glassMat(5, 2), 0, 0.65, 0); add(caU, new T.BoxGeometry(1.3, 0.9, 1.3), mat(0xe8dcc6), -1.7, 0.45, 0); add(caU, new T.BoxGeometry(2.8, 0.1, 1.7), mat(0xf4f1ea), 0, 1.35, 0);
  reserve(13.4, -12.6, 2.4);
  // lake, dock and canoe
  const caLake = new T.Mesh(new T.CircleGeometry(1.9, 28), new T.MeshStandardMaterial({ color: 0x2fb3cf, roughness: 0.25 })); caLake.rotation.x = -Math.PI / 2; caLake.position.set(20.6, TOP + 0.03, -9.4); caLake.scale.set(1.3, 1, 1); world.add(caLake); reserve(20.6, -9.4, 2.6);
  add(world, new T.BoxGeometry(1.8, 0.08, 0.5), mat(0xb98a55), 18.2, TOP + 0.1, -8.4);
  const canoe = new T.Group(); world.add(canoe);
  add(canoe, new T.SphereGeometry(0.4, 12, 8), mat(0xd9302c, 0.6), 0, 0.06, 0, { s: [0.32, 0.25, 1.3] });
  actors.push((dt, t) => { const a = t * 0.15; canoe.position.set(20.6 + Math.cos(a) * 1.4, TOP + 0.05, -9.4 + Math.sin(a) * 0.8); canoe.rotation.y = -a; });
  // cabins with smoke
  house(22.8, -12.4, 0.9, 0.8, 0.6, 0xa0703f, 0x6b3a2a, -0.4); smoke(22.9, TOP + 1.3, -12.4);
  house(12.0, -16.0, 0.9, 0.8, 0.6, 0xa0703f, 0x6b3a2a, 0.3); smoke(12.1, TOP + 1.3, -16);
  // deer that looks around
  const deer = new T.Group(); deer.position.set(23.2, TOP, -10.0); deer.rotation.y = -1.2; world.add(deer);
  const dc = mat(0xa46a3c);
  add(deer, new T.SphereGeometry(0.25, 12, 8), dc, 0, 0.6, 0, { s: [0.75, 0.75, 1.4] });
  for (const [x, z] of [[-0.1, 0.22], [0.1, 0.22], [-0.1, -0.22], [0.1, -0.22]]) add(deer, new T.CylinderGeometry(0.03, 0.03, 0.45, 6), dc, x, 0.25, z);
  const dh = new T.Group(); dh.position.set(0, 0.88, 0.3); deer.add(dh); add(dh, new T.SphereGeometry(0.11, 10, 8), dc, 0, 0, 0.06, { s: [0.85, 0.9, 1.3] });
  for (const s of [-1, 1]) add(dh, new T.CylinderGeometry(0.012, 0.015, 0.3, 5), mat(0x6b4a2e), 0.06 * s, 0.18, 0, { rz: -0.4 * s });
  let dl = 0, dn = 2; actors.push((dt, t) => { dn -= dt; if (dn <= 0) { dl = R(-0.9, 0.9); dn = R(2, 5); } dh.rotation.y += (dl - dh.rotation.y) * dt * 2.5; });
  reserve(23.2, -10, 1.2);
  // falling maple leaves
  const leafG = new T.PlaneGeometry(0.14, 0.14), leaves = [];
  for (let i = 0; i < (hq ? 22 : 10); i++) { const l = add(world, leafG, new T.MeshStandardMaterial({ color: rnd() < 0.5 ? 0xe0442f : 0xf07a2f, side: T.DoubleSide }), 0, -5, 0, { cast: false }); l.userData = { x: R(12, 22), z: R(-15, -8), y: R(0, 3), s: R(0.3, 0.6), p: R(0, 6) }; leaves.push(l); }
  actors.push((dt, t) => leaves.forEach(l => { const u = l.userData; u.y -= dt * u.s; if (u.y < 0) u.y = R(2.5, 3.5); l.position.set(u.x + Math.sin(t + u.p) * 0.3, TOP + u.y, u.z + Math.cos(t * 0.7 + u.p) * 0.2); l.rotation.set(t * 2 + u.p, t + u.p, 0); }));
  flag(11.8, -9.8, 2.2, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#d52b1e'; g.fillRect(0, 0, 24, 64); g.fillRect(72, 0, 24, 64); g.beginPath(); g.moveTo(48, 14); g.lineTo(56, 30); g.lineTo(64, 26); g.lineTo(58, 42); g.lineTo(48, 38); g.lineTo(38, 42); g.lineTo(32, 26); g.lineTo(40, 30); g.closePath(); g.fill(); g.fillRect(46, 38, 4, 12); });
  trees('maple', scatter('ca', 9, 1.6)); trees('pine', scatter('ca', 8, 1.4));
  sign('ca', 'Canada', '#26a69a', 22.8, -7.4, -0.2);

  /* ---------- flowers, clouds, birds ---------- */
  ['hub', 'au', 'nz', 'uk', 'ca'].forEach(k => {
    const spots = scatter(k, hq ? 9 : 5, 0.9);
    const cols = [0xf28bb8, 0xb58be8, 0xf5d042, 0xffffff];
    const inst = new T.InstancedMesh(new T.IcosahedronGeometry(0.16, 0), mat(0xffffff, 0.9), spots.length * 5), m4 = new T.Matrix4(), col = new T.Color();
    let n = 0; spots.forEach(([x, z], i) => { for (let j = 0; j < 5; j++) { m4.makeTranslation(x + R(-0.35, 0.35), TOP + 0.15, z + R(-0.35, 0.35)); inst.setMatrixAt(n, m4); inst.setColorAt(n++, col.setHex(cols[(i + j) % cols.length])); } });
    const bush = new T.InstancedMesh(new T.IcosahedronGeometry(0.35, 1), mat(0x4fa83f), spots.length); spots.forEach(([x, z], i) => { m4.makeTranslation(x, TOP + 0.15, z); bush.setMatrixAt(i, m4); });
    bush.castShadow = true; world.add(bush); world.add(inst);
  });
  const clouds = [];
  for (let i = 0; i < 7; i++) {
    const c = new T.Group(); for (let j = 0; j < 4; j++) add(c, new T.SphereGeometry(R(0.8, 1.4), 12, 10), mat(0xffffff, 1), j * 1.1 - 1.6, R(-0.2, 0.3), R(-0.4, 0.4), { cast: false });
    c.position.set(R(-40, 40), R(9, 12), R(-30, -14)); c.userData.v = R(0.2, 0.5); world.add(c); clouds.push(c);
  }
  actors.push((dt) => clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > 45) c.position.x = -45; }));
  const birds = new T.Group(); world.add(birds);
  for (let i = 0; i < 4; i++) { const b = new T.Group(); for (const s of [-1, 1]) add(b, new T.BoxGeometry(0.4, 0.03, 0.12), mat(0x334455), 0.2 * s, 0, 0, { cast: false }); b.position.set(i * 0.8, (i % 2) * 0.3, -i * 0.5); birds.add(b); }
  let bT = -1, bNext = R(6, 12);
  actors.push((dt, t) => {
    bNext -= dt;
    if (bT < 0 && bNext <= 0) { bT = 0; birds.position.set(-40, 8, R(-10, 6)); }
    if (bT >= 0) { bT += dt; birds.position.x += dt * 5; birds.children.forEach((b, i) => b.children.forEach((w, j) => w.rotation.z = Math.sin(t * 10 + i) * 0.5 * (j ? 1 : -1))); if (birds.position.x > 40) { bT = -1; bNext = R(15, 25); } }
    else birds.position.y = -20;
  });

  // destination data used by the journey controller
  const dests = {};
  // camera position and look-at for each arrival, chosen so no sign or building sits between the camera and Shuvo
  const camFor = { au: [V3(-3.5, 10.5, 12.5), V3(-15.6, 1.4, 9.6)], nz: [V3(3.5, 10.5, 13), V3(16.4, 1.4, 9.2)], uk: [V3(-4.5, 11, 0.5), V3(-16.8, 1.6, -11)], ca: [V3(4.5, 11, 0.5), V3(16.8, 1.6, -11)] };
  for (const k of ['au', 'nz', 'uk', 'ca']) dests[k] = Object.assign({ key: k, cam: camFor[k] }, routes[k]);
  return {
    dests, hub: { pos: V3(0, TOP, 0.4) }, pickables, top: TOP,
    setPaused(b) { paused = b; },
    update(dt, t) { if (paused) return; for (const a of actors) a(dt, t); }
  };
};
})(window.NSW);
