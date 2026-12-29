/* English Proficiency Hub: renders the exam explorer from window.NSE.
   Information only: the only interactions are browsing, switching language, expanding
   sections and choosing a country. Nothing is sent anywhere; the URL hash only holds
   which public page section is open (for example #ielts/reading/tfng). */
(() => {
  const E = window.NSE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const t = p => p ? `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>` : '';
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- language and nav ---------- */
  const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
  setLang(store.get('nsa-lang') || 'bn');
  $('#lang')?.addEventListener('click', () => setLang(root.dataset.l === 'bn' ? 'en' : 'bn'));
  const links = $('#links'), burger = $('#burger');
  burger?.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links?.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  const asof = $('#asof'); if (asof) asof.innerHTML = t(['ইংরেজি পরীক্ষার তথ্য: ', 'English test facts: ']) + t(E.checked);

  /* ---------- sources ---------- */
  const srcLink = id => { const s = E.SRC[id]; return s ? `<a href="${s.u}" target="_blank" rel="noopener">${esc(s.n)}</a>` : ''; };
  const srcLine = ids => { if (!ids) return ''; const l = String(ids).split('|').filter(Boolean).map(srcLink).join(' · '); return l ? `<p class="src"><span class="ok">${t(['অফিশিয়াল সূত্র', 'Official source'])}</span> ${l} · ${t(['যাচাই', 'Checked'])} ${t(E.checked)}</p>` : ''; };

  /* ---------- icons ---------- */
  const IC = {
    book: '<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6" rx="1.6"/>',
    pen: '<path d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/><path d="M13.5 6.5l4 4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  const ic = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

  /* ---------- hero illustration (clay-style SVG + approved Shuvo portrait) ---------- */
  $('#ehChecked').innerHTML = `${ic('check')} ${t(['অফিশিয়াল সূত্রে যাচাই: ', 'Checked with official sources: '])}${t(E.checked)}`;
  $('#ehArt').innerHTML = `
  <svg class="scene" viewBox="0 0 560 440" role="img">
    <defs>
      <filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0d2550" flood-opacity=".18"/></filter>
      <linearGradient id="gDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef6"/></linearGradient>
      <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee6a45"/><stop offset="1" stop-color="#c93a12"/></linearGradient>
      <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc1b4"/><stop offset="1" stop-color="#0f8f87"/></linearGradient>
      <linearGradient id="gNavy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4c8f"/><stop offset="1" stop-color="#0d2550"/></linearGradient>
      <linearGradient id="gScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf4ff"/><stop offset="1" stop-color="#cfe2f7"/></linearGradient>
      <linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa8b8"/><stop offset=".5" stop-color="#e7edf3"/><stop offset="1" stop-color="#8e9cae"/></linearGradient>
    </defs>
    <ellipse cx="280" cy="392" rx="250" ry="26" fill="#0d2550" opacity=".07"/>
    <rect x="40" y="330" width="480" height="54" rx="26" fill="url(#gDesk)" filter="url(#sh)"/>
    <!-- books -->
    <g filter="url(#sh)"><rect x="66" y="292" width="150" height="38" rx="12" fill="url(#gNavy)"/><rect x="74" y="256" width="136" height="38" rx="12" fill="url(#gRed)"/><rect x="62" y="220" width="146" height="38" rx="12" fill="url(#gTeal)"/>
      <rect x="78" y="303" width="118" height="5" rx="2.5" fill="#fff" opacity=".35"/><rect x="86" y="267" width="104" height="5" rx="2.5" fill="#fff" opacity=".4"/><rect x="74" y="231" width="112" height="5" rx="2.5" fill="#fff" opacity=".4"/></g>
    <!-- headphones on books -->
    <g filter="url(#sh)"><path d="M92 222c0-46 92-46 92 0" fill="none" stroke="#24324a" stroke-width="11" stroke-linecap="round"/><rect x="78" y="196" width="28" height="40" rx="13" fill="#24324a"/><rect x="170" y="196" width="28" height="40" rx="13" fill="#24324a"/><rect x="84" y="204" width="16" height="24" rx="8" fill="#ee6a45"/><rect x="176" y="204" width="16" height="24" rx="8" fill="#ee6a45"/></g>
    <!-- laptop -->
    <g filter="url(#sh)"><rect x="232" y="196" width="190" height="124" rx="14" fill="#24324a"/><rect x="242" y="206" width="170" height="104" rx="8" fill="url(#gScreen)"/>
      <rect x="256" y="222" width="90" height="10" rx="5" fill="#0d2550" opacity=".75"/><rect x="256" y="242" width="140" height="7" rx="3.5" fill="#7d93b3"/><rect x="256" y="256" width="120" height="7" rx="3.5" fill="#7d93b3"/>
      <rect x="256" y="276" width="56" height="20" rx="10" fill="url(#gRed)"/><rect x="320" y="276" width="56" height="20" rx="10" fill="url(#gTeal)"/>
      <path d="M216 322h222l-12 12H228z" fill="#b9c6d6"/><rect x="306" y="322" width="42" height="5" rx="2.5" fill="#8d9bb0"/></g>
    <!-- microphone -->
    <g filter="url(#sh)"><rect x="470" y="318" width="54" height="14" rx="7" fill="#24324a"/><rect x="493" y="250" width="8" height="72" rx="4" fill="url(#gMetal)"/><rect x="474" y="180" width="46" height="84" rx="23" fill="#24324a"/><rect x="480" y="188" width="34" height="56" rx="17" fill="url(#gMetal)"/>
      <g stroke="#7f8ea3" stroke-width="2"><path d="M484 204h26M484 214h26M484 224h26M484 234h26"/></g></g>
    <!-- vocabulary cards -->
    <g filter="url(#sh)" font-family="Manrope, sans-serif" font-weight="800">
      <g class="fl f1"><rect x="250" y="70" width="130" height="58" rx="14" fill="#fff"/><text x="268" y="96" font-size="17" fill="#0d2550">coherent</text><text x="268" y="116" font-size="11" fill="#6a7b8f" font-weight="600">adj · well organised</text></g>
      <g class="fl f2"><rect x="96" y="96" width="122" height="58" rx="14" fill="#fff"/><text x="114" y="122" font-size="17" fill="#c93a12">paraphrase</text><text x="114" y="142" font-size="11" fill="#6a7b8f" font-weight="600">v · say it another way</text></g>
      <g class="fl f3"><rect x="400" y="96" width="118" height="58" rx="14" fill="#fff"/><text x="418" y="122" font-size="17" fill="#0f8f87">fluency</text><text x="418" y="142" font-size="11" fill="#6a7b8f" font-weight="600">n · smooth speech</text></g>
    </g>
  </svg>
  <figure class="bust"><img src="assets/shuvo-bust.webp" alt="" width="542" height="624" loading="eager"><figcaption>${t(['শুভর টিপ: আগে জানো তোমার কোর্স আর ভিসা কোন পরীক্ষা নেয়।', 'Shuvo’s tip: first find out which tests your course and visa accept.'])}</figcaption></figure>`;

  /* ---------- exam cards ---------- */
  const examCard = (k, big) => { const x = E.EXAMS[k]; return `<button type="button" class="excard ${x.tone}${big ? '' : ' small'}" data-exam="${k}">
      <span class="exhead"><b>${x.name}</b><span class="go">${t(['খুলে দেখো', 'Explore'])} <span aria-hidden="true">→</span></span></span>
      <span class="extag">${t(x.tag)}</span>
      <span class="exq">${x.quick.map(q => `<span><small>${t(q[0])}</small><em>${t(q[1])}</em></span>`).join('')}</span></button>`; };
  $('#exCards').innerHTML = `<div class="exmain">${examCard('ielts', 1)}${examCard('pte', 1)}</div>${examCard('toefl', 0)}`;
  $('#exCards').addEventListener('click', e => {
    const b = e.target.closest('.excard'); if (!b) return;
    if (b.dataset.exam === 'toefl') { $('#toefl').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); return; }
    go({ exam: b.dataset.exam, tab: 'overview' }, true);
  });

  /* ---------- figures ---------- */
  const svg = (w, h, body, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || '')}">${body}</svg>`;
  const txt = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
  const FIG = {
    bar() { const d = [['Study', 20], ['Paid work', 10], ['Sport', 4], ['Social media', 10]]; let b = '';
      d.forEach((r, i) => { const h = r[1] * 9, x = 60 + i * 95; b += `<rect x="${x}" y="${220 - h}" width="56" height="${h}" rx="8" fill="${i === 0 ? '#0d2550' : i === 2 ? '#ee6a45' : '#6f8fbf'}"/>` + txt(x + 28, 238, r[0], 'text-anchor="middle" class="ax"') + txt(x + 28, 212 - h, r[1] + 'h', 'text-anchor="middle" class="vl"'); });
      return svg(440, 250, `<line x1="40" y1="220" x2="430" y2="220" class="axl"/>${b}${txt(40, 22, 'Average hours per week', 'class="ttl"')}`, 'Bar chart: study 20 hours, paid work 10, sport 4, social media 10'); },
    line() { const yr = [2015, 2017, 2019, 2021, 2023, 2025], N = [2, 2.8, 3.5, 4.3, 5.2, 6], S = [4.5, 3.8, 3, 3.2, 4, 4.6];
      const X = i => 60 + i * 70, Y = v => 220 - v * 28; const p = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v)}`).join(' ');
      let g = ''; for (let v = 0; v <= 6; v += 2) g += `<line x1="50" y1="${Y(v)}" x2="420" y2="${Y(v)}" class="grid"/>` + txt(40, Y(v) + 4, v, 'text-anchor="end" class="ax"');
      yr.forEach((y, i) => { g += txt(X(i), 240, y, 'text-anchor="middle" class="ax"'); });
      return svg(440, 252, `${g}<path d="${p(N)}" fill="none" stroke="#0d2550" stroke-width="3.5" stroke-linecap="round"/><path d="${p(S)}" fill="none" stroke="#ee6a45" stroke-width="3.5" stroke-dasharray="7 6" stroke-linecap="round"/>${txt(372, Y(6) - 8, 'North', 'class="lg n"')}${txt(372, Y(4.6) + 20, 'South', 'class="lg s"')}${txt(50, 22, 'Students cycling (thousands)', 'class="ttl"')}`, 'Line graph: North rises from 2 to 6 thousand; South falls to 3 then recovers to 4.6'); },
    pie() { const d = [['Rent', 40, '#0d2550'], ['Food', 25, '#6f8fbf'], ['Transport', 15, '#ee6a45'], ['Savings', 10, '#0f8f87'], ['Other', 10, '#c4cfdd']]; let a = -Math.PI / 2, b = '', l = '';
      d.forEach((r, i) => { const s = a, e = a + r[1] / 100 * Math.PI * 2; a = e; const x1 = 130 + 90 * Math.cos(s), y1 = 130 + 90 * Math.sin(s), x2 = 130 + 90 * Math.cos(e), y2 = 130 + 90 * Math.sin(e);
        b += `<path d="M130 130 L${x1.toFixed(1)} ${y1.toFixed(1)} A90 90 0 ${r[1] > 50 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${r[2]}" stroke="#fff" stroke-width="2"/>`;
        l += `<rect x="260" y="${44 + i * 34}" width="16" height="16" rx="4" fill="${r[2]}"/>` + txt(284, 57 + i * 34, `${r[0]} ${r[1]}%`, 'class="ax big"'); });
      return svg(420, 260, b + l, 'Pie chart: rent 40%, food 25%, transport 15%, savings 10%, other 10%'); },
    table() { const r = [['Museum', '2020', '2025'], ['City Museum', '1.2', '2.0'], ['Science Hall', '0.8', '0.9'], ['Art House', '1.5', '1.1']];
      return `<div class="ftable"><table><caption>Visitors (millions)</caption>${r.map((x, i) => `<tr>${x.map(c => i ? `<td>${c}</td>` : `<th scope="col">${c}</th>`).join('')}</tr>`).join('')}</table></div>`; },
    process() { const s = ['picking', 'withering', 'rolling', 'drying', 'packing']; let b = '';
      s.forEach((x, i) => { const cx = 50 + i * 86; b += `<circle cx="${cx}" cy="80" r="30" fill="${i % 2 ? '#e8eef6' : '#0d2550'}"/>` + txt(cx, 86, i + 1, `text-anchor="middle" class="num ${i % 2 ? '' : 'w'}"`) + txt(cx, 134, x, 'text-anchor="middle" class="ax big"') + (i < 4 ? `<path d="M${cx + 34} 80h18" stroke="#ee6a45" stroke-width="3" marker-end="url(#ar)"/>` : ''); });
      return svg(440, 160, `<defs><marker id="ar" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ee6a45"/></marker></defs>${b}`, 'Process: picking, withering, rolling, drying, packing'); },
    plan() { const m = (ox, yr, after) => `<g transform="translate(${ox} 30)"><rect width="190" height="170" rx="14" fill="#f4f7fb" stroke="#d6dfea"/>
        <path d="M0 120 C60 110 120 140 190 125" stroke="#6fb0e8" stroke-width="12" fill="none"/><rect x="88" y="0" width="12" height="170" fill="#c4cfdd"/>
        <rect x="14" y="20" width="60" height="44" rx="8" fill="#8bc48a"/>${txt(44, 47, 'park', 'text-anchor="middle" class="ax"')}
        ${after ? `<rect x="14" y="70" width="60" height="30" rx="6" fill="#ee6a45"/>${txt(44, 90, 'school', 'text-anchor="middle" class="ax w"')}<g fill="#0d2550"><rect x="112" y="18" width="26" height="22" rx="4"/><rect x="146" y="18" width="26" height="22" rx="4"/><rect x="112" y="50" width="26" height="22" rx="4"/><rect x="146" y="50" width="26" height="22" rx="4"/></g>${txt(142, 92, 'housing', 'text-anchor="middle" class="ax"')}` : `<rect x="110" y="16" width="66" height="76" rx="8" fill="#e9d58a"/>${txt(143, 58, 'farmland', 'text-anchor="middle" class="ax"')}`}
        ${txt(95, 196, yr, 'text-anchor="middle" class="ttl"')}</g>`;
      return svg(440, 240, m(20, '2000', 0) + m(230, '2025', 1), 'Two maps: farmland in the east becomes housing; a school is built next to the park; river and road unchanged'); },
    mixed() { const v = [3, 5, 8, 12, 18]; let b = ''; v.forEach((x, i) => { b += `<rect x="${24 + i * 34}" y="${170 - x * 7}" width="24" height="${x * 7}" rx="5" fill="#0f8f87"/>` + txt(36 + i * 34, 188, 2021 + i, 'text-anchor="middle" class="ax sm"'); });
      return svg(440, 210, `${txt(20, 22, 'EV sales (thousands)', 'class="ttl"')}${b}<g transform="translate(220 34)"><rect width="200" height="150" rx="12" fill="#f4f7fb" stroke="#d6dfea"/>${txt(14, 26, 'Charging points', 'class="ttl"')}${[['2021', '40'], ['2022', '55'], ['2023', '70'], ['2024', '130'], ['2025', '210']].map((r, i) => txt(20, 52 + i * 21, r[0], 'class="ax big"') + txt(170, 52 + i * 21, r[1], 'text-anchor="end" class="ax big"')).join('')}</g>`, 'Bar chart of electric car sales rising, and a table of charging points rising'); },
    flow() { const s = ['soak in water', '(1) pulp', 'cleaned', 'pressed flat', 'dried on (2) heated rollers']; let b = '';
      s.forEach((x, i) => { const y = 14 + i * 44; b += `<rect x="90" y="${y}" width="260" height="32" rx="10" fill="${x.includes('(') ? '#fdf1ec' : '#f4f7fb'}" stroke="${x.includes('(') ? '#ee6a45' : '#d6dfea'}"/>` + txt(220, y + 21, x, 'text-anchor="middle" class="ax big"') + (i < 4 ? `<path d="M220 ${y + 33}v9" stroke="#0d2550" stroke-width="2"/>` : ''); });
      return svg(440, 232, b, 'Flow chart: soak in water, pulp, cleaned, pressed flat, dried on heated rollers'); },
    filter() { return svg(440, 250, `<path d="M150 30h140l-20 190h-100z" fill="#f4f7fb" stroke="#24324a" stroke-width="3"/><rect x="152" y="40" width="136" height="0"/>
      <path d="M153 60h134l-4 40H157z" fill="#e9d58a"/><path d="M157 100h126l-5 50H162z" fill="#3a3f48"/><path d="M162 150h116l-5 50H167z" fill="#b8a99a"/>
      <path d="M220 6v24" stroke="#6fb0e8" stroke-width="5" marker-end="url(#ar2)"/><rect x="212" y="220" width="16" height="16" rx="3" fill="#24324a"/>
      <defs><marker id="ar2" viewBox="0 0 8 8" refX="4" refY="6" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 0L4 8z" fill="#6fb0e8"/></marker></defs>
      ${txt(300, 84, '(1) sand', 'class="ax big"')}${txt(300, 130, '(2) charcoal', 'class="ax big"')}${txt(300, 180, 'gravel', 'class="ax big"')}${txt(240, 234, '(3) tap', 'class="ax big"')}${txt(232, 22, 'water in', 'class="ax"')}`, 'Water filter: sand on top, charcoal in the middle, gravel at the bottom, tap at the exit'); },
    map() { const r = (x, y, w, h, l, hi) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${hi ? '#fdf1ec' : '#f4f7fb'}" stroke="${hi ? '#ee6a45' : '#c9d4e2'}" stroke-width="2"/>` + txt(x + w / 2, y + h / 2 + 6, l, 'text-anchor="middle" class="lab"');
      return svg(440, 270, `<rect x="40" y="16" width="360" height="220" rx="16" fill="#fff" stroke="#24324a" stroke-width="2.5"/>${r(160, 30, 120, 56, 'C', 1)}${r(54, 140, 96, 70, 'A', 1)}${r(290, 140, 96, 70, 'B', 1)}${r(54, 34, 90, 70, 'D')}${r(296, 34, 90, 70, 'E')}
        <rect x="196" y="228" width="48" height="16" fill="#fff"/><path d="M220 262v-40" stroke="#ee6a45" stroke-width="3" marker-end="url(#ar3)"/>${txt(220, 266, 'main entrance', 'text-anchor="middle" class="ax"')}
        <defs><marker id="ar3" viewBox="0 0 8 8" refX="4" refY="2" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 8L4 0L8 8z" fill="#ee6a45"/></marker></defs>`, 'Floor plan: entrance at the bottom; A on the left near the entrance, B opposite on the right, C at the far end; D and E are other rooms'); },
    form() { const f = [['Surname', 'Haque'], ['Postcode', '2150'], ['Tour day', 'Thursday']];
      return svg(440, 190, `<rect x="40" y="10" width="360" height="170" rx="14" fill="#fff" stroke="#c9d4e2" stroke-width="2"/>${txt(60, 40, 'Campus tour booking', 'class="ttl"')}${f.map((r, i) => txt(60, 80 + i * 36, `${i + 1}  ${r[0]}`, 'class="ax big"') + `<rect x="190" y="${62 + i * 36}" width="180" height="26" rx="6" fill="#f4f7fb"/>` + txt(200, 80 + i * 36, r[1], 'class="ans"')).join('')}`, 'Completed form: surname Haque, postcode 2150, tour day Thursday'); },
    cue() { return `<div class="cuecard"><p class="cueh">${t(['কিউ কার্ড (উদাহরণ)', 'Cue card (illustration)'])}</p><p class="cuet">Describe a skill you learned outside school.</p><p>You should say:</p><ul><li>what the skill is</li><li>who taught you</li><li>how you learned it</li></ul><p>and explain why it is useful to you.</p><div class="cuetime"><span>⏱ 1 min ${t(['প্রস্তুতি', 'to prepare'])}</span><span>🎙 ${t(['২ মিনিট পর্যন্ত কথা', 'up to 2 min to speak'])}</span></div></div>`; }
  };

  /* ---------- explorer state ---------- */
  const state = { exam: null, tab: 'overview', skill: null, cat: null };
  const skillsOf = ex => ex === 'ielts' ? E.IELTS_SKILLS : E.PTE_SKILLS;
  const TABS = [['overview', ['পরিচিতি', 'Overview']], ['skills', ['দক্ষতা ও প্রশ্নের ধরন', 'Skills & question types']], ['scoring', ['স্কোরিং', 'Scoring']], ['booking', ['বুকিং, ফি ও রিসোর্স', 'Booking, fees & resources']]];
  const view = $('#exView'), sec = $('#explore');

  function hashFor(s) { if (!s.exam) return ''; if (s.tab === 'skills' && s.skill) return `#${s.exam}/${s.skill}${s.cat ? '/' + s.cat : ''}`; return `#${s.exam}${s.tab !== 'overview' ? '/' + s.tab : ''}`; }
  function go(next, scroll) {
    Object.assign(state, next);
    if (state.tab === 'skills' && !state.skill) state.skill = skillsOf(state.exam)[0].id;
    render();
    const h = hashFor(state); if (h && location.hash !== h) history.replaceState(null, '', h);
    if (scroll) sec.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });
  }

  const block = b => `<article class="oblock"><h4>${t(b.h)}</h4>${b.p ? `<p>${t(b.p)}</p>` : ''}${b.list ? `<ul>${b.list.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}${srcLine(b.s)}</article>`;

  function renderOverview(ex) {
    const blocks = ex === 'ielts' ? E.IELTS_OVERVIEW : E.PTE_OVERVIEW;
    const sk = skillsOf(ex);
    const fmt = `<div class="fmtstrip">${sk.map(s => `<button type="button" class="fmt" data-skill="${s.id}">${ic(s.icon)}<b>${t(s.n)}</b><small>${t(s.facts[0][1])}</small><small>${s.count ? `${s.count} ${t(['ধরন', 'types'])}` : `${s.cats.length} ${t(['ধরন/পর্ব', 'types/parts'])}`}</small></button>`).join('')}</div>`;
    return `<h3 class="vh">${t(['ফরম্যাট এক নজরে', 'Format at a glance'])}</h3>${fmt}<div class="oblocks">${blocks.map(block).join('')}</div>`;
  }

  function catDetail(c, sk) {
    const sec2 = (h, body) => body ? `<div class="cd"><h5>${t(h)}</h5>${body}</div>` : '';
    const exs = c.ex.map((e, i) => `<div class="solved"><p class="solh">${ic('check')} ${t(['সমাধান করা উদাহরণ', 'Solved example'])}${c.ex.length > 1 ? ' ' + (i + 1) : ''} <span class="orig">${t(['এই সাইটের নিজের উদাহরণ, অফিশিয়াল প্রশ্ন নয়', 'Original example, not an official question'])}</span></p>
      <div class="solq">${e.q}</div><div class="exa"><span class="lbl">${t(['উত্তর', 'Answer'])}</span><div>${e.a}</div></div><div class="exw"><span class="lbl">${t(['কেন', 'Why'])}</span><p>${t(e.why)}</p></div></div>`).join('');
    const fig = c.fig && FIG[c.fig] ? `<div class="figbox">${FIG[c.fig]()}</div>` : '';
    return `<div class="cdgrid">
      ${sec2(['এটা কী', 'What it means'], `<p>${t(c.what)}</p>`)}
      ${sec2(['পরীক্ষায় যেভাবে আসে', 'What appears in the exam'], `<p>${t(c.appears)}</p>`)}
      ${sec2(['কী উত্তর দিতে হয়', 'Expected response'], `<p>${t(c.expect)}</p>`)}
      ${sec2(['সময় ও শব্দসীমা', 'Timing and limits'], `<p>${t(c.timing)}</p>`)}
    </div>${fig}${exs}
    <div class="cdgrid">
      ${sec2(['নম্বর দেওয়ার নিয়ম', 'Marking rules'], `<p>${t(c.marking)}</p>`)}
      ${sec2(['সাধারণ ভুল', 'Common mistakes'], `<ul class="bad">${c.mistakes.map(m => `<li>${t(m)}</li>`).join('')}</ul>`)}
      ${sec2(['প্রস্তুতির টিপস', 'Preparation tips'], `<ul class="good">${c.tips.map(m => `<li>${t(m)}</li>`).join('')}</ul>`)}
    </div>${srcLine(sk.s)}`;
  }

  function renderSkills(ex) {
    const sk = skillsOf(ex), cur = sk.find(s => s.id === state.skill) || sk[0];
    const btns = `<div class="skbtns" role="group" aria-label="Skills">${sk.map(s => `<button type="button" class="skb" data-skill="${s.id}" aria-pressed="${s.id === cur.id}">${ic(s.icon)}<span><b>${t(s.n)}</b><small>${s.count || s.cats.length} ${t(s.count ? ['ধরন', 'types'] : ['ধরন/পর্ব', 'types/parts'])}</small></span></button>`).join('')}</div>`;
    const facts = `<div class="skfacts">${cur.facts.map(f => `<div><small>${t(f[0])}</small><b>${t(f[1])}</b></div>`).join('')}</div>`;
    const crit = cur.criteria ? `<div class="crit">${cur.criteria.map(c => `<div><b>${c[0]}</b><p>${t(c[1])}</p></div>`).join('')}</div>` : '';
    const item = c => { const open = state.cat === c.id, id = `c-${ex}-${cur.id}-${c.id}`;
      return `<div class="acc${open ? ' open' : ''}"><h4><button type="button" class="accb" data-cat="${c.id}" aria-expanded="${open}" aria-controls="${id}"><span class="an">${esc(c.n)}${c.unscored ? ` <em class="tagu">${t(['স্কোরহীন', 'Unscored'])}</em>` : ''}${c.isNew ? ` <em class="tagn">${t(['নতুন', 'Newer'])}</em>` : ''}</span><span class="as">${t(c.what)}</span>${ic('chev', 'chev')}</button></h4><div class="accp" id="${id}" role="region"${open ? '' : ' hidden'}>${open ? catDetail(c, cur) : ''}</div></div>`; };
    let list;
    if (cur.groups) list = cur.groups.map(g => `<div class="cgrp"><h4 class="gh">${t(g[1])}</h4><p class="gn">${t(g[2])}</p>${cur.cats.filter(c => c.g === g[0]).map(item).join('')}</div>`).join('');
    else list = cur.cats.map(item).join('');
    return `${btns}<div class="skpanel"><div class="skhead">${ic(cur.icon, 'big')}<div><h3>${t(cur.n)}</h3><p>${t(cur.intro)}</p></div></div>${facts}${crit}<h4 class="lh">${t(['প্রশ্নের ধরন: একটা চাপলে পুরো ব্যাখ্যা খুলবে', 'Question types: open one for the full explanation'])}</h4><div class="accs">${list}</div>${srcLine(cur.s)}</div>`;
  }

  function renderScoring(ex) {
    if (ex === 'ielts') {
      const R = E.IELTS_RAW, O = E.IELTS_OVERALL, x = O.ex;
      const bands = `<div class="bnds">${E.IELTS_BANDS.map(b => `<div class="bnd b${b[0]}"><b>${b[0]}</b><span>${t(b[1])}</span></div>`).join('')}</div>`;
      const raw = `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt"><thead><tr>${R.cols.map(c => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead><tbody>${R.rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      const exm = `<div class="avg"><div class="avgrow">${[['L', x.L], ['R', x.R], ['W', x.W], ['S', x.S]].map(r => `<span><small>${r[0]}</small><b>${r[1]}</b></span>`).join('<i>+</i>')}<i>÷ 4 =</i><span class="mid"><small>${t(['গড়', 'Average'])}</small><b>${x.avg}</b></span><i>→</i><span class="fin"><small>${t(['ওভারঅল', 'Overall'])}</small><b>${x.overall}</b></span></div><p>${t(O.exNote)}</p></div>`;
      return `<div class="scgrid"><article class="oblock"><h4>${t(['০–৯ ব্যান্ড, প্রতিটার অর্থ', 'The 0–9 bands and what they mean'])}</h4>${bands}<p class="muted">${t(['প্রতিটা অংশ আর ওভারঅল পূর্ণ বা হাফ ব্যান্ডে আসে, যেমন ৬ বা ৬.৫।', 'Each section and the overall score come in whole or half bands, such as 6 or 6.5.'])}</p>${srcLine('ieltsScore')}</article>
        <article class="oblock"><h4>${t(['ওভারঅল ব্যান্ড কীভাবে আসে', 'How the overall band is worked out'])}</h4><p>${t(O.rule)}</p>${exm}${srcLine(O.s)}</article></div>
        <article class="oblock"><h4>${t(['Listening আর Reading: ৪০-এর মধ্যে নম্বর থেকে ব্যান্ড', 'Listening and Reading: marks out of 40 to bands'])}</h4><p>${t(R.note)}</p>${raw}<p class="muted">${t(R.gtNote)}</p>${srcLine(R.s)}</article>
        <article class="oblock"><h4>${t(['Writing আর Speaking', 'Writing and Speaking'])}</h4><p>${t(['পরীক্ষকরা চারটা সমান-ওজনের মানদণ্ডে ব্যান্ড দেন (Skills ট্যাবে বিস্তারিত)। Writing-এ টাস্ক ২-এর গুরুত্ব টাস্ক ১-এর দ্বিগুণ। পূর্ণ band descriptor PDF অফিশিয়াল সাইটে।', 'Examiners give bands on four equally weighted criteria (see the Skills tab). In Writing, Task 2 counts twice as much as Task 1. The full band descriptor PDFs are on the official site.'])}</p>${srcLine('ieltsScore|ieltsWBD|ieltsSBD')}</article>`;
    }
    return `<article class="oblock"><h4>${t(['PTE Academic কীভাবে স্কোর হয়', 'How PTE Academic is scored'])}</h4><ul class="pts">${E.PTE_SCORING.points.map(p => `<li>${t(p)}</li>`).join('')}</ul>${srcLine('pteGuide|pteScore')}</article>
      <article class="oblock"><h4>${t(['কোন ধরন কোন দক্ষতায় যোগ হয়', 'Which types count towards which skills'])}</h4>${skillMatrix()}<p class="muted">${t(['Pearson-এর প্রশ্ন-পাতা আর Score Guide অনুযায়ী। ভাগের হার Pearson প্রকাশ করে না।', 'From Pearson’s question pages and Score Guide. Pearson does not publish the proportions.'])}</p>${srcLine('pteSW|pteR|pteL|pteGuide')}</article>`;
  }
  function skillMatrix() {
    const M = [['Read Aloud', 'RS'], ['Repeat Sentence', 'LS'], ['Describe Image', 'S'], ['Retell Lecture', 'LS'], ['Answer Short Question', 'L'], ['Summarize Group Discussion', 'LS'], ['Respond to a Situation', 'S'], ['Summarize Written Text', 'RW'], ['Write Essay', 'W'], ['Fill in the Blanks (Dropdown)', 'R'], ['Multiple Choice, Multiple Answers (Reading)', 'R'], ['Reorder Paragraph', 'R'], ['Fill in the Blanks (Drag and Drop)', 'R'], ['Multiple Choice, Single Answer (Reading)', 'R'], ['Summarize Spoken Text', 'LW'], ['Multiple Choice, Multiple Answers (Listening)', 'L'], ['Fill in the Blanks (Type In)', 'LW'], ['Highlight Correct Summary', 'LR'], ['Multiple Choice, Single Answer (Listening)', 'L'], ['Select Missing Word', 'L'], ['Highlight Incorrect Words', 'LR'], ['Write from Dictation', 'LW']];
    const H = [['L', 'Listening'], ['R', 'Reading'], ['S', 'Speaking'], ['W', 'Writing']];
    return `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt mx"><thead><tr><th scope="col">${t(['প্রশ্নের ধরন', 'Question type'])}</th>${H.map(h => `<th scope="col">${h[1]}</th>`).join('')}</tr></thead><tbody>${M.map(r => `<tr><th scope="row">${r[0]}</th>${H.map(h => `<td>${r[1].includes(h[0]) ? `<span class="dot" aria-label="yes">●</span>` : '<span class="nodot" aria-label="no">·</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function renderBooking(ex) {
    const B = E.BOOKING[ex];
    const res = ex === 'ielts'
      ? ['ieltsSamples', 'ieltsBook', 'ieltsCentres', 'ieltsOSR', 'ieltsWBD', 'ieltsSBD']
      : ['pteSW', 'pteR', 'pteL', 'pteGuide', 'pteHB', 'pteFees'];
    return `<div class="bkgrid"><article class="oblock"><h4>${t(['অফিশিয়াল বুকিংয়ের ধাপ', 'Official booking steps'])}</h4><ol class="bsteps">${B.steps.map(s => `<li>${t(s)}</li>`).join('')}</ol><p class="warnbox">${t(E.BOOKING.note)}</p>${srcLine(B.s)}</article>
      <article class="oblock"><h4>${t(['ফি', 'Fees'])}</h4><p>${t(E.FEE_NOTE[ex])}</p><p><a class="btn ghost sm" href="#fees">${t(['দেশ অনুযায়ী ফি দেখো', 'See fees by country'])} →</a></p>
      <h4>${t(['অফিশিয়াল রিসোর্স', 'Official resources'])}</h4><ul class="res">${res.map(r => `<li>${ic('ext')} ${srcLink(r)}</li>`).join('')}</ul></article></div>`;
  }

  function render() {
    if (!state.exam) { sec.hidden = true; return; }
    sec.hidden = false;
    const x = E.EXAMS[state.exam];
    const tabs = `<div class="etabs" role="tablist" aria-label="${esc(x.name)}">${TABS.map(([k, p]) => `<button type="button" role="tab" id="tab-${k}" class="etab" data-tab="${k}" aria-selected="${state.tab === k}" tabindex="${state.tab === k ? 0 : -1}">${t(p)}</button>`).join('')}</div>`;
    const other = state.exam === 'ielts' ? 'pte' : 'ielts';
    let body = '';
    if (state.tab === 'overview') body = renderOverview(state.exam);
    if (state.tab === 'skills') body = renderSkills(state.exam);
    if (state.tab === 'scoring') body = renderScoring(state.exam);
    if (state.tab === 'booking') body = renderBooking(state.exam);
    view.innerHTML = `<div class="evhead ${x.tone}"><div><p class="crumbs2"><a href="#exams">${t(['সব পরীক্ষা', 'All exams'])}</a> › <b>${x.name}</b>${state.tab === 'skills' && state.skill ? ` › ${t(skillsOf(state.exam).find(s => s.id === state.skill).n)}` : ''}</p><h2>${x.name}</h2><p class="sub">${t(x.tag)}</p></div><button type="button" class="btn ghost sm swap" data-exam="${other}">${t(['এবার দেখো', 'Switch to'])} ${E.EXAMS[other].name}</button></div>
      <div class="evquick">${x.quick.map(q => `<div><small>${t(q[0])}</small><b>${t(q[1])}</b></div>`).join('')}</div>${tabs}<div class="epanel" role="tabpanel" aria-labelledby="tab-${state.tab}">${body}</div>`;
  }

  view.addEventListener('click', e => {
    const tb = e.target.closest('.etab'); if (tb) { go({ tab: tb.dataset.tab, cat: null }); $('#tab-' + tb.dataset.tab)?.focus(); return; }
    const sw = e.target.closest('.swap'); if (sw) { go({ exam: sw.dataset.exam, skill: null, cat: null }); return; }
    const fm = e.target.closest('.fmt'); if (fm) { go({ tab: 'skills', skill: fm.dataset.skill, cat: null }); return; }
    const sb = e.target.closest('.skb'); if (sb) { go({ skill: sb.dataset.skill, cat: null }); $(`.skb[data-skill="${sb.dataset.skill}"]`)?.focus(); return; }
    const ab = e.target.closest('.accb'); if (ab) {
      const id = ab.dataset.cat; go({ cat: state.cat === id ? null : id });
      const nb = $(`.accb[data-cat="${id}"]`); if (nb) { nb.focus({ preventScroll: true }); if (state.cat) { const r = nb.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * 0.6) nb.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); } }
    }
  });
  view.addEventListener('keydown', e => {
    const tb = e.target.closest('.etab'); if (!tb || !/Arrow(Left|Right)|Home|End/.test(e.key)) return;
    e.preventDefault(); const i = TABS.findIndex(x => x[0] === tb.dataset.tab);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    go({ tab: TABS[n][0], cat: null }); $('#tab-' + TABS[n][0])?.focus();
  });

  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1)); const p = h.split('/');
    if (p[0] !== 'ielts' && p[0] !== 'pte') return false;
    const sk = skillsOf(p[0]);
    if (p[1] && ['overview', 'skills', 'scoring', 'booking'].includes(p[1])) { go({ exam: p[0], tab: p[1], skill: null, cat: null }); return true; }
    const s = p[1] && sk.find(x => x.id === p[1]);
    if (s) { const c = p[2] && s.cats.find(x => x.id === p[2]); go({ exam: p[0], tab: 'skills', skill: s.id, cat: c ? c.id : null }); return true; }
    go({ exam: p[0], tab: 'overview', skill: null, cat: null }); return true;
  }
  const jump = () => { const target = state.cat ? $(`.accb[data-cat="${state.cat}"]`)?.closest('.acc') : sec; target?.scrollIntoView({ block: 'start' }); };
  addEventListener('hashchange', () => { if (fromHash()) jump(); });
  if (fromHash()) {
    requestAnimationFrame(jump);
    document.fonts?.ready.then(jump);
    addEventListener('load', jump, { once: true });
  }

  /* ---------- comparison ---------- */
  (() => {
    const C = E.CONC;
    const X = v => 60 + (v - 10) * 4.6;
    let chart = ''; C.rows.forEach((r, i) => { const [a, b] = r[1].includes('–') ? r[1].split('–').map(Number) : [Number(r[1]), Number(r[1])]; const y = 18 + i * 26;
      chart += `<text x="48" y="${y + 13}" text-anchor="end" class="ax big">${r[0]}</text><rect x="${X(a)}" y="${y}" width="${Math.max(6, X(b) - X(a))}" height="18" rx="9" fill="${i % 2 ? '#0f8f87' : '#2aa79c'}"/><text x="${X(b) + 8}" y="${y + 13}" class="ax">${r[1]}</text>`; });
    let ticks = ''; for (let v = 10; v <= 90; v += 10) ticks += `<line x1="${X(v)}" y1="12" x2="${X(v)}" y2="${C.rows.length * 26 + 14}" class="grid"/><text x="${X(v)}" y="${C.rows.length * 26 + 30}" text-anchor="middle" class="ax">${v}</text>`;
    const svgC = `<svg class="fig conc" viewBox="0 0 470 ${C.rows.length * 26 + 50}" role="img" aria-label="IELTS overall bands 4.5 to 9 against PTE overall score ranges">${ticks}${chart}<text x="48" y="10" text-anchor="end" class="ttl">IELTS</text><text x="${X(50)}" y="${C.rows.length * 26 + 46}" text-anchor="middle" class="ttl">PTE Academic overall</text></svg>`;
    const table = `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt conc"><caption>${t(['সব অংশসহ পূর্ণ টেবিল', 'Full table including each skill'])}</caption><thead><tr>${C.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${C.rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const cmp = `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt cmpt"><thead><tr><th scope="col"></th><th scope="col" class="red">IELTS Academic</th><th scope="col" class="teal">PTE Academic</th></tr></thead><tbody>${E.COMPARE.map(r => `<tr><th scope="row">${t(r[0])}</th><td>${t(r[1])}</td><td>${t(r[2])}</td></tr>`).join('')}</tbody></table></div>`;
    const pref = `<div class="prefs">${E.PREFER.map(p => `<div class="pref"><b>${t(p[0])}</b><p>${t(p[1])}</p></div>`).join('')}</div>`;
    $('#cmpBody').innerHTML = `<div class="cmpgrid"><article class="oblock"><h3 class="vh">${t(['ওভারঅল: IELTS ব্যান্ড বনাম PTE রেঞ্জ', 'Overall: IELTS band vs PTE range'])}</h3>${svgC}<p class="muted">${t(['প্রকাশ: ', 'Published: '])}${t(C.pub)}</p>${srcLine(C.s + '|pteGuide')}</article>
      <article class="oblock warnlist"><h3 class="vh">${t(['ব্যবহারের আগে জেনে নাও', 'Before you use it'])}</h3><ul>${C.warn.map(w => `<li>${t(w)}</li>`).join('')}</ul></article></div>${table}
      <h3 class="vh mt">${t(['পাশাপাশি তুলনা', 'Side by side'])}</h3>${cmp}<p class="muted">${t(['প্রতিটা সারি এই পেজের IELTS আর PTE অংশের একই অফিশিয়াল সূত্র থেকে।', 'Each row comes from the same official sources as the IELTS and PTE sections of this page.'])}</p>
      <h3 class="vh mt">${t(['কোনটা তোমার সাথে মানায়?', 'Which might suit you?'])}</h3>${pref}`;
  })();

  /* ---------- TOEFL ---------- */
  (() => {
    const T = E.TOEFL, I = E.TOEFL_IELTS;
    const secs = `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt"><thead><tr><th scope="col">${t(['অংশ', 'Section'])}</th><th scope="col">${t(['কাজের ধরন', 'Task types'])}</th><th scope="col">${t(['প্রশ্ন', 'Items'])}</th><th scope="col">${t(['আনুমানিক মিনিট', 'Approx. minutes'])}</th></tr></thead><tbody>${T.sections.map(s => `<tr><th scope="row">${s[0]}</th><td>${s[1].join(' · ')}</td><td>${s[2]}</td><td>${s[3]}</td></tr>`).join('')}</tbody></table></div><p class="muted">${t(T.secNote)}</p>`;
    const ti = `<div class="tscroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dt"><thead><tr>${I.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${I.rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">${t(I.note)}</p>${srcLine(I.s)}`;
    $('#tfBody').innerHTML = `<div class="oblocks">${T.blocks.map(block).join('')}</div><article class="oblock"><h4>${t(['পরীক্ষার গঠন', 'Test structure'])}</h4>${secs}${srcLine('toeflContent')}</article><article class="oblock"><h4>${t(['TOEFL (১–৬) বনাম IELTS: ETS-এর টেবিল', 'TOEFL (1–6) vs IELTS: ETS table'])}</h4>${ti}</article>`;
  })();

  /* ---------- roadmap and booking ---------- */
  (() => {
    const icons = ['book', 'check', 'headphones', 'book', 'mic', 'globe', 'pen', 'check', 'check', 'ext'];
    const road = `<ol class="rmap">${E.ROADMAP.map((r, i) => `<li><span class="rn">${i + 1}</span><span class="ri">${ic(icons[i])}</span><b>${t([r[0], r[1]])}</b><p>${t([r[2], r[3]])}</p></li>`).join('')}</ol>`;
    const bk = ex => { const B = E.BOOKING[ex]; return `<article class="oblock ${ex === 'ielts' ? 'red' : 'teal'}"><h4>${ex === 'ielts' ? 'IELTS' : 'PTE Academic'}: ${t(['বুকিংয়ের ধাপ', 'booking steps'])}</h4><ol class="bsteps">${B.steps.map(s => `<li>${t(s)}</li>`).join('')}</ol><ul class="res">${B.links.map(r => `<li>${ic('ext')} ${srcLink(r)}</li>`).join('')}</ul></article>`; };
    $('#prBody').innerHTML = `${road}<div class="bkgrid">${bk('ielts')}${bk('pte')}</div><p class="warnbox">${t(E.BOOKING.note)}</p>`;
  })();

  /* ---------- fees by country ---------- */
  (() => {
    const body = $('#feBody');
    let cur = ({ au: 'au', ca: 'ca', nz: 'nz', uk: 'uk' })[store.get('nsa-country')] || 'bd';
    const draw = () => {
      const F = E.FEES[cur], c = E.FEE_COUNTRIES.find(x => x[0] === cur);
      const row = (name, fee, note, src) => `<tr><th scope="row">${name}</th><td>${fee}</td><td>${note}</td><td class="srcs">${src}</td></tr>`;
      body.querySelector('.fetable').innerHTML = `<table class="dt"><caption>${t(c[1])}</caption><thead><tr><th scope="col">${t(['পরীক্ষা', 'Test'])}</th><th scope="col">${t(['ফি', 'Fee'])}</th><th scope="col">${t(['রেজাল্ট ও মেয়াদ', 'Results and validity'])}</th><th scope="col">${t(['অফিশিয়াল পেজ', 'Official page'])}</th></tr></thead><tbody>
        ${row('IELTS Academic', t(['অফিশিয়াল পেজে দেখো', 'See the official page']), t(['কম্পিউটারে সাধারণত ১–২ দিন (১–৫); Online ৬–৮ দিন; ২ বছর ধরার সুপারিশ', 'On computer usually 1–2 days (1–5); Online 6–8 days; 2 years recommended']), F.ielts.map(srcLink).join('<br>'))}
        ${row('PTE Academic', t(['অফিশিয়াল পেজে দেখো', 'See the official page']), t(['সাধারণত ২ দিন, সর্বোচ্চ ৫; ২ বছর বৈধ', 'Typically 2 days, up to 5; valid 2 years']), srcLink('pteFees'))}
        ${row('TOEFL iBT', `<b>${F.toefl}</b>`, t(['৩ দিনে; ২ বছর বৈধ', '3 days; valid 2 years']), srcLink('toeflFees'))}</tbody></table>`;
      $$('.feseg', body).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cur));
    };
    body.innerHTML = `<div class="segs" role="group" aria-label="Country">${E.FEE_COUNTRIES.map(c => `<button type="button" class="feseg" data-c="${c[0]}" aria-pressed="false">${t(c[1])}</button>`).join('')}</div><div class="tscroll fetable"></div>
      <div class="fenotes"><p><b>IELTS:</b> ${t(E.FEE_NOTE.ielts)}</p><p><b>PTE:</b> ${t(E.FEE_NOTE.pte)}</p><p><b>TOEFL:</b> ${t(E.FEE_NOTE.toefl)}</p>
      <p>${t(['প্রোভাইডারের মেয়াদ এক জিনিস, বিশ্ববিদ্যালয় বা ভিসার নিয়ম আরেক: কোনো প্রতিষ্ঠান কম পুরোনো স্কোর চাইতে পারে, আর অস্ট্রেলিয়ার ভিসার সময়সীমা ভিসার ধরনভেদে আলাদা।', 'Provider validity is one thing; university and visa rules are another. An institution may want a more recent score, and Australian visa timeframes vary by visa subclass.'])}</p>${srcLine('toeflFees|ieltsFast|pteHB|auDHA')}</div>`;
    body.addEventListener('click', e => { const b = e.target.closest('.feseg'); if (!b) return; cur = b.dataset.c; draw(); });
    draw();
  })();

  /* ---------- FAQ ---------- */
  $('#fqBody').innerHTML = E.FAQ.map((q, i) => `<details class="qa"><summary>${t(q[0])}</summary><div><p>${t(q[1])}</p>${srcLine(q[2])}</div></details>`).join('');

  /* ---------- sources ---------- */
  $('#srSub').innerHTML = t(['সব পেজ ', 'All pages were opened and read on ']) + t(E.checked) + t([' তারিখে খুলে পড়া হয়েছে; পরের পর্যালোচনা ', '; next review ']) + t(E.review) + t(['। "শুধু লিংক" চিহ্নিত পেজগুলো (দামের পেজ, PDF) স্বয়ংক্রিয়ভাবে পড়া যায়নি, তাই সেগুলো থেকে কোনো সংখ্যা নেওয়া হয়নি।', '. Pages marked “link only” (price pages, PDFs) could not be read automatically, so no figures were taken from them.']);
  const groups = [['IELTS', k => /^ielts|^idp|^bc/.test(k)], ['PTE Academic', k => /^pte/.test(k)], ['TOEFL iBT', k => /^toefl/.test(k)], [['সরকার', 'Government'], k => /^(au|uk|ca)[A-Z]/.test(k)]];
  $('#srBody').innerHTML = `<div class="srcgrid">${groups.map(g => `<div><h4>${Array.isArray(g[0]) ? t(g[0]) : g[0]}</h4><ul>${Object.keys(E.SRC).filter(g[1]).map(k => `<li>${srcLink(k)}${E.SRC[k].linkOnly ? ` <em class="lo">${t(['শুধু লিংক', 'link only'])}</em>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>`;
})();
