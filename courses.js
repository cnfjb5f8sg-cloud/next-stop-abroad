{
const D = window.NSC, DIR = (window.NSP && window.NSP.dir) || [], SCH = (window.NSP && window.NSP.sch) || [];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const L = () => root.dataset.l === 'en' ? 1 : 0;
const BN = '০১২৩৪৫৬৭৮৯', bd = s => String(s).replace(/\d/g, d => BN[d]);
const nf = (n, dp = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const money = (n, cur) => { const dp = Math.round(n * 100) % 100 ? 2 : 0, s = `${cur} ${nf(n, dp)}`; return t([bd(s), s]); };
const bdt = n => { if (window.NSV) { const f = NSV.bdt(Math.round(n)); return t([f.bn, f.en]); } const s = nf(Math.round(n)); return t([`৳${bd(s)}`, `BDT ${s}`]); };
const link = s => `<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>`;
const go = id => $(id).scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });
const ORDER = ['au', 'ca', 'nz', 'uk'];
const CN = { au: ['অস্ট্রেলিয়া', 'Australia'], ca: ['কানাডা', 'Canada'], nz: ['নিউজিল্যান্ড', 'New Zealand'], uk: ['যুক্তরাজ্য', 'United Kingdom'] };
const FLAG = { au: ['#012169', '#e4002b', '#fff'], ca: ['#d52b1e', '#fff', '#d52b1e'], nz: ['#012169', '#c8102e', '#fff'], uk: ['#012169', '#fff', '#c8102e'] };
const CUR = { au: 'AUD', ca: 'CAD', nz: 'NZD', uk: 'GBP' };
const flag = k => `<span class="flagbar" aria-hidden="true">${FLAG[k].map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
const MON = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
const PER = { year: ['প্রতি বছর', 'a year'], session: ['প্রতি সেশন', 'per session'], semester: ['প্রতি সেমিস্টার', 'per semester'] };
const CONFIRM = ['অফিশিয়াল পেজে নিশ্চিত করো', 'Confirm on the official page'];
const ASOF = D.asof;
const LIVE = D.courses.filter(c => c.status === 'published');
const C = id => LIVE.find(c => c.id === id);
const fmtDate = iso => { const d = new Date(iso + 'T00:00:00'); return t([`${bd(d.getDate())} ${MON[d.getMonth()][0]} ${bd(d.getFullYear())}`, `${d.getDate()} ${MON[d.getMonth()][1]} ${d.getFullYear()}`]); };
const feeText = c => c.fee ? `${money(c.fee.amt, c.fee.cur)} ${t(PER[c.fee.per])} <small>(${esc(c.fee.yr)})</small>` : `<span class="nv">${t(CONFIRM)}</span>`;
const engText = c => c.eng ? t(c.eng.txt) : `<span class="nv">${t(CONFIRM)}</span>`;
const schFor = c => c.sch ? SCH.find(s => s.name === c.sch) : null;

/* language and nav */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'en');
$('#lang').addEventListener('click', () => { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); fillSelects(); renderAll(); });
const links = $('#links'), burger = $('#burger');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* device-only lists */
const getList = k => { try { return JSON.parse(store.get(k) || '[]').filter(C); } catch (e) { return []; } };
const setList = (k, a) => store.set(k, JSON.stringify(a));
const SAVED = 'nsa-crs-saved', CMP = 'nsa-crs-cmp';
const say = (msg) => { const n = $('#cCount'); n.innerHTML = t(msg); };

/* ---------- 1. filters ---------- */
const F = { q: '', c: 'all', l: 'all', s: 'all', m: 'all', e: 'any', b: 'any', o: 'rel' };
const BUD = { AUD: [30000, 40000, 50000, 60000], CAD: [15000, 20000, 25000, 30000], NZD: [40000, 50000, 60000], GBP: [20000, 25000, 30000, 40000] };
const opt = (v, label, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(label[L()])}</option>`;
const IELTS = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'];
const SORTS = () => {
  const s = [['rel', F.q ? ['সবচেয়ে মিল আগে', 'Best match first'] : ['দেশ অনুযায়ী', 'By country']], ['soon', ['সবচেয়ে কাছের ইনটেক', 'Soonest intake']], ['short', ['কম সময়ের কোর্স আগে', 'Shortest course first']], ['name', ['নাম (A–Z)', 'Name (A–Z)']]];
  if (F.c !== 'all') s.splice(1, 0, ['fee', ['কম টিউশন আগে (এই দেশের মুদ্রায়)', 'Lowest tuition first (this country’s currency)']]);
  return s;
};
function fillSelects() {
  $('#fC').innerHTML = opt('all', ['সব দেশ', 'All countries'], F.c) + ORDER.map(k => opt(k, CN[k], F.c)).join('');
  $('#fL').innerHTML = opt('all', ['সব লেভেল', 'All levels'], F.l) + Object.keys(D.levels).map(k => opt(k, D.levels[k], F.l)).join('');
  $('#fS').innerHTML = opt('all', ['সব বিষয়', 'All subjects'], F.s) + Object.keys(D.subjects).map(k => opt(k, D.subjects[k], F.s)).join('');
  $('#fM').innerHTML = opt('all', ['যেকোনো মাস', 'Any month'], F.m) + MON.map((m, i) => opt(i + 1, m, F.m)).join('');
  $('#fE').innerHTML = opt('any', ['বাছাই করিনি', 'Not chosen'], F.e) + IELTS.map(v => opt(v, [bd(v), v], F.e)).join('');
  const cur = CUR[F.c];
  $('#fB').disabled = !cur;
  $('#fB').innerHTML = opt('any', cur ? ['যেকোনো', 'Any'] : ['আগে দেশ বাছো', 'Choose a country first'], F.b) + (cur ? BUD[cur].map(v => opt(v, [`${cur} ${bd(nf(v))} পর্যন্ত`, `Up to ${cur} ${nf(v)}`], F.b)).join('') : '');
  if (!SORTS().some(s => s[0] === F.o)) F.o = 'rel';
  $('#fO').innerHTML = SORTS().map(s => opt(s[0], s[1], F.o)).join('');
  fillMatch(); fillCost();
}
// read shareable filters from the address (no personal answers are ever written there)
(() => {
  const u = new URLSearchParams(location.search);
  const sub = u.get('subject') || u.get('s');
  if (sub && D.subjects[sub]) F.s = sub;
  if (CN[u.get('c')]) F.c = u.get('c');
  if (D.levels[u.get('l')]) F.l = u.get('l');
  if (+u.get('m') >= 1 && +u.get('m') <= 12) F.m = String(+u.get('m'));
  if (u.get('q')) F.q = u.get('q').slice(0, 60);
  if (CUR[F.c] && BUD[CUR[F.c]].includes(+u.get('b'))) F.b = u.get('b');
  if (u.get('o')) F.o = u.get('o');
  $('#fQ').value = F.q;
})();
function writeUrl() {
  const u = new URLSearchParams();
  if (F.c !== 'all') u.set('c', F.c); if (F.l !== 'all') u.set('l', F.l); if (F.s !== 'all') u.set('subject', F.s);
  if (F.m !== 'all') u.set('m', F.m); if (F.b !== 'any') u.set('b', F.b); if (F.o !== 'rel') u.set('o', F.o); if (F.q) u.set('q', F.q);
  const s = u.toString();
  try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (e) {}
}
const subjMatch = (c, s) => (D.subjectAlias[s] || [s]).some(k => c.subj.includes(k));
const nowM = new Date().getMonth() + 1;
const soonest = c => Math.min(...c.months.map(m => (m - nowM + 12) % 12 || 12));
// Relevance search (course-search.js): whole words, abbreviations (IT, CS, MBA), Bangla words and small typos.
let SC = new Map();
const SCORE = c => SC.get(c.id) || 0;
function filtered() {
  const q = F.q.trim().toLowerCase();
  SC = new Map(q && window.NSSearch ? NSSearch.search(LIVE, F.q, { subjects: D.subjects }).map(x => [x.course.id, x.score]) : []);
  let list = LIVE.filter(c => (F.c === 'all' || c.c === F.c) && (F.l === 'all' || c.lvl === F.l) && (F.s === 'all' || subjMatch(c, F.s)) && (F.m === 'all' || c.months.includes(+F.m))
    && (F.e === 'any' || !c.eng || c.eng.ielts <= +F.e)
    && (!q || SCORE(c) > 0));
  let hidden = 0;
  if (F.b !== 'any') { const n = list.length; list = list.filter(c => c.perYear != null && c.perYear <= +F.b); hidden = list.length; hidden = n - hidden; }
  const by = { rel: (a, b) => (q ? SCORE(b) - SCORE(a) : 0) || ORDER.indexOf(a.c) - ORDER.indexOf(b.c) || a.name.localeCompare(b.name), name: (a, b) => a.name.localeCompare(b.name), short: (a, b) => a.years - b.years, soon: (a, b) => soonest(a) - soonest(b), fee: (a, b) => (a.perYear ?? Infinity) - (b.perYear ?? Infinity) };
  return { list: list.sort(by[F.o] || by.rel), hidden };
}
function chips() {
  const a = [];
  if (F.q) a.push(['q', [`"${esc(F.q)}"`, `"${esc(F.q)}"`]]);
  if (F.c !== 'all') a.push(['c', CN[F.c]]);
  if (F.l !== 'all') a.push(['l', D.levels[F.l]]);
  if (F.s !== 'all') a.push(['s', D.subjects[F.s]]);
  if (F.m !== 'all') a.push(['m', MON[F.m - 1]]);
  if (F.e !== 'any') a.push(['e', [`IELTS ${bd(F.e)}`, `IELTS ${F.e}`]]);
  if (F.b !== 'any') a.push(['b', [`${CUR[F.c]} ${bd(nf(F.b))} পর্যন্ত`, `Up to ${CUR[F.c]} ${nf(F.b)}`]]);
  $('#aChips').innerHTML = a.length ? a.map(x => `<button type="button" class="chip2 on" data-x="${x[0]}" aria-label="${L() ? 'Remove filter' : 'ফিল্টার সরাও'}">${t(x[1])} <span aria-hidden="true">×</span></button>`).join('') + `<button type="button" class="chip2 clr" data-x="all">${t(['সব ফিল্টার মুছো', 'Clear all'])}</button>` : '';
}
$('#aChips').addEventListener('click', e => {
  const b = e.target.closest('[data-x]'); if (!b) return;
  const x = b.dataset.x, def = { q: '', c: 'all', l: 'all', s: 'all', m: 'all', e: 'any', b: 'any' };
  if (x === 'all') Object.assign(F, def); else { F[x] = def[x]; if (x === 'c') F.b = 'any'; }
  $('#fQ').value = F.q; fillSelects(); renderFind();
  const first = $('#aChips .chip2') || $('#fQ'); first.focus();
});
const bind = (id, k) => $(id).addEventListener('change', e => { F[k] = e.target.value; if (k === 'c') F.b = 'any'; fillSelects(); renderFind(); });
bind('#fC', 'c'); bind('#fL', 'l'); bind('#fS', 's'); bind('#fM', 'm'); bind('#fE', 'e'); bind('#fB', 'b'); bind('#fO', 'o');
let qT; $('#fQ').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { F.q = e.target.value.slice(0, 60); renderFind(); }, 150); });
$('#cFilters').addEventListener('submit', e => e.preventDefault());

function card(c) {
  const sv = getList(SAVED).includes(c.id), cm = getList(CMP).includes(c.id);
  return `<article class="ccard" data-id="${c.id}">
    <header class="chead">${flag(c.c)}<span class="cinst">${esc(c.inst)} · ${t(CN[c.c])}</span><span class="clvl">${t(D.levels[c.lvl])}</span></header>
    <h3>${esc(c.name)}</h3>
    <p class="ccity">${t(c.city)}</p>
    <dl class="cfacts">
      <div><dt>${t(['সময়', 'Duration'])}</dt><dd>${t(c.dur)}</dd></div>
      <div><dt>${t(['আন্তর্জাতিক টিউশন', 'International tuition'])}</dt><dd>${feeText(c)}</dd></div>
      <div><dt>${t(['ইনটেক', 'Intakes'])}</dt><dd>${t(c.intakes)}</dd></div>
      <div><dt>${t(['ইংরেজি', 'English'])}</dt><dd>${engText(c)}</dd></div>
    </dl>
    <p class="cver"><span class="okchip">${t(['অফিশিয়াল পেজে যাচাই', 'Checked on the official page'])} · ${fmtDate(c.checked)}</span></p>
    <div class="cact">
      <button type="button" class="btn solid sm" data-act="view">${t(['বিস্তারিত দেখো', 'View details'])}</button>
      <button type="button" class="chip2" data-act="cmp" aria-pressed="${cm}">${t(cm ? ['তুলনায় আছে', 'In compare'] : ['তুলনা', 'Compare'])}</button>
      <button type="button" class="chip2" data-act="save" aria-pressed="${sv}">${t(sv ? ['সেভ করা', 'Saved'] : ['কোর্স সেভ করো', 'Save course'])}</button>
      <button type="button" class="chip2" data-act="book">${t(['কনসালটেশন বুক করো', 'Book consultation'])}</button>
    </div>
  </article>`;
}
function renderFind() {
  const { list, hidden } = filtered();
  chips(); writeUrl();
  $('#bHint').innerHTML = F.c === 'all' ? t(['বাজেট ফিল্টার একটা দেশ বাছলে চালু হয়, কারণ ভিন্ন মুদ্রার ফি একসাথে তুলনা করা ঠিক না।', 'The budget filter turns on once you pick a country, because fees in different currencies should not be compared directly.']) : (hidden ? t([`ফি প্রকাশ না থাকায় ${bd(hidden)}টা কোর্স বাজেট ফিল্টারে লুকানো।`, `${hidden} course${hidden > 1 ? 's are' : ' is'} hidden by the budget filter because the fee is not published.`]) : '');
  say([`${bd(list.length)}টা যাচাই করা কোর্স`, `${list.length} verified course${list.length === 1 ? '' : 's'}`]);
  if (list.length) { $('#cGrid').innerHTML = list.map(card).join(''); return; }
  const noneForSubject = F.s !== 'all' && !LIVE.some(c => subjMatch(c, F.s));
  const wa = `https://wa.me/${D.whatsapp}?text=` + encodeURIComponent(`Hi Next Stop Abroad, can you help me find ${F.s !== 'all' ? D.subjects[F.s][1].toLowerCase() : ''} courses?`.replace('  ', ' '));
  $('#cGrid').innerHTML = `<div class="empty cempty">${noneForSubject
    ? t([`${D.subjects[F.s][0]} বিষয়ে এখনো কোনো কোর্স যাচাই শেষ হয়নি। আমরা অফিশিয়াল পেজ নিজে না পড়ে কোনো কোর্স দেখাই না।`, `No ${D.subjects[F.s][1].toLowerCase()} course has finished verification yet. We never list a course before reading its official page.`])
    : F.q ? searchEmpty()
    : t(['এই ফিল্টারে কোনো কোর্স মেলেনি। একটা-দুটো ফিল্টার সরিয়ে দেখো।', 'No course matches these filters. Try removing one or two.'])}
    <div class="row"><button type="button" class="btn ghost sm" data-x2="clear">${t(['সব ফিল্টার মুছো', 'Clear all filters'])}</button><a class="btn solid sm" href="${wa}" target="_blank" rel="noopener">${t(['WhatsApp-এ জিজ্ঞেস করো', 'Ask on WhatsApp'])}</a></div></div>`;
}
// Empty search: say so honestly, suggest spellings and the subject list. Never fill the gap with unrelated courses.
function searchEmpty() {
  const sug = window.NSSearch ? NSSearch.suggest(F.q) : [];
  const subs = Object.keys(D.subjects).filter(k => LIVE.some(c => subjMatch(c, k))).map(k => `<button type="button" class="chip2" data-sub="${k}">${t(D.subjects[k])}</button>`).join('');
  return t([`"${esc(F.q)}" দিয়ে কোনো যাচাই করা কোর্স পাওয়া যায়নি।`, `No verified course matches "${esc(F.q)}".`])
    + (sug.length ? ` ${t(['তুমি কি খুঁজছ:', 'Did you mean:'])} ${sug.map(w => `<button type="button" class="chip2" data-q="${esc(w)}">${esc(w)}</button>`).join(' ')}` : '')
    + `<p class="tiny">${t(['এই বিষয়গুলোতে যাচাই করা কোর্স আছে:', 'Subjects with verified courses:'])}</p><div class="row">${subs}</div>`;
}
$('#cGrid').addEventListener('click', e => {
  const sq = e.target.closest('[data-q]'), ss = e.target.closest('[data-sub]');
  if (sq) { F.q = sq.dataset.q; $('#fQ').value = F.q; fillSelects(); renderFind(); return; }
  if (ss) { F.q = ''; F.s = ss.dataset.sub; $('#fQ').value = ''; fillSelects(); renderFind(); return; }
  if (e.target.closest('[data-x2]')) { Object.assign(F, { q: '', c: 'all', l: 'all', s: 'all', m: 'all', e: 'any', b: 'any' }); $('#fQ').value = ''; fillSelects(); renderFind(); return; }
  const b = e.target.closest('[data-act]'), a = e.target.closest('[data-id]'); if (!b || !a) return;
  act(b.dataset.act, a.dataset.id, b);
});

/* shared actions */
let bookFor = null;
function act(kind, id, btn) {
  if (kind === 'view') return openCourse(id, btn);
  if (kind === 'save') { const s = getList(SAVED); setList(SAVED, s.includes(id) ? s.filter(x => x !== id) : [...s, id]); }
  if (kind === 'cmp') {
    const s = getList(CMP);
    if (s.includes(id)) setList(CMP, s.filter(x => x !== id));
    else if (s.length >= 4) { say(['তুলনায় সর্বোচ্চ ৪টা কোর্স রাখা যায়। আগে একটা সরাও।', 'You can compare up to 4 courses. Remove one first.']); return; }
    else setList(CMP, [...s, id]);
  }
  if (kind === 'book') { bookFor = id; if (dlg.open) dlg.close(); renderBook(); go('#bForm'); setTimeout(() => $('#bForm button[type=submit]').focus({ preventScroll: true }), RM.matches ? 0 : 500); return; }
  if (kind === 'cost') { if (dlg.open) dlg.close(); pickCost(id); go('#cost'); return; }
  const focusSel = btn && btn.dataset.act ? `[data-id="${id}"] [data-act="${btn.dataset.act}"]` : null;
  renderFind(); renderCmp(); renderShort(); if (dlg.open) modalBtns();
  if (focusSel && !dlg.open) { const f = $(focusSel); if (f) f.focus(); }
}

/* ---------- details dialog ---------- */
const dlg = $('#dModal'); let dCur = null, dBack = null;
function openCourse(id, from, refresh) {
  const c = C(id); if (!c) return; dCur = c; if (!refresh) dBack = from || document.activeElement;
  $('#dFlag').innerHTML = FLAG[c.c].map(x => `<i style="background:${x}"></i>`).join('');
  $('#dInst').innerHTML = `${esc(c.inst)} · ${t(CN[c.c])}`;
  $('#dName').textContent = c.name;
  $('#dTags').innerHTML = `<span class="ty perm">${t(D.levels[c.lvl])}</span> ${c.subj.map(k => `<span class="ty temp">${t(D.subjects[k])}</span>`).join(' ')} ${c.code ? `<span class="ty prov">${Array.isArray(c.code) ? t(c.code) : esc(c.code)}</span>` : ''}`;
  const s = schFor(c);
  const G = [
    [['ক্যাম্পাস', 'Location'], t(c.city) + (c.areaNote ? `<br><small>${t(c.areaNote)}</small>` : '')],
    [['সময়', 'Duration'], t(c.dur)],
    [['আন্তর্জাতিক টিউশন (যেমন প্রকাশিত)', 'International tuition (as published)'], feeText(c) + (c.feeNote ? `<br><small>${t(c.feeNote)}</small>` : '')],
    [['বছরে আনুমানিক টিউশন', 'Tuition a year (worked out)'], c.perYear != null ? `${money(c.perYear, c.fee.cur)}${c.perYearNote ? `<br><small>${t(c.perYearNote)}</small>` : ''}` : `<span class="nv">${t(CONFIRM)}</span>`],
    [['মোট কোর্স ফি', 'Total course fee'], c.total ? `${money(c.total.amt, c.total.cur)} <small>(${esc(c.total.yr)})</small>` : `<span class="nv">${t(['পেজে মোট দেওয়া নেই', 'No total on the page'])}</span>`],
    [['ইনটেক', 'Intakes'], t(c.intakes)],
    [['ইংরেজি', 'English'], engText(c)],
    [['ডিপোজিট', 'Deposit'], c.deposit ? t(c.deposit.txt) : `<span class="nv">${t(['পেজে উল্লেখ নেই', 'Not stated on the page'])}</span>`],
    [['স্কলারশিপ', 'Scholarship'], s ? `${esc(s.name)}: ${t(s.val)}<br><small>${t(s.when)}</small>` : `<span class="nv">${t(['নির্দিষ্ট স্কলারশিপ যাচাই হয়নি', 'No specific scholarship verified'])}</span>`]
  ];
  $('#dGrid').innerHTML = G.map(g => `<div><small>${t(g[0])}</small><span>${g[1]}</span></div>`).join('');
  const todo = [];
  if (!c.fee) todo.push(['আন্তর্জাতিক শিক্ষার্থীর ফি', 'The international student fee']);
  if (!c.eng) todo.push(['ইংরেজির শর্ত (IELTS, PTE বা অন্য টেস্ট)', 'The English requirement (IELTS, PTE or other tests)']);
  todo.push(['একাডেমিক যোগ্যতা: CGPA, বিষয় আর বাংলাদেশি সনদ কীভাবে দেখা হয়', 'Academic entry: CGPA, subjects and how Bangladeshi qualifications are assessed']);
  todo.push(['আন্তর্জাতিক আবেদনের শেষ তারিখ (ইনটেক প্ল্যানারে দেখো)', 'The international application closing date (see the Intake Planner)']);
  if (c.entry) todo.push(c.entry);
  $('#dMore').innerHTML = `${c.note ? `<p class="note">${t(c.note)}</p>` : ''}<h3 class="h3">${t(['আবেদনের আগে যা নিশ্চিত করবে', 'Confirm before you apply'])}</h3><ul class="todo">${todo.map(x => `<li>${t(x)}</li>`).join('')}</ul>`;
  $('#dSrc').innerHTML = `<span class="okchip">${t(['যাচাই', 'Checked'])} · ${fmtDate(c.checked)}</span> ${c.src.map(link).join(' · ')}${s ? ' · ' + link(s.src[0]) : ''}`;
  modalBtns();
  if (!refresh) { dlg.showModal(); $('#dClose').focus(); }
}
function modalBtns() {
  const c = dCur, sv = getList(SAVED).includes(c.id), cm = getList(CMP).includes(c.id);
  $('#dAct').innerHTML = `<button type="button" class="btn solid sm" data-act="book">${t(['কনসালটেশন বুক করো', 'Book consultation'])}</button>
    <button type="button" class="chip2" data-act="cmp" aria-pressed="${cm}">${t(cm ? ['তুলনা থেকে সরাও', 'Remove from compare'] : ['তুলনায় যোগ করো', 'Add to compare'])}</button>
    <button type="button" class="chip2" data-act="save" aria-pressed="${sv}">${t(sv ? ['শর্টলিস্ট থেকে সরাও', 'Remove from shortlist'] : ['কোর্স সেভ করো', 'Save course'])}</button>
    ${c.perYear != null ? `<button type="button" class="chip2" data-act="cost">${t(['খরচ হিসাব করো', 'Work out costs'])}</button>` : ''}`;
}
$('#dAct').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act, dCur.id, b); });
$('#dClose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { if (dBack && document.contains(dBack)) dBack.focus(); else { const f = dCur && $(`[data-id="${dCur.id}"] [data-act="view"]`); if (f) f.focus(); } });

/* ---------- 2. match check ---------- */
const LV = [['', ['বলতে চাই না / জানি না', 'Prefer not to say / not sure']], ['hsc', ['HSC / A Level', 'HSC / A Level']], ['dip', ['ডিপ্লোমা', 'Diploma']], ['ug', ['ব্যাচেলর', 'Bachelor’s']], ['pg', ['মাস্টার্স', 'Master’s']]];
const RANK = { hsc: 1, dip: 2, ug: 3, pg: 4 }, NEED = { dip: 1, ug: 1, pg: 3 };
const CAT = {
  strong: ['শক্ত একাডেমিক মিল', 'Strong Academic Match'],
  potential: ['সম্ভাব্য মিল', 'Potential Match'],
  more: ['বাড়তি শর্ত পূরণ লাগবে', 'Additional Requirements Needed'],
  info: ['তথ্য যথেষ্ট নয়', 'Insufficient Information']
};
const CATX = {
  strong: ['লেভেল, ইংরেজি (মোট আর প্রতিটি অংশ) আর বাজেট, তিনটাই কোর্সের যাচাই করা তথ্যের সাথে মিলেছে।', 'Level, English (overall and every band) and budget all meet the course’s verified details.'],
  potential: ['তোমার দেওয়া তথ্যে আটকায়নি, কিন্তু কোর্সের কোনো তথ্য (ফি বা ইংরেজি) প্রকাশিত নেই। নিশ্চিত হতে হবে।', 'Nothing you entered rules it out, but a course detail (fee or English) is not published yet and must be confirmed.'],
  more: ['অন্তত একটা শর্ত এখন মিলছে না, যেমন আগের পড়াশোনার লেভেল, ইংরেজি স্কোর বা বাজেট। পথ বন্ধ নয়: ফাউন্ডেশন, ইংরেজি কোর্স বা অন্য কোর্স ভাবা যায়।', 'At least one requirement is not met yet, such as your previous level, English score or budget. It is not a dead end: a foundation, English course or another course may fit.'],
  info: ['তোমার লেভেল বা ইংরেজির উত্তর ছাড়া মেলানো যায় না।', 'We cannot match without your level or English answers.']
};
const RANKC = { strong: 0, potential: 1, more: 2, info: 3 };
function fillMatch() {
  const keep = id => $(id).value;
  const a = keep('#mLvl'), b = keep('#mIelts'), c = keep('#mBand'), d = keep('#mC');
  $('#mLvl').innerHTML = LV.map(x => opt(x[0], x[1], a)).join('');
  const sc = v => opt('', ['টেস্ট দিইনি / জানি না', 'Not taken / not sure'], v) + IELTS.slice(0).map(x => opt(x, [bd(x), x], v)).join('');
  $('#mIelts').innerHTML = sc(b); $('#mBand').innerHTML = sc(c);
  $('#mC').innerHTML = opt('all', ['যেকোনো দেশ', 'Any country'], d) + ORDER.map(k => opt(k, CN[k], d)).join('');
  $('#mLegend').innerHTML = Object.keys(CAT).map(k => `<div><dt><span class="mbadge ${k}">${t(CAT[k])}</span></dt><dd>${t(CATX[k])}</dd></div>`).join('');
}
// A rate is used only if it passes the same check as the cost form; otherwise 0 = "no rate" (never a ৳0 result).
const okRate = (v, cur) => { const r = window.NSV ? NSV.rate(v, cur) : { ok: +v > 0, value: +v }; return r.ok ? r.value : 0; };
const rateFor = cur => okRate(store.get('nsa-rate-' + cur), cur) || (K.cur === cur ? okRate($('#kRate').value, cur) : 0);
function evaluate(c, u) {
  const why = []; let fail = 0, uUnk = 0, cUnk = 0;
  if (!u.lvl) { uUnk++; why.push(['info', ['তোমার সর্বোচ্চ পড়াশোনা জানা নেই', 'Your highest study is not given']]); }
  else if (RANK[u.lvl] >= NEED[c.lvl]) why.push(['ok', [`${LV.find(x => x[0] === u.lvl)[1][0]} থেকে ${D.levels[c.lvl][0]}-এ যাওয়া যায়`, `${LV.find(x => x[0] === u.lvl)[1][1]} can lead to ${D.levels[c.lvl][1].toLowerCase()} study`]]);
  else { fail++; why.push(['no', [`${D.levels[c.lvl][0]}-এর জন্য সাধারণত ${c.lvl === 'pg' ? 'ব্যাচেলর' : 'HSC'} লাগে`, `${D.levels[c.lvl][1]} study usually needs ${c.lvl === 'pg' ? 'a bachelor’s degree' : 'HSC or equivalent'} first`]]); }
  if (!c.eng) { cUnk++; why.push(['info', ['কোর্সের ইংরেজির শর্ত প্রকাশিত নেই', 'The course’s English requirement is not published']]); }
  else if (!u.ielts) { uUnk++; why.push(['info', ['তোমার IELTS স্কোর দেওয়া নেই', 'Your IELTS score is not given']]); }
  else if (+u.ielts < c.eng.ielts) { fail++; why.push(['no', [`মোট ${bd(c.eng.ielts.toFixed(1))} লাগে, তোমার ${bd(u.ielts)}`, `Needs ${c.eng.ielts.toFixed(1)} overall; you have ${u.ielts}`]]); }
  else if (!u.band) { uUnk++; why.push(['info', [`মোট স্কোর ঠিক আছে; প্রতিটি অংশে ${bd(c.eng.band.toFixed(1))} লাগে, তোমারটা দেওয়া নেই`, `Overall is fine; each band needs ${c.eng.band.toFixed(1)} and yours is not given`]]); }
  else if (+u.band < c.eng.band) { fail++; why.push(['no', [`প্রতিটি অংশে ${bd(c.eng.band.toFixed(1))} লাগে, তোমার সবচেয়ে কম ${bd(u.band)}`, `Each band needs ${c.eng.band.toFixed(1)}; your lowest is ${u.band}`]]); }
  else why.push(['ok', ['ইংরেজির স্কোর মিলেছে', 'English scores meet the requirement']]);
  if (!(u.budget > 0)) why.push(['skip', ['বাজেট দাওনি, তাই যাচাই হয়নি', 'No budget given, so it was not checked']]);
  else if (c.perYear == null) { cUnk++; why.push(['info', ['টিউশন প্রকাশিত নেই, বাজেট মেলানো যায়নি', 'Tuition is not published, so the budget could not be checked']]); }
  else {
    const r = rateFor(c.fee.cur);
    if (!r) { uUnk++; why.push(['info', [`${c.fee.cur}-এর বিনিময় হার বসানো নেই (খরচের হিসাব অংশে বসাও)`, `No ${c.fee.cur} exchange rate entered (add one in the cost calculator)`]]); }
    else { const tk = c.perYear * r; if (tk <= u.budget) why.push(['ok', [`বছরে টিউশন প্রায় ৳${bd(nf(Math.round(tk)))}, বাজেটের মধ্যে`, `Tuition is about BDT ${nf(Math.round(tk))} a year, within budget`]]); else { fail++; why.push(['no', [`বছরে টিউশন প্রায় ৳${bd(nf(Math.round(tk)))}, বাজেটের বেশি`, `Tuition is about BDT ${nf(Math.round(tk))} a year, above your budget`]]); } }
  }
  const cat = (!u.lvl && !u.ielts) ? 'info' : fail ? 'more' : uUnk ? 'info' : cUnk ? 'potential' : 'strong';
  return { c, cat, why };
}
let lastU = null;
function renderMatch() {
  if (!lastU) { $('#mOut').innerHTML = `<div class="mempty">${t(['উত্তর দিয়ে "ফল দেখাও" চাপো। প্রতিটা কোর্সের পাশে কারণসহ ফল আসবে।', 'Answer and press "Show results". Each course will show its result with reasons.'])}</div>`; return; }
  const res = LIVE.filter(c => lastU.c === 'all' || c.c === lastU.c).map(c => evaluate(c, lastU)).sort((a, b) => RANKC[a.cat] - RANKC[b.cat]);
  const IC = { ok: '✓', no: '✗', info: '?', skip: '–' };
  const count = k => res.filter(r => r.cat === k).length;
  $('#mOut').innerHTML = `<p class="msum">${Object.keys(CAT).filter(count).map(k => `<span class="mbadge ${k}">${t(CAT[k])}: ${t([bd(count(k)), String(count(k))])}</span>`).join(' ')}</p>
    <ol class="mres">${res.map(r => `<li class="mrow ${r.cat}"><div class="mtop"><span class="mbadge ${r.cat}">${t(CAT[r.cat])}</span><button type="button" class="mname" data-open="${r.c.id}">${esc(r.c.name)}</button><small>${esc(r.c.inst)} · ${t(CN[r.c.c])}</small></div><ul class="mwhy">${r.why.map(w => `<li class="w-${w[0]}"><i class="wi" aria-hidden="true">${IC[w[0]]}</i> ${t(w[1])}</li>`).join('')}</ul></li>`).join('')}</ol>
    <p class="tiny">${t(['এই ফল শুধু যাচাই করা তথ্য (লেভেল, ইংরেজি, টিউশন) দিয়ে। CGPA, বিষয়, গ্যাপ বা ভিসার শর্ত এখানে দেখা হয়নি; ভর্তি দেবে কিনা প্রতিষ্ঠানই ঠিক করে।', 'This result uses verified details only (level, English, tuition). CGPA, subjects, study gaps and visa rules are not checked here; the institution makes the admission decision.'])}</p>`;
}
$('#mForm').addEventListener('submit', e => { e.preventDefault(); lastU = { lvl: $('#mLvl').value, ielts: $('#mIelts').value, band: $('#mBand').value, c: $('#mC').value, budget: +$('#mBudget').value || 0 }; renderMatch(); });
$('#mForm').addEventListener('reset', () => { lastU = null; setTimeout(() => { fillMatch(); renderMatch(); }, 0); });
$('#mOut').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openCourse(b.dataset.open, b); });

/* ---------- 3. compare ---------- */
function renderCmp() {
  const ids = getList(CMP);
  if (!ids.length) { $('#cmpBox').innerHTML = `<div class="empty">${t(['এখনো কিছু যোগ করোনি। কোর্স কার্ডে "তুলনা" চাপো।', 'Nothing added yet. Press "Compare" on a course card.'])}</div>`; return; }
  const cs = ids.map(C);
  const R = [
    [['প্রতিষ্ঠান', 'Institution'], c => esc(c.inst)], [['দেশ', 'Country'], c => t(CN[c.c])], [['লেভেল', 'Level'], c => t(D.levels[c.lvl])],
    [['ক্যাম্পাস', 'Location'], c => t(c.city)], [['সময়', 'Duration'], c => t(c.dur)],
    [['টিউশন (যেমন প্রকাশিত)', 'Tuition (as published)'], feeText], [['বছরে আনুমানিক', 'A year (worked out)'], c => c.perYear != null ? money(c.perYear, c.fee.cur) : `<span class="nv">${t(CONFIRM)}</span>`],
    [['মোট কোর্স ফি', 'Total course fee'], c => c.total ? money(c.total.amt, c.total.cur) : '—'],
    [['ইনটেক', 'Intakes'], c => t(c.intakes)], [['ইংরেজি', 'English'], engText],
    [['ডিপোজিট', 'Deposit'], c => c.deposit ? money(c.deposit.amt, c.deposit.cur) : '—'],
    [['স্কলারশিপ', 'Scholarship'], c => { const s = schFor(c); return s ? `${esc(s.name)} (${t(s.val)})` : '—'; }],
    [['যাচাইয়ের তারিখ', 'Checked'], c => fmtDate(c.checked)], [['সূত্র', 'Source'], c => link(c.src[0])]
  ];
  $('#cmpBox').innerHTML = `<div class="row cmpbar"><button type="button" class="btn solid sm" id="cmpPrint">${t(['প্রিন্ট / PDF সেভ', 'Print / save as PDF'])}</button><button type="button" class="btn ghost sm" id="cmpClear">${t(['তুলনা খালি করো', 'Clear comparison'])}</button></div>
    <div class="scroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="cmp ccmp"><caption class="pcap">${t(['Next Stop Abroad · কোর্স তুলনা', 'Next Stop Abroad · Course comparison'])} · ${t(ASOF)}</caption><thead><tr><th scope="col"></th>${cs.map(c => `<th scope="col">${esc(c.name)}<br><button type="button" class="chip2 rm" data-rm="${c.id}" aria-label="${L() ? 'Remove ' : 'সরাও '}${esc(c.name)}">×</button></th>`).join('')}</tr></thead>
    <tbody>${R.map(r => `<tr><th scope="row">${t(r[0])}</th>${cs.map(c => `<td>${r[1](c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="tiny">${t(['ফি প্রতি বছর বাড়তে পারে। ভিন্ন মুদ্রা একসাথে যোগ বা তুলনা করা হয়নি।', 'Fees may rise each year. Different currencies are not added or ranked.'])}</p>`;
}
$('#cmpBox').addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]');
  if (rm) { setList(CMP, getList(CMP).filter(x => x !== rm.dataset.rm)); renderCmp(); renderFind(); const f = $('#cmpBox [data-rm]') || $('#cmpBox'); f.focus?.(); return; }
  if (e.target.closest('#cmpClear')) { setList(CMP, []); renderCmp(); renderFind(); return; }
  if (e.target.closest('#cmpPrint')) { document.body.classList.add('print-cmp'); try { window.print(); } catch (err) {} { let n = $('#cmpHint'); if (!n) { n = document.createElement('p'); n.id = 'cmpHint'; n.className = 'tiny'; n.setAttribute('role', 'status'); $('#cmpBox .cmpbar').after(n); } n.innerHTML = t(['প্রিন্ট উইন্ডো না খুললে ব্রাউজারের Print (Ctrl+P / ⌘P) ব্যবহার করুন; শুধু তুলনার টেবিল প্রিন্ট হবে।', 'If no print window opens, use your browser’s Print (Ctrl+P / ⌘P); only the comparison table prints.']); } }
});
addEventListener('afterprint', () => document.body.classList.remove('print-cmp'));

/* ---------- 4. university directory ---------- */
let uc = 'all';
const instKey = s => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z]/g, '');
const coursesAt = d => LIVE.filter(c => instKey(d.inst).includes(instKey(c.inst)) || instKey(c.inst).includes(instKey(d.inst)));
function renderUnis() {
  $('#uC').innerHTML = opt2('all', ['সব দেশ', 'All countries']) + ORDER.map(k => opt2(k, CN[k])).join('');
  const q = $('#uQ').value.trim().toLowerCase();
  const list = DIR.filter(d => (uc === 'all' || d.c === uc) && (!q || (d.inst + ' ' + d.campus).toLowerCase().includes(q)));
  $('#uCount').innerHTML = t([`${bd(list.length)}টা প্রতিষ্ঠান`, `${list.length} institution${list.length === 1 ? '' : 's'}`]);
  $('#uGrid').innerHTML = list.length ? list.map(d => {
    const cs = coursesAt(d);
    const rows = (d.rows || []).slice(0, 4).map(r => `<li>${t(r.name)}${r.start ? ` · ${fmtDate(r.start)}` : ''}</li>`).join('');
    return `<article class="ucard">${flag(d.c)}<h3>${esc(d.inst)}</h3><p class="ccity">${esc(d.campus)} · ${t(CN[d.c])}</p>
      ${rows ? `<ul class="urows">${rows}</ul>` : ''}
      <p class="ucount">${cs.length ? t([`${bd(cs.length)}টা কোর্স যাচাই করা`, `${cs.length} verified course${cs.length > 1 ? 's' : ''}`]) : `<span class="nv">${t(['কোর্স যাচাই চলছে', 'Course checks in progress'])}</span>`}</p>
      <div class="cact">${cs.length ? `<button type="button" class="chip2" data-uq="${esc(cs[0].short)}">${t(['কোর্স দেখো', 'See courses'])}</button>` : ''}<a class="chip2" href="planner.html#dir">${t(['ইনটেক ও শেষ তারিখ', 'Intakes and deadlines'])}</a></div>
      <p class="ok">${d.src.slice(0, 1).map(link).join('')}</p></article>`;
  }).join('') : `<div class="empty">${t(['পাওয়া যায়নি', 'Nothing found'])}</div>`;
}
const opt2 = (k, n) => `<button type="button" class="seg" data-c="${k}" aria-pressed="${uc === k}">${t(n)}</button>`;
$('#uC').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { uc = b.dataset.c; renderUnis(); $(`#uC [data-c="${uc}"]`).focus(); } });
$('#uQ').addEventListener('input', renderUnis);
$('#uGrid').addEventListener('click', e => { const b = e.target.closest('[data-uq]'); if (!b) return; Object.assign(F, { q: b.dataset.uq, c: 'all', l: 'all', s: 'all', m: 'all', e: 'any', b: 'any' }); $('#fQ').value = F.q; fillSelects(); renderFind(); go('#find'); });

/* ---------- 5. cost calculator ---------- */
const K = { cur: 'AUD' };
function fillCost() {
  const v = $('#kCourse').value || '', c = $('#kC').value || 'au', city = $('#kCity').value || 'other';
  $('#kCourse').innerHTML = opt('', ['নিজে লিখব', 'Enter my own figures'], v) + LIVE.filter(x => x.perYear != null).map(x => opt(x.id, [`${x.name} · ${x.short}`, `${x.name} · ${x.short}`], v)).join('');
  $('#kC').innerHTML = ORDER.map(k => opt(k, CN[k], c)).join('');
  $('#kCity').innerHTML = opt('london', ['লন্ডন', 'London'], city) + opt('other', ['লন্ডনের বাইরে', 'Outside London'], city);
}
function loadRate() {
  K.cur = CUR[$('#kC').value];
  $('#kCur1').textContent = $('#kCur2').textContent = K.cur;
  const r = store.get('nsa-rate-' + K.cur), at = store.get('nsa-rate-' + K.cur + '-at');
  $('#kRate').value = r || ''; $('#kRateAt').value = at || ''; $('#kRateSave').checked = !!r;
  $('#kCityL').style.display = $('#kC').value === 'uk' ? '' : 'none';
}
function pickCost(id) {
  const c = C(id); if (!c || c.perYear == null) return;
  $('#kCourse').value = id; $('#kC').value = c.c; $('#kTui').value = c.perYear; $('#kYrs').value = c.years;
  $('#kCity').value = /london/i.test(c.city[1]) ? 'london' : 'other';
  loadRate(); renderCost();
}
$('#kCourse').addEventListener('change', e => { if (e.target.value) pickCost(e.target.value); else renderCost(); });
$('#kC').addEventListener('change', () => { $('#kCourse').value = ''; loadRate(); renderCost(); });
$('#kForm').addEventListener('input', e => {
  if (e.target.id === 'kTui' || e.target.id === 'kYrs') $('#kCourse').value = '';
  if (/kRate/.test(e.target.id)) saveRate();
  if (e.target.id !== 'kCourse' && e.target.id !== 'kC') renderCost();
});
$('#kForm').addEventListener('submit', e => e.preventDefault());
function saveRate() {
  const r = okRate($('#kRate').value, K.cur), at = $('#kRateAt').value;
  if ($('#kRateSave').checked && r > 0) { store.set('nsa-rate-' + K.cur, String(r)); if (at) store.set('nsa-rate-' + K.cur + '-at', at); else store.del('nsa-rate-' + K.cur + '-at'); }
  else { store.del('nsa-rate-' + K.cur); store.del('nsa-rate-' + K.cur + '-at'); }
}
// Inline errors for the cost form (validate.js). A wrong number is named, never silently turned into 0.
const kErr = (id, r) => { const i = $('#' + id); let e = $('#er-' + id); if (!e) { e = document.createElement('small'); e.className = 'ferr'; e.id = 'er-' + id; e.setAttribute('role', 'alert'); i.setAttribute('aria-describedby', e.id); i.after(e); } e.innerHTML = r && !r.ok ? t(r.err) : ''; i.setAttribute('aria-invalid', r && !r.ok ? 'true' : 'false'); return r; };
function costErrors(cur) {
  const V = window.NSV, bad = [];
  const amt = (id, nm) => { const r = kErr(id, V.amount($('#' + id).value, nm, { optional: true, max: 10000000 })); if (!r.ok) bad.push(id); return r; };
  amt('kTui', ['টিউশন', 'Tuition']); amt('kLive', ['থাকা-খাওয়ার খরচ', 'Living cost']); amt('kOne', ['এই খরচ', 'This cost']); amt('kDep', ['ডিপোজিট', 'The deposit']); amt('kSch', ['স্কলারশিপ', 'The scholarship']);
  const y = $('#kYrs').value.trim(), yn = V.num(y);
  kErr('kYrs', y === '' || (yn >= 0.5 && yn <= 6) ? null : { ok: false, err: ['কোর্সের দৈর্ঘ্য ০.৫ থেকে ৬ বছরের মধ্যে লেখো।', 'Enter a course length between 0.5 and 6 years.'] }); if (y !== '' && !(yn >= 0.5 && yn <= 6)) bad.push('kYrs');
  const tui = V.num($('#kTui').value) || 0, sch = V.num($('#kSch').value) || 0;
  if (!bad.includes('kSch') && sch > tui && tui > 0) { kErr('kSch', { ok: false, err: ['বছরের স্কলারশিপ বছরের টিউশনের চেয়ে বেশি হতে পারে না।', 'A yearly scholarship cannot be more than the yearly tuition.'] }); bad.push('kSch'); }
  const rv = $('#kRate').value.trim();
  const rr = rv === '' ? { ok: true, value: 0 } : V.rate(rv, cur);
  kErr('kRate', rv === '' ? null : rr); if (!rr.ok) bad.push('kRate');
  return { bad, rate: rr.ok ? rr.value : 0 };
}
function renderCost() {
  const k = $('#kC').value, fu = D.funds[k], cur = CUR[k];
  const chk = costErrors(cur);
  if (chk.bad.length) { $('#kOut').innerHTML = `<div class="mempty">${t(['লাল চিহ্নিত ঘরগুলো ঠিক করো। ভুল সংখ্যায় হিসাব দেখানো হয় না।', 'Fix the highlighted boxes. No estimate is shown from invalid numbers.'])}</div>`; return; }
  const tui = Math.max(0, +$('#kTui').value || 0), yrs = Math.min(6, Math.max(0.5, +$('#kYrs').value || 1));
  const live = +$('#kLive').value || 0, one = Math.max(0, +$('#kOne').value || 0), dep = Math.max(0, +$('#kDep').value || 0), sch = Math.max(0, +$('#kSch').value || 0);
  const rate = chk.rate, at = $('#kRateAt').value;
  const c = C($('#kCourse').value);
  if (!tui) { $('#kOut').innerHTML = `<div class="mempty">${t(['একটা কোর্স বাছো, অথবা বছরে টিউশন লেখো।', 'Pick a course, or enter the tuition a year.'])}</div>`; return; }
  // funds to show: first year (or the whole course if shorter)
  const y1 = Math.min(yrs, 1), firstTui = Math.max(0, tui * y1 - sch * y1), unpaid = Math.max(0, firstTui - dep);
  let liveEv, liveLbl;
  if (k === 'uk') { const m = Math.min(9, Math.round(yrs * 12)), pm = $('#kCity').value === 'london' ? fu.london : fu.other; liveEv = pm * m; liveLbl = [`মাসে ${cur} ${bd(nf(pm))} × ${bd(m)} মাস`, `${cur} ${nf(pm)} a month × ${m} months`]; }
  else if (k === 'nz' && yrs < 1) { const m = Math.round(yrs * 12); liveEv = 1667 * m; liveLbl = [`মাসে NZD 1,667 × ${bd(m)} মাস`, `NZD 1,667 a month × ${m} months`]; }
  else { liveEv = fu.amt; liveLbl = fu.txt; }
  const travel = k === 'au' ? fu.extra.amt : 0;
  const ev = unpaid + liveEv + travel;
  // spending: whole course; the deposit is part of tuition, so it is not added again
  const tuiAll = Math.max(0, (tui - sch) * yrs), livePerYr = live || (k === 'uk' ? (($('#kCity').value === 'london' ? fu.london : fu.other) * 12) : (fu.per === 'first' ? fu.amt : fu.amt));
  const liveAll = livePerYr * yrs, spend = tuiAll + liveAll + one, left = Math.max(0, spend - dep);
  const conv = n => rate > 0 ? `<small class="bdt">≈ ${bdt(n * rate)}</small>` : '';
  const row = (lbl, n, note) => `<tr><th scope="row">${t(lbl)}${note ? `<small>${t(note)}</small>` : ''}</th><td>${money(n, cur)}${conv(n)}</td></tr>`;
  $('#kOut').innerHTML = `
    <h3>${t(['১ · ভিসার জন্য দেখানোর টাকা', '1 · Funds to show for the visa'])}</h3>
    <table class="ktab"><tbody>
      ${row(['প্রথম বছরের বাকি টিউশন', 'First-year tuition still to pay'], unpaid, dep || sch ? ['ডিপোজিট আর স্কলারশিপ বাদ দিয়ে', 'After the deposit and scholarship'] : null)}
      ${row(['জীবনযাত্রার টাকা (সরকারি অঙ্ক)', 'Living costs (official figure)'], liveEv, liveLbl)}
      ${travel ? row(fu.extra.txt, travel) : ''}
      <tr class="tot"><th scope="row">${t(['মোট দেখাতে হবে (আনুমানিক)', 'Total to show (estimate)'])}</th><td>${money(ev, cur)}${conv(ev)}</td></tr>
    </tbody></table>
    <p class="tiny">${t(k === 'uk' ? ['GOV.UK অনুযায়ী আগে দেওয়া কোর্স ফি বাদ যায়। টাকা অন্তত ২৮ দিন অ্যাকাউন্টে থাকতে হয়।', 'Per GOV.UK, course fees already paid are taken off. The money must be held for at least 28 days.'] : k === 'ca' ? ['IRCC টিউশন আর যাতায়াতের টাকাও দেখতে চায়; যাতায়াতের নির্দিষ্ট অঙ্ক নেই।', 'IRCC also expects tuition and travel money; it sets no fixed travel amount.'] : ['আগে দেওয়া ফি বাদ যায় কিনা অফিশিয়াল পেজে নিশ্চিত করো।', 'Check on the official page whether fees already paid are taken off.'])} ${link(fu.src)}</p>
    <h3>${t(['২ · পুরো কোর্সের আনুমানিক খরচ', '2 · Estimated spending for the whole course'])}</h3>
    <table class="ktab"><tbody>
      ${row([`টিউশন × ${bd(yrs)} বছর`, `Tuition × ${yrs} years`], tuiAll, sch ? ['স্কলারশিপ বাদে', 'After scholarship'] : null)}
      ${row(['থাকা-খাওয়া', 'Living costs'], liveAll, live ? ['তোমার দেওয়া অঙ্ক', 'Your own estimate'] : ['তুমি অঙ্ক না দেওয়ায় সরকারি অঙ্ক ধরা হয়েছে; আসল খরচ শহরভেদে বেশি হতে পারে', 'No estimate entered, so the official figure is used; real costs can be higher depending on the city'])}
      ${one ? row(['স্বাস্থ্য বীমা, ভিসা, বিমান', 'Health cover, visa, flights'], one) : ''}
      <tr class="tot"><th scope="row">${t(['মোট খরচ', 'Total spending'])}</th><td>${money(spend, cur)}${conv(spend)}</td></tr>
      ${dep ? row(['ডিপোজিট দেওয়ার পর বাকি', 'Still to pay after the deposit'], left, ['ডিপোজিট টিউশনেরই অংশ, তাই আবার যোগ হয়নি', 'The deposit is part of tuition, so it is not added again']) : ''}
    </tbody></table>
    <p class="tiny">${rate > 0 ? t([`হার: ১ ${cur} = ৳${bd(rate)}${at ? `, দেখা ${bd(at)}` : ', তারিখ দেওয়া নেই'}। ব্যাংকের হার আলাদা হতে পারে।`, `Rate: 1 ${cur} = BDT ${rate}${at ? `, checked ${at}` : ', no date given'}. Your bank’s rate may differ.`]) : t(['টাকায় দেখতে উপরে বিনিময় হার বসাও।', 'Enter an exchange rate above to see BDT.'])}</p>
    ${c && c.deposit ? `<p class="note">${t(c.deposit.txt)}</p>` : ''}
    <p class="tiny">${t(['এটা আনুমানিক হিসাব, আর্থিক পরামর্শ নয়। ফি প্রতি বছর বাড়তে পারে; ভিসার টাকার নিয়ম আবেদনের আগে অফিশিয়াল পেজে দেখে নাও।', 'This is an estimate, not financial advice. Fees can rise each year; check the visa funds rules on the official page before you apply.'])}</p>`;
}

/* ---------- 6. shortlist and consultation ---------- */
function renderShort() {
  const s = getList(SAVED);
  $('#sList').innerHTML = s.length ? `<ul class="slist">${s.map(id => { const c = C(id); return `<li data-id="${id}">${flag(c.c)}<div><b>${esc(c.name)}</b><small>${esc(c.inst)} · ${t(CN[c.c])} · ${feeText(c)}</small></div><div class="cact"><button type="button" class="chip2" data-act="view">${t(['বিস্তারিত', 'Details'])}</button><button type="button" class="chip2" data-act="save" aria-label="${L() ? 'Remove ' : 'সরাও '}${esc(c.name)}">${t(['সরাও', 'Remove'])}</button></div></li>`; }).join('')}</ul>`
    : `<div class="empty">${t(['শর্টলিস্ট খালি। কোর্স কার্ডে "কোর্স সেভ করো" চাপো।', 'Your shortlist is empty. Press "Save course" on a course card.'])}</div>`;
  renderBook();
}
$('#sList').addEventListener('click', e => { const b = e.target.closest('[data-act]'), li = e.target.closest('[data-id]'); if (b && li) { act(b.dataset.act, li.dataset.id, b); if (b.dataset.act === 'save') { const f = $('#sList [data-act]') || $('#sList'); f.focus?.(); } } });
function renderBook() {
  const c = bookFor && C(bookFor);
  let p = $('#bFor');
  if (!p) { p = document.createElement('p'); p.id = 'bFor'; p.className = 'bfor'; $('#bForm label.ck').before(p); }
  p.innerHTML = c ? `${t(['যে কোর্স নিয়ে কথা বলতে চাও:', 'Course you want to discuss:'])} <b>${esc(c.name)}</b> · ${esc(c.inst)} <button type="button" class="chip2" id="bForX" aria-label="${L() ? 'Remove' : 'সরাও'}">×</button>` : '';
}
$('#bForm').addEventListener('click', e => { if (e.target.closest('#bForX')) { bookFor = null; renderBook(); } });
$('#bForm').addEventListener('submit', e => {
  e.preventDefault();
  // hand the chosen courses to the consultation form on this device only (read once there, then removed)
  const ids = [...new Set([...(bookFor ? [bookFor] : []), ...($('#bList').checked ? getList(SAVED) : [])])];
  const list = ids.map(id => `${C(id).name} (${C(id).inst})`).join('; ');
  const first = ids[0] && C(ids[0]);
  const names = { au: 'Australia', ca: 'Canada', nz: 'New Zealand', uk: 'United Kingdom' };
  try { sessionStorage.setItem('nsa-book-handoff', JSON.stringify({ v: 1, country: first ? names[first.c] || '' : '', level: '', msg: list ? 'Courses I am interested in: ' + list : '' })); } catch (err) {}
  location.href = 'consult.html';
});

/* ---------- 7. verification ---------- */
function renderVerify() {
  const S = [
    [['অফিশিয়াল পেজ খুঁজি', 'Find the official page'], ['শুধু প্রতিষ্ঠান বা সরকারের নিজস্ব পেজ; এজেন্ট বা র‍্যাংকিং সাইট নয়।', 'Only the institution’s or government’s own page; never agents or ranking sites.']],
    [['প্রতিটা তথ্য মিলাই', 'Check every field'], ['ফি আন্তর্জাতিক শিক্ষার্থীর কিনা, কোন বছরের, আর প্রতি সেশন না প্রতি বছর।', 'Is the fee for international students, for which year, and per session or per year?']],
    [['অস্পষ্ট হলে খালি রাখি', 'Leave unclear values empty'], ['দেশীয় ফি বা পুরোনো বছরের ফি দেখালে "অফিশিয়াল পেজে নিশ্চিত করো" লেখা থাকে।', 'If a page shows a domestic or old fee, we show "confirm on the official page" instead.']],
    [['তারিখ আর লিংক দিই', 'Add the date and link'], ['প্রতিটা কোর্সে যাচাইয়ের তারিখ আর সূত্রের লিংক থাকে।', 'Every course shows the date it was checked and the source link.']],
    [['প্রশ্ন থাকলে প্রকাশ করি না', 'Hold back anything doubtful'], ['মূল তথ্য নিশ্চিত না হলে নিশ্চিত হওয়া পর্যন্ত কোর্সটা প্রকাশ করি না।', 'If key details are unclear, the course is not published until they are confirmed.']]
  ];
  $('#vSteps').innerHTML = S.map((s, i) => `<li><i>${t([bd(i + 1), String(i + 1)])}</i><b>${t(s[0])}</b><span>${t(s[1])}</span></li>`).join('');
  const cs = new Set(LIVE.map(c => c.c)).size;
  $('#vFacts').innerHTML = [[['প্রকাশিত কোর্স', 'Published courses'], [bd(LIVE.length), String(LIVE.length)]], [['দেশ', 'Countries'], [bd(cs), String(cs)]], [['শেষ যাচাই', 'Last checked'], ASOF]].map(f => `<div class="fact"><small>${t(f[0])}</small><b>${t(f[1])}</b></div>`).join('');
  const wa = `https://wa.me/${D.whatsapp}?text=` + encodeURIComponent('Hi Next Stop Abroad, I think a value on the Course Finder page needs updating: ');
  $('#vPend').innerHTML = `<p><a class="chip2" href="${wa}" target="_blank" rel="noopener">${t(['কোনো তথ্য ভুল মনে হলে জানাও', 'Report a value that looks wrong'])}</a></p>`;
}

function renderAll() { renderFind(); renderMatch(); renderCmp(); renderUnis(); renderCost(); renderShort(); renderVerify(); if (dlg.open) openCourse(dCur.id, null, true); }
fillSelects(); loadRate(); renderAll();
}
