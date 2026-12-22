// Sharowar Shuvo: procedural articulated clay character for the 3D world (Three.js r128).
// Replaceable: anything that exposes the same interface (object3D, setState, play, lookAt, update)
// can stand in, e.g. a sculpted and rigged GLB wrapped in a small adapter later.
// Interface:
//   const c = new NSW.ShuvoCharacter();  scene.add(c.object3D);
//   c.setMove(speed)          // world units per second, drives the walk cycle (0 = standing)
//   c.play('wave' | 'present' | 'point')   // one-off gestures, blended in and out
//   c.faceYaw(radians)        // turn smoothly; 0 faces the visitor (+z)
//   c.update(dt, time)        // call every frame
// Both hands are always empty.
window.NSW = window.NSW || {};
(function (NS) {
if (!window.THREE) return;
const T = THREE;
const clay = (hex, rough = 0.82) => new T.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0 });
const lerp = (a, b, k) => a + (b - a) * k;
const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

function striped() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = '#f4f7fb'; g.fillRect(0, 0, 64, 64);
  for (let x = 0; x < 64; x += 8) { g.fillStyle = x % 16 ? '#6f95d6' : '#8db07a'; g.fillRect(x, 0, 4, 64); }
  const tex = new T.CanvasTexture(c); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(3, 2);
  return new T.MeshStandardMaterial({ map: tex, roughness: 0.9 });
}
function mesh(geo, mat, x = 0, y = 0, z = 0, shadow = true) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; return m; }
function pivot(parent, x, y, z) { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; }
function limb(r1, r2, len, mat) { const g = new T.CylinderGeometry(r1, r2, len, 14, 1); g.translate(0, -len / 2, 0); return new T.Mesh(g, mat); }

class ShuvoCharacter {
  constructor() {
    const M = {
      skin: clay(0xd99a6c, 0.65), suit: clay(0x5b321f), suitDark: clay(0x452414), shirt: striped(),
      hair: clay(0x1a1512, 0.95), hairHi: clay(0x2a221d, 0.95), fade: clay(0xa8735a, 0.9), beard: clay(0x1c1613, 0.95), beardHi: clay(0x2c2420, 0.95), skinDark: clay(0xb57650, 0.7), mole: clay(0x9a5a3c, 0.8), shoe: clay(0x3a2214, 0.45), lens: new T.MeshStandardMaterial({ color: 0x8e2a2a, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.72 }),
      frame: new T.MeshStandardMaterial({ color: 0xd4a640, roughness: 0.3, metalness: 0.6 }), eyeW: new T.MeshStandardMaterial({ color: 0xf6f1ec, roughness: 0.6, side: T.DoubleSide }), eye: clay(0x241812, 0.4), mouth: new T.MeshStandardMaterial({ color: 0x5e1c1c, roughness: 0.7, side: T.DoubleSide }), lip: clay(0xc7766a, 0.6), blush: new T.MeshStandardMaterial({ color: 0xe08a7c, roughness: 0.9, transparent: true, opacity: 0.45 }),
      watch: clay(0xb9c0c8, 0.35), button: clay(0x2a160c, 0.5)
    };
    const root = this.object3D = new T.Group(); root.name = 'Shuvo';
    const body = this.body = pivot(root, 0, 0, 0);
    // legs
    this.legs = [-1, 1].map(s => {
      const hip = pivot(body, 0.17 * s, 0.98, 0);
      hip.add(limb(0.15, 0.13, 0.44, M.suit));
      const knee = pivot(hip, 0, -0.44, 0);
      knee.add(limb(0.13, 0.12, 0.4, M.suit));
      const ankle = pivot(knee, 0, -0.42, 0);
      const shoe = new T.Mesh(new T.SphereGeometry(0.13, 16, 12), M.shoe); shoe.scale.set(1, 0.55, 1.9); shoe.position.set(0, -0.06, 0.09); shoe.castShadow = true; ankle.add(shoe);
      return { hip, knee, ankle };
    });
    // hips and torso
    const pelvis = mesh(new T.SphereGeometry(0.33, 20, 14), M.suit, 0, 1.0, 0); pelvis.scale.set(1.05, 0.55, 0.8); body.add(pelvis);
    const chest = this.chest = pivot(body, 0, 1.0, 0);
    const jacket = mesh(new T.CylinderGeometry(0.36, 0.38, 0.72, 22), M.suit, 0, 0.36, 0); chest.add(jacket);
    const shoulders = mesh(new T.SphereGeometry(0.37, 22, 14), M.suit, 0, 0.72, 0); shoulders.scale.set(1.15, 0.42, 0.85); chest.add(shoulders);
    const hem = mesh(new T.CylinderGeometry(0.385, 0.4, 0.12, 22), M.suitDark, 0, 0.02, 0); chest.add(hem);
    // open collar shirt (V) and lapels
    const v = new T.Shape(); v.moveTo(-0.13, 0.78); v.lineTo(0.13, 0.78); v.lineTo(0, 0.48); v.lineTo(-0.13, 0.78);
    const shirt = new T.Mesh(new T.ShapeGeometry(v), M.shirt); shirt.position.z = 0.345; chest.add(shirt);
    for (const s of [-1, 1]) {
      const lap = mesh(new T.BoxGeometry(0.09, 0.34, 0.03), M.suitDark, 0.11 * s, 0.6, 0.34); lap.rotation.z = 0.42 * s; chest.add(lap);
      const col = mesh(new T.BoxGeometry(0.2, 0.16, 0.025), M.shirt, 0.16 * s, 0.74, 0.31); col.rotation.z = -0.75 * s; col.rotation.x = -0.35; chest.add(col);
      const col2 = mesh(new T.BoxGeometry(0.12, 0.13, 0.025), M.shirt, 0.08 * s, 0.82, 0.25); col2.rotation.z = -0.3 * s; col2.rotation.x = -0.6; chest.add(col2);
    }
    for (const [x, y] of [[-0.11, 0.38], [0.11, 0.38], [-0.11, 0.22], [0.11, 0.22], [-0.11, 0.06], [0.11, 0.06]]) chest.add(mesh(new T.SphereGeometry(0.026, 10, 8), M.button, x, y, 0.372, false));
    const pocket = mesh(new T.BoxGeometry(0.16, 0.02, 0.02), M.suitDark, 0.2, 0.18, 0.37, false); chest.add(pocket);
    const pocket2 = pocket.clone(); pocket2.position.x = -0.2; chest.add(pocket2);
    // arms
    this.arms = [-1, 1].map(s => {
      const sh = pivot(chest, 0.44 * s, 0.68, 0);
      sh.add(limb(0.12, 0.11, 0.4, M.suit));
      const el = pivot(sh, 0, -0.4, 0);
      el.add(limb(0.11, 0.1, 0.34, M.suit));
      const cuff = mesh(new T.CylinderGeometry(0.095, 0.095, 0.05, 14), M.shirt, 0, -0.36, 0, false); el.add(cuff);
      const wr = pivot(el, 0, -0.38, 0);
      const palm = mesh(new T.SphereGeometry(0.095, 16, 12), M.skin, 0, -0.06, 0); palm.scale.set(0.8, 1.05, 0.55); wr.add(palm);
      const fingers = mesh(new T.SphereGeometry(0.06, 12, 10), M.skin, 0, -0.15, 0.005); fingers.scale.set(1.15, 1.05, 0.6); wr.add(fingers);
      const thumb = mesh(new T.CylinderGeometry(0.025, 0.022, 0.08, 8), M.skin, 0.06 * -s, -0.08, 0.04); thumb.rotation.z = 0.6 * s; wr.add(thumb);
      if (s < 0) { const w = mesh(new T.TorusGeometry(0.09, 0.018, 8, 18), M.watch, 0, -0.33, 0, false); w.rotation.x = Math.PI / 2; el.add(w); }
      return { sh, el, wr, s };
    });
    // neck and head, matched to the reference: rope twists with a skin fade, rimless burgundy glasses with gold bars,
    // round nose and cheeks, pencil moustache, closed smile, a full groomed beard and big ears
    const neck = mesh(new T.CylinderGeometry(0.11, 0.13, 0.16, 14), M.skin, 0, 0.82, 0); chest.add(neck);
    const head = this.head = pivot(chest, 0, 1.24, 0);
    const skull = mesh(new T.SphereGeometry(0.42, 40, 30), M.skin); skull.scale.set(1.08, 1.02, 0.96); head.add(skull);
    for (const s of [-1, 1]) {
      const cheek = mesh(new T.SphereGeometry(0.15, 20, 16), M.skin, 0.205 * s, -0.07, 0.29); cheek.scale.set(1.05, 0.9, 0.75); head.add(cheek);
      const ear = mesh(new T.SphereGeometry(0.1, 16, 14), M.skin, 0.45 * s, -0.02, -0.01); ear.scale.set(0.42, 1, 0.8); head.add(ear);
      const earIn = mesh(new T.SphereGeometry(0.06, 12, 10), M.skinDark, 0.47 * s, -0.02, 0.01, false); earIn.scale.set(0.3, 1, 0.7); head.add(earIn);
      const blush = mesh(new T.SphereGeometry(0.075, 14, 10), M.blush, 0.235 * s, -0.06, 0.39, false); blush.scale.set(1.15, 0.85, 0.3); head.add(blush);
    }
    const mole = mesh(new T.SphereGeometry(0.018, 8, 6), M.mole, -0.1, 0.29, 0.385, false); mole.scale.set(1, 1, 0.4); head.add(mole);
    const nose = mesh(new T.SphereGeometry(0.08, 18, 14), M.skin, 0, -0.03, 0.43); nose.scale.set(1.15, 0.95, 0.95); head.add(nose);
    for (const s of [-1, 1]) head.add(mesh(new T.SphereGeometry(0.036, 10, 8), M.skin, 0.058 * s, -0.06, 0.415, false));
    // beard: groomed, from the sideburns along the jaw to a rounded chin; cheeks stay clear
    const beardG = new T.SphereGeometry(0.455, 40, 18, Math.PI / 2 - 1.95, 3.9, Math.PI * 0.655, Math.PI * 0.31);
    const beard = mesh(beardG, M.beard, 0, 0.0, 0.0); beard.scale.set(1.08, 1.06, 1.02); head.add(beard);
    const chin = mesh(new T.SphereGeometry(0.2, 22, 16), M.beard, 0, -0.35, 0.19); chin.scale.set(1.3, 0.72, 0.95); head.add(chin);
    for (const s of [-1, 1]) {
      const jaw = mesh(new T.SphereGeometry(0.15, 18, 14), M.beard, 0.34 * s, -0.11, 0.17); jaw.scale.set(0.6, 1.1, 1.05); jaw.rotation.z = 0.35 * s; head.add(jaw);
      const sb = mesh(new T.SphereGeometry(0.1, 14, 12), M.beard, 0.415 * s, 0.02, 0.06); sb.scale.set(0.36, 1.2, 0.9); head.add(sb);
    }
    // soft ridges give the beard its combed texture
    for (let k = 0; k < 4; k++) { const rg = mesh(new T.TorusGeometry(0.33 - k * 0.04, 0.008, 6, 30, Math.PI * 0.9), M.beardHi, 0, -0.17 - k * 0.055, 0.1, false); rg.rotation.x = Math.PI / 2 - 0.25; rg.rotation.z = Math.PI * 1.05; rg.scale.set(1.05, 1.1 - k * 0.12, 1); head.add(rg); }
    // pencil moustache and a closed, gentle smile
    // moustache and closed smile painted on a gently curved decal, so they stay crisp from every angle
    const dc = document.createElement('canvas'); dc.width = 256; dc.height = 176; const dg = dc.getContext('2d');
    dg.lineCap = 'round'; dg.lineJoin = 'round';
    // beard framing the mouth: comes up around the mouth corners to meet the moustache
    dg.fillStyle = '#1c1613'; dg.beginPath(); dg.moveTo(52, 58); dg.quadraticCurveTo(30, 96, 34, 176); dg.lineTo(222, 176); dg.quadraticCurveTo(226, 96, 204, 58);
    dg.quadraticCurveTo(206, 148, 128, 150); dg.quadraticCurveTo(50, 148, 52, 58); dg.closePath(); dg.fill();
    dg.strokeStyle = '#1c1613'; dg.lineWidth = 12;
    dg.beginPath(); dg.moveTo(50, 60); dg.quadraticCurveTo(90, 30, 123, 40); dg.stroke();
    dg.beginPath(); dg.moveTo(133, 40); dg.quadraticCurveTo(166, 30, 206, 60); dg.stroke();
    dg.fillStyle = '#d27f72'; dg.beginPath(); dg.moveTo(74, 88); dg.quadraticCurveTo(128, 142, 182, 88); dg.quadraticCurveTo(128, 112, 74, 88); dg.fill();
    dg.strokeStyle = '#7a2e2a'; dg.lineWidth = 7; dg.beginPath(); dg.moveTo(68, 84); dg.quadraticCurveTo(128, 120, 188, 84); dg.stroke();
    const decalTex = new T.CanvasTexture(dc); decalTex.anisotropy = 4;
    const dGeo = new T.PlaneGeometry(0.34, 0.234, 16, 6), dp = dGeo.attributes.position;
    for (let v = 0; v < dp.count; v++) { const x = dp.getX(v), y = dp.getY(v); dp.setZ(v, -x * x * 1.9 - Math.max(0, -y) * y * 0.9); }
    const mouth = this.mouth = new T.Group(); mouth.position.set(0, -0.178, 0.448); head.add(mouth);
    const decal = new T.Mesh(dGeo, new T.MeshStandardMaterial({ map: decalTex, transparent: true, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    decal.renderOrder = 2; mouth.add(decal);
    // eyes and lids behind the tinted lenses
    this.lids = [];
    for (const s of [-1, 1]) {
      const ew = mesh(new T.SphereGeometry(0.05, 14, 12), M.eyeW, 0.14 * s, 0.065, 0.372, false); ew.scale.set(1.1, 0.85, 0.42); head.add(ew);
      head.add(mesh(new T.SphereGeometry(0.032, 12, 10), M.eye, 0.14 * s, 0.062, 0.39, false));
      const lid = mesh(new T.SphereGeometry(0.056, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.skin, 0.14 * s, 0.065, 0.375, false); lid.scale.set(1.12, 0.05, 0.7); head.add(lid); this.lids.push(lid);
      const brow = mesh(new T.SphereGeometry(0.06, 16, 10), M.hair, 0.15 * s, 0.17, 0.398, false); brow.scale.set(1.85, 0.45, 0.55); brow.rotation.z = -0.06 * s; head.add(brow);
    }
    // rimless rectangular lenses with a gold bridge and gold hinge bars
    const rr = (w, h, r) => { const sh = new T.Shape(), x = -w / 2, y = -h / 2; sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r); sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h); sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r); sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y); return sh; };
    const lensG = new T.ExtrudeGeometry(rr(0.235, 0.13, 0.03), { depth: 0.01, bevelEnabled: false });
    for (const s of [-1, 1]) {
      const lens = mesh(lensG, M.lens, 0.15 * s, 0.065, 0.448, false); lens.rotation.y = 0.15 * s; head.add(lens);
      const hinge = mesh(new T.BoxGeometry(0.05, 0.014, 0.016), M.frame, 0.275 * s, 0.1, 0.43, false); hinge.rotation.y = 0.3 * s; head.add(hinge);
      const hinge2 = mesh(new T.BoxGeometry(0.05, 0.014, 0.016), M.frame, 0.275 * s, 0.07, 0.43, false); hinge2.rotation.y = 0.3 * s; head.add(hinge2);
      const arm = mesh(new T.BoxGeometry(0.012, 0.014, 0.38), M.frame, 0.355 * s, 0.1, 0.24, false); arm.rotation.y = -0.45 * s; head.add(arm);
    }
    head.add(mesh(new T.BoxGeometry(0.08, 0.016, 0.016), M.frame, 0, 0.1, 0.462, false));
    head.add(mesh(new T.BoxGeometry(0.06, 0.012, 0.014), M.frame, 0, 0.075, 0.462, false));
    // hair: chunky rope twists on a raised crown, and a short skin fade on the sides and back
    const fade = mesh(new T.SphereGeometry(0.424, 36, 14, Math.PI / 2 + 0.85, Math.PI * 2 - 1.7, Math.PI * 0.2, Math.PI * 0.2), M.fade, 0, 0.0, 0); fade.scale.set(1.08, 1.02, 0.96); head.add(fade);
    const crown = mesh(new T.SphereGeometry(0.437, 40, 14, 0, Math.PI * 2, 0, Math.PI * 0.29), M.hair, 0, 0.0, -0.005); crown.scale.set(1.08, 1.03, 0.97); head.add(crown);
    const twistG = new T.CylinderGeometry(0.04, 0.046, 0.17, 10, 3); twistG.rotateX(Math.PI / 2);
    const R2 = 0.465;
    for (let xi = -3; xi <= 3; xi++) for (let zi = 0; zi < 5; zi++) {
      const x = xi * 0.078, z = 0.2 - zi * 0.125, yy = R2 * R2 - (x / 1.08) ** 2 - (z / 0.97) ** 2;
      if (yy <= 0) continue;
      const y = Math.sqrt(yy) * 1.03;
      if (y < 0.3) continue;
      const tw = mesh(twistG, M.hair, x, y, z, false);
      tw.rotation.set(Math.atan2(z, y) - Math.PI / 2 + Math.PI / 2 - 0.0, Math.atan2(x, y) * 0.0, -Math.atan2(x, y) * 0.9);
      tw.rotation.x = Math.atan2(z, y) + (xi % 2 ? 0.12 : -0.12);
      head.add(tw);
      for (const b of [-1, 1]) head.add(mesh(new T.SphereGeometry(0.03, 8, 6), M.hairHi, x + b * 0.014, y + 0.03, z + b * 0.045, false));
    }

    // shadow catcher under the feet (soft contact shadow)
    const blob = new T.Mesh(new T.CircleGeometry(0.55, 24), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.012; root.add(blob);

    this.yaw = 0; this.targetYaw = 0; this.speed = 0; this.phase = 0;
    this.gesture = null; this.gT = 0; this.blinkIn = 2 + Math.random() * 3; this.blinkT = 0; this.paused = false;
    this.look = 0; this.lookT = 0;
    this.pose = {}; // current blended joint angles
  }
  setMove(speed) { this.speed = speed; }
  faceYaw(y) { this.targetYaw = y; }
  play(name) { this.gesture = name; this.gT = 0; }
  get busy() { return !!this.gesture; }
  _set(key, v, k) { const p = this.pose; p[key] = p[key] === undefined ? v : lerp(p[key], v, k); return p[key]; }
  update(dt, time) {
    if (this.paused) return;
    // turning: shortest path, eased
    let d = this.targetYaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw += d * Math.min(1, dt * 6);
    this.object3D.rotation.y = this.yaw;
    // walk phase follows distance travelled (stride ~1.15 units per full cycle) so feet do not slide
    const walking = this.speed > 0.05, w = Math.min(1, this.speed / 2.4);
    this.phase += (this.speed / 1.15) * Math.PI * 2 * dt;
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    const k = Math.min(1, dt * 10);
    // legs
    this.legs.forEach((L, i) => {
      const ph = i ? s : -s, kn = i ? Math.max(0, -c) : Math.max(0, c);
      L.hip.rotation.x = this._set('hip' + i, walking ? ph * 0.55 * w : 0, k);
      L.knee.rotation.x = this._set('knee' + i, walking ? kn * 0.9 * w : 0, k);
      L.ankle.rotation.x = this._set('ank' + i, walking ? -ph * 0.25 * w : 0, k);
    });
    // body bob and twist, breathing
    const breathe = Math.sin(time * 1.6) * 0.012;
    this.body.position.y = this._set('bob', walking ? Math.abs(s) * 0.045 * w : 0, k);
    this.chest.rotation.y = this._set('twist', walking ? s * 0.08 * w : 0, k);
    this.chest.scale.set(1 + breathe * 0.6, 1 + breathe, 1 + breathe * 0.6);
    this.chest.rotation.x = this._set('lean', walking ? 0.05 * w : 0, k);
    // gestures (0..1 envelopes)
    let G = { rs: 0, rz: 0, re: 0, rw: 0, ls: 0, lz: 0, le: 0, hx: 0, hy: 0, smile: 0 };
    if (this.gesture) {
      this.gT += dt;
      const dur = { wave: 2.0, present: 2.4, point: 1.8 }[this.gesture] || 2;
      const u = this.gT / dur, env = u < 0.2 ? ease(u / 0.2) : u > 0.8 ? ease((1 - u) / 0.2) : 1;
      if (this.gesture === 'wave') { G.rz = 2.5 * env; G.re = -0.5 * env; G.rw = Math.sin(this.gT * 9) * 0.45 * env; G.hy = 0.12 * env; G.smile = env; G.hx = -0.05 * env; }
      if (this.gesture === 'present') { G.rs = -1.05 * env; G.rz = 0.6 * env; G.re = -0.25 * env; G.rw = -1.2 * env; G.hy = -0.25 * env; G.smile = env; }
      if (this.gesture === 'point') { G.rs = -1.45 * env; G.rz = 0.15 * env; G.re = -0.05 * env; G.hy = 0; G.smile = 0.5 * env; }
      if (u >= 1) this.gesture = null;
    }
    // arms: opposite to legs while walking, relaxed at rest
    this.arms.forEach((A, i) => {
      const swing = walking ? (i ? -s : s) * 0.45 * w : 0;
      const isR = A.s > 0;
      A.sh.rotation.x = this._set('shx' + i, swing + (isR ? G.rs : G.ls), k);
      A.sh.rotation.z = this._set('shz' + i, (0.09 + (isR ? G.rz : G.lz)) * A.s, k);
      A.el.rotation.x = this._set('el' + i, (walking ? -0.3 * w : -0.12) + (isR ? G.re : G.le), k);
      A.el.rotation.z = this._set('elz' + i, isR && this.gesture === 'wave' ? 0.5 * A.s : 0, k);
      A.wr.rotation.y = this._set('wr' + i, isR ? G.rw : 0, k);
    });
    // head: small idle looks, blink
    this.lookT -= dt;
    if (this.lookT <= 0) { this.look = walking ? 0 : (Math.random() - 0.5) * 0.5; this.lookT = 2 + Math.random() * 3; }
    this.head.rotation.y = this._set('hy', this.look * (walking ? 0 : 1) + G.hy, Math.min(1, dt * 3));
    this.head.rotation.x = this._set('hx', G.hx + Math.sin(time * 0.9) * 0.02, k);
    this.head.rotation.z = Math.sin(time * 0.7) * 0.015;
    this.blinkIn -= dt;
    if (this.blinkIn <= 0) { this.blinkT = 0.16; this.blinkIn = 3 + Math.random() * 3; }
    const lid = this.blinkT > 0 ? 1 : 0.05; this.blinkT -= dt;
    this.lids.forEach(l => { l.scale.y = lid; });
    const sm = this._set('smile', 1 + G.smile * 0.35, k); this.mouth.scale.set(sm, sm, 1);
  }
}
NS.ShuvoCharacter = ShuvoCharacter;
})(window.NSW);
