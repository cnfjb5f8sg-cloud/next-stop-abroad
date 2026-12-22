/* Concept: dotted 3D globe for choosing a destination. Plain canvas, no libraries.
   Drag to spin; pick a country (on the globe or in the list) and the globe turns to it
   and draws a flight path from Dhaka. Respects reduced motion. */
(() => {
  const cv = document.getElementById('globe'); if (!cv) return;
  const ctx = cv.getContext('2d'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = window.NSA_DOTS, N = D.length / 3, rad = Math.PI / 180;
  const C = {
    au: { lon: 151.2, lat: -33.9, city: 'Sydney', t: 1 }, ca: { lon: -79.4, lat: 43.7, city: 'Toronto', t: 2 },
    nz: { lon: 174.8, lat: -36.8, city: 'Auckland', t: 3 }, uk: { lon: -0.13, lat: 51.5, city: 'London', t: 4 }
  };
  const HOME = { lon: 90.4, lat: 23.8 };
  let W, H, R, cx, cy, dpr, lam = -90, phi = 15, tLam = lam, tPhi = phi, sel = null, arcT = 0, drag = null, idle = 0, hover = null;
  const DARK = cv.dataset.theme === 'dark', ALL = cv.dataset.arcs === 'all';
  const COL = DARK ? { land: [128, 150, 205], dest: [255, 112, 64], home: [120, 190, 255] } : { land: [124, 146, 178], dest: [216, 72, 32], home: [13, 37, 80] };
  let clock = 0;
  function size() { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; R = Math.min(W, H) * 0.42; cx = W / 2; cy = H / 2; }
  function proj(lon, lat, h = 1) {
    const l = (lon - lam) * rad, p = lat * rad, p0 = phi * rad;
    const cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    return { x: cx + R * h * Math.cos(p) * Math.sin(l), y: cy - R * h * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)), z: cosc };
  }
  const v3 = (lon, lat) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];
  function slerp(a, b, t) { const A = v3(a.lon, a.lat), B = v3(b.lon, b.lat); const d = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])); const s = Math.sin(d) || 1; const k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s; const x = k1 * A[0] + k2 * B[0], y = k1 * A[1] + k2 * B[1], z = k1 * A[2] + k2 * B[2]; return { lon: Math.atan2(y, x) / rad, lat: Math.asin(z / Math.hypot(x, y, z)) / rad }; }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // atmosphere + sphere
    let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.25); g.addColorStop(0, DARK ? 'rgba(255,98,40,.35)' : 'rgba(56,110,220,.18)'); g.addColorStop(1, 'rgba(56,110,220,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 7); ctx.fill();
    g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
    if (DARK) { g.addColorStop(0, '#1c2d5c'); g.addColorStop(.65, '#0c1638'); g.addColorStop(1, '#060b1f'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(.6, '#eef3fa'); g.addColorStop(1, '#d5e0ee'); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    // dots
    for (let i = 0; i < N; i++) {
      const t = D[i * 3 + 2], p = proj(D[i * 3], D[i * 3 + 1]); if (p.z <= 0.02) continue;
      const isSel = sel && C[sel].t === t, c = t === 5 ? COL.home : t ? COL.dest : COL.land;
      const a = (t ? 0.55 : 0.35) + 0.6 * p.z, r = (t ? 1.9 : 1.45) * (0.55 + 0.45 * p.z) * (isSel ? 1.35 : 1);
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, t && !isSel && sel ? a * .6 : a)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
    }
    // flight paths from Dhaka
    if (sel) route(C[sel], arcT, 1);
    else if (ALL) Object.values(C).forEach((c, i) => route(c, ((clock / 240) + i * 0.25) % 1.25, 0.75));
    // markers
    pin(HOME, document.documentElement.dataset.l === 'en' ? 'Dhaka' : 'ঢাকা', true);
    for (const k in C) pin(C[k], C[k].city, false, k);
  }
  function route(to, prog, al) {
    const n = 60, upto = Math.floor(n * Math.min(1, prog));
    ctx.lineWidth = 2.2; ctx.strokeStyle = `rgba(${COL.dest[0]},${COL.dest[1]},${COL.dest[2]},${0.9 * al})`; ctx.setLineDash([6, 6]); ctx.beginPath(); let pen = false;
    for (let i = 0; i <= upto; i++) { const q = slerp(HOME, to, i / n), p = proj(q.lon, q.lat, 1 + 0.22 * Math.sin(Math.PI * i / n)); if (p.z < -0.15) { pen = false; continue; } pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true; }
    ctx.stroke(); ctx.setLineDash([]);
    if (upto > 1 && prog <= 1) { const q = slerp(HOME, to, upto / n), p = proj(q.lon, q.lat, 1 + 0.22 * Math.sin(Math.PI * upto / n)); if (p.z > -0.15) plane(p.x, p.y); }
  }
  function plane(x, y) { ctx.fillStyle = '#d84820'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
  function pin(c, label, home, k) {
    const p = proj(c.lon, c.lat); if (p.z <= 0.05) return;
    const on = k && (k === sel || k === hover), r = home ? 5 : on ? 8 : 6;
    ctx.fillStyle = home ? (DARK ? '#78beff' : '#0d2550') : (DARK ? '#ff7040' : '#d84820'); ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    if (home || on || (!sel && !ALL)) { ctx.font = `700 ${on ? 14 : 12}px Manrope, "Anek Bangla", sans-serif`; const w = ctx.measureText(label).width; const lx = p.x + 12, ly = p.y - 12;
      ctx.fillStyle = DARK ? 'rgba(10,18,44,.85)' : 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.roundRect(lx - 6, ly - 13, w + 12, 20, 6); ctx.fill(); ctx.fillStyle = DARK ? '#fff' : '#0d2550'; ctx.fillText(label, lx, ly + 2); }
    if (k) c._p = p;
  }
  let onScreen = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { onScreen = es[0].isIntersecting; }).observe(cv);
  function tick() {
    if (!onScreen) { requestAnimationFrame(tick); return; }
    if (!drag && !sel && !RM && performance.now() - idle > 1500) tLam += 0.08;
    lam += (tLam - lam) * (RM ? 1 : 0.08); phi += (tPhi - phi) * (RM ? 1 : 0.08);
    clock = RM ? 240 : clock + 1;
    if (sel && arcT < 1) arcT = RM ? 1 : Math.min(1, arcT + 0.015);
    draw(); requestAnimationFrame(tick);
  }
  function choose(k) {
    sel = k; arcT = 0; const c = C[k];
    // turn to the midpoint of Dhaka and the destination, so the whole route shows
    const m = slerp(HOME, c, 0.5); let d = m.lon - (tLam % 360); if (d > 180) d -= 360; if (d < -180) d += 360; tLam = (tLam % 360) + d; lam = lam % 360; tPhi = Math.max(-65, Math.min(65, m.lat));
    document.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === k));
    const info = document.getElementById('gInfo'); if (info) info.dataset.c = k, info.querySelectorAll('[data-show]').forEach(e => e.hidden = e.dataset.show !== k);
  }
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, l: tLam, p: tPhi, moved: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; tLam = drag.l - dx * 0.35; tPhi = Math.max(-60, Math.min(60, drag.p + dy * 0.35)); lam = tLam; phi = tPhi; idle = performance.now(); return; }
    hover = null; for (const k in C) { const p = C[k]._p; if (p && p.z > 0.05 && Math.hypot(p.x - mx, p.y - my) < 16) hover = k; } cv.style.cursor = hover ? 'pointer' : 'grab';
  });
  cv.addEventListener('pointerup', e => { const was = drag; drag = null; idle = performance.now(); if (was && !was.moved && hover) choose(hover); });
  document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => choose(b.dataset.g)));
  addEventListener('resize', size); size(); tick();
  window.NSA_GLOBE = { choose };
})();
