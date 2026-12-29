{
// Student Journey Planner page. Content: journey-data.js. Rules and dates: journey-engine.js.
// Reuses: Intake Planner lead times and explanations (NSP), verified country facts (NSA.info),
// the Course Finder shortlist, the Readiness Hub rules, and the homepage booking form.
// Privacy: no uploads, no identity or bank fields, nothing sent anywhere; saving is opt-in.
const D = window.NSJ, E = window.NSJE, P = window.NSP, INFO = (window.NSA && window.NSA.info) || {}, FIN = window.NSC || { courses: [] }, R = window.NSR;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const ss = { set(k, v) { try { sessionStorage.setItem(k, v); return true; } catch (e) { return false; } } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const L = () => root.dataset.l === 'en' ? 1 : 0;
const BN = '০১২৩৪৫৬৭৮৯', bd = s => String(s).replace(/\d/g, d => BN[d]);
const N = n => t([bd(n), String(n)]);
const go = id => { const el = $(id); if (el) el.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); };
const MON = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
const mName = i => Array.isArray(MON[i]) ? MON[i] : [String(MON[i]), String(MON[i])];
const fd = d => d ? t([`${bd(d.getDate())} ${mName(d.getMonth())[0]} ${bd(d.getFullYear())}`, `${d.getDate()} ${mName(d.getMonth())[1]} ${d.getFullYear()}`]) : '';
const fIso = s => s ? fd(E.fromIso(s)) : '';
const monthLabelBn = ym => { if (!ym) return ''; const [y, m] = ym.split('-').map(Number); return `${mName(m - 1)[0]} ${bd(y)}`; };
const monthLabelEn = ym => { if (!ym) return ''; const [y, m] = ym.split('-').map(Number); return `${mName(m - 1)[1]} ${y}`; };
const monthLabel = ym => { const [y, m] = ym.split('-').map(Number); return t([`${mName(m - 1)[0]} ${bd(y)}`, `${mName(m - 1)[1]} ${y}`]); };
const KEY = 'nsa-journey';
const LEAD = Object.fromEntries(Object.entries(P.plan || {}).map(([k, v]) => [k, v.visa]));

/* ---------- state ---------- */
let prof = E.blankProfile(), ST = {}, DATES = {}, built = false, saveOn = false, phaseSel = null, tlMode = 'open', showHidden = false;
const undo = [];
(() => {
  const raw = store.get(KEY); if (!raw) return;
  try {
    const d = JSON.parse(raw);
    if (!d || d.v !== 1) { store.del(KEY); return; }
    prof = Object.assign(E.blankProfile(), d.profile); ST = d.statuses || {}; DATES = d.dates || {}; built = !!d.built; saveOn = true;
    $('#goResume').hidden = false;
  } catch (e) { store.del(KEY); }
})();
// Reuse the free profile check's answers (only if the student saved them on this device) to fill the setup.
(() => {
  if (store.get(KEY)) return;
  let a; try { const d = JSON.parse(store.get('nsa-profile') || 'null'); a = d && d.v === 1 ? d.p : null; } catch (e) { a = null; }
  if (!a) return;
  const dest = (a.dest || []).find(c => ['au', 'ca', 'nz', 'uk'].includes(c));
  const qual = { hsc: 'hsc', alevel: 'hsc', diploma: 'dip', bachelor: 'ug', master: 'pg' }[a.qual] || '';
  const eng = ['ielts', 'pte', 'toefl'].includes(a.engTest) ? 'have' : ['booked', 'waiting'].includes(a.engTest) ? 'booked' : a.engTest === 'exempt' ? 'exempt' : a.engTest === 'none' ? (a.engPrep === 'preparing' ? 'preparing' : 'not') : '';
  const fin = { none: 'not', partial: 'partial', ready: 'ready' }[a.finDocs] || '';
  prof = Object.assign(prof, { dest: dest || '', level: ['dip', 'ug', 'pg'].includes(a.level) ? a.level : '', intake: /^\d{4}-\d{2}$/.test(a.intake || '') ? a.intake : '', qual, eng, fin, stage: a.stage || '' });
  prof._fromProfile = true;
})();
function persist() { if (saveOn) store.set(KEY, JSON.stringify({ v: 1, saved: new Date().toISOString(), profile: prof, statuses: ST, dates: DATES, built })); }
const dirRows = () => (P.dir || []).filter(d => d.c === prof.dest);
function dirRow() {
  if (prof.inst !== 'yes' || !prof.instName) return null;
  const d = (P.dir || []).find(x => x.inst === prof.instName && x.c === prof.dest); if (!d) return null;
  return d.rows.find(r => r.in === prof.intake) || null;
}
const PLAN = () => E.plan({ data: D, profile: prof, statuses: ST, dates: DATES, lead: LEAD, K: P.K || {}, dirRow: dirRow(), today: new Date() });

/* ---------- language and nav ---------- */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'bn');
$('#lang').addEventListener('click', () => { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); renderSetup(); renderAll(); });
const links = $('#links'), burger = $('#burger');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---------- icons and hero route ---------- */
const IC = {
  discover: '<circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-1.9 4.6-4.6 1.9 1.9-4.6z"/>',
  course: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.4 1.4 3.3 2 5.5 2s4.1-.6 5.5-2V11"/>',
  english: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  docs: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  apply: '<path d="M3 11 21 3l-6 18-3.5-7.5z"/><path d="m11.5 13.5 3.5-3.5"/>',
  enrol: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/>',
  visa: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 16.5h7"/>',
  depart: '<path d="M2.5 19.5h19M3 14l3-1 3.2 2.3 4.8-1.8L6 8l2.4-.9 9.1 3.9 3.2-1.2c1.2-.4 2 .9 1 1.6L9.5 16z"/>',
  arrive: '<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>'
};
const icon = (id, cls = '') => `<svg class="ji ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[id]}</svg>`;
function renderRoute(pl) {
  const pts = [[96, 352], [136, 306], [176, 270], [220, 238], [266, 216], [310, 190], [352, 164], [392, 140], [430, 120], [462, 104]];
  const dest = prof.dest && D.DESTS[prof.dest];
  const ph = pl ? pl.phases : D.PHASES.map(() => ({ state: 'todo' }));
  const cur = pl && pl.current ? pl.current.idx : -1;
  const scene = dest && window.NSA_SCENE ? window.NSA_SCENE[prof.dest] : '';
  const plane = cur >= 0 ? pts[cur] : pts[0];
  $('#jRoute').setAttribute('aria-label', L() ? `Route from Bangladesh to ${dest ? dest.name[1] : 'your destination'} in ten phases` : `বাংলাদেশ থেকে ${dest ? dest.name[0] : 'তোমার গন্তব্য'} পর্যন্ত ১০ ধাপের পথ`);
  $('#jRoute').innerHTML = `
    <defs><clipPath id="jc"><circle cx="530" cy="66" r="58"/></clipPath></defs>
    <path d="M70 360 C 130 330, 160 260, 220 238 S 330 186, 352 164 S 440 112, 470 100" fill="none" stroke="#9fb7cf" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
    <g transform="translate(36 362)"><circle r="34" fill="#ffffff"/><path d="M-14 6-0-8 14 6v12h-28z" fill="none" stroke="#061633" stroke-width="2.4" stroke-linejoin="round"/><path d="M-4 18v-8h8v8" fill="none" stroke="#061633" stroke-width="2.4"/></g>
    <text x="36" y="414" text-anchor="middle" class="jrl">${L() ? 'Bangladesh' : 'বাংলাদেশ'}</text>
    <circle cx="530" cy="66" r="62" fill="#ffffff"/>
    ${scene ? `<g clip-path="url(#jc)"><svg x="472" y="8" width="116" height="116" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">${scene}</svg></g>` : `<path d="M506 66 530 54 554 66 530 78z M516 71v9c4 4 9 5 14 5s10-1 14-5v-9" fill="none" stroke="#061633" stroke-width="2.4" stroke-linejoin="round"/>`}
    <text x="530" y="152" text-anchor="middle" class="jrl">${dest ? dest.name[L()] : (L() ? 'Your campus' : 'তোমার ক্যাম্পাস')}</text>
    ${pts.map((p, i) => { const s = ph[i] ? ph[i].state : 'todo'; return `<g class="jm ${s}${i === cur ? ' cur' : ''}"><circle cx="${p[0]}" cy="${p[1]}" r="${i === cur ? 15 : 12}"/><text x="${p[0]}" y="${p[1] + 4.5}" text-anchor="middle">${L() ? i + 1 : bd(i + 1)}</text></g>`; }).join('')}
    <g class="jplane" transform="translate(${plane[0] + 4} ${plane[1] - 36})"><path d="M0 14 10 11 16 15 24 12 8 0 12-2 31 10 38 7c3-1 5 2 2 4L4 24z" fill="#d23e12"/></g>`;
}

/* ---------- setup ---------- */
const OPT = {
  level: [['', ['বাছাই করো', 'Choose']], ['dip', ['ডিপ্লোমা', 'Diploma']], ['ug', ['ব্যাচেলর', 'Bachelor’s']], ['pg', ['মাস্টার্স', 'Master’s']], ['phd', ['পিএইচডি', 'PhD']], ['unsure', ['নিশ্চিত নই', 'Not sure']]],
  qual: [['', ['বাছাই করো', 'Choose']], ['hsc', ['HSC / A Level বা সমমান', 'HSC / A Level or equivalent']], ['dip', ['ডিপ্লোমা', 'Diploma']], ['ug', ['ব্যাচেলর', 'Bachelor’s']], ['pg', ['মাস্টার্স', 'Master’s']], ['studying', ['এখনো পড়ছি', 'Still studying']]],
  eng: [['', ['বাছাই করো', 'Choose']], ['not', ['শুরু করিনি', 'Not started']], ['preparing', ['প্রস্তুতি নিচ্ছি', 'Preparing']], ['booked', ['টেস্ট বুক করেছি', 'Test booked']], ['have', ['ফল হাতে আছে', 'Result available']], ['exempt', ['ছাড় পাব বলে মনে করি', 'Expecting an exemption']]],
  fin: [['', ['বাছাই করো', 'Choose']], ['not', ['এখনো শুরু করিনি', 'Not started']], ['planning', ['পরিকল্পনা করছি', 'Planning']], ['partial', ['কিছুটা প্রস্তুত', 'Partly ready']], ['ready', ['প্রস্তুত বলে মনে করি', 'I think it is ready']]],
  stage: [['', ['বাছাই করো', 'Choose']], ['exploring', ['খোঁজ নিচ্ছি', 'Exploring']], ['choosing', ['কোর্স বাছাই করছি', 'Choosing a course']], ['preparing', ['আবেদনের প্রস্তুতি নিচ্ছি', 'Preparing to apply']], ['applying', ['আবেদন করেছি / করছি', 'Applying or applied']], ['offer', ['অফার পেয়েছি', 'Have an offer']], ['visa', ['ভিসার আবেদন করেছি', 'Visa lodged']], ['departing', ['ভিসা পেয়েছি, যাওয়ার প্রস্তুতি', 'Visa granted, preparing to fly']], ['arrived', ['পৌঁছে গেছি', 'Arrived']]]
};
const optHtml = (arr, v) => arr.map(o => `<option value="${esc(o[0])}"${o[0] === v ? ' selected' : ''}>${esc(o[1][L()])}</option>`).join('');
function months() {
  const out = [['', ['নিশ্চিত নই', 'Not sure']]], d0 = new Date();
  for (let i = 1; i <= 30; i++) { const d = new Date(d0.getFullYear(), d0.getMonth() + i, 1); out.push([`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, [`${mName(d.getMonth())[0]} ${bd(d.getFullYear())}`, `${mName(d.getMonth())[1]} ${d.getFullYear()}`]]); }
  return out;
}
function renderSetup() {
  const chip = (name, v, label, cur) => `<label class="chipr"><input type="radio" name="${name}" value="${v}"${cur === v ? ' checked' : ''}><span>${label}</span></label>`;
  $('#sDest').innerHTML = Object.entries(D.DESTS).map(([k, d]) => chip('sDest', k, `<i class="fl" aria-hidden="true">${d.flag.map(c => `<b style="background:${c}"></b>`).join('')}</i>${t(d.name)}`, prof.dest)).join('') + chip('sDest', '', t(['এখনো ঠিক করিনি', 'Not decided yet']), prof.dest);
  $('#sInst').innerHTML = chip('sInst', 'yes', t(['হ্যাঁ', 'Yes']), prof.inst) + chip('sInst', 'no', t(['এখনো না', 'Not yet']), prof.inst);
  $('#sLevel').innerHTML = optHtml(OPT.level, prof.level);
  $('#sQual').innerHTML = optHtml(OPT.qual, prof.qual);
  $('#sEng').innerHTML = optHtml(OPT.eng, prof.eng);
  $('#sFin').innerHTML = optHtml(OPT.fin, prof.fin);
  $('#sStage').innerHTML = optHtml(OPT.stage, prof.stage);
  $('#sIntake').innerHTML = optHtml(months(), prof.intake);
  $('#sSubj').value = prof.subject || '';
  const rows = dirRows();
  $('#sInstL').hidden = prof.inst !== 'yes';
  $('#sInstName').innerHTML = optHtml([['', ['তালিকায় নেই / বলতে চাই না', 'Not listed / prefer not to say']], ...rows.map(d => [d.inst, [d.inst, d.inst]])], prof.instName);
  $('#sBuild').innerHTML = built ? t(['রোডম্যাপ হালনাগাদ করো', 'Update my roadmap']) : t(['আমার রোডম্যাপ বানাও', 'Build my roadmap']);
  const r = dirRow();
  $('#sNote').innerHTML = prof.inst === 'yes' && prof.instName ? (r ? t([`${prof.instName}-এর ${prof.intake} ইনটেকের যাচাই করা তারিখ ব্যবহার হবে (ইনটেক প্ল্যানার থেকে)।`, `${prof.instName}’s verified dates for this intake will be used (from the Intake Planner).`]) : t(['এই প্রতিষ্ঠানের এই ইনটেকের যাচাই করা তারিখ আমাদের তালিকায় নেই; তাই শুধু পরামর্শের তারিখ দেখাবে।', 'We have no verified dates for this institution and intake, so only suggested dates are shown.'])) : '';
}
$('#sForm').addEventListener('change', e => {
  const el = e.target;
  if (el.name === 'sDest') { prof.dest = el.value; prof.instName = ''; }
  else if (el.name === 'sInst') prof.inst = el.value;
  else if (el.dataset.f) prof[el.dataset.f] = el.value;
  const keep = el.id || null, nm = el.name, val = el.value;
  renderSetup();
  if (keep) $('#' + keep)?.focus(); else if (nm) $(`input[name="${nm}"][value="${CSS.escape(val)}"]`)?.focus();
  if (built) { persist(); renderAll(); }
});
$('#sForm').addEventListener('input', e => { if (e.target.id === 'sSubj') { prof.subject = e.target.value.slice(0, 60); if (built) persist(); } });
$('#sForm').addEventListener('submit', e => {
  e.preventDefault();
  built = true; if (prof.dest) store.set('nsa-country', prof.dest);
  persist(); renderSetup(); renderAll();
  go('#dash'); setTimeout(() => $('#dashTitle')?.focus({ preventScroll: true }), RM.matches ? 0 : 450);
});
$('#goSetup').addEventListener('click', e => { e.preventDefault(); go('#setup'); setTimeout(() => $('#sDest input')?.focus({ preventScroll: true }), RM.matches ? 0 : 450); });

/* ---------- dashboard ---------- */
const STAT = { todo: ['শুরু হয়নি', 'Not started'], doing: ['চলছে', 'In progress'], done: ['শেষ', 'Completed'], na: ['প্রযোজ্য নয়', 'Not applicable'], confirm: ['নিশ্চিত করতে হবে', 'Needs confirmation'] };
const KIND = { suggested: ['পরামর্শ', 'Suggested'], student: ['তোমার তারিখ', 'Your date'], official: ['অফিশিয়াল', 'Official'] , compressed: ['সময় কম, তাই এগিয়ে আনা প্রস্তাবিত তারিখ', 'Suggested date, brought forward because time is short'] };
const kindTag = k => k ? `<b class="tg ${k === 'suggested' || k === 'compressed' ? 'sug' : k === 'student' ? 'stu' : 'off'}">${t(KIND[k])}</b>` : '';
function shortlist() { try { return JSON.parse(store.get('nsa-crs-saved') || '[]').map(id => FIN.courses.find(c => c.id === id)).filter(Boolean); } catch (e) { return []; } }
function readiness() {
  if (!R) return null;
  try {
    const d = JSON.parse(store.get('nsa-rh') || 'null');
    if (!d || d.v !== 1 || new Date(d.exp) < new Date()) return null;
    const a = Object.assign(R.blankAnswers(), d.a); a.req = Object.assign(R.blankAnswers().req, d.a.req); a.src = Object.assign(R.blankAnswers().src, d.a.src); a.links = Object.assign(R.blankAnswers().links, d.a.links);
    return R.summarise(R.buildTasks(a).tasks, d.st || {});
  } catch (e) { return null; }
}
// Short-runway help: what to do today, this week, later; what needs confirming; and an honest timing warning.
const MODE = {
  accelerated: ['সময় স্বাভাবিকের চেয়ে কম। প্রস্তাবিত তারিখগুলো বাকি সময়ের মধ্যে এগিয়ে আনা হয়েছে।', 'You have less time than usual. Suggested dates have been brought forward into the time left.'],
  late: ['সময় খুব কম। নিচে আজ আর এই সপ্তাহের কাজ আগে রাখা হয়েছে।', 'Time is very short. Today’s and this week’s tasks are listed first below.'],
  passed: ['এই ইনটেক শুরু হয়ে গেছে বা শুরুর তারিখ পেরিয়ে গেছে। নতুন ইনটেক বাছলে পরিকল্পনা নতুন করে হবে।', 'This intake has started or its start date has passed. Choose a new intake to plan again.'],
  offer: ['তুমি অফার পেয়েছ, তাই আগের ধাপের কাজগুলো আলাদা রাখা হয়েছে।', 'You have an offer, so earlier-stage tasks are kept aside.'],
  visa: ['ভিসার আবেদন হয়ে গেছে। এখন সিদ্ধান্ত আর যাওয়ার প্রস্তুতির কাজ।', 'Your visa is lodged. Now it is the decision and getting ready to travel.'],
  departing: ['ভিসা হয়ে গেছে। যাওয়ার আগের কাজগুলো সামনে রাখা হয়েছে।', 'Visa granted. Pre-departure tasks come first.'],
  arrived: ['পৌঁছে গেছ। পৌঁছানোর পরের কাজগুলো সামনে রাখা হয়েছে।', 'You have arrived. Arrival tasks come first.']
};
function focusPanel(pl) {
  if (!pl.mode || pl.mode === 'standard') return '';
  const f = pl.focus || { today: [], week: [], later: [], confirm: [], earlier: [] };
  const li = x => `<li><button type="button" class="linkbtn" data-open="${x.id}">${t(x.title)}</button>${x.due ? ` <span>${fd(x.due)}</span>` : ''}</li>`;
  const col = (title, list, max) => `<div class="jfcol"><h3>${t(title)} <small>${t([bd(list.length), String(list.length)])}</small></h3>${list.length ? `<ul>${list.slice(0, max).map(li).join('')}</ul>${list.length > max ? `<p class="tiny">${t([`আরও ${bd(list.length - max)}টা নিচের তালিকায়`, `${list.length - max} more in the list below`])}</p>` : ''}` : `<p class="tiny">${t(['কিছু নেই', 'Nothing here'])}</p>`}</div>`;
  const warn = pl.unrealistic ? `<p class="jwarn">${t([`বাকি সময় (${pl.weeksLeft > 0 ? bd(pl.weeksLeft) + ' সপ্তাহ' : 'শেষ'}) ভিসা প্রক্রিয়ার সাধারণ সময়ের (${bd(pl.V)} সপ্তাহ) চেয়ে কম। ${monthLabelBn(pl.altFrom)} বা তার পরের ইনটেক বিবেচনা করো; কোর্সটা কোন কোন মাসে শুরু হয় তা প্রতিষ্ঠানের পেজে দেখো।`, `The time left (${pl.weeksLeft > 0 ? pl.weeksLeft + ' week' + (pl.weeksLeft === 1 ? '' : 's') : 'none'}) is shorter than the usual visa processing lead time (${pl.V} weeks). Consider an intake from ${monthLabelEn(pl.altFrom)} onwards; check which months your course starts on the institution’s page.`])} <button type="button" class="linkbtn" data-edit="1">${t(['ইনটেক বদলাও', 'Change intake'])}</button></p>` : '';
  const closed = (pl.closedDeadlines || []).length ? `<p class="jwarn">${t(['একটা অফিশিয়াল আবেদনের শেষ তারিখ পেরিয়ে গেছে। প্রতিষ্ঠানের কাছে নিশ্চিত করো এখনো আবেদন নেয় কিনা।', 'An official application deadline has passed. Check with the institution whether it still accepts applications.'])}</p>` : '';
  return `<section class="jfocus" aria-label="${L() ? 'What to do now' : 'এখন কী করবে'}"><p class="jmode">${t(MODE[pl.mode])}</p>${warn}${closed}
    ${pl.mode === 'passed' ? '' : `<div class="jfgrid">${col(['আজকেই দেখো', 'Needs attention today'], f.today, 5)}${col(['এই সপ্তাহে', 'This week'], f.week, 5)}${col(['পরে করলেও চলবে', 'Can wait'], f.later, 3)}${col(['নিশ্চিত করতে হবে', 'Needs confirmation'], f.confirm, 3)}</div>`}
    ${f.earlier.length ? `<p class="tiny">${t([`তুমি যে ধাপ পার করেছ বলেছ, তার ${bd(f.earlier.length)}টা খোলা কাজ নিচের তালিকায় আলাদা রাখা আছে; শুধু একবার মিলিয়ে নিও।`, `${f.earlier.length} open task${f.earlier.length === 1 ? '' : 's'} from stages you said you have passed are kept aside in the list below; just check them once.`])}</p>` : ''}</section>`;
}
function renderDash(pl) {
  const W = $('#dashWrap');
  if (!built) { W.innerHTML = `<p class="kick dark">${t(['২ · ড্যাশবোর্ড', '2 · Dashboard'])}</p><h2 id="dashTitle" tabindex="-1">${t(['তোমার ড্যাশবোর্ড', 'Your dashboard'])}</h2><div class="empty">${t(['উপরের প্রশ্নগুলোর উত্তর দিয়ে "আমার রোডম্যাপ বানাও" চাপো। চাইলে কোনো উত্তর না দিয়েও শুরু করতে পারো।', 'Answer the questions above and press "Build my roadmap". You can also start without answering anything.'])}</div>`; return; }
  const dest = D.DESTS[prof.dest], pr = pl.progress, sl = shortlist(), rd = readiness();
  const nx = pl.next[0];
  const ring = pr.pct == null ? `<div class="jring none"><b>—</b></div>` : `<div class="jring" style="--p:${pr.pct}"><b>${t([bd(pr.pct) + '%', pr.pct + '%'])}</b></div>`;
  W.innerHTML = `<p class="kick dark">${t(['২ · ড্যাশবোর্ড', '2 · Dashboard'])}</p>
    <h2 id="dashTitle" tabindex="-1">${dest ? t([`তোমার ${dest.name[0]} যাত্রা`, `Your journey to ${dest.name[1]}`]) : t(['তোমার যাত্রা', 'Your journey'])}</h2>
    ${focusPanel(pl)}
    <div class="jdash">
      <article class="jc jc-next">
        <small>${t(['এখন সবচেয়ে জরুরি কাজ', 'Recommended next action'])}</small>
        ${nx ? `<h3>${t(nx.title)}</h3><p>${t(D.PHASES[nx.phaseIdx].name)}${nx.due ? ` · ${fd(nx.due)} ${kindTag(nx.dueKind)}` : ''}${nx.overdue ? ` <b class="tg late">${t(['সময় পেরিয়ে গেছে', 'Overdue'])}</b>` : ''}</p>
          <button type="button" class="btn solid sm" data-open="${nx.id}">${t(['কাজটা খোলো', 'Open this task'])}</button>` : `<h3>${t(['সব কাজ শেষ বা প্রযোজ্য নয় বলে চিহ্নিত।', 'Every task is completed or marked not applicable.'])}</h3>`}
        ${pl.next.length > 1 ? `<p class="jalso">${t(['এরপর:', 'Then:'])} ${pl.next.slice(1).map(x => `<button type="button" class="linkbtn" data-open="${x.id}">${t(x.title)}</button>`).join(' · ')}</p>` : ''}
      </article>
      <article class="jc jc-prog">${ring}<div><small>${t(['প্রস্তুতি', 'Preparation'])}</small><p class="big">${t([`${bd(pr.done)} / ${bd(pr.total)} কাজ শেষ`, `${pr.done} of ${pr.total} tasks done`])}</p><p class="tiny">${t(['শুধু প্রযোজ্য কাজ গোনা হয়। এটা প্রস্তুতি, ভর্তি বা ভিসার সম্ভাবনা নয়।', 'Applicable tasks only. This is preparation, not admission or visa chances.'])}</p></div></article>
      <article class="jc jc-dest">${dest && window.NSA_SCENE ? `<svg class="jscene" viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${window.NSA_SCENE[prof.dest]}</svg>` : ''}<div><small>${t(['গন্তব্য', 'Destination'])}</small><p class="big">${dest ? t(dest.name) : t(['এখনো ঠিক হয়নি', 'Not decided yet'])}</p>${dest ? `<p class="tiny">${t(dest.visa)}</p>` : `<p class="tiny">${t(['দেশ বাছলে দেশভিত্তিক কাজ যোগ হবে।', 'Pick a country to add country-specific tasks.'])}</p>`}<button type="button" class="linkbtn" data-edit="1">${t(['বদলাও', 'Change'])}</button></div></article>
      <article class="jc jc-intake"><small>${t(['লক্ষ্য ইনটেক', 'Target intake'])}</small>${pl.intake ? `<p class="big">${prof.intake ? monthLabel(prof.intake) : fd(pl.intake)}</p><p class="tiny">${pl.weeksLeft > 0 ? t([`প্রায় ${bd(pl.weeksLeft)} সপ্তাহ বাকি`, `About ${pl.weeksLeft} week${pl.weeksLeft === 1 ? '' : 's'} to go`]) : t(['ইনটেক শুরু হয়ে গেছে', 'The intake has started'])} · ${pl.intakeKind === 'official' ? t(['প্রতিষ্ঠানের যাচাই করা শুরুর তারিখ', 'institution’s verified start date']) : t(['মাসের ১ তারিখ ধরে হিসাব', 'counted from the 1st of the month'])}</p>` : `<p class="big">${t(['ঠিক হয়নি', 'Not set'])}</p><p class="tiny">${t(['ইনটেক বাছলে তারিখগুলো দেখাবে।', 'Choose an intake to see dates.'])}</p>`}<button type="button" class="linkbtn" data-edit="1">${t(['ইনটেক বদলাও', 'Change intake'])}</button></article>
      <article class="jc jc-stage"><small>${t(['এখনকার ধাপ', 'Current phase'])}</small>${pl.current ? `<p class="big">${t([bd(pl.current.n), String(pl.current.n)])} · ${t(pl.current.name)}</p>` : `<p class="big">${t(['সব ধাপ শেষ', 'All phases done'])}</p>`}<p class="tiny">${t([`শেষ ${bd(pr.done)} · বাকি ${bd(pr.total - pr.done)} · সময় পেরোনো ${bd(pl.overdue.length)}`, `Done ${pr.done} · Open ${pr.total - pr.done} · Overdue ${pl.overdue.length}`])}</p></article>
      <article class="jc jc-dl"><small>${t(['সামনের তারিখ', 'Upcoming dates'])}</small>${pl.deadlines.length ? `<ul>${pl.deadlines.map(x => `<li><button type="button" class="linkbtn" data-open="${x.id}">${t(x.title)}</button><span>${fd(x.due)} ${kindTag(x.dueKind)}</span></li>`).join('')}</ul>` : `<p class="tiny">${pl.intake ? t(['সামনে কোনো খোলা কাজের তারিখ নেই।', 'No open task dates ahead.']) : t(['ইনটেক বাছলে তারিখ দেখাবে।', 'Choose an intake to see dates.'])}</p>`}</article>
      <article class="jc jc-short"><small>${t(['সেভ করা কোর্স', 'Saved courses'])}</small>${sl.length ? `<ul>${sl.slice(0, 4).map(c => `<li><b>${esc(c.name)}</b><span>${esc(c.inst)}</span></li>`).join('')}</ul>` : `<p class="tiny">${t(['এখনো কিছু সেভ করোনি।', 'Nothing saved yet.'])}</p>`}<a class="linkbtn" href="courses.html">${t(['কোর্স ফাইন্ডার', 'Course Finder'])} →</a></article>
      <article class="jc jc-ready"><small>${t(['রেডিনেস হাব', 'Readiness Hub'])}</small>${rd ? (rd.pct == null ? `<p class="big">${t(['কী প্রযোজ্য, আগে নিশ্চিত করো', 'Confirm what applies first'])}</p>` : `<p class="big">${t([`${bd(rd.counts.available)} / ${bd(rd.applicable)} ডকুমেন্ট প্রস্তুত`, `${rd.counts.available} of ${rd.applicable} documents ready`])}</p>`) + `<p class="tiny">${t([`নিশ্চিত করতে হবে ${bd(rd.lists.confirm.length)}টা · নিজের দেওয়া তথ্য`, `${rd.lists.confirm.length} to confirm · self-reported`])}</p>` : `<p class="tiny">${t(['এই ডিভাইসে সেভ করা কিছু নেই। রেডিনেস হাব তুমি সেভ না করলে কিছু রাখে না।', 'Nothing saved on this device. The Readiness Hub keeps nothing unless you save it.'])}</p>`}<a class="linkbtn" href="readiness.html" data-seed="1">${t(['ডকুমেন্ট চেকলিস্ট খোলো', 'Open the document checklist'])} →</a></article>
      <article class="jc jc-help"><small>${t(['এক-এক কনসালটেশন', 'One-to-one consultation'])}</small><p>${t(['আটকে গেলে কথা বলো। তুমি সম্মতি দিলে শুধু মৌলিক তথ্য বুকিং ফর্মে যাবে।', 'Stuck? Talk to us. With your consent, only basic details go to the booking form.'])}</p><button type="button" class="btn ghost sm" data-consult="1">${t(['কনসালটেশন বুক করো', 'Book a consultation'])}</button></article>
    </div>`;
}

/* ---------- roadmap and tasks ---------- */
function renderMiles(pl) {
  $('#jMiles').innerHTML = pl.phases.map((ph, i) => `<li><button type="button" class="jmile ${ph.state}${phaseSel === i ? ' sel' : ''}" data-ph="${i}" aria-pressed="${phaseSel === i}">
    <span class="jmi">${icon(ph.id)}</span><span class="jmn">${t([bd(ph.n), String(ph.n)])}</span><span class="jmt">${t(ph.name)}</span>
    <span class="jmbar" aria-hidden="true"><i style="width:${ph.pct || 0}%"></i></span>
    <span class="jms">${ph.total ? t([`${bd(ph.done)}/${bd(ph.total)}`, `${ph.done}/${ph.total}`]) : t(['—', '—'])}${ph.overdue ? ` · <b class="late">${t([`${bd(ph.overdue)} দেরি`, `${ph.overdue} late`])}</b>` : ''}</span></button></li>`).join('');
}
$('#jMiles').addEventListener('click', e => { const b = e.target.closest('[data-ph]'); if (!b) return; phaseSel = +b.dataset.ph; showHidden = false; renderAll(); $(`#jMiles [data-ph="${phaseSel}"]`).focus(); });
$('#jMiles').addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const b = e.target.closest('[data-ph]'); if (!b) return; e.preventDefault();
  const n = Math.max(0, Math.min(9, +b.dataset.ph + (e.key === 'ArrowRight' ? 1 : -1))); $(`#jMiles [data-ph="${n}"]`).focus();
});
const srcLink = k => { const s = D.SOURCES[k]; return s ? `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.org)} – ${esc(s.name)}</a> <small>${t(['লিংক যাচাই', 'Link checked'])} ${fIso(s.checked)} · ${t(['আবার দেখার তারিখ', 'Review by'])} ${fIso(s.review)}</small></li>` : ''; };
function facts(ph) {
  if (!ph.info || !prof.dest || !INFO[prof.dest] || !INFO[prof.dest][ph.info]) return '';
  const blk = INFO[prof.dest][ph.info];
  const rows = (blk.facts || []).filter(f => !f[2]);
  if (!rows.length) return '';
  return `<div class="jfacts"><h4>${t(['যাচাই করা তথ্য', 'Verified facts'])} · ${t(D.DESTS[prof.dest].name)}</h4><dl>${rows.map(f => `<div><dt>${t(f[0])}</dt><dd>${t(f[1])}</dd></div>`).join('')}</dl>
    <p class="tiny"><span class="okchip">${t(['সরকারি সূত্রে যাচাই', 'Checked with official sources'])} · ${t(window.NSA.asof || D.ASOF)}</span> ${(blk.links || []).map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join(' · ')}</p></div>`;
}
function taskCard(x) {
  const st = x.status, id = 'jt-' + x.id;
  const when = x.due ? `${x.start && x.dueKind === 'suggested' ? `${fd(x.start)} – ` : ''}${fd(x.due)} ${kindTag(x.dueKind)}` : t(['ইনটেক বাছলে তারিখ', 'Pick an intake for dates']);
  const blocked = x.blockedBy.length ? `<span class="tg wait">${t(['অপেক্ষায়:', 'Waits for:'])} ${x.blockedBy.length}</span>` : '';
  const srcs = x.srcKeys.map(srcLink).join('');
  const deps = x.deps.map(d => PLANcache.tasks.find(y => y.id === d)).filter(Boolean);
  return `<li class="jt s-${st}${x.overdue ? ' late' : ''}" data-id="${x.id}">
    <button type="button" class="jt-exp" aria-expanded="false" aria-controls="${id}"><span class="jt-dot" aria-hidden="true"></span><span class="jt-main"><span class="jt-title">${t(x.title)}</span><span class="jt-meta">${when}${x.overdue ? ` <b class="tg late">${t(['সময় পেরিয়ে গেছে', 'Overdue'])}</b>` : x.upcoming ? ` <b class="tg soon">${t(['শিগগির', 'Soon'])}</b>` : ''} ${blocked}</span></span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <div class="jt-stat" role="group" aria-label="${esc((L() ? 'Status: ' : 'অবস্থা: ') + x.title[L()])}">${Object.keys(STAT).map(s => `<button type="button" class="js ${s}" data-st="${s}" aria-pressed="${st === s}">${t(STAT[s])}</button>`).join('')}</div>
    ${x.statusFrom === 'setup' ? `<p class="jt-note">${t(['এই অবস্থা তোমার শুরুর উত্তর থেকে বসানো; বদলাতে পারো।', 'This status comes from your setup answers; you can change it.'])}</p>` : ''}
    <div class="jt-body" id="${id}" hidden>
      <dl>
        ${x.what ? `<div><dt>${t(['কাজটা কী', 'What it is'])}</dt><dd>${t(x.what)}</dd></div>` : ''}
        ${x.why ? `<div><dt>${t(['কেন জরুরি', 'Why it matters'])}</dt><dd>${t(x.why)}</dd></div>` : ''}
        <div><dt>${t(['কখন', 'When'])}</dt><dd>${x.when ? t(x.when) + '<br>' : ''}${x.sugDue ? `${t(['পরামর্শের সময়', 'Suggested window'])}: ${fd(x.start)} – ${fd(x.sugDue)}` : t(['ইনটেক বাছলে পরামর্শের তারিখ দেখাবে।', 'Pick an intake to see suggested dates.'])}</dd></div>
        ${x.official ? `<div><dt>${t(['অফিশিয়াল শেষ তারিখ', 'Official deadline'])}</dt><dd>${fd(x.official)} · ${esc(prof.instName)} <small>(${t(['ইনটেক প্ল্যানারের যাচাই করা তালিকা থেকে', 'from the Intake Planner’s verified directory'])})</small></dd></div>` : ''}
        <div><dt><label for="d-${x.id}">${t(['আমার লক্ষ্য তারিখ', 'My target date'])}</label></dt><dd><input type="date" id="d-${x.id}" data-date="${x.id}" value="${esc(DATES[x.id] || '')}"> ${DATES[x.id] ? `<button type="button" class="linkbtn" data-cleardate="${x.id}">${t(['মুছে ফেলো', 'Clear'])}</button>` : ''}</dd></div>
        <div><dt>${t(['কোন দেশে', 'Applies to'])}</dt><dd>${x.dest.length > 1 ? t(['সব দেশে', 'All destinations']) : t(D.DESTS[x.dest[0]].name)}</dd></div>
        ${deps.length ? `<div><dt>${t(['আগে যা শেষ হলে ভালো', 'Best done after'])}</dt><dd>${deps.map(d => `<button type="button" class="linkbtn" data-open="${d.id}">${t(d.title)}</button> <small>(${t(STAT[d.status])})</small>`).join('<br>')}</dd></div>` : ''}
        ${x.selfReport ? `<div><dt>${t(['মনে রেখো', 'Remember'])}</dt><dd>${t(['এটা তোমার নিজের চিহ্ন, প্রতিষ্ঠান বা সরকারের নিশ্চিত করা ফল নয়।', 'This is your own record, not a result confirmed by the institution or government.'])}</dd></div>` : ''}
        ${x.note ? `<div><dt>${t(['খেয়াল রেখো', 'Note'])}</dt><dd>${t(x.note)}</dd></div>` : ''}
      </dl>
      ${srcs ? `<h4>${t(['সরকারি বা অফিশিয়াল সূত্র', 'Official resources'])}</h4><ul class="jsrc">${srcs}</ul>` : `<p class="tiny">${t(['এই কাজের জন্য আলাদা যাচাই করা লিংক এখনো যোগ হয়নি; প্রতিষ্ঠানের নির্দেশনা দেখো।', 'No separate verified link has been added for this task yet; follow your institution’s instructions.'])}</p>`}
      ${x.feature ? `<a class="btn ghost sm" href="${x.feature.href}"${x.feature.href.startsWith('readiness') ? ' data-seed="1"' : ''}>${t(x.feature.label)} →</a>` : ''}
    </div></li>`;
}
let PLANcache = null;
function renderPhase(pl) {
  const i = phaseSel ?? (pl.current ? pl.current.idx : 0), ph = pl.phases[i];
  const ts = pl.tasks.filter(x => x.phaseIdx === i);
  const hidden = pl.hidden.filter(x => D.PHASES[x.phaseIdx] && x.phaseIdx === i);
  const earlier = pl.stagePhase != null && i < pl.stagePhase && ts.some(x => !['done', 'na'].includes(x.status));
  const groups = ph.id === 'arrive' ? [[['প্রথম সপ্তাহ', 'First week'], ts.filter(x => x.week)], [['প্রথম মাস', 'First month'], ts.filter(x => !x.week)]] : [[null, ts]];
  $('#jPhase').innerHTML = `<div class="jph-head"><span class="jph-ic">${icon(ph.id)}</span><div><p class="jph-n">${t(['ধাপ', 'Phase'])} ${t([bd(ph.n), String(ph.n)])} / ${t(['১০', '10'])}</p><h3 tabindex="-1" id="phTitle">${t(ph.name)}</h3><p>${t(ph.blurb)}</p></div>
      <a class="btn ghost sm" href="${ph.feature.href}"${ph.feature.href.startsWith('readiness') ? ' data-seed="1"' : ''}>${t(ph.feature.label)} →</a></div>
    ${!built ? `<p class="jhint">${t(['এটা সাধারণ তালিকা। শুরুর প্রশ্নগুলোর উত্তর দিলে তোমার দেশ আর ইনটেক অনুযায়ী সাজানো হবে।', 'This is the general list. Answer the setup questions to tailor it to your country and intake.'])}</p>` : ''}
    ${earlier ? `<div class="jearly"><p>${t(['তুমি বলেছ এই ধাপ পেরিয়ে এসেছ। এখানের খোলা কাজগুলো শেষ বলে চিহ্ন দেবে?', 'You said you are past this phase. Mark its open tasks as completed?'])}</p><button type="button" class="btn ghost sm" data-bulk="${i}">${t(['খোলা কাজগুলো শেষ চিহ্ন দাও', 'Mark open tasks completed'])}</button></div>` : ''}
    ${facts(ph)}
    ${ph.id === 'docs' ? `<p class="jhint">${t(['পুরো ডকুমেন্ট তালিকা (৩১টা) রেডিনেস হাবে থাকে, এখানে আবার লেখা হয়নি। সেখানে তোমার দেশ, লেভেল আর ইংরেজির উত্তর আগে থেকে বসানো থাকবে।', 'The full document list (31 items) lives in the Readiness Hub and is not repeated here. Your country, level and English answers are filled in for you there.'])}</p>` : ''}
    ${ts.length ? groups.map(g => `${g[0] ? `<h4 class="jgrp">${t(g[0])}</h4>` : ''}<ul class="jtasks">${g[1].map(taskCard).join('')}</ul>`).join('') : `<div class="empty">${t(['তোমার উত্তরে এই ধাপে কোনো কাজ নেই।', 'No tasks in this phase for your answers.'])}</div>`}
    ${hidden.length ? `<button type="button" class="linkbtn" id="tHid" aria-expanded="${showHidden}">${showHidden ? t(['লুকানো কাজ বন্ধ করো', 'Hide tasks that do not apply']) : t([`তোমার উত্তরে প্রযোজ্য নয় এমন ${bd(hidden.length)}টা কাজ দেখো`, `Show ${hidden.length} task${hidden.length > 1 ? 's' : ''} that do not apply to your answers`])}</button>
      ${showHidden ? `<ul class="jhidden">${hidden.map(x => `<li>${t(x.title)} <small>${t(['উত্তর বদলালে ফিরতে পারে', 'may return if your answers change'])}</small></li>`).join('')}</ul>` : ''}` : ''}`;
}
function setStatus(id, v, from) {
  const prev = ST[id];
  const cur = PLANcache.tasks.find(x => x.id === id);
  if (cur && cur.status === v && ST[id]) delete ST[id]; else ST[id] = v;
  undo.push({ id, prev }); if (undo.length > 30) undo.shift();
  persist(); renderAll(); toast([`"${cur.title[0]}": ${STAT[v][0]}`, `"${cur.title[1]}": ${STAT[v][1]}`]);
  const f = $(`#jPhase [data-id="${CSS.escape(id)}"] [data-st="${v}"]`) || from; if (f && document.contains(f)) f.focus();
}
$('#jPhase').addEventListener('click', e => {
  const ex = e.target.closest('.jt-exp');
  if (ex) { const b = document.getElementById(ex.getAttribute('aria-controls')), o = ex.getAttribute('aria-expanded') === 'true'; ex.setAttribute('aria-expanded', !o); b.hidden = o; return; }
  const s = e.target.closest('[data-st]'); if (s) { setStatus(s.closest('[data-id]').dataset.id, s.dataset.st, s); return; }
  const c = e.target.closest('[data-cleardate]'); if (c) { delete DATES[c.dataset.cleardate]; persist(); const id = c.dataset.cleardate; renderAll(); openTask(id, true); return; }
  const bk = e.target.closest('[data-bulk]');
  if (bk) { const i = +bk.dataset.bulk; const before = {}; PLANcache.tasks.filter(x => x.phaseIdx === i && !['done', 'na'].includes(x.status)).forEach(x => { before[x.id] = ST[x.id]; ST[x.id] = 'done'; }); undo.push({ bulk: before }); persist(); renderAll(); toast(['খোলা কাজগুলো শেষ চিহ্নিত হয়েছে।', 'Open tasks marked completed.']); $('#phTitle').focus(); return; }
  if (e.target.closest('#tHid')) { showHidden = !showHidden; renderAll(); $('#tHid').focus(); }
});
$('#jPhase').addEventListener('change', e => { const d = e.target.dataset.date; if (!d) return; if (e.target.value) DATES[d] = e.target.value; else delete DATES[d]; persist(); renderAll(); openTask(d, true); $(`#d-${CSS.escape(d)}`)?.focus(); });
function openTask(id, keepScroll) {
  const x = PLANcache.tasks.find(y => y.id === id); if (!x) return;
  if (phaseSel !== x.phaseIdx) { phaseSel = x.phaseIdx; renderAll(); }
  const li = $(`#jPhase [data-id="${CSS.escape(id)}"]`); if (!li) return;
  const b = $('.jt-exp', li); b.setAttribute('aria-expanded', true); document.getElementById(b.getAttribute('aria-controls')).hidden = false;
  if (!keepScroll) { li.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' }); b.focus({ preventScroll: true }); }
}

/* ---------- timeline ---------- */
function renderTl(pl) {
  $('#tlFilter').innerHTML = [['open', ['খোলা কাজ', 'Open tasks']], ['all', ['সব কাজ', 'All tasks']]].map(m => `<button type="button" class="seg" data-tl="${m[0]}" aria-pressed="${tlMode === m[0]}">${t(m[1])}</button>`).join('');
  if (!pl.intake) { $('#tlList').innerHTML = `<div class="empty">${t(['ইনটেক বাছলে মাসভিত্তিক সময়রেখা দেখাবে। আমরা কোনো তারিখ বানাই না।', 'Choose an intake to see a month-by-month timeline. We never make dates up.'])}</div>`; return; }
  const list = pl.tasks.filter(x => x.due && (tlMode === 'all' || !['done', 'na'].includes(x.status))).sort((a, b) => a.due - b.due);
  const by = {};
  for (const x of list) { const k = `${x.due.getFullYear()}-${String(x.due.getMonth() + 1).padStart(2, '0')}`; (by[k] = by[k] || []).push(x); }
  const ik = pl.intakeIso.slice(0, 7);
  if (!by[ik]) by[ik] = [];
  const keys = Object.keys(by).sort();
  $('#tlList').innerHTML = keys.length ? `<ol class="jtl">${keys.map(k => `<li class="${k === ik ? 'intake' : ''}"><h3>${monthLabel(k)}${k === ik ? ` <b class="tg off">${t(['ইনটেক শুরু', 'Intake starts'])}</b>` : ''}</h3><ul>${by[k].map(x => `<li class="s-${x.status}${x.overdue ? ' late' : ''}"><button type="button" class="linkbtn" data-open="${x.id}">${t(x.title)}</button> <span>${fd(x.due)} ${kindTag(x.dueKind)}${x.overdue ? ` <b class="tg late">${t(['সময় পেরিয়ে গেছে', 'Overdue'])}</b>` : ''}${x.status === 'done' ? ` <b class="tg ok">${t(['শেষ', 'Done'])}</b>` : ''}</span></li>`).join('')}</ul></li>`).join('')}</ol>` : `<div class="empty">${t(['খোলা কোনো কাজ নেই।', 'No open tasks.'])}</div>`;
}
$('#tlFilter').addEventListener('click', e => { const b = e.target.closest('[data-tl]'); if (b) { tlMode = b.dataset.tl; renderTl(PLANcache); $(`#tlFilter [data-tl="${tlMode}"]`).focus(); } });

/* ---------- report, save, consultation ---------- */
let resetArmed = false, consultOpen = false;
const Q = { share: { dest: true, intake: true, courses: true, stage: true, open: true }, q: '', consent: false };
function shareLines(pl) {
  const out = [], dest = D.DESTS[prof.dest];
  if (Q.share.dest && dest) out.push(['Destination', dest.name[1]]);
  if (Q.share.intake && prof.intake) out.push(['Target intake', `${MON[+prof.intake.slice(5) - 1][1]} ${prof.intake.slice(0, 4)}`]);
  if (Q.share.courses) { const sl = shortlist(); if (sl.length) out.push(['Selected courses', sl.map(c => `${c.name} (${c.inst})`).join('; ')]); }
  if (Q.share.stage) out.push(['Current phase', pl.current ? `${pl.current.n}. ${pl.current.name[1]}` : 'All phases done']);
  if (Q.share.open) { const o = [...pl.next, ...pl.tasks.filter(x => !['done', 'na'].includes(x.status) && !x.earlier && !pl.next.includes(x)).sort((a, b) => (a.due ? a.due.getTime() : Infinity) - (b.due ? b.due.getTime() : Infinity))].slice(0, 5); if (o.length) out.push(['Open tasks', o.map(x => x.title[1]).join('; ')]); }
  if (Q.q.trim()) out.push(['My questions', Q.q.trim().slice(0, 300)]);
  return out;
}
function renderKeep(pl) {
  const W = $('#keepWrap');
  const lines = built ? shareLines(pl) : [];
  W.innerHTML = `<p class="kick dark">${t(['৫ · রিপোর্ট, সেভ আর কনসালটেশন', '5 · Report, save and consultation'])}</p>
    <h2>${t(['তোমার পরিকল্পনা রাখো, ছাপো বা শেয়ার করো', 'Keep, print or share your plan'])}</h2>
    <div class="jkeep">
      <article class="jc"><small>${t(['রিপোর্ট', 'Report'])}</small><p>${t(['তোমার রোডম্যাপ সুন্দর করে সাজানো একটা পাতায়: অগ্রগতি, শেষ আর বাকি কাজ, সময়রেখা আর সূত্র। প্রিন্ট বা PDF হিসেবে সেভ করো।', 'Your roadmap on one tidy page: progress, done and open tasks, timeline and sources. Print it or save it as a PDF.'])}</p><button type="button" class="btn solid sm" id="kPrint"${built ? '' : ' disabled'}>${t(['প্রিন্ট / PDF সেভ', 'Print / save as PDF'])}</button><p class="tiny" id="kPrintNote"></p></article>
      <article class="jc"><small>${t(['এই ডিভাইসে সেভ', 'Save on this device'])}</small>
        <label class="ck" for="kSave"><input id="kSave" type="checkbox"${saveOn ? ' checked' : ''}><span>${t(['আমার উত্তর আর অগ্রগতি শুধু এই ব্রাউজারে সেভ করো', 'Save my answers and progress in this browser only'])}</span></label>
        <p class="tiny">${t(['শেয়ার করা কম্পিউটারে সেভ কোরো না। সেভ করা তথ্য কোথাও পাঠানো হয় না। নাম বা নম্বর এখানে নেই।', 'Do not save on a shared computer. Saved data is never sent anywhere and holds no names or numbers.'])}</p>
        <div class="row">${saveOn ? `<button type="button" class="btn ghost sm" id="kDel">${t(['সেভ করা তথ্য মুছে ফেলো', 'Delete saved information'])}</button>` : ''}
        ${resetArmed ? `<span class="jreset" role="alert">${t(['সব অবস্থা আর তারিখ মুছে যাবে।', 'All statuses and dates will be cleared.'])} <button type="button" class="btn solid sm" id="kResetYes">${t(['হ্যাঁ, মুছে ফেলো', 'Yes, reset'])}</button> <button type="button" class="btn ghost sm" id="kResetNo">${t(['না', 'Cancel'])}</button></span>` : `<button type="button" class="btn ghost sm" id="kReset"${built ? '' : ' disabled'}>${t(['অগ্রগতি শুরু থেকে', 'Reset progress'])}</button>`}
        <button type="button" class="btn ghost sm" data-edit="1">${t(['দেশ বা ইনটেক বদলাও', 'Edit destination or intake'])}</button></div></article>
      <article class="jc jc-consult${consultOpen ? ' open' : ''}" id="consult"><small>${t(['কনসালটেশন', 'Consultation'])}</small>
        ${!consultOpen ? `<p>${t(['এক-এক কথা বলতে চাইলে বুকিং ফর্মে যাও। তুমি সম্মতি দিলে নিচের মৌলিক তথ্য আগে থেকে বসানো থাকবে, আবার লিখতে হবে না।', 'Want to talk one-to-one? Go to the booking form. With your consent, the basic details below are filled in so you do not type them twice.'])}</p><button type="button" class="btn solid sm" data-consult="1">${t(['কনসালটেশন বুক করো', 'Book a consultation'])}</button>`
        : `<fieldset class="jshare"><legend>${t(['কী কী শেয়ার হবে, তুমি বেছে নাও', 'Choose what to share'])}</legend>
            ${[['dest', ['গন্তব্য', 'Destination']], ['intake', ['ইনটেক', 'Intake']], ['courses', ['সেভ করা কোর্স', 'Saved courses']], ['stage', ['এখনকার ধাপ', 'Current phase']], ['open', ['প্রথম ৫টা খোলা কাজ', 'First 5 open tasks']]].map(o => `<label class="ck"><input type="checkbox" data-share="${o[0]}"${Q.share[o[0]] ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}
          </fieldset>
          <label class="jf" for="kQ">${t(['কোন বিষয়ে সাহায্য চাও? (ঐচ্ছিক)', 'What do you need help with? (optional)'])}<textarea id="kQ" rows="3" maxlength="300">${esc(Q.q)}</textarea><small>${t(['পাসপোর্ট, NID, ব্যাংক বা টাকার পরিমাণ লিখো না।', 'Do not write passport, NID, bank details or amounts.'])}</small></label>
          <div class="jpreview"><b>${t(['ঠিক যা যাবে', 'Exactly what will be passed on'])}</b>${lines.length ? `<dl>${lines.map(l => `<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd></div>`).join('')}</dl>` : `<p class="tiny">${t(['কিছুই না', 'Nothing'])}</p>`}<p class="tiny">${t(['ডকুমেন্টের অবস্থা, টাকার তথ্য বা পুরো রিপোর্ট যায় না। ডকুমেন্ট লাগলে আমাদের টিম কনসালটেশনের পরে আলাদা নিরাপদ মাধ্যমে যোগাযোগ করবে; এই সাইটে কোনো আপলোড নেই।', 'Document statuses, money details and the full report are never passed on. If documents are needed, our team arranges that privately after the consultation; this site has no uploads.'])}</p></div>
          <label class="ck" for="kConsent"><input id="kConsent" type="checkbox"${Q.consent ? ' checked' : ''}><span>${t(['উপরের তথ্য বুকিং ফর্মে বসাতে সম্মতি দিচ্ছি।', 'I agree to fill the booking form with the details above.'])}</span></label>
          <div class="row"><button type="button" class="btn solid sm" id="kGo">${t(['বুকিং ফর্মে যাও', 'Continue to the booking form'])}</button><button type="button" class="btn ghost sm" id="kCancel">${t(['বাতিল', 'Cancel'])}</button></div>
          <p class="tiny" id="kOut" role="status"></p>`}
      </article>
    </div>`;
}
$('#keepWrap').addEventListener('click', e => {
  const id = e.target.closest('button') && e.target.closest('button').id;
  if (id === 'kPrint') { buildReport(PLANcache); try { window.print(); } catch (err) {} $('#kPrintNote').innerHTML = t(['প্রিন্ট উইন্ডো না খুললে ব্রাউজারের Print (Ctrl+P / ⌘P) ব্যবহার করো; শুধু রিপোর্ট প্রিন্ট হবে।', 'If no print window opens, use your browser’s Print (Ctrl+P / ⌘P); only the report prints.']); return; }
  if (id === 'kDel') { store.del(KEY); saveOn = false; $('#goResume').hidden = true; renderAll(); toast(['এই ডিভাইস থেকে সেভ করা তথ্য মুছে ফেলা হয়েছে।', 'Saved information deleted from this device.'], true); $('#kSave').focus(); return; }
  if (id === 'kReset') { resetArmed = true; renderKeep(PLANcache); $('#kResetNo').focus(); return; }
  if (id === 'kResetNo') { resetArmed = false; renderKeep(PLANcache); $('#kReset').focus(); return; }
  if (id === 'kResetYes') { ST = {}; DATES = {}; resetArmed = false; undo.length = 0; persist(); renderAll(); toast(['অগ্রগতি শুরু থেকে করা হয়েছে।', 'Progress has been reset.'], true); $('#kReset').focus(); return; }
  if (id === 'kCancel') { consultOpen = false; renderKeep(PLANcache); return; }
  if (id === 'kGo') {
    if (!Q.consent) { $('#kOut').innerHTML = `<b class="err">${t(['আগে সম্মতির ঘরে টিক দাও।', 'Please tick the consent box first.'])}</b>`; $('#kConsent').focus(); return; }
    const lines = shareLines(PLANcache), dest = D.DESTS[prof.dest];
    const LV = { dip: 'Diploma / VET', ug: 'Bachelor', pg: "Master's", phd: 'PhD' };
    const ok = ss.set('nsa-book-handoff', JSON.stringify({ v: 1, country: Q.share.dest && dest ? dest.name[1] : '', level: LV[prof.level] || '', msg: lines.map(l => `${l[0]}: ${l[1]}`).join('\n') }));
    if (!ok) { $('#kOut').innerHTML = t(['ব্রাউজার তথ্যটা নিতে দেয়নি। বুকিং ফর্মে গিয়ে নিজে লিখে দাও।', 'Your browser blocked the handoff. Please type the details in the booking form.']); }
    location.href = 'consult.html';
  }
});
$('#keepWrap').addEventListener('change', e => {
  if (e.target.id === 'kSave') { saveOn = e.target.checked; if (saveOn) { persist(); toast(['এই ডিভাইসে সেভ হয়েছে।', 'Saved on this device.'], true); } else { store.del(KEY); toast(['সেভ বন্ধ; এই ডিভাইস থেকে মুছে ফেলা হয়েছে।', 'Saving off; removed from this device.'], true); } renderKeep(PLANcache); $('#kSave').focus(); return; }
  if (e.target.dataset.share) { Q.share[e.target.dataset.share] = e.target.checked; const k = e.target.dataset.share; renderKeep(PLANcache); $(`[data-share="${k}"]`).focus(); return; }
  if (e.target.id === 'kConsent') { Q.consent = e.target.checked; if (Q.consent) $('#kOut').innerHTML = ''; }
});
$('#keepWrap').addEventListener('input', e => { if (e.target.id === 'kQ') { Q.q = e.target.value.slice(0, 300); const p = $('.jpreview'); if (p) { const lines = shareLines(PLANcache); p.querySelector('dl') && (p.querySelector('dl').innerHTML = lines.map(l => `<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd></div>`).join('')); } } });
function buildReport(pl) {
  const dest = D.DESTS[prof.dest], done = pl.tasks.filter(x => x.status === 'done'), open = pl.tasks.filter(x => !['done', 'na'].includes(x.status));
  const used = [...new Set(pl.tasks.flatMap(x => x.srcKeys))].map(k => D.SOURCES[k]).filter(Boolean);
  const now = new Date();
  const row = x => `<li>${t(x.title)}${x.due ? ` — ${fd(x.due)} (${t(KIND[x.dueKind])})` : ''}${x.status !== 'todo' && x.status !== 'done' ? ` · ${t(STAT[x.status])}` : ''}</li>`;
  $('#printReport').innerHTML = `<header><p class="rp-brand">Next Stop Abroad</p><h1>${t(['ব্যক্তিগত শিক্ষা-প্রস্তুতির গাইড', 'Personal educational preparation guide'])}</h1>
    <p class="rp-note">${t(['এটা কোনো অফিশিয়াল মূল্যায়ন নয়। তারিখগুলো পরামর্শ, যদি না "অফিশিয়াল" লেখা থাকে। ভর্তি, স্কলারশিপ, ভিসা বা PR-এর নিশ্চয়তা নেই।', 'This is not an official assessment. Dates are suggestions unless marked official. No admission, scholarship, visa or PR outcome is guaranteed.'])}</p>
    <p>${t(['তৈরি', 'Generated'])}: ${fd(now)}</p></header>
    <dl class="rp-sum"><div><dt>${t(['গন্তব্য', 'Destination'])}</dt><dd>${dest ? t(dest.name) : '—'}</dd></div><div><dt>${t(['লক্ষ্য ইনটেক', 'Target intake'])}</dt><dd>${prof.intake ? monthLabel(prof.intake) : '—'}</dd></div><div><dt>${t(['প্রস্তুতি', 'Preparation'])}</dt><dd>${pl.progress.pct == null ? '—' : t([bd(pl.progress.pct) + '%', pl.progress.pct + '%'])} (${t([`${bd(pl.progress.done)}/${bd(pl.progress.total)}`, `${pl.progress.done}/${pl.progress.total}`])})</dd></div><div><dt>${t(['এখনকার ধাপ', 'Current phase'])}</dt><dd>${pl.current ? t(pl.current.name) : '—'}</dd></div></dl>
    <h2>${t(['পরের কাজ', 'Recommended next steps'])}</h2><ol>${pl.next.map(row).join('')}</ol>
    <h2>${t(['বাকি কাজ, ধাপ অনুযায়ী', 'Open tasks by phase'])}</h2>${pl.phases.filter(ph => open.some(x => x.phaseIdx === ph.idx)).map(ph => `<h3>${ph.n}. ${t(ph.name)}</h3><ul>${open.filter(x => x.phaseIdx === ph.idx).map(row).join('')}</ul>`).join('')}
    <h2>${t(['শেষ হওয়া কাজ', 'Completed tasks'])}</h2>${done.length ? `<ul>${done.map(x => `<li>${t(x.title)}</li>`).join('')}</ul>` : `<p>—</p>`}
    <h2>${t(['সূত্র', 'Resources'])}</h2><ul class="rp-src">${used.map(s => `<li>${esc(s.org)} – ${esc(s.name)}: ${esc(s.url)} (${t(['যাচাই', 'checked'])} ${fIso(s.checked)})</li>`).join('')}</ul>
    <h2>${t(['কনসালটেশন', 'Consultation'])}</h2><p>${t(['এক-এক কনসালটেশনের জন্য Next Stop Abroad-এর ওয়েবসাইটের বুকিং ফর্ম ব্যবহার করো, বা WhatsApp: +61 451 869 353।', 'For a one-to-one consultation, use the booking form on the Next Stop Abroad website, or WhatsApp +61 451 869 353.'])}</p>
    <p class="rp-note">${t(['Next Stop Abroad শিক্ষা পরামর্শ দেয়; ব্যক্তিগত অভিবাসন প্রশ্নে যথাযথভাবে অনুমোদিত পেশাদারের পরামর্শ নাও।', 'Next Stop Abroad gives education guidance; for individual immigration questions, speak to an appropriately authorised professional.'])}</p>`;
}
addEventListener('beforeprint', () => { if (built && PLANcache) buildReport(PLANcache); });

/* ---------- shared clicks, handoffs, toast ---------- */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); go('#road'); openTask(o.dataset.open); return; }
  const ed = e.target.closest('[data-edit]'); if (ed) { go('#setup'); setTimeout(() => $('#sDest input:checked, #sDest input')?.focus({ preventScroll: true }), RM.matches ? 0 : 450); return; }
  const c = e.target.closest('[data-consult]'); if (c) { consultOpen = true; renderKeep(PLANcache); go('#consult'); setTimeout(() => $('#consult [data-share]')?.focus({ preventScroll: true }), RM.matches ? 0 : 450); return; }
  const sd = e.target.closest('[data-seed]');
  if (sd) ss.set('nsa-rh-seed', JSON.stringify({ v: 1, dest: prof.dest, level: prof.level, eng: prof.eng, intake: prof.intake }));
});
let toastT;
function toast(msg, plain) {
  const el = $('#toast');
  el.innerHTML = `<span>${t(msg)}</span>${!plain && undo.length ? `<button type="button" id="undoBtn">${t(['ফিরিয়ে নাও', 'Undo'])}</button>` : ''}`;
  el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 6000);
}
$('#toast').addEventListener('click', e => {
  if (!e.target.closest('#undoBtn')) return;
  const u = undo.pop(); if (!u) return;
  if (u.bulk) { for (const [k, v] of Object.entries(u.bulk)) { if (v) ST[k] = v; else delete ST[k]; } }
  else if (u.prev) ST[u.id] = u.prev; else delete ST[u.id];
  persist(); renderAll(); toast(['আগের অবস্থায় ফেরানো হয়েছে।', 'Change undone.'], true);
});

/* ---------- render ---------- */
function renderAll() {
  const pl = PLAN(); PLANcache = pl;
  renderRoute(built ? pl : null); renderDash(pl); renderMiles(pl); renderPhase(pl); renderTl(pl); renderKeep(pl);
  $('#savedNote').innerHTML = saveOn ? t(['এই ডিভাইসে সেভ হচ্ছে', 'Saving on this device']) : '';
}
renderSetup(); renderAll();
}
