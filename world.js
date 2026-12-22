{
// Shuvo's Study Abroad World: journey controller, camera, interface, sound and fallback.
// States: intro -> idle (at the airport) -> turning -> walking -> arrived -> returning -> idle.
const $ = s => document.querySelector(s);
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const ss = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const L = () => root.dataset.l === 'en' ? 1 : 0;
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'bn');
// embedded on the homepage: the page around it owns navigation, language and booking
const EMBED = new URLSearchParams(location.search).get('embed') === '1' && window.parent !== window;
if (EMBED) root.classList.add('embed');
const tellParent = msg => { if (EMBED) try { window.parent.postMessage(msg, location.origin); } catch (e) {} };
addEventListener('storage', e => { if (e.key === 'nsa-lang' && e.newValue) { root.dataset.l = e.newValue; root.lang = e.newValue === 'bn' ? 'bn' : 'en'; } });

const DEST = {
  au: { name: ['অস্ট্রেলিয়া', 'Australia'], cls: 'au', flag: ['#012169', '#e4002b', '#fff'], study: ['অস্ট্রেলিয়ায় পড়াশোনা', 'Study in Australia'], hi: ['অস্ট্রেলিয়ায় স্বাগতম!', 'Welcome to Australia!'], sub: ['চলো তোমার পড়ার সুযোগগুলো দেখি।', 'Let’s explore your study opportunities.'], desc: ['অস্ট্রেলিয়ার কোর্স, বিশ্ববিদ্যালয় আর শিক্ষার্থী-জীবন ঘুরে দেখো।', 'Explore courses, universities and student life across Australia.'] },
  nz: { name: ['নিউজিল্যান্ড', 'New Zealand'], cls: 'nz', flag: ['#012169', '#c8102e', '#fff'], study: ['নিউজিল্যান্ডে পড়াশোনা', 'Study in New Zealand'], hi: ['নিউজিল্যান্ডে স্বাগতম!', 'Welcome to New Zealand!'], sub: ['চলো তোমার পরের সুযোগটা খুঁজি।', 'Let’s discover your next opportunity.'], desc: ['নিউজিল্যান্ডে পড়ার সুযোগ, ক্যাম্পাস-জীবন আর সেখানে থাকার অভিজ্ঞতা জেনে নাও।', 'Discover study opportunities, campus life and the experience of living in New Zealand.'] },
  uk: { name: ['যুক্তরাজ্য', 'United Kingdom'], cls: 'uk', flag: ['#012169', '#fff', '#c8102e'], study: ['যুক্তরাজ্যে পড়াশোনা', 'Study in the United Kingdom'], hi: ['যুক্তরাজ্যে স্বাগতম!', 'Welcome to the United Kingdom!'], sub: ['চলো তোমার একাডেমিক ভবিষ্যৎ দেখি।', 'Let’s explore your academic future.'], desc: ['ব্রিটিশ বিশ্ববিদ্যালয়, পড়াশোনার পথ আর আন্তর্জাতিক শিক্ষার্থী-জীবন ঘুরে দেখো।', 'Explore British universities, academic pathways and international student life.'] },
  ca: { name: ['কানাডা', 'Canada'], cls: 'ca', flag: ['#d52b1e', '#fff', '#d52b1e'], study: ['কানাডায় পড়াশোনা', 'Study in Canada'], hi: ['কানাডায় স্বাগতম!', 'Welcome to Canada!'], sub: ['চলো তোমার সম্ভাবনাগুলো দেখি।', 'Let’s explore your possibilities.'], desc: ['কানাডার শিক্ষা, পড়ার প্রোগ্রাম আর শিক্ষার্থী-জীবন ঘুরে দেখো।', 'Explore Canadian education, study programs and student life.'] }
};
const ORDER = ['uk', 'ca', 'au', 'nz'];
const cbtnHtml = k => `<span class="fl" aria-hidden="true">${DEST[k].flag.map(c => `<i style="background:${c}"></i>`).join('')}</span>${t(DEST[k].name)}`;
$('#countries').innerHTML = ORDER.map(k => `<button type="button" class="cbtn ${k}" data-dest="${k}" aria-pressed="false">${cbtnHtml(k)}</button>`).join('');

/* ---------- panel actions reuse the existing site: Course Finder, Readiness Hub, booking form ---------- */
const ICON = {
  courses: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.4 1.4 3.3 2 5.5 2s4.1-.6 5.5-2V11"/></svg>',
  ready: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
};
function showPanel(k) {
  const d = DEST[k];
  $('#pKick').innerHTML = `<span style="color:var(--${k})">●</span> ${t(d.study)}`;
  $('#pTitle').innerHTML = t(d.hi);
  $('#pWelcome').innerHTML = t(d.sub);
  $('#pDesc').innerHTML = t(d.desc);
  $('#pActs').innerHTML = `
    <a class="pact main" href="courses.html?c=${k}"${EMBED ? ' target="_parent"' : ''} data-act="courses">${ICON.courses}<span>${t(['কোর্স দেখো', 'Explore Courses'])}<small>${t([`${d.name[0]}-এর যাচাই করা কোর্স আর বিশ্ববিদ্যালয়`, `Verified courses and universities in ${d.name[1]}`])}</small></span></a>
    <a class="pact" href="readiness.html"${EMBED ? ' target="_parent"' : ''} data-act="ready">${ICON.ready}<span>${t(['আমার প্রস্তুতি যাচাই করি', 'Check My Readiness'])}<small>${t(['কোন কাগজ আছে, কী বাকি', 'What you have and what is missing'])}</small></span></a>
    <a class="pact" href="consult.html" data-act="book">${ICON.book}<span>${t(['কনসালটেশন বুক করো', 'Book a Consultation'])}<small>${t(['শুভর সাথে এক-এক কথা', 'One-to-one with Shuvo'])}</small></span></a>`;
  $('#panel').hidden = false; $('#panel').dataset.dest = k;
  setTimeout(() => $('#pTitle').focus({ preventScroll: true }), 50);
}
$('#pActs').addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const k = $('#panel').dataset.dest; store.set('nsa-country', k);
  if (a.dataset.act === 'ready') ss('nsa-rh-seed', JSON.stringify({ v: 1, dest: k }));
  if (a.dataset.act === 'book' && EMBED) { e.preventDefault(); tellParent({ type: 'nsa-world-book', dest: k }); return; }
  if (a.dataset.act === 'book') ss('nsa-book-handoff', JSON.stringify({ v: 1, country: DEST[k].name[1], level: '', msg: `Interested in studying in ${DEST[k].name[1]} (from Shuvo’s Study Abroad World).` }));
});
$('#topBook').addEventListener('click', () => { const k = $('#panel').hidden ? null : $('#panel').dataset.dest; if (k) ss('nsa-book-handoff', JSON.stringify({ v: 1, country: DEST[k].name[1], level: '', msg: `Interested in studying in ${DEST[k].name[1]} (from Shuvo’s Study Abroad World).` })); });

/* ---------- fallback: a simple map when WebGL is not available ---------- */
function fallback() {
  $('#stage').hidden = true; $('#fallback').hidden = false; $('#sound').hidden = true; $('#pause').hidden = true; $('#panel').classList.add('solid');
  const sc = window.NSA_SCENE || {};
  $('#fmap').innerHTML = ORDER.map(k => `<button type="button" class="fcard" data-dest="${k}"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${sc[k] || ''}</svg><span>${t(DEST[k].name)}</span></button>`).join('') + `<div class="fhub">${t(['হাই, আমি শুভ! কোথায় পড়তে চাও?', 'Hey, I’m Shuvo! Where would you like to study?'])}</div>`;
  const pane = $('#panel'); document.body.appendChild(pane); pane.style.position = 'fixed';
  $('#fmap').addEventListener('click', e => { const b = e.target.closest('[data-dest]'); if (b) showPanel(b.dataset.dest); });
  $('#back').addEventListener('click', () => { pane.hidden = true; $(`#fmap [data-dest="${pane.dataset.dest}"]`)?.focus(); });
  $('#lang').addEventListener('click', () => { setLang(L() ? 'bn' : 'en'); });
  document.body.appendChild($('.top')); $('.top').style.position = 'fixed';
}
let gl = null;
try { const c = document.createElement('canvas'); gl = window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { gl = null; }
if (!window.THREE || !gl || !window.NSW || !NSW.buildWorld) { fallback(); }
else {

/* ---------- renderer, scene, lights ---------- */
const T = THREE;
const mobile = matchMedia('(max-width: 760px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
const canvas = $('#gl');
const renderer = new T.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
let pr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
renderer.setPixelRatio(pr);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(); scene.background = new T.Color(0x8fd8ee); scene.fog = new T.Fog(0x8fd8ee, 70, 150);
const camera = new T.PerspectiveCamera(36, 1, 0.1, 400);
scene.add(new T.HemisphereLight(0xffffff, 0x6f9a63, 0.62));
const sun = new T.DirectionalLight(0xfff1dc, 0.85); sun.position.set(-14, 30, 18); sun.castShadow = true;
sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 }); sun.shadow.bias = -0.0005;
scene.add(sun);
const world = NSW.buildWorld(scene, { quality: mobile ? 'low' : 'high' });
const shuvo = new NSW.ShuvoCharacter(); shuvo.object3D.position.copy(world.hub.pos); scene.add(shuvo.object3D);
// a soft pulsing ring at the airport so first-time visitors spot Shuvo
const ringMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false });
const ring = new T.Mesh(new T.RingGeometry(0.75, 0.95, 40), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.copy(world.hub.pos).add(new T.Vector3(0, 0.05, 0)); scene.add(ring);

/* ---------- camera rig: overview, journey follow, destination ---------- */
const V3 = (x, y, z) => new T.Vector3(x, y, z);
const camPos = V3(0, 60, 50), camTgt = V3(0, 0, -0.8), wantPos = V3(), wantTgt = V3();
function overview(out) {
  // fit the whole world (radius ~29) into the view, whatever the screen shape
  const aspect = camera.aspect, vf = T.MathUtils.degToRad(camera.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * aspect);
  const portrait = aspect < 1;
  const r = portrait ? 25 : 29, dist = r / Math.sin(Math.min(vf, hf) / 2) * (portrait ? 0.92 : 0.64);
  const dir = (portrait ? V3(0, 62, 26) : V3(0, 46, 37)).normalize();
  // on phones the world sits a little above the middle, clear of the country buttons
  out.tgt.set(0, 0, portrait ? 4.5 : -0.8); out.pos.copy(dir.multiplyScalar(dist)).add(out.tgt);
}
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = camera.aspect < 1 ? 50 : 36; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();
const OV = { pos: V3(), tgt: V3() }; overview(OV);
camPos.copy(OV.pos).multiplyScalar(1.35); camTgt.copy(OV.tgt);

/* ---------- journey state ---------- */
const S = { mode: 'intro', dest: null, u: 0, dir: 1, speed: 0, introT: 0, pending: null, wait: 0, skipNow: false };
const dests = world.dests;
const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
function setButtons() {
  for (const b of document.querySelectorAll('.cbtn')) { b.setAttribute('aria-pressed', S.dest === b.dataset.dest && S.mode !== 'idle'); b.disabled = ['walking', 'turning', 'returning'].includes(S.mode); }
  $('#skip').hidden = !['walking', 'returning', 'turning'].includes(S.mode);
  $('#hint').hidden = S.mode !== 'idle' && S.mode !== 'intro';
  $('#stage').classList.toggle('arrived', S.mode === 'arrived');
}
function select(k) {
  if (!dests[k]) return;
  hideBubble();
  if (S.mode === 'arrived' && S.dest === k) { showPanel(k); return; }
  if (S.mode === 'arrived') { S.pending = k; goBack(); return; }
  if (S.mode !== 'idle' && S.mode !== 'intro') return; // ignore clicks during a journey
  if (S.mode === 'intro') endIntro(false);
  hideBubble();
  S.dest = k; S.u = 0; S.dir = 1; $('#panel').hidden = true; tellParent({ type: 'nsa-world-pick', dest: k });
  bounceSign(k); pulse(k);
  if (RM.matches) { teleport(k, 1); return; }
  S.mode = 'turning'; S.wait = 0;
  const start = dests[k].curve.getPointAt(0.03); shuvo.faceYaw(yawTo(shuvo.object3D.position, start));
  setButtons();
}
function goBack() {
  if (S.mode !== 'arrived') return;
  $('#panel').hidden = true;
  if (RM.matches) { teleport(S.dest, 0); return; }
  S.mode = 'returning'; S.dir = -1; S.u = 1;
  shuvo.faceYaw(yawTo(shuvo.object3D.position, dests[S.dest].curve.getPointAt(0.95)));
  setButtons();
}
function teleport(k, end) {
  // reduced motion: a short fade instead of walking and flying
  const f = $('#fade'); f.classList.add('on');
  setTimeout(() => {
    const d = dests[k];
    if (end === 1) { shuvo.object3D.position.copy(d.curve.getPointAt(1)); S.mode = 'arrived'; arriveNow(true); }
    else { shuvo.object3D.position.copy(world.hub.pos); S.mode = 'idle'; S.dest = null; shuvo.faceYaw(0); shuvo.yaw = 0; if (S.pending) { const p = S.pending; S.pending = null; setTimeout(() => select(p), 50); } }
    snapCamera(); f.classList.remove('on'); setButtons();
  }, 350);
}
function arriveNow(instant) {
  const d = dests[S.dest];
  shuvo.setMove(0); S.speed = 0;
  shuvo.faceYaw(yawTo(shuvo.object3D.position, d.cam[0])); if (instant) shuvo.yaw = shuvo.targetYaw;
  if (!RM.matches) shuvo.play('present');
  showPanel(S.dest); setButtons(); sfx('arrive');
}
$('#countries').addEventListener('click', e => { const b = e.target.closest('[data-dest]'); if (b) select(b.dataset.dest); });
$('#back').addEventListener('click', () => { goBack(); setTimeout(() => document.querySelector(`.cbtn[data-dest="${S.pending || S.dest || 'uk'}"]`)?.focus(), 30); });
$('#skip').addEventListener('click', () => { S.skipNow = true; });
$('#navExplore').addEventListener('click', () => { if (S.mode === 'arrived') goBack(); document.querySelector('.cbtn')?.focus(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.mode === 'arrived') goBack(); });

/* ---------- clicking signs and landmarks in the 3D scene ---------- */
const ray = new T.Raycaster(), ndc = new T.Vector2();
function pickAt(x, y) {
  const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(world.pickables, true);
  for (const h of hits) { let o = h.object; while (o && !(o.userData && o.userData.dest)) o = o.parent; if (o) return o.userData.dest; }
  return null;
}
let down = null;
canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; if (S.mode === 'intro') endIntro(); });
canvas.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const k = pickAt(e.clientX, e.clientY); if (k) select(k); });
canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; canvas.classList.toggle('pick', !!pickAt(e.clientX, e.clientY)); });

/* sign bounce and route light pulses */
const signs = {}; world.pickables.forEach(p => { if (p.userData.dest && p.children.length && p.children[0].geometry && p.children[0].geometry.type === 'BoxGeometry') signs[p.userData.dest] = p; });
const bounces = [];
function bounceSign(k) { const s = signs[k]; if (s) bounces.push({ s, t: 0, y: s.position.y }); }
const pulses = [];
const pulseMat = new T.MeshBasicMaterial({ color: 0x8fd3ff, transparent: true, opacity: 0.9 });
function pulse(k) { for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.SphereGeometry(0.14, 10, 8), pulseMat.clone()); scene.add(m); pulses.push({ m, k, t: -i * 0.18 }); } }

/* ---------- intro ---------- */
function showBubble() { $('#bubble').hidden = false; }
function hideBubble() { $('#bubble').hidden = true; }
function endIntro(bubble = true) { if (S.mode !== 'intro') return; S.mode = 'idle'; if (bubble) showBubble(); setButtons(); }
function snapCamera() { want(); camPos.copy(wantPos); camTgt.copy(wantTgt); }

/* ---------- camera targets per state ---------- */
// destination view: landmark and character together; on wide screens the scene sits left of the panel
function destView(d) {
  const pos = d.cam[0].clone(), tgt = d.cam[1].clone();
  if (camera.aspect >= 1) { const fwd = tgt.clone().sub(pos).setY(0).normalize(), right = V3(-fwd.z, 0, fwd.x); tgt.add(right.multiplyScalar(3.2)); pos.add(right.clone().normalize().multiplyScalar(3.2)); }
  else {
    // phones: look down at Shuvo from his landmark side, keeping him in the top half above the panel
    const end = d.curve.getPointAt(1), away = pos.clone().sub(end).setY(0).normalize();
    pos.copy(end).add(away.clone().multiplyScalar(12)).add(V3(0, 10.5, 0)); tgt.copy(end).add(away.multiplyScalar(3.2)); tgt.y = 0.5;
  }
  return { pos, tgt };
}
function want() {
  overview(OV);
  if (S.mode === 'intro' || S.mode === 'idle') { wantPos.copy(OV.pos); wantTgt.copy(OV.tgt); if (S.mode === 'intro' && S.introT < 2.2) { const k = Math.min(1, S.introT / 2.2); wantPos.copy(OV.pos).multiplyScalar(1.35 - 0.35 * (1 - Math.pow(1 - k, 3))); } return; }
  const d = dests[S.dest], p = shuvo.object3D.position;
  const end = d.curve.getPointAt(1), fwd = V3(end.x - world.hub.pos.x, 0, end.z - world.hub.pos.z).normalize();
  // journey camera: behind and above the character, looking ahead towards the destination
  const back = S.mode === 'returning' ? fwd.clone().negate() : fwd;
  const follow = { pos: p.clone().add(back.clone().multiplyScalar(-8.5)).add(V3(0, 9.5, 0)).add(V3(0, 0, 2.5)), tgt: p.clone().add(back.clone().multiplyScalar(3.5)).add(V3(0, 1, 0)) };
  const dst = destView(d);
  if (S.mode === 'arrived') { wantPos.copy(dst.pos); wantTgt.copy(dst.tgt); return; }
  if (S.mode === 'turning') { wantPos.lerpVectors(OV.pos, follow.pos, 0.35); wantTgt.lerpVectors(OV.tgt, follow.tgt, 0.5); return; }
  if (S.mode === 'walking') { const k = Math.max(0, (S.u - 0.6) / 0.4); const e = k * k * (3 - 2 * k); wantPos.lerpVectors(follow.pos, dst.pos, e); wantTgt.lerpVectors(follow.tgt, dst.tgt, e); return; }
  if (S.mode === 'returning') { const k = Math.max(0, (0.4 - S.u) / 0.4); const e = k * k * (3 - 2 * k); wantPos.lerpVectors(follow.pos, OV.pos, e); wantTgt.lerpVectors(follow.tgt, OV.tgt, e); }
}

/* ---------- sound (muted until the visitor turns it on) ---------- */
let AC = null, master = null, soundOn = false, birdT = 4;
function audioInit() {
  AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0.0; master.connect(AC.destination);
  // soft sea: brown noise through a low-pass filter with a slow swell
  const len = AC.sampleRate * 2, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0); let last = 0;
  for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.2; }
  const src = AC.createBufferSource(); src.buffer = buf; src.loop = true;
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
  const g = AC.createGain(); g.gain.value = 0.22; const lfo = AC.createOscillator(); lfo.frequency.value = 0.12; const lg = AC.createGain(); lg.gain.value = 0.1; lfo.connect(lg); lg.connect(g.gain); lfo.start();
  src.connect(lp); lp.connect(g); g.connect(master); src.start();
}
function sfx(kind) {
  if (!soundOn || !AC) return;
  const now = AC.currentTime;
  if (kind === 'bird') { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(2600, now); o.frequency.exponentialRampToValueAtTime(3800, now + 0.08); o.frequency.exponentialRampToValueAtTime(2900, now + 0.16); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.04, now + 0.02); g.gain.linearRampToValueAtTime(0, now + 0.18); o.connect(g); g.connect(master); o.start(now); o.stop(now + 0.2); }
  if (kind === 'step') { const n = AC.createBufferSource(), b = AC.createBuffer(1, 1200, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < 1200; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / 1200, 3); n.buffer = b; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; const g = AC.createGain(); g.gain.value = 0.16; n.connect(f); f.connect(g); g.connect(master); n.start(now); }
  if (kind === 'arrive') { [660, 880].forEach((fq, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = fq; g.gain.setValueAtTime(0, now + i * 0.12); g.gain.linearRampToValueAtTime(0.05, now + i * 0.12 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.5); o.connect(g); g.connect(master); o.start(now + i * 0.12); o.stop(now + i * 0.12 + 0.55); }); }
}
$('#sound').addEventListener('click', () => {
  soundOn = !soundOn; $('#sound').setAttribute('aria-pressed', soundOn);
  try { if (soundOn && !AC) audioInit(); if (AC) { AC.resume(); master.gain.setTargetAtTime(soundOn ? 0.8 : 0, AC.currentTime, 0.2); } } catch (e) { soundOn = false; $('#sound').setAttribute('aria-pressed', false); }
});

/* ---------- pause and language ---------- */
let paused = RM.matches;
function setPaused(p) { paused = p; world.setPaused(p); shuvo.paused = p && !['walking', 'returning', 'turning'].includes(S.mode); $('#pause').setAttribute('aria-pressed', p); $('#pause').setAttribute('aria-label', p ? 'Play animations' : 'Pause animations'); }
setPaused(paused);
$('#pause').addEventListener('click', () => setPaused(!paused));
RM.addEventListener('change', () => setPaused(RM.matches || paused));
$('#lang').addEventListener('click', () => { setLang(L() ? 'bn' : 'en'); });

/* ---------- main loop ---------- */
const clock = new T.Clock(); let time = 0, frames = 0, slow = 0, running = true, stepAcc = 0, firstFrame = true;
const bubbleAt = V3();
function frame() {
  if (!running) return;
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05); time += dt;
  // adaptive quality: if frames are slow early on, lower the resolution and drop shadows
  if (frames < 150) { frames++; if (dt > 0.034) slow++; if (frames === 150 && slow > 60) { pr = 1; renderer.setPixelRatio(1); sun.castShadow = false; resize(); } }
  if (S.mode === 'intro') { S.introT += dt; if (S.introT > 0.9 && !S.waved) { S.waved = true; if (!RM.matches) shuvo.play('wave'); showBubble(); } if (S.introT > 3.2) endIntro(); }
  if (S.mode === 'turning') { S.wait += dt; if (S.wait > 0.35 && !S.gest) { S.gest = true; shuvo.play('point'); } if (S.wait > 1.15 || S.skipNow) { S.mode = 'walking'; S.gest = false; } }
  if (S.mode === 'walking' || S.mode === 'returning') {
    const d = dests[S.dest], Ltot = d.length, dur = Math.max(4, Math.min(7, Ltot / 3.2));
    const cruise = Ltot / (dur * 0.86);
    const remain = S.dir > 0 ? 1 - S.u : S.u, done = S.dir > 0 ? S.u : 1 - S.u;
    const ramp = Math.min(1, done * Ltot / 1.2 + 0.15, remain * Ltot / 1.6 + 0.08);
    S.speed = cruise * ramp;
    if (S.skipNow) { S.u = S.dir > 0 ? 1 : 0; }
    else S.u = Math.max(0, Math.min(1, S.u + S.dir * S.speed * dt / Ltot));
    const p = d.curve.getPointAt(S.u), tg = d.curve.getTangentAt(Math.min(0.999, Math.max(0.001, S.u)));
    shuvo.object3D.position.copy(p);
    shuvo.faceYaw(Math.atan2(tg.x * S.dir, tg.z * S.dir));
    shuvo.setMove(S.skipNow ? 0 : S.speed);
    stepAcc += S.speed * dt; if (stepAcc > 0.58) { stepAcc = 0; sfx('step'); }
    const finished = S.dir > 0 ? S.u >= 1 : S.u <= 0;
    if (finished) {
      const wasSkip = S.skipNow; S.skipNow = false;
      if (S.dir > 0) { S.mode = 'arrived'; arriveNow(wasSkip); if (wasSkip) snapSoft = 0.6; }
      else { S.mode = 'idle'; shuvo.setMove(0); shuvo.position = null; shuvo.object3D.position.copy(world.hub.pos); shuvo.faceYaw(0); const k = S.pending; S.pending = null; S.dest = null; if (wasSkip) snapSoft = 0.6; setButtons(); if (k) setTimeout(() => select(k), 250); else { showBubble(); } }
    }
  }
  // bounces and pulses
  for (let i = bounces.length - 1; i >= 0; i--) { const b = bounces[i]; b.t += dt; b.s.position.y = b.y + Math.abs(Math.sin(b.t * 9)) * 0.35 * Math.max(0, 1 - b.t / 0.9); if (b.t > 0.9) { b.s.position.y = b.y; bounces.splice(i, 1); } }
  for (let i = pulses.length - 1; i >= 0; i--) { const q = pulses[i]; q.t += dt; const u = q.t / 1.6; if (u < 0) { q.m.visible = false; continue; } q.m.visible = true; if (u >= 1) { scene.remove(q.m); q.m.geometry.dispose(); pulses.splice(i, 1); continue; } q.m.position.copy(dests[q.k].curve.getPointAt(u)).add(V3(0, 0.25, 0)); q.m.material.opacity = 0.9 * (1 - u); }
  if (!paused || ['walking', 'returning', 'turning'].includes(S.mode)) shuvo.update(dt, time);
  world.update(dt, time);
  ring.visible = S.mode === 'idle' || S.mode === 'intro'; if (ring.visible && !paused) { const q = (time * 0.6) % 1; ring.scale.setScalar(1 + q * 1.6); ringMat.opacity = 0.75 * (1 - q); }
  birdT -= dt; if (birdT < 0) { birdT = 5 + Math.random() * 9; if (soundOn) sfx('bird'); }
  // camera easing (exponential smoothing; faster after a skip)
  want();
  const k = 1 - Math.exp(-dt * (snapSoft > 0 ? 6 : S.mode === 'intro' ? 2.2 : 2.6)); snapSoft = Math.max(0, snapSoft - dt);
  camPos.lerp(wantPos, k); camTgt.lerp(wantTgt, k);
  camera.position.copy(camPos); camera.lookAt(camTgt);
  const cd = camPos.distanceTo(camTgt); scene.fog.near = cd * 1.25; scene.fog.far = cd * 2.6;
  renderer.render(scene, camera);
  // speech bubble follows the character's head
  if (!$('#bubble').hidden) { bubbleAt.copy(shuvo.object3D.position).add(V3(0, 3.1, 0)).project(camera); const r = canvas.getBoundingClientRect(); $('#bubble').style.left = ((bubbleAt.x + 1) / 2 * r.width) + 'px'; $('#bubble').style.top = ((1 - bubbleAt.y) / 2 * r.height - 8) + 'px'; }
  if (firstFrame) { firstFrame = false; $('#loading').classList.add('done'); setTimeout(() => { $('#loading').hidden = true; }, 700); window.__worldReady = true; }
}
let snapSoft = 0;
addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.type === 'nsa-select' && dests[e.data.dest]) { if (S.dest !== e.data.dest || S.mode === 'idle') select(e.data.dest); }
  if (e.data.type === 'nsa-visible') { const v = !!e.data.visible; if (!v) running = false; else if (!running && !document.hidden) { running = true; clock.getDelta(); frame(); } }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { running = false; } else if (!running) { running = true; clock.getDelta(); frame(); } });
addEventListener('pagehide', () => { running = false; try { renderer.dispose(); if (AC) AC.close(); } catch (e) {} });
if (RM.matches) { S.mode = 'idle'; S.introT = 99; showBubble(); snapCamera(); }
setButtons();
// test hooks (no personal data): lets automated checks read the journey state
window.__world = { get mode() { return S.mode; }, get dest() { return S.dest; }, get u() { return S.u; }, select, goBack, pos: () => shuvo.object3D.position.toArray(), get paused() { return paused; } };
try { frame(); } catch (e) { console.error(e); fallback(); }
}
}
