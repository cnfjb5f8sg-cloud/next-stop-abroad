{
const P = window.NSP, C = P.countries, order = ['au', 'ca', 'nz', 'uk'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const L = () => root.dataset.l === 'en' ? 1 : 0;

/* ---------- language and nav ---------- */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'bn');
$('#lang').addEventListener('click', () => { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); fillSelects(); });
const links = $('#links'), burger = $('#burger');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---------- formatting ---------- */
const BN = '০১২৩৪৫৬৭৮৯';
const bd = s => String(s).replace(/\d/g, d => BN[d]);
const MF = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
const dPair = d => [`${bd(d.getDate())} ${MF[d.getMonth()][0]} ${bd(d.getFullYear())}`, `${d.getDate()} ${MF[d.getMonth()][1]} ${d.getFullYear()}`];
const fmtD = d => t(dPair(d));
const mPair = (m, y) => [`${MF[m][0]} ${bd(y)}`, `${MF[m][1]} ${y}`];
const fmtM = (m, y) => t(mPair(m, y));
const money = n => Math.round(n).toLocaleString('en-IN');
const link = s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`;
const okLine = srcs => `<span class="okchip">${t(['সরকারি সূত্রে যাচাই', 'Checked with official sources'])} · ${t(P.ASOF)}</span> ${srcs.map(link).join(' · ')}`;
const srcLine = srcs => `<span class="srcchip">${t(['অফিশিয়াল সূত্র', 'Official sources'])}</span> ${srcs.map(link).join(' · ')}`;
const pendChip = () => `<span class="pend">${t(['যাচাই বাকি', 'Pending verification'])}</span>`;
$('#asof').innerHTML = t(P.ASOF);

let cur = store.get('nsa-country'); if (!C[cur]) cur = 'au';

/* ---------- country cards and segmented control ---------- */
$('#pcards').innerHTML = order.map(k => { const c = C[k]; return `<button type="button" class="pcard" data-c="${k}" aria-pressed="false"><span class="pland"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${P.scene[k]}</svg></span><span class="pcard-b"><b>${t(c.name)}</b><small>${t(c.land)}</small><span class="mchips">${c.intakes.map(i => `<i class="${i.major ? 'mj' : ''}">${t(P.MONTHS[i.m])}</i>`).join('')}</span></span></button>`; }).join('');
$('#psegs').innerHTML = order.map(k => `<button type="button" class="seg" data-c="${k}" aria-pressed="false">${t(C[k].name)}</button>`).join('');
const onPick = e => { const b = e.target.closest('[data-c]'); if (b) setCountry(b.dataset.c, e.currentTarget.id === 'pcards'); };
$('#pcards').addEventListener('click', onPick);
$('#psegs').addEventListener('click', onPick);

function setCountry(k, jump) {
  cur = k; rateBad = null; store.set('nsa-country', k);
  for (const b of $$('[data-c]', $('#pcards'))) b.setAttribute('aria-pressed', b.dataset.c === k);
  for (const b of $$('[data-c]', $('#psegs'))) b.setAttribute('aria-pressed', b.dataset.c === k);
  renderIntake(); renderSteps(); renderMoney(); renderVisa(); renderCal(); heroCal(true);
  if (jump) $('#intake').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });
}

/* ---------- hero calendar card ---------- */
let hIdx = 0;
$('#pcalGrid').innerHTML = Array.from({ length: 35 }, (_, i) => `<i${i === 9 ? ' class="hit"' : ''}></i>`).join('');
function heroCal(reset) {
  const c = C[cur]; if (reset) hIdx = 0;
  const it = c.intakes[hIdx % c.intakes.length];
  $('#pcalCountry').innerHTML = t(c.name);
  $('#pcalMonth').innerHTML = t(MF[it.m]);
  $('#pcalYear').textContent = '2027';
  const card = $('#pcal'); card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip');
}
setInterval(() => { if (RM.matches || document.hidden) return; hIdx++; heroCal(); }, 2800);

/* ---------- 1. intake explorer ---------- */
function renderIntake() {
  const c = C[cur];
  $('#iTitle').innerHTML = t([`${c.loc[0]} কখন ভর্তি হওয়া যায়`, `When you can start in ${c.loc[1]}`]);
  $('#iCal').innerHTML = t(c.calendar);
  $('#iIntakes').innerHTML = c.intakes.map(i => `<div class="intake${i.major ? ' major' : ''}"><span class="im">${t(MF[i.m])}</span><p>${t(i.t)}</p>${i.major ? `<span class="badge">${t(['প্রধান intake', 'Main intake'])}</span>` : ''}</div>`).join('');
  $('#iProv').innerHTML = c.providers.map(p => `<div class="fact"><small>${t(p[0])}</small><b>${t(p[1])}</b></div>`).join('');
  $('#iCheck').innerHTML = `<b>${t(c.check[0])}</b> · ${srcLine([c.check[1], ...c.srcs.filter(s => s !== c.check[1])])}`;
}

/* ---------- 2. calendar ---------- */
let calView = 'year';
$('#calView').addEventListener('click', e => { const b = e.target.closest('.seg'); if (!b) return; calView = b.dataset.v; for (const x of $$('.seg', $('#calView'))) x.setAttribute('aria-pressed', x === b); renderCal(); });
$('#calYear').addEventListener('change', renderCal);
function renderCal() {
  const y = +$('#calYear').value, head = `<div class="cr ch"><span></span>${P.MONTHS.map(m => `<span>${t(m)}</span>`).join('')}</div>`;
  let rows = '';
  if (calView === 'year') {
    rows = order.map(k => { const c = C[k]; return `<div class="cr${k === cur ? ' sel' : ''}"><button type="button" class="crl" data-c="${k}">${t(c.name)}</button>${P.MONTHS.map((_, m) => { const i = c.intakes.find(x => x.m === m); return `<span class="cc${i ? (i.major ? ' in mj' : ' in') : ''}" title="${i ? esc(i.t[L()]) : ''}"></span>`; }).join('')}</div>`; }).join('');
  } else {
    const c = C[cur], mark = {};
    const put = (abs, cls) => { const yy = Math.floor(abs / 12), mm = ((abs % 12) + 12) % 12; if (yy === y) (mark[cls] = mark[cls] || new Set()).add(mm); };
    for (const yy of [y, y + 1]) for (const i of c.intakes) {
      const abs = yy * 12 + i.m;
      if (yy === y) put(abs, i.major ? 'start-mj' : 'start');
      if (i.major) { for (let d = 6; d >= 4; d--) put(abs - d, 'app'); for (let d = 3; d >= 2; d--) put(abs - d, 'vis'); }
    }
    const plan = loadPlan(), mine = new Map();
    if (plan && plan.f.c === cur) for (const it of plan.items) if (!it.done) { const d = it.from; if (d.getFullYear() === y) { const m = d.getMonth(); mine.set(m, (mine.get(m) || []).concat(it.label[L()])); } }
    const row = (lab, fn) => `<div class="cr"><span class="crl">${t(lab)}</span>${P.MONTHS.map((_, m) => fn(m)).join('')}</div>`;
    rows = row(['ক্লাস শুরু (সাধারণ ধরন)', 'Classes start (general pattern)'], m => `<span class="cc${mark['start-mj']?.has(m) ? ' in mj' : mark.start?.has(m) ? ' in' : ''}"></span>`)
      + row(['ভর্তির আবেদন (পরামর্শ)', 'Admission applications (suggested)'], m => `<span class="cc${mark.app?.has(m) ? ' sg' : ''}"></span>`)
      + row(['ভিসার আবেদন (পরামর্শ)', 'Visa application (suggested)'], m => `<span class="cc${mark.vis?.has(m) ? ' sv' : ''}"></span>`)
      + (() => { const dm = new Map(); for (const r of P.dir.filter(r => r.c === cur)) for (const x of r.rows) if (x.deadline) { const d = new Date(x.deadline + 'T00:00'); if (d.getFullYear() === y) dm.set(d.getMonth(), (dm.get(d.getMonth()) || []).concat(`${r.inst}: ${x.name[L()]}`)); } return row(['প্রতিষ্ঠানের deadline (যাচাই করা)', 'Institution deadlines (verified)'], m => `<span class="cc${dm.has(m) ? ' dl' : ''}" title="${esc((dm.get(m) || []).join(' · '))}"></span>`); })()
      + (() => { const sm = new Map(); for (const s of P.sch.filter(s => s.c === cur && s.date)) { const d = new Date(s.date + 'T00:00'); if (d.getFullYear() === y) sm.set(d.getMonth(), (sm.get(d.getMonth()) || []).concat(s.name)); } return sm.size ? row(['স্কলারশিপ deadline', 'Scholarship deadlines'], m => `<span class="cc${sm.has(m) ? ' sd' : ''}" title="${esc((sm.get(m) || []).join(' · '))}"></span>`) : ''; })()
      + (plan && plan.f.c === cur ? row(['আমার প্ল্যান', 'My plan'], m => `<span class="cc${mine.has(m) ? ' me' : ''}" title="${esc((mine.get(m) || []).join(' · '))}"></span>`) : '');
  }
  $('#cal').innerHTML = head + rows;
  $('#calLegend').innerHTML = `<span><i class="cc in mj"></i>${t(['প্রধান intake', 'Main intake'])}</span><span><i class="cc in"></i>${t(['অন্য intake', 'Other intake'])}</span>` + (calView === 'country' ? `<span><i class="cc sg"></i>${t(['ভর্তির আবেদন: আমাদের পরামর্শ', 'Applications: our suggestion'])}</span><span><i class="cc sv"></i>${t(['ভিসা: আমাদের পরামর্শ', 'Visa: our suggestion'])}</span><span><i class="cc dl"></i>${t(['প্রতিষ্ঠানের deadline', 'Institution deadline'])}</span><span><i class="cc sd"></i>${t(['স্কলারশিপ', 'Scholarship'])}</span><span><i class="cc me"></i>${t(['তোমার প্ল্যান', 'Your plan'])}</span>` : '') + `<em>${t(['সাধারণ ধরন আর আমাদের পরামর্শ; কোনো প্রতিষ্ঠানের সরকারি deadline নয়।', 'General patterns and our suggestions; not any institution’s official deadline.'])}</em>`;
}
$('#cal').addEventListener('click', e => { const b = e.target.closest('.crl[data-c]'); if (b) setCountry(b.dataset.c); });

/* ---------- 3. steps ---------- */
function renderSteps() {
  const c = C[cur], j = P.journeys[cur];
  $('#sTitle').innerHTML = t([`${c.name[0]}: আবেদনের ${bd(j.length)}টা ধাপ`, `${c.name[1]}: ${j.length} application steps`]);
  { const n = $('#sNote') || Object.assign(document.createElement('p'), { id: 'sNote', className: 'sub' }); n.innerHTML = t(['এগুলো জার্নির ১০ পর্বের ভেতরের বিস্তারিত ধাপ (পর্ব ২ থেকে ৮)। পুরো পথ আর নিজের তারিখ দেখতে <a href="journey.html">জার্নি প্ল্যানার</a> খোলো।', 'These are the detailed steps inside phases 2 to 8 of the shared 10-phase journey. For the whole path with your own dates, open the <a href="journey.html">Journey Planner</a>.']); if (!n.isConnected) $('#sTitle').after(n); }
  const F = [['কী এটা', 'What it is', 'w'], ['কেন জরুরি', 'Why it matters', 'y'], ['কখন শুরু', 'When to start', 's'], ['যা লাগবে', 'What you need', 'd'], ['সাধারণ ভুল', 'Common mistake', 'x']];
  $('#sList').innerHTML = j.map((key, i) => { const k = P.K[key]; const name = key === 'visa' ? [`${k.n[0]} · ${c.visa[0]}`, `${k.n[1]} · ${c.visa[1]}`] : k.n; return `<li><details class="ms"><summary><span class="no">${String(i + 1).padStart(2, '0')}</span><b>${t(name)}</b><i aria-hidden="true"></i></summary><dl>${F.map(f => `<div><dt>${t([f[0], f[1]])}</dt><dd>${t(k[f[2]])}</dd></div>`).join('')}</dl></details></li>`; }).join('');
  $('#sSrc').innerHTML = srcLine(P.jsrc[cur]);
}
$('#gloss').innerHTML = P.glossary.map(g => `<div><dt>${g[0]}</dt><dd>${t(g[1])}</dd></div>`).join('');

/* ---------- 4. money ---------- */
const rateKey = () => 'nsa-rate-' + C[cur].cur;
function rate() { const v = parseFloat(store.get(rateKey())); return v > 0 ? v : P.sampleRate[C[cur].cur]; }
let rateBad = null; // the wrong value a student typed, kept on screen with an error instead of being swapped silently
function renderMoney() {
  const c = C[cur], ts = store.get(rateKey() + '-at');
  const r = rateBad ? 0 : rate();
  $('#rateLabel').innerHTML = t([`১ ${c.cur} = কত টাকা`, `1 ${c.cur} in taka`]);
  if (!rateBad) $('#rateIn').value = r;
  let er = $('#er-rateIn'); if (!er) { er = document.createElement('small'); er.className = 'ferr'; er.id = 'er-rateIn'; er.setAttribute('role', 'alert'); $('#rateIn').setAttribute('aria-describedby', 'er-rateIn'); $('#rateIn').closest('label').after(er); }
  er.innerHTML = rateBad ? t(rateBad.err) : ''; $('#rateIn').setAttribute('aria-invalid', rateBad ? 'true' : 'false');
  $('#rateNote').innerHTML = ts ? t([`তোমার বসানো রেট · ${dPair(new Date(+ts))[0]}`, `Your rate · ${dPair(new Date(+ts))[1]}`]) : t(['নমুনা রেট, আজকের রেট বসাও।', 'A sample rate. Enter today’s rate.']);
  const li = x => `<li><div><b>${t(x.l)}</b><span>${t(x.t)}</span></div><div class="mr">${x.v && r > 0 ? `<em>≈ ৳ ${money(x.v * r)}</em>` : ''}${x.ok ? '<span class="okdot" title="Verified">✓</span>' : ''}${x.pend ? pendChip() : ''}</div></li>`;
  $('#mAct').innerHTML = P.money[cur].filter(x => x.a).map(li).join('');
  $('#mEv').innerHTML = P.money[cur].filter(x => x.e).map(li).join('');
  const ms = { au: [P.SRC.au500], ca: [P.SRC.caFin], nz: [P.SRC.nzFps, P.SRC.nzFunds], uk: [P.SRC.ukMain, P.SRC.ukMoney, P.SRC.ukIhs] }[cur];
  $('#mSrc').innerHTML = okLine(ms) + ` · ${t(['✓ চিহ্নিত অঙ্ক সরকারি পেজ থেকে; টাকার হিসাব তোমার বসানো রেটে।', '✓ figures come from the official pages; taka amounts use your rate.'])}`;
}
$('#rateIn').addEventListener('change', e => {
  const chk = window.NSV ? NSV.rate(e.target.value, C[cur].cur) : { ok: parseFloat(e.target.value) > 0, value: parseFloat(e.target.value) };
  if (chk.ok) { rateBad = null; store.set(rateKey(), chk.value); store.set(rateKey() + '-at', Date.now()); }
  else rateBad = chk;
  renderMoney();
});

/* ---------- 5. visa ---------- */
function renderVisa() {
  const c = C[cur], pr = P.processing.find(p => p.k === cur), vp = P.visaPhase[cur];
  $('#vTitle').innerHTML = t([`${c.name[0]}: ${c.visa[0]}`, `${c.name[1]}: ${c.visa[1]}`]);
  $('#vFacts').innerHTML = [[vp[0], vp[1]], [['প্রকাশিত processing time', 'Published processing time'], pr.fig], [['এটা কিসের হিসাব', 'What the figure measures'], pr.type], [['প্রস্তুতির পরামর্শ', 'Planning advice'], pr.buf]].map(f => `<div class="fact"><small>${t(f[0])}</small><b>${t(f[1])}</b></div>`).join('');
  const H = [['দেশ', 'Country'], ['ভিসা', 'Visa'], ['প্রকাশিত সময়', 'Published time'], ['কিসের হিসাব', 'Measure'], ['আবেদন কোথা থেকে', 'Applying from'], ['প্রস্তুতির পরামর্শ', 'Planning advice'], ['সরকারি সূত্র', 'Official source'], ['শেষ যাচাই', 'Last checked']];
  $('#pTable').innerHTML = `<thead><tr>${H.map(h => `<th scope="col">${t(h)}</th>`).join('')}</tr></thead><tbody>${P.processing.map(p => `<tr class="${p.k === cur ? 'sel' : ''}"><th scope="row">${t(C[p.k].name)}</th><td>${t(C[p.k].visa)}</td><td><b>${t(p.fig)}</b>${p.note ? `<small>${t(p.note)}</small>` : ''}</td><td>${t(p.type)}</td><td>${t(p.where)}</td><td>${t(p.buf)}</td><td>${link(p.src)}${p.extra ? '<br>' + link(p.extra) : ''}</td><td>${t(p.upd)}<br><small>${t(['আমাদের যাচাই', 'We checked'])}: ${t(P.ASOF)}</small></td></tr>`).join('')}</tbody>`;
}

/* ---------- 6. plan ---------- */
const OPT = {
  fL: [['dip', ['ডিপ্লোমা বা Foundation', 'Diploma or foundation']], ['ug', ['ব্যাচেলর', 'Bachelor’s']], ['pg', ['মাস্টার্স', 'Master’s']], ['phd', ['PhD বা রিসার্চ', 'PhD or research']]],
  fE: [['none', ['এখনো শুরু করিনি', 'Not started']], ['booked', ['টেস্ট বুক করা', 'Test booked']], ['done', ['ফল হাতে আছে', 'Result in hand']]],
  fP: [['yes', ['বৈধ পাসপোর্ট আছে', 'Valid passport']], ['no', ['নতুন বা নবায়ন লাগবে', 'Need a new or renewed one']]],
  fD: [['none', ['এখনো গোছাইনি', 'Not started']], ['partial', ['কিছুটা তৈরি', 'Partly ready']], ['ready', ['সব তৈরি', 'All ready']]],
  fF: [['none', ['এখনো শুরু করিনি', 'Not started']], ['partial', ['কিছুটা তৈরি', 'Partly ready']], ['ready', ['প্রমাণসহ তৈরি', 'Ready with evidence']]],
  fA: [['none', ['এখনো আবেদন করিনি', 'Not applied yet']], ['applied', ['আবেদন করেছি', 'Applied']], ['offer', ['অফার পেয়েছি', 'Offer received']], ['accepted', ['অফার গ্রহণ ও ডিপোজিট দিয়েছি', 'Accepted and deposit paid']]]
};
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
function intakeOptions(k) {
  const out = [], T = today();
  const seen = new Map();
  for (const y of [2027, 2028]) for (const i of C[k].intakes) seen.set(`${y}-${i.m}`, i.major);
  for (const r of P.dir.filter(r => r.c === k)) for (const row of r.rows) { const [yy, mm] = row.in.split('-').map(Number); if (!seen.has(`${yy}-${mm - 1}`)) seen.set(`${yy}-${mm - 1}`, false); }
  for (const [key, major] of [...seen].sort((a, b) => { const [ya, ma] = a[0].split('-').map(Number), [yb, mb] = b[0].split('-').map(Number); return ya - yb || ma - mb; })) { const [y, m] = key.split('-').map(Number); if (new Date(y, m, 1) > T) out.push([key, [mPair(m, y)[0] + (major ? ' · প্রধান' : ''), mPair(m, y)[1] + (major ? ' · main' : '')]]); }
  return out;
}
function fillSel(id, list, keep) { const s = $('#' + id), v = keep ?? s.value; s.innerHTML = list.map(o => `<option value="${o[0]}">${esc(o[1][L()])}</option>`).join(''); if (list.some(o => o[0] === v)) s.value = v; }
function fillSelects() {
  fillSel('fC', order.map(k => [k, C[k].name]));
  for (const id of Object.keys(OPT)) fillSel(id, OPT[id]);
  fillSel('fI', intakeOptions($('#fC').value || cur));
}
$('#fC').addEventListener('change', () => { fillSel('fI', intakeOptions($('#fC').value)); instOptions(); });
function instOptions() { $('#instList').innerHTML = P.dir.filter(r => r.c === $('#fC').value).map(r => `<option value="${esc(r.inst)}">`).join(''); }
fillSel('fC', order.map(k => [k, C[k].name]), cur);
for (const id of Object.keys(OPT)) fillSel(id, OPT[id]);
fillSel('fI', intakeOptions(cur));

const W = 7 * 864e5;
function build(f) {
  const [y, m] = f.i.split('-').map(Number), rec = findRow(f), start = rec && rec.row.start ? new Date(rec.row.start + 'T00:00') : new Date(y, m, 1), at = w => new Date(start - w * W);
  const pl = P.plan[f.c], pr = P.processing.find(p => p.k === f.c), V = pl.visa, prog = { none: 0, applied: 1, offer: 2, accepted: 3 }[f.a];
  const A0 = V + 14, A1 = V + 8, eng = f.e === 'done' ? 0 : f.e === 'booked' ? 6 : 16, doc = f.d === 'ready' ? 0 : f.d === 'partial' ? 6 : 10, pass = f.p === 'yes' ? 0 : 8;
  const lead = A0 + Math.max(eng, doc, pass);
  const items = [];
  const add = (label, from, to, o = {}) => items.push({ label, from: at(from), to: at(to), wf: from, wt: to, kind: 'sug', ...o });
  add(['গবেষণা: দেশ, কোর্স, প্রতিষ্ঠান আর আনুমানিক খরচ', 'Research countries, courses, institutions and costs'], lead + 6, lead, { done: prog >= 1 });
  if (f.p === 'no') add(['পাসপোর্ট তৈরি বা নবায়ন', 'Get or renew your passport'], A0 + pass, A0 + 1);
  add(P.K[f.c === 'ca' ? 'englishCa' : 'english'].n, A0 + (eng || 4), A0, { done: f.e === 'done' || prog >= 1 });
  add(P.K.docs.n, A0 + (doc || 4), A0, { done: f.d === 'ready' || prog >= 1 });
  add(['স্কলারশিপের আবেদন (প্রতিষ্ঠানের deadline দেখে)', 'Scholarship applications (check each deadline)'], A0 + 4, A0, { done: prog >= 1 });
  add(P.K[f.c === 'uk' ? 'ucas' : 'apply'].n, A0, A1, { done: prog >= 1, crit: true });
  if (rec && rec.row.deadline) {
    const dl = new Date(rec.row.deadline + 'T00:00'), app = items[items.length - 1];
    if (dl < app.to) { app.to = dl; if (app.from > dl) app.from = new Date(dl - 6 * W); }
    items.push({ label: [`${rec.r.inst}-এর আন্তর্জাতিক আবেদনের শেষ তারিখ`, `${rec.r.inst} international application deadline`], from: dl, to: dl, wf: 0, wt: 0, kind: 'off', crit: true, done: prog >= 1 });
  }
  add(f.c === 'ca' ? P.K.loa.n : ['অফার দেখা ও বাকি শর্ত পূরণ', 'Review the offer and meet its conditions'], A1, V + 4, { done: prog >= 2 });
  add(['অফার গ্রহণ ও টিউশন বা ডিপোজিট', 'Accept the offer and pay tuition or deposit'], V + 4, V + 2, { done: prog >= 3 });
  add(P.K.funds.n, V + 12, V + 1, { done: f.f === 'ready' });
  if (f.c === 'au') { add(['OSHC আর CoE', 'OSHC and CoE'], V + 3, V + 1); add(P.K.gs.n, V + 4, V + 1); }
  if (f.c === 'ca') add(f.l === 'pg' || f.l === 'phd' ? ['PAL/TAL লাগবে কি না যাচাই (public DLI-তে master’s ও PhD-তে লাগে না)', 'Check whether you need a PAL/TAL (not for master’s or PhD at a public DLI)'] : P.K.pal.n, V + 3, V + 1);
  if (f.c === 'nz') add(['বিমা আর টিউশন পরিশোধের প্রমাণ', 'Insurance and proof of tuition payment'], V + 3, V + 1);
  if (f.c === 'uk') { add(['Pre-CAS যাচাই ও CAS', 'Pre-CAS checks and CAS'], V + 3, V + 1); add(['TB টেস্ট (অনুমোদিত ক্লিনিক)', 'TB test at an approved clinic'], V + 4, V + 1); add(['টাকা টানা ২৮ দিন অ্যাকাউন্টে (সরকারি নিয়ম)', 'Funds held 28 days in a row (official rule)'], V + 5, V, { kind: 'off' }); }
  add([`ভিসার আবেদন: ${C[f.c].visa[0]}`, `Visa application: ${C[f.c].visa[1]}`], V + 1, V, { crit: true, visa: true });
  add([`ভিসা প্রসেসিং (প্রকাশিত: ${pr.fig[0]})`, `Visa processing (published: ${pr.fig[1]})`], V, Math.max(V - pr.weeks, 5), { kind: 'est' });
  add(['বাড়তি সময়: দেরি বা বাড়তি কাগজের জন্য', 'Buffer for delays or extra requests'], Math.max(V - pr.weeks, 5), 5, { kind: 'buf' });
  add(['ভিসার পর থাকা আর টিকিট', 'Accommodation and flights after the visa'], 5, 1);
  add(['পৌঁছানো, orientation, ক্লাস শুরু', 'Arrive, orientation and start'], 1, 0);
  const notes = [];
  if (rec) notes.push([`${rec.r.inst}: ${rec.row.start ? 'ক্লাস শুরুর তারিখ আর ' : ''}যাচাই করা তারিখ প্রতিষ্ঠানের পেজ থেকে নেওয়া (${P.dirAsof[0]})।`, `${rec.r.inst}: ${rec.row.start ? 'the start date and ' : ''}verified dates come from the institution’s page (${P.dirAsof[1]}).`]);
  if (pl.earliest) notes.push([`সরকারি নিয়ম: ${dPair(at(pl.earliest))[0]}-এর আগে ভিসার আবেদন করা যায় না (ক্লাস শুরুর ৬ মাস আগে)।`, `Official rule: you cannot apply before ${dPair(at(pl.earliest))[1]} (6 months before the course).`]);
  if (pl.minTravel) notes.push([`INZ-এর পরামর্শ: যাত্রার অন্তত ৩ মাস আগে আবেদন, মানে ${dPair(at(pl.minTravel))[0]}-এর মধ্যে।`, `INZ advice: apply at least 3 months before travel, by ${dPair(at(pl.minTravel))[1]}.`]);
  items.sort((a, b) => a.from - b.from || a.to - b.to);
  const T = today();
  let status = 'ok';
  for (const it of items) { if (it.done) continue; if (it.to < T && it.crit) status = 'late'; else if (it.from < T) { it.now = true; if (status === 'ok') status = 'tight'; } }
  if (!items.find(i => i.visa).done && at(V) < T) status = 'late';
  return { f, start, items, notes, status, V, A1 };
}
function findRow(f) { if (!f.inst) return null; const [y, m] = f.i.split('-').map(Number), key = `${y}-${String(m + 1).padStart(2, '0')}`; const r = P.dir.find(r => r.c === f.c && r.inst.toLowerCase() === f.inst.toLowerCase()); const row = r && r.rows.find(x => x.in === key); return row ? { r, row } : null; }
function altIntakes(f) { const opts = intakeOptions(f.c), i = opts.findIndex(o => o[0] === f.i); return opts.slice(i + 1).filter(o => build({ ...f, i: o[0] }).status !== 'late').slice(0, 2); }

function readForm() { return { c: $('#fC').value, l: $('#fL').value, i: $('#fI').value, inst: $('#fInst').value.trim().slice(0, 80), course: $('#fCourse').value.trim().slice(0, 80), e: $('#fE').value, p: $('#fP').value, d: $('#fD').value, f: $('#fF').value, a: $('#fA').value }; }
function savePlan(f) { store.set('nsa-plan', JSON.stringify(f)); }
function loadPlan() { try { const f = JSON.parse(store.get('nsa-plan')); if (f && C[f.c] && intakeOptions(f.c).some(o => o[0] === f.i)) return build(f); } catch (e) {} return null; }

function renderPlan(p) {
  const out = $('#pOut');
  if (!p) {
    const ex = [[['ডিসেম্বর ২০২৬ – জানুয়ারি ২০২৭', 'December 2026 – January 2027'], ['বিশ্ববিদ্যালয়, কোর্স, যোগ্যতা আর আনুমানিক খরচ নিয়ে গবেষণা', 'Research universities, courses, eligibility and estimated costs']], [['ফেব্রুয়ারি ২০২৭', 'February 2027'], ['IELTS/PTE, পাসপোর্ট আর একাডেমিক কাগজ', 'IELTS/PTE, passport and academic documents']], [['মার্চ ২০২৭', 'March 2027'], ['প্রতিষ্ঠানের deadline অনুযায়ী ভর্তির আবেদন', 'Admission applications by each verified deadline']], [['এপ্রিল ২০২৭', 'April 2027'], ['অফার দেখা, বাকি শর্ত, টাকার প্রমাণ', 'Review offers, meet conditions, prepare financial evidence']], [['মে ২০২৭', 'May 2027'], ['টিউশন, OSHC, CoE আর ভিসার প্রস্তুতি', 'Tuition, OSHC, CoE and visa preparation']], [['জুন ২০২৭', 'June 2027'], ['ভিসা প্রসেসিং, সম্ভাব্য দেরি, থাকার ব্যবস্থা', 'Visa processing, possible delays, accommodation']], [['জুলাই ২০২৭', 'July 2027'], ['ভিসা পাওয়ার পর যাত্রা, orientation, ক্লাস শুরু', 'Travel after the visa, orientation and classes']]];
    out.innerHTML = `<div class="ptop"><span class="pend">${t(['উদাহরণ', 'Example'])}</span><h3>${t(['জুলাই ২০২৭-এ Australia: একটা নমুনা সময়রেখা', 'Australia, July 2027: an illustrative schedule'])}</h3><p class="muted">${t(['এটা শুধু উদাহরণ। আসল সময় নির্ভর করবে প্রতিষ্ঠানের deadline, সর্বশেষ ভিসা processing time আর তোমার অবস্থার উপর। বাম পাশের ফর্ম পূরণ করে নিজের প্ল্যান বানাও।', 'This is only an illustration. Real timing depends on official deadlines, current visa processing and your situation. Fill in the form to build your own plan.'])}</p></div><ol class="tl">${ex.map(e => `<li><span class="tw">${t(e[0])}</span><b>${t(e[1])}</b></li>`).join('')}</ol>`;
    return;
  }
  const f = p.f, c = C[f.c], lvl = OPT.fL.find(o => o[0] === f.l)[1], [y, m] = f.i.split('-').map(Number);
  const st = { ok: ['সময় যথেষ্ট আছে। ধাপগুলো সময়মতো শুরু করো।', 'You have enough time. Start each step on time.'], tight: ['সময় কম। "এখনই" চিহ্নিত কাজগুলো আজ থেকেই শুরু করো।', 'Time is short. Start the items marked "Now" today.'], late: ['এই intake-এর জন্য সময় সম্ভবত যথেষ্ট নয়। নিচের বিকল্প intake দেখো, বা প্রতিষ্ঠানের সাথে সরাসরি কথা বলো।', 'There is probably not enough time for this intake. See the alternatives below or ask the institution directly.'] }[p.status];
  const alts = p.status === 'late' ? altIntakes(f) : [];
  const tag = it => it.done ? `<span class="tg done">${t(['সম্পন্ন', 'Done'])}</span>` : it.kind === 'off' ? `<span class="tg off">${t(['সরকারি নিয়ম', 'Official rule'])}</span>` : it.kind === 'est' ? `<span class="tg est">${t(['আনুমানিক', 'Estimate'])}</span>` : it.kind === 'buf' ? `<span class="tg buf">${t(['বাড়তি সময়', 'Buffer'])}</span>` : `<span class="tg">${t(['পরামর্শ', 'Suggested'])}</span>`;
  const T = today();
  out.innerHTML = `<div class="ptop"><p class="kick dark">${t(['আমার স্টাডি প্ল্যান', 'My study plan'])}</p><h3>${t(c.name)} · ${fmtM(m, y)}</h3><p class="muted">${t(lvl)}${f.inst ? ' · ' + esc(f.inst) : ''}${f.course ? ' · ' + esc(f.course) : ''}</p><p class="pstatus ${p.status}">${t(st)}</p>${alts.length ? `<div class="alts">${alts.map(o => `<button type="button" class="btn ghost sm" data-alt="${o[0]}">${t(o[1])} ${t(['দেখো', '— try it'])}</button>`).join('')}</div>` : ''}</div>
  <ol class="tl">${p.items.map(it => `<li class="${it.done ? 'is-done' : ''}${it.now ? ' is-now' : ''}"><span class="tw">${it.done ? '' : it.to < T ? t(['যত দ্রুত সম্ভব', 'As soon as possible']) : it.wf === it.wt ? fmtD(it.from) : `${fmtD(it.from < T && it.now ? T : it.from)} – ${fmtD(it.to)}`}${it.now ? ` <span class="tg now">${t(['এখনই', 'Now'])}</span>` : ''}</span><b>${t(it.label)}</b>${tag(it)}</li>`).join('')}</ol>
  ${p.notes.map(n => `<p class="pnote">${t(n)}</p>`).join('')}
  <p class="pnote">${t(['যাচাই করা প্রতিষ্ঠান না বাছলে ক্লাস শুরুর তারিখ মাসের প্রথম দিন ধরে হিসাব হয়; আসল তারিখ প্রতিষ্ঠানের অফারে থাকে। "পরামর্শ" মানে আমাদের প্রস্তুতির পরামর্শ, সরকারি deadline নয়।', 'Unless you pick a verified institution, start dates count from the first day of the month; the real date is on your offer. "Suggested" means our preparation advice, not an official deadline.'])}</p>
  <p class="ok">${okLine([P.processing.find(x => x.k === f.c).src])}</p>
  <div class="pact"><button type="button" class="btn solid sm" id="pIcs">${t(['ক্যালেন্ডারে যোগ করো (.ics)', 'Add to calendar (.ics)'])}</button><button type="button" class="btn ghost sm" id="pPdf">${t(['PDF সেভ বা প্রিন্ট', 'Save as PDF or print'])}</button><button type="button" class="btn ghost sm" id="pClr">${t(['প্ল্যান মুছে দাও', 'Clear plan'])}</button></div>
  <p class="print-only legalp">${t(['Next Stop Abroad সাধারণ শিক্ষামূলক তথ্য দেয়। ভর্তি, ভিসা বা স্থায়ী বসবাসের নিশ্চয়তা নেই। Sharowar Shuvo registered migration agent নন। WhatsApp +61 451 869 353', 'Next Stop Abroad provides general educational information. No admission, visa or residency outcome is guaranteed. Sharowar Shuvo is not a registered migration agent. WhatsApp +61 451 869 353'])}</p>`;
}
function setForm(f) { $('#fC').value = f.c; instOptions(); fillSel('fI', intakeOptions(f.c), f.i); $('#fL').value = f.l; $('#fInst').value = f.inst || ''; $('#fCourse').value = f.course || ''; $('#fE').value = f.e; $('#fP').value = f.p; $('#fD').value = f.d; $('#fF').value = f.f; $('#fA').value = f.a; }

$('#pForm').addEventListener('submit', e => { e.preventDefault(); const f = readForm(); if (!f.i) return; savePlan(f); renderPlan(build(f)); renderCal(); $('#pOut').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); });
$('#pOut').addEventListener('click', e => {
  const a = e.target.closest('[data-alt]');
  if (a) { const f = { ...readForm(), i: a.dataset.alt }; setForm(f); savePlan(f); renderPlan(build(f)); renderCal(); return; }
  if (e.target.closest('#pClr')) { store.del('nsa-plan'); renderPlan(null); renderCal(); return; }
  if (e.target.closest('#pPdf')) { document.body.classList.add('print-plan'); window.print(); setTimeout(() => document.body.classList.remove('print-plan'), 500); return; }
  if (e.target.closest('#pIcs')) {
    const p = loadPlan(); if (!p) return;
    const d8 = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const clean = s => s.replace(/[,;\\]/g, ' ');
    const ev = p.items.filter(i => !i.done).map((it, n) => ['BEGIN:VEVENT', `UID:nsa-${Date.now()}-${n}@nextstopabroad`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d8(it.from)}`, `DTEND;VALUE=DATE:${d8(new Date(+(it.to > it.from ? it.to : it.from) + 864e5))}`, `SUMMARY:${clean(it.label[L()])}`, `DESCRIPTION:${clean(L() ? 'Next Stop Abroad study plan. Suggested timing only; check official deadlines.' : 'Next Stop Abroad স্টাডি প্ল্যান। শুধু পরামর্শ; সরকারি deadline মিলিয়ে নাও।')}`, 'END:VEVENT'].join('\r\n'));
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Next Stop Abroad//Intake Planner//EN', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const dl = document.createElement('a'); dl.href = url; dl.download = 'next-stop-abroad-study-plan.ics'; document.body.appendChild(dl); dl.click(); dl.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});

/* ---------- start ---------- */
const saved = loadPlan();
if (saved) setForm(saved.f);
renderPlan(saved);
setCountry(cur);
}

/* ---------- 2a. institution directory ---------- */
{
const P = window.NSP, C = P.countries, order = ['au', 'ca', 'nz', 'uk'];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const BN = '০১২৩৪৫৬৭৮৯', bd = s => String(s).replace(/\d/g, d => BN[d]);
const MF = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
const D = s => new Date(s + 'T00:00');
const fd = s => { const d = D(s); return t([`${bd(d.getDate())} ${MF[d.getMonth()][0]} ${bd(d.getFullYear())}`, `${d.getDate()} ${MF[d.getMonth()][1]} ${d.getFullYear()}`]); };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const link = s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`;
const none = () => `<span class="nd">${t(['প্রকাশিত দেখিনি', 'Not published'])}</span>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let dc = 'all';
$('#dirC').innerHTML = `<button type="button" class="seg" data-c="all" aria-pressed="true">${t(['সব দেশ', 'All countries'])}</button>` + order.map(k => `<button type="button" class="seg" data-c="${k}" aria-pressed="false">${t(C[k].name)}</button>`).join('');
const dateCell = (s, past) => s ? `<span class="${past && D(s) < today() ? 'past' : ''}">${fd(s)}${past && D(s) < today() ? ` <em>${t(['পেরিয়ে গেছে', 'Passed'])}</em>` : ''}</span>` : none();
function other(x) {
  const o = [];
  if (x.early) o.push(t(['আগাম/priority: ', 'Early/priority: ']) + fd(x.early));
  if (x.docs) o.push(t(['কাগজ জমা: ', 'Documents: ']) + fd(x.docs));
  if (x.cond) o.push(t(['শর্ত পূরণ: ', 'Meet conditions: ']) + fd(x.cond));
  if (x.cas) o.push(t(['CAS চাওয়ার শেষ: ', 'CAS request by: ']) + fd(x.cas));
  if (x.enrol) o.push(t(['শেষ enrol: ', 'Last enrolment: ']) + fd(x.enrol));
  return o.length ? o.join('<br>') : '—';
}
function renderDir() {
  const q = $('#dirQ').value.trim().toLowerCase(), fut = $('#dirFut').checked, T = today();
  for (const b of $$('.seg', $('#dirC'))) b.setAttribute('aria-pressed', b.dataset.c === dc);
  const list = P.dir.filter(r => (dc === 'all' || r.c === dc) && (!q || (r.inst + ' ' + r.campus).toLowerCase().includes(q)))
    .map(r => ({ r, rows: fut ? r.rows.filter(x => x.deadline && D(x.deadline) >= T) : r.rows })).filter(o => o.rows.length);
  $('#dirCount').innerHTML = t([`${bd(list.length)}টা প্রতিষ্ঠান`, `${list.length} institution${list.length === 1 ? '' : 's'}`]);
  const H = [['Intake', 'Intake'], ['আবেদন খোলে', 'Opens'], ['আন্তর্জাতিক deadline', 'International deadline'], ['অন্য তারিখ', 'Other dates'], ['Orientation', 'Orientation'], ['ক্লাস শুরু', 'Classes start'], ['', '']];
  $('#dirList').innerHTML = list.length ? list.map(({ r, rows }) => { const nx = rows.filter(x => x.deadline && D(x.deadline) >= T).sort((a, b) => a.deadline.localeCompare(b.deadline))[0]; return `<details class="dcard"${list.length <= 3 ? ' open' : ''}><summary><span class="dflag">${t(C[r.c].name)}</span><span class="dsum"><h3>${r.inst}</h3><p>${esc(r.campus)} · ${t(r.lvl)}</p></span><span class="dnext">${nx ? `<small>${t(['পরের আন্তর্জাতিক deadline', 'Next international deadline'])}</small><b>${fd(nx.deadline)}</b>` : `<small>${t(['ডেডলাইন', 'Deadline'])}</small><b>${t(['তারিখ দেখতে খোলো', 'Open for dates'])}</b>`}</span><span class="dchev" aria-hidden="true">⌄</span></summary>
    <div class="scroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="dtable"><thead><tr>${H.map(h => `<th scope="col">${t(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(x => `<tr><th scope="row">${t(x.name)}</th><td>${x.opens ? t(x.opens) : none()}</td><td>${dateCell(x.deadline, true)}</td><td>${other(x)}</td><td>${x.orient ? x.orient.map(fd).join(' – ') : none()}</td><td>${x.start ? fd(x.start) : none()}</td><td><button type="button" class="btn ghost sm" data-plan="${r.c}|${esc(r.inst)}|${x.in}">${t(['প্ল্যানে নাও', 'Plan this'])}</button></td></tr>`).join('')}</tbody></table></div>
    <p class="dl">${t(r.dl)}</p>${r.note ? `<p class="dnote">${t(r.note)}</p>` : ''}
    <p class="ok"><span class="okchip">${t(['অফিশিয়াল পেজ থেকে যাচাই', 'Checked on the official page'])} · ${t(P.dirAsof)}</span> ${r.src.map(link).join(' · ')}</p></details>`; }).join('')
    : `<div class="empty">${t(['এই ফিল্টারে কিছু পাওয়া যায়নি। ফিল্টার বদলে দেখো।', 'Nothing matches these filters. Try changing them.'])}</div>`;
  $('#dirNote').innerHTML = t(['শুরুতে প্রতি দেশে বাংলাদেশি শিক্ষার্থীদের মধ্যে জনপ্রিয় কয়েকটা প্রতিষ্ঠান। Macquarie, Deakin-এর কিছু পেজ, AUT, Lincoln, Hertfordshire আর Sheffield-এর সাইট স্বয়ংক্রিয় যাচাই আটকে দেয়, তাই তাদের তারিখ এখানে নেই। কোর্সভেদে তারিখ আলাদা হতে পারে, আবেদনের আগে কোর্সের পেজ দেখো।', 'A starting set of institutions popular with Bangladeshi students. Macquarie, some Deakin pages, AUT, Lincoln, Hertfordshire and Sheffield block automated checking, so their dates are not here. Dates can differ by course; check the course page before applying.']);
}
$('#dirC').addEventListener('click', e => { const b = e.target.closest('.seg'); if (b) { dc = b.dataset.c; renderDir(); } });
$('#dirQ').addEventListener('input', renderDir);
$('#dirFut').addEventListener('change', renderDir);
$('#dirList').addEventListener('click', e => {
  const b = e.target.closest('[data-plan]'); if (!b) return;
  const [c, inst, ym] = b.dataset.plan.split('|'), [y, m] = ym.split('-').map(Number);
  const fC = $('#fC'); fC.value = c; fC.dispatchEvent(new Event('change'));
  const fI = $('#fI'), v = `${y}-${m - 1}`;
  if ([...fI.options].some(o => o.value === v)) fI.value = v;
  $('#fInst').value = inst.replace(/&amp;/g, '&');
  $('#plan').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('#fL').focus({ preventScroll: true });
});
renderDir();

/* ---------- 2b. scholarships ---------- */
const st = { open: ['খোলা', 'Open'], closed: ['এই চক্র বন্ধ', 'This round closed'], auto: ['স্বয়ংক্রিয়', 'Automatic'] };
$('#schList').innerHTML = P.sch.map(s => `<article class="scard ${s.status}"><header><span class="dflag">${t(C[s.c].name)}</span><span class="sst">${t(st[s.status])}</span></header><h3>${s.name}</h3><p class="sby">${t(s.by)} · ${t(s.lvl)}</p><dl><div><dt>${t(['মূল্য', 'Value'])}</dt><dd>${t(s.val)}</dd></div><div><dt>${t(['কবে', 'When'])}</dt><dd>${s.date ? `<b>${fd(s.date)}</b> · ` : ''}${t(s.when)}</dd></div><div><dt>${t(['কীভাবে', 'How'])}</dt><dd>${t(s.how)}</dd></div></dl><p class="ok"><span class="okchip">${t(['যাচাই', 'Checked'])} · ${t(P.dirAsof)}</span> ${s.src.map(link).join(' · ')}</p></article>`).join('');
}
