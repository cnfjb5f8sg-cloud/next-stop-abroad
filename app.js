{
const D = window.NSA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

/* ---------- language ---------- */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'bn');
$('#lang').addEventListener('click', () => setLang(root.dataset.l === 'bn' ? 'en' : 'bn'));

/* ---------- nav ---------- */
const nav = $('#nav'), links = $('#links'), burger = $('#burger'), buddy = $('#buddy');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); closeDD(); } });

/* ---------- nav dropdowns ---------- */
const dds = $$('.dd', links);
const closeDD = (except) => dds.forEach(d => { if (d !== except) { d.classList.remove('open'); $('.ddb', d).setAttribute('aria-expanded', false); } });
dds.forEach(d => {
  const b = $('.ddb', d);
  b.addEventListener('click', () => { const o = !d.classList.contains('open'); closeDD(d); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
});
document.addEventListener('click', e => { if (!e.target.closest('.dd')) closeDD(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const d = dds.find(x => x.classList.contains('open')); if (d) { closeDD(); $('.ddb', d).focus(); } });

const hero = $('#hero');
addEventListener('scroll', onScroll, { passive: true });

/* ---------- scroll-dependent UI ---------- */
function onScroll() {
  const y = scrollY;
  nav.classList.toggle('solid', y > innerHeight * 0.5);
  buddy.classList.toggle('show', y > hero.offsetHeight - innerHeight * 0.5);
}

/* ---------- country icons and scenes ---------- */
const icon = {
  au: '<path d="M6 33c2-10 8-18 17-20-4 6-5 13-4 20zM17 33c2-9 9-16 18-17-4 5-5 11-4 17z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 34h36" stroke="currentColor" stroke-width="2"/>',
  ca: '<path d="M21 3v7m-3 0h6l1 8h-8zm-2 8h10l-1 4h-8zm3 4-2 16m6-16 2 16M10 34h22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  nz: '<path d="M3 36 13 22l6 8 6-10 14 16zM31 4v22m-2-14h4v4h-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  uk: '<path d="M16 38V15l5-10 5 10v23zM16 15h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="21" cy="21" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 38h26" stroke="currentColor" stroke-width="2"/>'
};
const scene = {
  au: `<circle cx="250" cy="52" r="26" fill="#fff6dc"/><path d="M0 150 H320 V200 H0Z" fill="#3e77a8"/><path d="M20 150 Q120 60 220 150" fill="none" stroke="#7f9bb4" stroke-width="6"/><path d="M8 128 H236" stroke="#7f9bb4" stroke-width="4"/><g transform="translate(120 74) scale(.42)"><path d="M30 220 H570 L590 246 H10 Z" fill="#dcc9a8"/><path fill="#fff" d="M250 220 C245 150 190 95 90 70 C130 120 135 175 120 220 Z M340 220 C335 145 280 80 190 55 C225 110 232 170 220 220 Z M422 220 C417 160 377 110 300 90 C330 130 335 180 322 220 Z M432 220 C442 175 482 145 545 128 C518 160 508 190 508 220 Z"/><path fill="#d3dbe3" d="M90 70 C190 95 245 150 250 220 L205 220 C200 160 160 110 90 70 Z M190 55 C280 80 335 145 340 220 L295 220 C292 150 255 95 190 55 Z M300 90 C377 110 417 160 422 220 L384 220 C382 168 354 125 300 90 Z"/></g>`,
  ca: `<circle cx="70" cy="50" r="24" fill="#fff6dc"/><path d="M0 120 L60 70 L110 110 L170 60 L240 115 L320 80 V200 H0Z" fill="#9fb6c9"/><g fill="#5c7894"><rect x="40" y="110" width="22" height="50"/><rect x="66" y="96" width="18" height="64"/><rect x="200" y="100" width="24" height="60"/><rect x="228" y="116" width="30" height="44"/><rect x="262" y="90" width="18" height="70"/></g><path d="M156 18v40m-6 0h12l3 26h-18zm-7 26h22l-3 10h-16zm8 10-5 70m12-70 5 70" fill="#33506e" stroke="#33506e" stroke-width="3" stroke-linejoin="round"/><path d="M0 160 H320 V200 H0Z" fill="#3e77a8"/><path d="M286 170l6-10 2 6 6-2-3 8z" fill="#d52b1e"/>`,
  nz: `<circle cx="260" cy="46" r="22" fill="#fff6dc"/><path d="M0 130 L70 70 L120 110 L170 64 L250 120 L320 96 V200 H0Z" fill="#6fae7b"/><path d="M0 150 L90 110 L160 140 L240 112 L320 140 V200 H0Z" fill="#3f8a58"/><path d="M210 30v100m-5-60h10v10h-10z" stroke="#33506e" stroke-width="5" fill="#33506e"/><path d="M0 168 H320 V200 H0Z" fill="#3e77a8"/>`,
  uk: `<circle cx="70" cy="44" r="22" fill="#fff6dc"/><path d="M150 160 V64 L170 26 L190 64 V160Z" fill="#c9b48c"/><rect x="150" y="64" width="40" height="8" fill="#a8946d"/><circle cx="170" cy="86" r="11" fill="#fff" stroke="#5a4a30" stroke-width="3"/><path d="M170 86 v-7 M170 86 h5" stroke="#5a4a30" stroke-width="2"/><path d="M190 118 H320 V160 H190Z" fill="#b9a47c"/><g fill="#a8946d"><rect x="200" y="104" width="10" height="14"/><rect x="230" y="104" width="10" height="14"/><rect x="260" y="104" width="10" height="14"/><rect x="290" y="104" width="10" height="14"/></g><path d="M0 160 H320 V200 H0Z" fill="#3e77a8"/><rect x="30" y="140" width="46" height="22" rx="5" fill="#d42e2e"/><rect x="34" y="144" width="38" height="6" fill="#ffd9d9"/>`
};

/* ---------- country buttons + guide ---------- */
const order = ['au', 'ca', 'nz', 'uk'];
const ctryBtns = $('#ctryBtns');
const UJ = '<path d="M0 0h30v15H0z" fill="#012169"/><path d="M0 0l30 15M30 0L0 15" stroke="#fff" stroke-width="3"/><path d="M0 0l30 15M30 0L0 15" stroke="#c8102e" stroke-width="1"/><path d="M15 0v15M0 7.5h30" stroke="#fff" stroke-width="5"/><path d="M15 0v15M0 7.5h30" stroke="#c8102e" stroke-width="3"/>';
const flag = {
  au: `<path d="M0 0h60v30H0z" fill="#012169"/>${UJ}<g fill="#fff"><circle cx="15" cy="23" r="3"/><circle cx="45" cy="25" r="1.6"/><circle cx="39" cy="14" r="1.6"/><circle cx="45" cy="6" r="1.6"/><circle cx="51" cy="12" r="1.6"/><circle cx="48" cy="17" r="1"/></g>`,
  ca: '<path d="M0 0h60v30H0z" fill="#fff"/><path d="M0 0h15v30H0zM45 0h15v30H45z" fill="#d52b1e"/><path d="M30 6l1.8 3.6 2.4-1-1 5.2 2.8-2.6.8 1.8 3-.6-1 3.2 1.2.8-5.8 4.4.6 1.8-4-.6V24h-1.6v-2.4l-4 .6.6-1.8-5.8-4.4 1.2-.8-1-3.2 3 .6.8-1.8 2.8 2.6-1-5.2 2.4 1z" fill="#d52b1e"/>',
  nz: `<path d="M0 0h60v30H0z" fill="#012169"/>${UJ}<g fill="#c8102e" stroke="#fff" stroke-width=".8"><circle cx="45" cy="24" r="2"/><circle cx="39" cy="13" r="1.8"/><circle cx="45" cy="6" r="1.8"/><circle cx="51" cy="11" r="1.6"/></g>`,
  uk: '<path d="M0 0h60v30H0z" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>'
};
ctryBtns.innerHTML = order.map(k => { const c = D.countries[k]; return `<button class="cbtn" type="button" data-c="${k}" aria-pressed="false"><svg class="flag" viewBox="0 0 60 30" aria-hidden="true">${flag[k]}</svg><b>${t(c.name)}</b><small>${c.city} · ${c.cur}</small><span class="go">${t(['গাইড দেখো', 'Open the guide'])} <span aria-hidden="true">→</span></span></button>`; }).join('');
const tabs = [['ov', ['এক নজরে', 'Overview']], ['st', ['পড়াশোনা ও প্রতিষ্ঠান', 'Study and institutions']], ['ad', ['ভর্তি ও intake', 'Entry and intakes']], ['vw', ['ভিসা ও কাজ', 'Visa and work']], ['cf', ['খরচ ও পরিবার', 'Costs and family']]];
const pendChip = k => k === 'var' ? `<span class="pend var" title="">${t(['প্রতিষ্ঠান/প্রদেশভেদে আলাদা', 'Varies by institution or province'])}</span>`
  : k === 'est' ? `<span class="pend est">${t(['আনুমানিক; সরকারি একক অঙ্ক নেই', 'Estimate; no single official figure'])}</span>`
  : `<span class="pend">${t(['যাচাই বাকি', 'Pending verification'])}</span>`;
const factGrid = fs => `<div class="facts">${fs.map(f => `<div class="fact"><small>${t(f[0])}</small><b>${t(f[1])}</b>${f[2] ? pendChip(f[2]) : ''}</div>`).join('')}</div>`;
const infoBlock = b => (b.lead ? `<p class="ilead">${t(b.lead)}</p>` : '') + factGrid(b.facts) + (b.list ? `<ul class="ilist">${b.list.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : '') + (b.links ? `<p class="ok"><span class="okchip">${t(['সরকারি সূত্রে যাচাই', 'Checked with official sources'])} · ${t(D.asof)}</span> ${b.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join(' · ')}</p>` : '');
let cur = 'au', curTab = ({ ov: 'ov', lv: 'ov', sb: 'st', in: 'st', ad: 'ad', vi: 'vw', wk: 'vw', co: 'cf', fm: 'cf', rd: 'ov', st: 'st', vw: 'vw', cf: 'cf' })[store.get('nsa-tab')] || 'ov';
const gTabs = $('#gTabs');
gTabs.innerHTML = tabs.map(([k, p]) => `<button class="tab" role="tab" type="button" id="tab-${k}" data-t="${k}">${t(p)}</button>`).join('');
const fmt = n => Math.round(n).toLocaleString('en-US');
const REG = { au: ['Study Australia: find a course and institution', 'https://www.studyaustralia.gov.au/en/plan-your-studies/find-a-course'], ca: ['IRCC: Designated learning institutions list', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html'], nz: ['Study with New Zealand: find a course', 'https://www.studywithnewzealand.govt.nz/en/study-options/find-a-course'], uk: ['GOV.UK: Register of student sponsors', 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-students'] };
function renderGuide() {
  const c = D.countries[cur];
  $('#gKick').innerHTML = t(c.kick);
  $('#gTitle').innerHTML = t(c.name);
  $('#gIntro').innerHTML = t(c.intro);
  $('#gLand').innerHTML = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice">${scene[cur]}</svg>`;
  for (const b of $$('.tab', gTabs)) b.setAttribute('aria-selected', b.dataset.t === curTab);
  const part = k => {
    let h = '';
    if (k === 'ov') h = `<div class="facts">${c.facts.map(f => `<div class="fact"><small>${t(f[0])}</small><b>${t(f[1])}</b></div>`).join('')}</div>`;
    if (k === 'lv') h = `<div class="ladder">${c.ladder.map((l, i) => `<div class="rung" style="--i:${i}"><span class="lv">${l[0]}</span><span class="bar" style="width:${100 - i * (50 / c.ladder.length)}%">${l[1]}</span></div>`).join('')}</div><p class="note">${t(c.ladderNote)}</p>`;
    if (k === 'sb') h = `<h3>${t(['বিষয়', 'Subjects'])}</h3><div class="tags">${c.subjects.map(s => `<span class="tag">${s}</span>`).join('')}</div>` + (c.trades.length ? `<h3 style="margin-top:28px">${t(['ট্রেড ও ভোকেশনাল', 'Trades and vocational'])}</h3><div class="tags">${c.trades.map(s => `<span class="tag">${s}</span>`).join('')}</div><p class="note">${t(c.tradeNote)}</p>` : '');
    if (k === 'in') h = c.inst.map(g => `<h3 style="margin-top:6px">${t(g[0])}</h3><div class="insts" style="margin-bottom:22px">${g[1].map(n => `<div class="inst">${n}</div>`).join('')}</div>`).join('') + `<p class="note">${t(c.instNote)}</p>` + `<p class="ok"><span class="okchip">${t(['অফিশিয়াল তালিকায় মিলিয়ে নাও', 'Confirm on the official register'])}</span> <a href="${REG[cur][1]}" target="_blank" rel="noopener">${REG[cur][0]}</a> · ${t(['ফি, ভর্তির শর্ত আর কোর্সের তথ্য প্রতিষ্ঠানের নিজের পেজে; যাচাই করা কোর্সের বিস্তারিত Course Finder-এ।', 'Fees, entry rules and course details are on each institution’s own pages; verified course details are in the Course Finder.'])} <a href="courses.html">Course Finder →</a></p>`;
    if (k === 'co') { const b = D.budget[cur]; h = `<div class="facts">${D.budget.rows.filter(r => r[0] !== 'schol').map(r => `<div class="fact"><small>${t(r[1])}</small><b>${c.cur} ${fmt(b[r[0]])}</b></div>`).join('')}</div><p style="margin-top:16px"><span class="pend est">${t(['ভিসা ফি আর জীবনযাত্রার অঙ্ক সরকারি; টিউশন, স্বাস্থ্য বিমা, টিকিট আর অন্যান্য আনুমানিক', 'Visa fee and living costs are official figures; tuition, health cover, flights and other are estimates'])}</span></p><button class="btn solid" type="button" id="toCalc" style="margin-top:8px">${t(['ক্যালকুলেটরে নিজের মতো হিসাব করো', 'Adjust these in the calculator'])}</button>`; }
    if (['ad', 'vi', 'wk', 'fm'].includes(k)) h = infoBlock(D.info[cur][k]);
    if (k === 'co') h += `<h3 style="margin-top:34px">${t(['থাকা-খাওয়া', 'Living and rent'])}</h3>` + factGrid(D.info[cur].lf.facts) + `<p class="note" style="margin-top:14px">${t(['ভাড়ার পরিসর আনুমানিক; সরকারি ন্যূনতম অঙ্ক ভিসার শর্ত থেকে নেওয়া।', 'Rent ranges are estimates; the official minimum comes from the visa rules.'])}</p>`;
    if (k === 'rd') h = `<ol class="road">${c.road.map((s, i) => `<li>${t([s, c.roadEn[i]])}</li>`).join('')}</ol>`;
    return h;
  };
  const sub = (lbl, k) => `<h3 class="gsub">${t(lbl)}</h3>` + part(k);
  const G = {
    ov: () => part('ov') + sub(['শিক্ষা কাঠামো', 'Study levels'], 'lv') + `<p class="note">${t(['আবেদন থেকে পৌঁছানো পর্যন্ত পুরো পথ সাইটের ১০ পর্বে সাজানো: ', 'The whole path, from applying to arriving, follows the site’s 10 phases: '])}<a href="#journey">${t(['১০টা পর্ব দেখো', 'see the 10 phases'])}</a> · <a href="journey.html">${t(['জার্নি প্ল্যানার', 'Journey Planner'])}</a></p>`,
    st: () => part('sb') + sub(['প্রতিষ্ঠান', 'Institutions'], 'in'),
    ad: () => part('ad'),
    vw: () => part('vi') + sub(['পড়ার সময় আর পরে কাজ', 'Work during and after study'], 'wk'),
    cf: () => part('co') + sub(['পরিবার নিয়ে যাওয়া', 'Bringing family'], 'fm')
  };
  const h = (G[curTab] || G.ov)();
  $('#gBody').innerHTML = h + `<p class="srcs">${t(['অফিশিয়াল সোর্স:', 'Official sources:'])} ${c.src}</p>`;
  $('#gBody').setAttribute('aria-labelledby', 'tab-' + curTab);
  const tc = $('#toCalc'); if (tc) tc.addEventListener('click', () => { setBudget(cur); $('#budget').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); });
}
gTabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b) return; curTab = b.dataset.t; store.set('nsa-tab', curTab); renderGuide(); });
gTabs.addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const i = tabs.findIndex(x => x[0] === curTab); const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; curTab = tabs[n][0]; renderGuide(); $('#tab-' + curTab).focus(); });
function setCountry(k, from) {
  cur = k; store.set('nsa-country', k);
  for (const b of $$('.cbtn', ctryBtns)) b.setAttribute('aria-pressed', b.dataset.c === k);
  renderGuide();
  if (from !== 'globe') dispatchEvent(new CustomEvent('nsa:country', { detail: k }));
}
ctryBtns.addEventListener('click', e => { const b = e.target.closest('.cbtn'); if (!b) return; setCountry(b.dataset.c); curTab = 'ov'; renderGuide(); $('#guide').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); });
addEventListener('nsa:pick', e => setCountry(e.detail, 'globe'));
window.NSA_current = () => cur;
setCountry(store.get('nsa-country') || 'au');

/* ---------- careers ---------- */
const hats = {
  cap: '<path d="M74 50 Q90 40 106 50 L104 58 H76Z" fill="#fff"/><path d="M88 46h4v8h-4zM86 48h8v4h-8z" fill="#e2453c"/>',
  toque: '<path d="M68 52 C56 40 66 22 80 28 C84 14 104 14 106 28 C122 22 128 42 112 52Z" fill="#fff"/><rect x="68" y="48" width="44" height="10" rx="3" fill="#eef0f2"/>',
  hard: '<path d="M62 60 C62 36 118 36 118 60Z" fill="#ffc21a"/><rect x="58" y="57" width="64" height="7" rx="3" fill="#f0a800"/><rect x="87" y="38" width="6" height="20" rx="3" fill="#ffd75a"/>',
  hardw: '<path d="M62 60 C62 36 118 36 118 60Z" fill="#f4f7fb"/><rect x="58" y="57" width="64" height="7" rx="3" fill="#d6dee8"/>'
};
const props = {
  laptop: '<path d="M112 152 L186 152 L193 160 L105 160Z" fill="#c7cfd8"/><rect x="118" y="106" width="64" height="46" rx="5" fill="#13233a"/><rect class="type" x="125" y="115" width="34" height="4" rx="2" fill="#7cc4ff"/><rect class="type type2" x="125" y="124" width="46" height="4" rx="2" fill="#ffb37a"/><rect x="125" y="133" width="24" height="4" rx="2" fill="#9be59b"/><rect class="cur" x="152" y="132" width="3" height="7" fill="#fff"/>',
  robot: '<rect x="138" y="76" width="44" height="36" rx="11" fill="#e8eef4"/><circle class="eye" cx="152" cy="94" r="4.5" fill="#2d7ff9"/><circle class="eye" cx="168" cy="94" r="4.5" fill="#2d7ff9"/><path d="M160 76v-12" stroke="#9aa7b6" stroke-width="3"/><circle class="ant" cx="160" cy="62" r="5" fill="#ff6a3d"/><rect x="142" y="114" width="36" height="40" rx="9" fill="#dfe6ee"/><rect class="rarm" x="176" y="100" width="9" height="28" rx="4.5" fill="#c9d3de"/><circle cx="160" cy="132" r="6" fill="#7cc4ff"/>',
  monitor: '<rect x="124" y="86" width="64" height="48" rx="7" fill="#10263f"/><polyline class="ecg" points="130,112 142,112 147,99 153,124 158,106 163,112 184,112" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linejoin="round"/><rect x="153" y="134" width="6" height="22" fill="#8a97a6"/><rect x="140" y="154" width="32" height="5" rx="2.5" fill="#8a97a6"/>',
  pan: '<g class="steam"><path d="M140 112c-4-6 4-10 0-16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="steam steam2"><path d="M152 110c-4-6 4-10 0-16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="steam steam3"><path d="M164 112c-4-6 4-10 0-16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g><ellipse cx="152" cy="128" rx="30" ry="9" fill="#2a2f36"/><ellipse cx="152" cy="125" rx="24" ry="6" fill="#f08a3c"/><circle cx="146" cy="124" r="3" fill="#7ac36a"/><circle cx="158" cy="125" r="3" fill="#e24b3b"/><rect x="180" y="124" width="18" height="5" rx="2.5" fill="#2a2f36"/>',
  crane: '<path d="M186 24 V150 M120 28 H196" stroke="#f2a51a" stroke-width="5"/><path d="M186 30 L150 28 M186 46 L196 28" stroke="#f2a51a" stroke-width="2"/><g class="swing"><path d="M140 28 V70" stroke="#5a6470" stroke-width="2"/><rect x="128" y="70" width="24" height="14" rx="2" fill="#7f8a96"/></g><rect x="116" y="132" width="62" height="26" rx="3" fill="#2f6fd6"/><path d="M122 140h50M122 148h50M134 134v22M150 134v22M166 134v22" stroke="#9cc0ff" stroke-width="1"/>',
  chart: '<rect x="116" y="82" width="70" height="70" rx="8" fill="#fff"/><rect class="barg" x="126" y="110" width="10" height="34" rx="2" fill="#2d7ff9"/><rect class="barg b2" x="141" y="100" width="10" height="44" rx="2" fill="#4fc1c6"/><rect class="barg b3" x="156" y="92" width="10" height="52" rx="2" fill="#2d7ff9"/><rect class="barg b4" x="171" y="104" width="10" height="40" rx="2" fill="#f08a3c"/>',
  bulb: '<circle class="bulb" cx="156" cy="70" r="28" fill="#ffd54a" opacity=".3"/><circle cx="156" cy="70" r="15" fill="#ffe37a"/><rect x="150" y="84" width="12" height="10" rx="2" fill="#8a97a6"/><path d="M156 94 V120 Q156 132 140 132" stroke="#3a3f58" stroke-width="3" fill="none"/><path class="spark" d="M178 50 l4 8 8 2 -8 3 -3 8 -3-8 -8-3 8-2z" fill="#fff3b0"/><rect x="134" y="130" width="40" height="24" rx="5" fill="#e04b2a"/><rect x="146" y="126" width="16" height="6" rx="3" fill="#b8350f"/>',
  board: '<rect x="108" y="30" width="86" height="62" rx="5" fill="#1f4d3a"/><rect x="108" y="88" width="86" height="6" fill="#a7744c"/><path class="chalk" d="M118 70 C128 46 140 80 150 58 S172 70 184 46" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
};
function careerSVG(c) {
  const skin = c.skin === 2 ? 'url(#gSkin2)' : 'url(#gSkin)';
  const skinFlat = c.skin === 2 ? '#b87d55' : '#e2a87f';
  const vest = c.k === 'civil' ? '<path d="M70 118 L80 170 H100 L110 118" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>' : c.k === 'nurse' ? '<path d="M110 132h10v4h-10z M113 129h4v10h-4z" fill="#fff"/>' : c.k === 'chef' ? '<g fill="#c7ccd2"><circle cx="84" cy="132" r="2.5"/><circle cx="84" cy="146" r="2.5"/><circle cx="96" cy="132" r="2.5"/><circle cx="96" cy="146" r="2.5"/></g>' : c.k === 'acc' || c.k === 'dev' ? '<path d="M80 114 L90 130 L100 114" fill="#fff"/>' : '';
  return `<svg class="cs" viewBox="0 0 200 170" role="img" aria-label="${c.n[1]} at work"><rect width="200" height="170" fill="${c.bg}"/><ellipse cx="100" cy="166" rx="90" ry="10" fill="rgba(10,30,60,.08)"/>
<path d="M44 172 C44 128 60 112 90 112 C120 112 136 128 136 172Z" fill="${c.fit}"/>${vest}
<path class="arm" d="M122 124 C134 126 140 132 146 138" stroke="${c.fit}" stroke-width="14" stroke-linecap="round" fill="none"/><circle class="arm" cx="148" cy="140" r="7" fill="${skinFlat}"/>
<rect x="82" y="96" width="16" height="20" rx="7" fill="${skinFlat}"/>
<g class="head"><circle cx="64" cy="78" r="6" fill="${skinFlat}"/><circle cx="116" cy="78" r="6" fill="${skinFlat}"/><circle cx="90" cy="74" r="26" fill="${skin}"/>
<path d="M63 74 C60 50 78 42 92 43 C108 43 120 54 117 74 C112 62 102 57 90 59 C80 59 70 64 63 74Z" fill="${c.hair}"/>
<ellipse class="eye" cx="81" cy="77" rx="3" ry="3.6" fill="#1b1410"/><ellipse class="eye" cx="99" cy="77" rx="3" ry="3.6" fill="#1b1410"/>
<path d="M77 69 q4-3 8 0 M95 69 q4-3 8 0" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="76" cy="86" r="4" fill="#f28c8c" opacity=".35"/><circle cx="104" cy="86" r="4" fill="#f28c8c" opacity=".35"/>
<path d="M83 88 Q90 94 97 88" stroke="#6b3b2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${hats[c.hat] || ''}</g>
${props[c.prop]}</svg>`;
}
const cgrid = $('#cgrid'), cdetail = $('#cdetail');
cgrid.innerHTML = D.careers.map(c => `<button class="cc" type="button" data-k="${c.k}" aria-pressed="false">${careerSVG(c)}<span class="cn">${t(c.n)}</span></button>`).join('');
function showCareer(k) {
  const c = D.careers.find(x => x.k === k);
  for (const b of $$('.cc', cgrid)) b.setAttribute('aria-pressed', b.dataset.k === k);
  cdetail.innerHTML = `<div><h3>${t(c.n)}</h3><p class="sub" style="font-size:16px">${t(['সাধারণত যে যোগ্যতাগুলো লাগে:', 'Qualifications that usually lead here:'])}</p><ul>${c.q.map(q => `<li>${q}</li>`).join('')}</ul>${c.reg ? `<p class="note">${t(c.reg)}</p>` : ''}</div>
<div><p style="font-weight:700;margin-bottom:8px">${t(['কোথায় পড়া যায়', 'Where you can study for it'])}</p><div class="tags" style="margin-bottom:16px">${c.c.map(x => `<button class="tag" type="button" data-go="${x}" style="border:0;cursor:pointer;min-height:44px">${t(D.countries[x].name)} →</button>`).join('')}</div>
<p style="font-weight:700;margin-bottom:8px">${t(['সম্পর্কিত বিষয়', 'Related subjects'])}</p><div class="tags" style="margin-bottom:20px">${c.s.map(s => `<span class="tag">${s}</span>`).join('')}</div>
<a class="btn solid" href="#check">${t(['আমার যোগ্যতা যাচাই করো', 'Check my eligibility'])}</a></div>`;
}
cgrid.addEventListener('click', e => { const b = e.target.closest('.cc'); if (b) showCareer(b.dataset.k); });
cdetail.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; setCountry(b.dataset.go); curTab = 'sb'; renderGuide(); $('#guide').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); });
showCareer('dev');

/* ---------- eligibility (sample rules) ---------- */
const rules = { dip: { a: 50, e: 5.5, l: 5.0, gap: 5 }, bach: { a: 60, e: 6.0, l: 5.5, gap: 2 }, mast: { a: 55, e: 6.5, l: 6.0, gap: 5 } };
const levels = { meets: ['#1f9d55', ['প্রকাশিত সাধারণ রিকোয়ারমেন্ট পূরণ হচ্ছে বলে মনে হয়', 'Appears to meet typical published requirements']], info: ['#d99a00', ['আরও তথ্য দরকার', 'Additional information required']], path: ['#2d7ff9', ['বিকল্প পথ থাকতে পারে', 'An alternative pathway may be available']], no: ['#c0392b', ['প্রকাশিত রিকোয়ারমেন্ট পূরণ হচ্ছে না বলে মনে হয়', 'Does not appear to meet published requirements']] };
const rank = { meets: 0, info: 1, path: 2, no: 3 };
// Inline error under a field; returns the check result.
const fieldErr = (id, r) => { const e = $('#er-' + id), i = $('#' + id); if (e) e.innerHTML = r && !r.ok ? t(r.err) : ''; if (i) i.setAttribute('aria-invalid', r && !r.ok ? 'true' : 'false'); return r; };
const blank = id => $('#' + id).value.trim() === '';
function check() {
  const V = window.NSV, lv = $('#ecLevel').value, r = rules[lv], scale = $('#ecScale').value, test = $('#ecTest').value;
  const isIelts = test === 'ielts', isPte = test === 'pte', scored = isIelts || isPte;
  // the score boxes only make sense for a test with a result
  $('#ecEng').disabled = $('#ecLow').disabled = !scored;
  $('#ecEngBn').textContent = isPte ? 'PTE ওভারঅল (১০–৯০)' : isIelts ? 'IELTS ওভারঅল (০–৯)' : 'ওভারঅল স্কোর';
  $('#ecEngEn').textContent = isPte ? 'PTE overall (10–90)' : isIelts ? 'IELTS overall (0–9)' : 'Overall score';
  $('#ecAcad').disabled = !scale || scale === 'other';
  // validate only what the student has touched, so empty boxes do not shout
  const acad = scale && scale !== 'other' && !blank('ecAcad') ? V.academic(scale, $('#ecAcad').value) : null;
  fieldErr('ecAcad', acad);
  const eng = scored && !blank('ecEng') ? (isIelts ? V.ielts({ overall: $('#ecEng').value, lowest: $('#ecLow').value }) : V.pte({ overall: $('#ecEng').value, lowest: $('#ecLow').value })) : null;
  // show the error on the box it belongs to
  const lowErr = eng && !eng.ok && /lowest|lowest band|section/i.test(eng.err[1]);
  fieldErr('ecEng', eng && !lowErr ? eng : null); fieldErr('ecLow', lowErr ? eng : null);
  const gap = !blank('ecGap') ? V.wholeNumber($('#ecGap').value, 0, 30, ['স্টাডি গ্যাপ', 'Study gap']) : null;
  fieldErr('ecGap', gap);

  const missing = [];
  if (!scale) missing.push(['রেজাল্টের ধরন', 'how your result is graded']);
  else if (scale !== 'other' && blank('ecAcad')) missing.push(['রেজাল্ট', 'your result']);
  if (!test) missing.push(['ইংরেজি টেস্ট', 'your English test']);
  else if (scored && blank('ecEng')) missing.push(['ওভারঅল স্কোর', 'the overall score']);
  const invalid = [acad, eng, gap].some(x => x && !x.ok);
  if (invalid) { $('#ecOut').innerHTML = `<div class="verdict"><span class="dot" style="background:#c0392b"></span>${t(['লাল চিহ্নিত ঘরগুলো ঠিক করো', 'Fix the highlighted answers'])}</div><p class="tiny">${t(['ভুল তথ্যে কোনো ফল দেখানো হয় না।', 'No result is shown while an answer is invalid.'])}</p>`; return; }
  if (missing.length) { $('#ecOut').innerHTML = `<div class="verdict"><span class="dot" style="background:#9aa7b8"></span>${t(['ফল দেখতে বাকি ঘরগুলো পূরণ করো', 'Fill in the rest to see a result'])}</div><p class="tiny">${t(['বাকি: ' + missing.map(m => m[0]).join(', '), 'Still needed: ' + missing.map(m => m[1]).join(', ')])}</p>`; return; }

  const rows = []; let worst = 'meets';
  const bump = k => { if (rank[k] > rank[worst]) worst = k; };
  // 1. academic
  if (scale === 'other' || acad.value.manual) { bump('info'); rows.push([['একাডেমিক', 'Academic'], 'info', ['এই ধরনের রেজাল্ট প্রতিটা প্রতিষ্ঠান নিজের নিয়মে মেলায়। কোনো সাধারণ সূত্রে শতাংশে বদলানো ঠিক না, তাই ব্যক্তিগতভাবে যাচাই দরকার।', 'Each institution compares this kind of result its own way. It should not be turned into a percentage with a general formula, so it needs an individual check.']]); }
  else if (acad.value.value < r.a - 10) { bump('no'); rows.push([['একাডেমিক', 'Academic'], 'no', ['রেজাল্ট সাধারণ ন্যূনতমের অনেক নিচে। নিচের লেভেল থেকে শুরু করা ভালো হতে পারে।', 'Your result is well below the usual minimum. Starting one level lower may suit you.']]); }
  else if (acad.value.value < r.a) { bump('path'); rows.push([['একাডেমিক', 'Academic'], 'path', ['রেজাল্ট সাধারণ ন্যূনতমের একটু নিচে। Foundation, Diploma বা Pre-Masters পথ দেখা যায়।', 'Your result is a little below the usual minimum. Look at Foundation, Diploma or Pre-Masters routes.']]); }
  else rows.push([['একাডেমিক', 'Academic'], 'meets', ['একাডেমিক রেজাল্ট নমুনা ন্যূনতমের সমান বা বেশি।', 'Your academic result meets or beats the sample minimum.']]);
  // 2. English
  if (test === 'none') { bump('info'); rows.push([['ইংরেজি', 'English'], 'info', ['এখনো টেস্ট দাওনি। কোর্সের শর্ত দেখে টেস্টের তারিখ ঠিক করো।', 'No test yet. Check the course requirement and plan a test date.']]); }
  else if (test === 'booked' || test === 'waiting') { bump('info'); rows.push([['ইংরেজি', 'English'], 'info', ['রেজাল্ট এলে আবার দেখো।', 'Check again once your result is out.']]); }
  else if (isPte) { bump('info'); rows.push([['ইংরেজি', 'English'], 'info', ['PTE-এর নমুনা নিয়ম রাখিনি, কারণ প্রতিটা কোর্স নিজের PTE স্কোর ঠিক করে। কোর্স ফাইন্ডারে কোর্সের শর্তের সাথে মেলাও।', 'There is no sample PTE rule here because each course sets its own PTE score. Compare it with the course requirement in the Course Finder.']]); }
  else {
    const e = eng.value.overall, lo = eng.value.lowest;
    if (e < r.e - 1) { bump('no'); rows.push([['ইংরেজি', 'English'], 'no', ['IELTS অনেক কম। আগে স্কোর বাড়ানো দরকার।', 'IELTS is well below. The score needs to rise first.']]); }
    else if (e < r.e || (lo != null && lo < r.l)) { bump('path'); rows.push([['ইংরেজি', 'English'], 'path', ['IELTS সামান্য কম। প্যাকেজড ইংরেজি কোর্স (ELICOS বা pre-sessional) পথ থাকতে পারে।', 'IELTS is slightly short. A packaged English course (ELICOS or pre-sessional) may help.']]); }
    else if (lo == null) { bump('info'); rows.push([['ইংরেজি', 'English'], 'info', ['ওভারঅল ঠিক আছে। সবচেয়ে কম অংশের স্কোর দিলে পুরোটা দেখা যাবে।', 'The overall looks fine. Add your lowest section score for a full check.']]); }
    else rows.push([['ইংরেজি', 'English'], 'meets', ['IELTS ওভারঅল আর সবচেয়ে কম ব্যান্ড দুটোই নমুনা শর্তে ঠিক আছে।', 'IELTS overall and lowest band both meet the sample rule.']]);
  }
  // 3. study gap: flagged for review, never counted against the student automatically
  if (gap && gap.ok && gap.value > r.gap) rows.push([['স্টাডি গ্যাপ', 'Study gap'], 'info', ['গ্যাপ নিজে সমস্যা নয়। কী করেছ তার ব্যাখ্যা আর কাজের প্রমাণ রাখো; ব্যক্তিগতভাবে দেখে নেওয়া ভালো।', 'A gap is not a problem in itself. Keep an explanation and evidence such as work records; it is worth an individual review.']]);
  const [col, label] = levels[worst];
  const IC = { meets: '✓', path: '→', info: '?', no: '✗' };
  $('#ecOut').innerHTML = `<div class="verdict"><span class="dot" style="background:${col}"></span>${t(label)}</div><ul class="ecrows">${rows.map(x => `<li><b>${IC[x[1]]} ${t(x[0])}:</b> ${t(x[2])}</li>`).join('')}</ul>`;
}
$('#check').addEventListener('input', check);
$('#check').addEventListener('change', check);
$('#check').addEventListener('submit', e => e.preventDefault());
check();

/* ---------- budget ---------- */
const bRows = $('#bRows'), bCountry = $('#bCountry'), bRate = $('#bRate');
bRows.innerHTML = D.budget.rows.map(([k, l, max, step]) => `<div class="brow"><label for="b_${k}" style="display:contents"><span>${t(l)}</span></label><output id="o_${k}" for="b_${k}"></output><input type="range" id="b_${k}" min="0" max="${max}" step="${step}"></div>`).join('');
function calc() {
  const c = D.countries[bCountry.value];
  let sum = 0;
  for (const [k] of D.budget.rows) { const v = +$('#b_' + k).value; $('#o_' + k).textContent = (k === 'schol' && v ? '− ' : '') + c.cur + ' ' + fmt(v); sum += k === 'schol' ? -v : v; }
  sum = Math.max(0, sum);
  $('#bSum').textContent = c.cur + ' ' + fmt(sum);
  // never show ৳0 for a missing or wrong rate
  const rr = fieldErr('bRate', window.NSV.rate(bRate.value, c.cur));
  if (!rr.ok) { $('#bBdt').innerHTML = t(['রেট দাও', 'Enter a rate']); $('#bScen').innerHTML = ''; return; }
  const f = window.NSV.bdt(window.NSV.toBdt(sum, rr.value));
  $('#bBdt').innerHTML = t([f.bn.split(' (')[0], f.en.split(' (')[0]]) + (f.short ? `<small class="bshort">${t([f.short.bn, f.short.en])}</small>` : '');
  const sc = window.NSV.scenarios(sum, rr.value);
  $('#bScen').innerHTML = `<small>${t(['টাকার দাম কমলে:', 'If the taka weakens:'])}</small> ${sc.slice(1).map(x => { const g = window.NSV.bdt(x.bdt); return `<span>${t([`+${window.NSV.bn(x.pct)}% রেটে ${g.short ? g.short.bn : g.bn}`, `+${x.pct}% rate: ${g.short ? g.short.en : g.en}`])}</span>`; }).join(' · ')}`;
}
function setBudget(k) { bCountry.value = k; const b = D.budget[k]; for (const [r] of D.budget.rows) $('#b_' + r).value = b[r]; bRate.value = b.rate; calc(); }
bCountry.addEventListener('change', () => setBudget(bCountry.value));
$('#budget').addEventListener('input', e => { if (e.target !== bCountry) calc(); });
$('#budget').addEventListener('submit', e => e.preventDefault());
setBudget('au');

/* ---------- compare ---------- */
$('#cmp').innerHTML = `<thead><tr><th></th>${order.map(k => `<th scope="col">${t(D.countries[k].name)}</th>`).join('')}</tr></thead><tbody>${D.compare.map(r => `<tr><th scope="row">${t(r[0])}</th>${r[1].map(v => `<td>${Array.isArray(v) ? t(v) : v}</td>`).join('')}</tr>`).join('')}</tbody>`;


/* ---------- services ---------- */
$('#sgrid').innerHTML = D.services.map(s => `<div class="sv"><b>${t(s[0])}</b><span>${t(s[1])}</span></div>`).join('');

/* ---------- about: flip + counters ---------- */
const flip = $('#flip');
flip.addEventListener('click', () => flip.setAttribute('aria-pressed', flip.getAttribute('aria-pressed') !== 'true'));
const statEls = $$('#stats b');
const finish = () => statEls.forEach(b => b.textContent = b.dataset.to + b.dataset.suf);
// numbers are written in the HTML; reset to 0 only when the counter will animate into view
if (!RM.matches && $('#stats').getBoundingClientRect().top > innerHeight) statEls.forEach(b => b.textContent = '0' + b.dataset.suf);
const statObs = new IntersectionObserver(es => {
  if (!es[0].isIntersecting) return; statObs.disconnect();
  if (RM.matches) return finish();
  const t0 = performance.now();
  const step = now => { const k = clamp((now - t0) / 1600), e = 1 - (1 - k) ** 3; statEls.forEach(b => b.textContent = Math.round(+b.dataset.to * e) + b.dataset.suf); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}, { threshold: 0.4 });
statObs.observe($('#stats'));

/* ---------- helper bubble rotates its line ---------- */
const lines = [['প্রোফাইল চেক করবে?', 'Check your profile?'], ['বাজেট হিসাব করবে?', 'Work out your budget?'], ['কথা বলতে চাও?', 'Want to talk?']], hrefs = ['#check', '#budget', 'consult.html'];
let li = 0;
setInterval(() => { if (RM.matches || !buddy.classList.contains('show')) return; li = (li + 1) % 3; $('#bub').innerHTML = t(lines[li]); buddy.href = hrefs[li]; }, 5000);

onScroll();

/* ---------- FAQ ---------- */
$('#faqList').innerHTML = D.faq.map(q => `<details class="qa"><summary>${t(q[0])}</summary><p>${t(q[1])}</p></details>`).join('');
}

