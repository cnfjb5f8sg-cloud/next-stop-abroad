{
// Readiness Hub page. All rules live in readiness-rules.js (window.NSR); this file only renders.
// Privacy: answers live in memory. Nothing is written to the address bar, sent anywhere or logged.
// Device saving happens only after an explicit opt-in and expires after 30 days.
const R = window.NSR, FIN = window.NSC || { courses: [] };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)'), MOB = matchMedia('(max-width: 760px)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const L = () => root.dataset.l === 'en' ? 1 : 0;
const BN = '০১২৩৪৫৬৭৮৯', bd = s => String(s).replace(/\d/g, d => BN[d]);
const N = n => t([bd(n), String(n)]);
const go = id => $(id).scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' });
const MON = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
const fmtDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); return d ? t([`${bd(d)} ${MON[m - 1][0]} ${bd(y)}`, `${d} ${MON[m - 1][1]} ${y}`]) : t([`${MON[m - 1][0]} ${bd(y)}`, `${MON[m - 1][1]} ${y}`]); };
const SAVE_KEY = 'nsa-rh', DAYS = 30;

/* ---------- state ---------- */
let A = R.blankAnswers(), ST = {}, personal = false, step = 0, cat = 'personal', showHidden = false, saveOn = false;
const undo = [];
const T = () => R.buildTasks(A);

/* ---------- language and nav ---------- */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'bn');
$('#lang').addEventListener('click', () => { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); renderStep(); renderAll(); renderBookForm(); });
const links = $('#links'), burger = $('#burger');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---------- device saving (opt-in) ---------- */
function persist() {
  if (!saveOn) return;
  const now = new Date(), exp = new Date(now.getTime() + DAYS * 864e5);
  store.set(SAVE_KEY, JSON.stringify({ v: 1, saved: now.toISOString(), exp: exp.toISOString(), a: A, st: ST, personal }));
}
(() => {
  const raw = store.get(SAVE_KEY); if (!raw) return;
  try {
    const d = JSON.parse(raw);
    if (!d || d.v !== 1 || new Date(d.exp) < new Date()) { store.del(SAVE_KEY); return; }
    A = Object.assign(R.blankAnswers(), d.a); A.req = Object.assign(R.blankAnswers().req, d.a.req); A.src = Object.assign(R.blankAnswers().src, d.a.src); A.links = Object.assign(R.blankAnswers().links, d.a.links);
    ST = d.st || {}; personal = !!d.personal; saveOn = true;
    $('#savedNote').innerHTML = t([`এই ডিভাইসে ${bd(new Date(d.saved).toLocaleDateString('en-GB'))}-এ সেভ করা উত্তর খোলা হয়েছে।`, `Opened answers saved on this device on ${new Date(d.saved).toLocaleDateString('en-GB')}.`]);
  } catch (e) { store.del(SAVE_KEY); }
})();

/* ---------- prefill from the Journey Planner (non-sensitive goal answers only; read once, then removed) ---------- */
(() => {
  let d = null;
  try { d = JSON.parse(sessionStorage.getItem('nsa-rh-seed') || 'null'); sessionStorage.removeItem('nsa-rh-seed'); } catch (e) { d = null; }
  if (!d || d.v !== 1 || saveOn) return;
  if (['au', 'nz', 'uk', 'ca'].includes(d.dest)) A.dest = d.dest;
  if (['dip', 'ug', 'pg', 'phd', 'unsure'].includes(d.level)) A.level = d.level;
  if (['not', 'preparing', 'booked', 'have', 'exempt'].includes(d.eng)) A.eng = d.eng;
  if (/^\d{4}-\d{2}$/.test(d.intake || '')) A.intake = d.intake;
  $('#savedNote').innerHTML = t(['তোমার Journey Planner থেকে দেশ, লেভেল, ইংরেজি আর ইনটেক বসানো হয়েছে; বদলাতে পারো।', 'Country, level, English and intake were filled in from your Journey Planner; you can change them.']);
})();

/* ---------- questionnaire ---------- */
const STEPS = [
  { k: 'goal', n: ['লক্ষ্য', 'Goal'], h: ['কোথায়, কী পড়তে চাও?', 'Where and what do you want to study?'] },
  { k: 'acad', n: ['পড়াশোনা', 'Academic history'], h: ['তোমার পড়াশোনার ইতিহাস', 'Your academic history'] },
  { k: 'eng', n: ['ইংরেজি', 'English'], h: ['ইংরেজির প্রস্তুতি', 'Your English preparation'] },
  { k: 'fund', n: ['খরচ', 'Funding'], h: ['খরচ কে দেবেন?', 'Who will pay?'] },
  { k: 'docs', n: ['ডকুমেন্ট', 'Documents'], h: ['তোমার ডকুমেন্ট তালিকা', 'Your document list'] },
  { k: 'time', n: ['সময়', 'Timing'], h: ['কবে যেতে চাও?', 'When do you want to start?'] }
];
const get = path => path.split('.').reduce((o, k) => o == null ? o : o[k], A);
const set = (path, v) => { const ks = path.split('.'), last = ks.pop(); const o = ks.reduce((o, k) => o[k], A); o[last] = v; };
const radios = (path, opts, legend, cls = '') => `<fieldset class="qf ${cls}"><legend>${t(legend)}</legend><div class="chips">${opts.map(o => `<label class="chipr"><input type="radio" name="${path}" data-f="${path}" value="${o[0]}"${String(get(path)) === o[0] ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}</div></fieldset>`;
const checks = (opts, legend) => `<fieldset class="qf"><legend>${t(legend)}</legend><div class="chips">${opts.map(o => `<label class="chipr"><input type="checkbox" data-f="${o[0]}"${get(o[0]) ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}</div></fieldset>`;
const select = (path, opts, label, id) => `<label class="qf" for="${id}">${t(label)}<select id="${id}" data-f="${path}">${opts.map(o => `<option value="${o[0]}"${get(path) === o[0] ? ' selected' : ''}>${esc(o[1][L()])}</option>`).join('')}</select></label>`;
const text = (path, label, id, ph, hint) => `<label class="qf" for="${id}">${t(label)}<input id="${id}" data-f="${path}" value="${esc(get(path) || '')}" autocomplete="off" maxlength="80" placeholder="${esc(ph)}">${hint ? `<small>${t(hint)}</small>` : ''}</label>`;
const QS = [['done', ['শেষ করেছি', 'Completed']], ['ongoing', ['চলছে / ফলের অপেক্ষায়', 'Ongoing / results pending']], ['no', ['পড়িনি', 'Not pursued']]];
const SYS = { bd: [['SSC বা দাখিল', 'SSC or Dakhil'], ['HSC বা আলিম', 'HSC or Alim']], ol: [['O Level', 'O Level'], ['A Level', 'A Level']], other: [['মাধ্যমিক বা সমমান', 'Secondary or equivalent'], ['উচ্চ মাধ্যমিক বা সমমান', 'Higher secondary or equivalent']] };
const PERS = ['যে উত্তরগুলো দেবে, সেগুলো শুধু এই পেজে থাকে। নাম, নম্বর বা অ্যাকাউন্টের তথ্য চাওয়া হয় না।', 'Your answers stay on this page. No names, numbers or account details are asked for.'];

function stepBody(k) {
  if (k === 'goal') {
    const saved = (() => { try { return JSON.parse(store.get('nsa-crs-saved') || '[]'); } catch (e) { return []; } })().map(id => FIN.courses.find(c => c.id === id)).filter(Boolean);
    return `${saved.length ? `<div class="qfind"><p>${t(['Course Finder-এ সেভ করা কোর্স থেকে দেশ, লেভেল আর প্রতিষ্ঠান বসাতে পারো (পরে বদলানো যাবে):', 'You can fill the country, level and institution from a course saved in the Course Finder (you can still edit them):'])}</p><div class="chips">${saved.map(c => `<button type="button" class="chip2" data-fill="${c.id}">${esc(c.name)} · ${esc(c.short)}</button>`).join('')}</div></div>` : ''}
      ${radios('dest', [['au', ['অস্ট্রেলিয়া', 'Australia']], ['nz', ['নিউজিল্যান্ড', 'New Zealand']], ['uk', ['যুক্তরাজ্য', 'United Kingdom']], ['ca', ['কানাডা', 'Canada']], ['undecided', ['এখনো ঠিক করিনি', 'Not decided yet']]], ['কোন দেশে পড়তে চাও?', 'Which country?'])}
      <div class="qgrid">${select('level', [['', ['বাছাই করো', 'Choose']], ['dip', ['ডিপ্লোমা', 'Diploma']], ['ug', ['ব্যাচেলর', 'Bachelor’s']], ['pg', ['মাস্টার্স', 'Master’s']], ['phd', ['পিএইচডি', 'PhD']], ['unsure', ['নিশ্চিত নই', 'Not sure']]], ['কোন লেভেলে?', 'Study level'], 'qLevel')}
      ${text('subject', ['বিষয় (ঐচ্ছিক)', 'Subject (optional)'], 'qSubj', 'Data science, Nursing…')}
      ${text('inst', ['প্রতিষ্ঠান বা কোর্স (ঐচ্ছিক)', 'Institution or course (optional)'], 'qInst', 'UOW, Coventry…')}</div>
      ${radios('stage', [['exploring', ['খোঁজ নিচ্ছি', 'Exploring']], ['preparing', ['আবেদনের প্রস্তুতি নিচ্ছি', 'Preparing an application']], ['offer', ['অফার পেয়েছি', 'Holding an offer']]], ['এখন কোন পর্যায়ে?', 'Where are you now?'])}
      ${checks([['req.sop', ['SOP / পার্সোনাল স্টেটমেন্ট', 'SOP / personal statement']], ['req.ref', ['রেফারেন্স লেটার', 'Reference letters']], ['req.emp', ['কাজের চিঠি', 'Employment letter']], ['req.letter', ['স্পনসরশিপ লেটার', 'Sponsorship letter']], ['req.none', ['এগুলোর কোনোটাই চায়নি', 'None of these']], ['req.unknown', ['এখনো জানি না', 'Not known yet']]], ['প্রতিষ্ঠান কি এগুলোর কোনোটা চেয়েছে?', 'Has the provider asked for any of these?'])}`;
  }
  if (k === 'acad') {
    const s = SYS[A.system] || SYS.other;
    return `${radios('system', [['bd', ['বাংলাদেশি বোর্ড (SSC/HSC, দাখিল/আলিম)', 'Bangladeshi boards (SSC/HSC, Dakhil/Alim)']], ['ol', ['ইংলিশ মিডিয়াম (O/A Level)', 'English medium (O/A Level)']], ['other', ['অন্য বা বিদেশি পদ্ধতি', 'Other or overseas system']]], ['কোন শিক্ষাব্যবস্থায় পড়েছ?', 'Which education system?'])}
      <div class="qgrid">${select('school1', [['', ['বাছাই করো', 'Choose']], ...QS], s[0], 'qS1')}${select('school2', [['', ['বাছাই করো', 'Choose']], ...QS], s[1], 'qS2')}
      ${select('ug', [['', ['বাছাই করো', 'Choose']], ...QS], ['ব্যাচেলর ডিগ্রি', 'Bachelor’s degree'], 'qUg')}${select('pg', [['', ['বাছাই করো', 'Choose']], ...QS], ['মাস্টার্স ডিগ্রি', 'Master’s degree'], 'qPg')}
      ${select('result', [['', ['বলতে চাই না', 'Prefer not to say']], ['top', ['খুব ভালো (যেমন GPA ৪.৫+ / CGPA ৩.৫+)', 'Strong (e.g. GPA 4.5+ / CGPA 3.5+)']], ['mid', ['মাঝারি', 'Average']], ['low', ['তুলনামূলক কম', 'Lower']]], ['ফলের আনুমানিক রেঞ্জ (ঐচ্ছিক)', 'Approximate result range (optional)'], 'qRes')}</div>
      <p class="qhint">${t(['ফলের রেঞ্জ শুধু কনসালটেশনের প্রস্তুতির জন্য; চেকলিস্ট বা শতাংশ এতে বদলায় না।', 'The result range is only for consultation context; it does not change the checklist or the percentage.'])}</p>
      ${radios('gap', [['no', ['না', 'No']], ['yes', ['হ্যাঁ', 'Yes']], ['unsure', ['নিশ্চিত নই', 'Not sure']]], ['শেষ পড়াশোনার পর কি বিরতি (গ্যাপ) আছে?', 'Is there a gap since your last study?'])}
      ${radios('work', [['no', ['না', 'No']], ['yes', ['হ্যাঁ', 'Yes']], ['unsure', ['নিশ্চিত নই', 'Not sure']]], ['কোর্সের সাথে প্রাসঙ্গিক কাজের অভিজ্ঞতা আছে?', 'Do you have work experience relevant to the course?'])}`;
  }
  if (k === 'eng') {
    return `${radios('eng', [['not', ['শুরু করিনি', 'Not started']], ['preparing', ['প্রস্তুতি নিচ্ছি', 'Preparing']], ['booked', ['টেস্ট বুক করেছি', 'Test booked']], ['awaiting', ['ফলের অপেক্ষায়', 'Awaiting result']], ['have', ['ফল হাতে আছে', 'Result available']], ['exempt', ['ছাড় পাব বলে মনে করি', 'Exemption to confirm']]], ['ইংরেজি টেস্টের অবস্থা', 'English test status'])}
      ${A.eng && A.eng !== 'not' ? `<div class="qgrid">${select('engTest', [['', ['বাছাই করো', 'Choose']], ['ielts', ['IELTS', 'IELTS']], ['pte', ['PTE', 'PTE']], ['toefl', ['TOEFL', 'TOEFL']], ['other', ['অন্য টেস্ট', 'Other test']]], ['কোন টেস্ট?', 'Which test?'], 'qTest')}
      ${A.eng === 'have' ? text('engScore', ['স্কোর (ঐচ্ছিক)', 'Score (optional)'], 'qScore', '6.5', ['শুধু কনসালটেশনের জন্য; এখান থেকে কোথাও যায় না।', 'For your own reference; it is not sent anywhere.']) : ''}</div>` : ''}
      ${A.eng === 'exempt' ? `<p class="qhint">${t(['ছাড় শুধু প্রতিষ্ঠান নিশ্চিত করলে তবেই। আমরা ধরে নিই না।', 'An exemption only counts once the institution confirms it. We do not assume it.'])}</p>` : ''}`;
  }
  if (k === 'fund') {
    const sp = A.src.sponsor, n = Math.min(2, Math.max(1, +A.sponsorCount || 1));
    const INC = [['', ['বাছাই করো', 'Choose']], ['salaried', ['চাকরি', 'Salaried']], ['business', ['ব্যবসা', 'Business']], ['both', ['চাকরি ও ব্যবসা দুটোই', 'Both']], ['other', ['অন্য', 'Other']], ['unsure', ['নিশ্চিত নই', 'Not sure']]];
    const FD = [['', ['বাছাই করো', 'Choose']], ['yes', ['হ্যাঁ', 'Yes']], ['no', ['না', 'No']], ['unsure', ['নিশ্চিত নই', 'Not sure']]];
    return `<p class="qhint">${t(PERS)}</p>
      <div class="qgrid">${select('budgetCur', [['BDT', ['টাকা (BDT)', 'Taka (BDT)']], ['AUD', ['AUD', 'AUD']], ['NZD', ['NZD', 'NZD']], ['GBP', ['GBP', 'GBP']], ['CAD', ['CAD', 'CAD']]], ['বাজেটের মুদ্রা (ঐচ্ছিক)', 'Budget currency (optional)'], 'qCur')}
      ${select('budget', [['', ['বলতে চাই না', 'Prefer not to say']], ['low', ['কম', 'Lower']], ['mid', ['মাঝারি', 'Medium']], ['high', ['বেশি', 'Higher']], ['unsure', ['এখনো জানি না', 'Not sure yet']]], ['মোট বাজেটের রেঞ্জ (ঐচ্ছিক)', 'Overall budget range (optional)'], 'qBud')}</div>
      ${checks([['src.self', ['নিজের টাকা', 'Myself']], ['src.sponsor', ['পরিবার বা ব্যক্তিগত স্পনসর', 'Family or private sponsor']], ['src.scholarship', ['স্কলারশিপ', 'Scholarship']], ['src.loan', ['শিক্ষাঋণ', 'Education loan']], ['src.undecided', ['এখনো ঠিক হয়নি', 'Not decided yet']]], ['খরচ কোথা থেকে আসবে? (একাধিক বাছতে পারো)', 'Where will the money come from? (choose all that apply)'])}
      ${A.src.self ? `<div class="qparty"><h4>${t(['তুমি', 'You'])}</h4><div class="qgrid">${select('selfIncome', [['', ['বাছাই করো', 'Choose']], ['none', ['নিয়মিত আয় নেই', 'No regular income']], ...INC.slice(1)], ['তোমার আয়ের ধরন', 'Your income type'], 'qSI')}${select('selfFd', FD, ['ফিক্সড ডিপোজিট (FD) ব্যবহার করবে?', 'Will you use a fixed deposit?'], 'qSF')}</div></div>` : ''}
      ${sp ? `${radios('sponsorCount', [['1', ['একজন', 'One']], ['2', ['দুজন', 'Two']]].map(o => o), ['কতজন স্পনসর?', 'How many sponsors?'])}
        ${Array.from({ length: n }, (_, i) => `<div class="qparty"><h4>${t(R.PARTY['s' + (i + 1)])}</h4><div class="qgrid">
          ${select(`sponsors.${i}.rel`, [['', ['বাছাই করো', 'Choose']], ['parent', ['বাবা বা মা', 'Parent']], ['sibling', ['ভাই বা বোন', 'Sibling']], ['relative', ['অন্য আত্মীয়', 'Other relative']], ['other', ['অন্য কেউ', 'Someone else']]], ['তোমার সাথে সম্পর্ক', 'Relationship to you'], 'qR' + i)}
          ${select(`sponsors.${i}.income`, INC, ['আয়ের ধরন', 'Income type'], 'qI' + i)}
          ${select(`sponsors.${i}.fd`, FD, ['FD ব্যবহার করবেন?', 'Fixed deposit used?'], 'qF' + i)}</div></div>`).join('')}` : ''}`;
  }
  if (k === 'docs') {
    if (!hasAnswers()) return `<p class="qhint">${t(['আগের ধাপগুলোর উত্তর দিলে এখানে তোমার নিজের তালিকা আসবে। চাইলে উত্তর ছাড়াই পুরো লাইব্রেরি দেখতে পারো।', 'Answer the earlier steps to see your own list here. You can also browse the full library without answering.'])}</p>`;
    const { tasks } = T(), now = tasks.filter(x => x.due === 'now' && !x.dupOf);
    return `<p class="qhint">${t([`তোমার উত্তর অনুযায়ী এখন ${bd(now.length)}টা কাজ প্রযোজ্য। প্রতিটার পাশে অবস্থা বাছো; কিছু আপলোড করতে হবে না।`, `${now.length} tasks apply now based on your answers. Choose a status for each; nothing is uploaded.`])}</p>
      <ul class="rlist" data-in="q">${now.map(x => row(x, 'q')).join('')}</ul>`;
  }
  // timing
  const months = []; const d0 = new Date(); for (let i = 1; i <= 24; i++) { const d = new Date(d0.getFullYear(), d0.getMonth() + i, 1); months.push([`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, [`${MON[d.getMonth()][0]} ${bd(d.getFullYear())}`, `${MON[d.getMonth()][1]} ${d.getFullYear()}`]]); }
  return `<div class="qgrid">${select('intake', [['', ['নিশ্চিত নই', 'Not sure']], ...months], ['লক্ষ্য ইনটেক', 'Target intake'], 'qIn')}
    <label class="qf" for="qDl">${t(['জানা শেষ তারিখ (ঐচ্ছিক)', 'Known deadline (optional)'])}<input id="qDl" type="date" data-f="deadline" value="${esc(A.deadline)}"><small>${t(['তোমার দেওয়া তারিখ; আমরা যাচাই করিনি। প্রতিষ্ঠানের তারিখ ইনটেক প্ল্যানারে দেখো।', 'Entered by you and not verified by us. Check institution dates in the Intake Planner.'])}</small></label></div>
    ${radios('urgency', [['asap', ['যত দ্রুত সম্ভব', 'As soon as possible']], ['months', ['কয়েক মাসের মধ্যে', 'Within a few months']], ['exploring', ['শুধু খোঁজ নিচ্ছি', 'Just exploring']]], ['কতটা তাড়া?', 'How soon?'])}`;
}
const hasAnswers = () => { const b = R.blankAnswers(); return JSON.stringify(Object.assign({}, A, { budgetCur: b.budgetCur, sponsorCount: b.sponsorCount })) !== JSON.stringify(Object.assign({}, b)); };

function renderSteps() {
  $('#qSteps').innerHTML = STEPS.map((s, i) => `<li><button type="button" class="qstep${i === step ? ' on' : ''}" data-step="${i}"${i === step ? ' aria-current="step"' : ''}><i>${'ABCDEF'[i]}</i>${t(s.n)}</button></li>`).join('');
}
function renderStep(focusId) {
  const s = STEPS[step];
  renderSteps();
  $('#qCount').innerHTML = t([`ধাপ ${bd(step + 1)} / ${bd(6)}`, `Step ${step + 1} of 6`]);
  $('#qTitle').innerHTML = t(s.h);
  $('#qBody').innerHTML = stepBody(s.k);
  $('#qBack').disabled = step === 0;
  $('#qNext').innerHTML = step === 5 ? t(['আমার ফলাফল দেখো', 'See my results']) : t(['পরের ধাপ', 'Continue']);
  if (focusId) { const f = document.getElementById(focusId) || $(`[data-f="${focusId}"]`, $('#qBody')); if (f) f.focus(); }
}
const COND = /^(src\.|sponsorCount|eng$|system$)/;
$('#qBody').addEventListener('change', e => {
  const f = e.target.dataset.f; if (!f) return;
  let v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  if (f === 'sponsorCount') v = +v;
  set(f, v);
  if (f === 'req.none' && v) Object.assign(A.req, { sop: false, ref: false, emp: false, letter: false, unknown: false });
  if (/^req\.(sop|ref|emp|letter|unknown)$/.test(f) && v) A.req.none = false;
  if (f === 'src.undecided' && v) Object.assign(A.src, { self: false, sponsor: false, scholarship: false, loan: false });
  if (/^src\.(self|sponsor|scholarship|loan)$/.test(f) && v) A.src.undecided = false;
  changed();
  if (COND.test(f) || /^req\./.test(f)) renderStep(e.target.id || (e.target.type === 'radio' ? null : f));
  if (e.target.type === 'radio' || e.target.type === 'checkbox') { const same = $(`[data-f="${f}"]${e.target.type === 'radio' ? `[value="${CSS.escape(e.target.value)}"]` : ''}`, $('#qBody')); if (same && document.activeElement !== same) same.focus(); }
});
$('#qBody').addEventListener('input', e => { const f = e.target.dataset.f; if (f && e.target.tagName === 'INPUT' && /text|search|^$/.test(e.target.type)) { set(f, e.target.value.slice(0, 80)); changed(); } });
$('#qBody').addEventListener('click', e => {
  const b = e.target.closest('[data-fill]'); if (!b) return;
  const c = FIN.courses.find(x => x.id === b.dataset.fill); if (!c) return;
  A.dest = c.c; A.level = c.lvl === 'dip' ? 'dip' : c.lvl; A.inst = `${c.short} · ${c.name}`; changed(); renderStep('qInst');
});
$('#qSteps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) { step = +b.dataset.step; renderStep(); $('#qTitle').focus(); } });
$('#qBack').addEventListener('click', () => { if (step > 0) { step--; renderStep(); $('#qTitle').focus(); } });
$('#qSkip').addEventListener('click', () => advance());
$('#qForm').addEventListener('submit', e => { e.preventDefault(); advance(); });
function advance() {
  if (step < 5) { step++; renderStep(); $('#qTitle').focus(); renderBar(); return; }
  personal = true; changed(); go('#results'); setTimeout(() => { const h = $('#resTitle'); if (h) h.focus({ preventScroll: true }); }, RM.matches ? 0 : 450);
}
$('#goCheck').addEventListener('click', e => { e.preventDefault(); go('#check'); setTimeout(() => $('#qTitle').focus({ preventScroll: true }), RM.matches ? 0 : 450); });

/* ---------- checklist rows ---------- */
const ICON = { personal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="9" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14 10h4M14 13.5h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  academic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 9 12 4.5 21.5 9 12 13.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M6.5 11v4.5c1.4 1.4 3.3 2 5.5 2s4.1-.6 5.5-2V11M21.5 9v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  financial: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="10" cy="7" rx="6" ry="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 7v4.5c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6V7M4 11.5V16c0 1.4 2.7 2.6 6 2.6 1 0 1.9-.1 2.7-.3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="16.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>' };
const STAT = [['available', ['আছে', 'Available']], ['progress', ['চলছে', 'In progress']], ['missing', ['নেই', 'Not available']], ['na', ['প্রযোজ্য নয়', 'Not applicable']]];
const partyName = x => x.party && x.party !== 'student' ? ` <small class="rparty">${t(R.PARTY[x.party])}</small>` : (x.party === 'student' && ['F06', 'F07', 'F08', 'F09', 'F10', 'F11'].includes(x.id) ? ` <small class="rparty">${t(R.PARTY.student)}</small>` : '');
function srcLine(c) {
  const s = R.sourceFor(A.dest, c);
  if (!s) return t(['দেশ বাছাই করলে সরকারি পেজের লিংক দেখাবে। কোর্সের নির্দিষ্ট শর্ত প্রতিষ্ঠানের পেজে দেখো।', 'Choose a country to see an official link. Check course-specific rules on the institution’s page.']);
  return `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a> <small>${t(['লিংক যাচাই', 'Link checked'])} ${fmtDate(s.checked)} · ${t(['আবার দেখার তারিখ', 'Review by'])} ${fmtDate(s.review)}</small><br><small>${t(['এই চেকলিস্টের কাজটা সাধারণ নির্দেশনা; নির্দিষ্ট শর্ত নিশ্চিত হওয়া বাকি।', 'This checklist item is general guidance; the exact requirement is still to be confirmed.'])}</small> ${t(['কোর্সের নিজস্ব শর্ত প্রতিষ্ঠানের পেজে দেখো।', 'Course-specific rules are on the institution’s page.'])}`;
}
function row(x, where) {
  const c = R.BY_ID[x.id], id = `${where}-${x.key.replace(':', '-')}`, st = ST[x.key];
  const lab = x.dupOf ? `<span class="rlab linked">${t(['অন্য ডকুমেন্টে কভার', 'Covered by another document'])}</span>` : `<span class="rlab ${x.label}">${t(R.LABELS[x.label])}</span>`;
  const statuses = x.due === 'now' && !x.dupOf ? `<div class="rstat" role="group" aria-label="${esc((L() ? 'Status: ' : 'অবস্থা: ') + c.name[L()])}">${STAT.map(s => `<button type="button" class="rs ${s[0]}" data-st="${s[0]}" data-k="${x.key}" aria-pressed="${st === s[0]}">${t(s[1])}</button>`).join('')}</div>`
    : x.dupOf ? `<p class="rnote">${t([`${x.dupOf}-এর সাথে একবারই গোনা হচ্ছে।`, `Counted once, together with ${x.dupOf}.`])}</p>`
    : x.due === 'later' ? `<p class="rnote">${x.progress ? `<span class="rprog">${t(['প্রস্তুতি চলছে', 'In preparation'])}</span> ` : ''}${t(['পরের ধাপের কাজ; এখনকার শতাংশে গোনা হয় না।', 'A later-stage task; not counted in today’s percentage.'])}</p>`
    : `<p class="rnote">${t(['প্রযোজ্য কিনা আগে নিশ্চিত করতে হবে; শতাংশে গোনা হয় না।', 'Confirm whether it applies first; not counted in the percentage.'])}</p>`;
  let link = '';
  if (x.id === 'P03' && x.due === 'now' && T().tasks.some(y => y.parentLink)) link = `<label class="ck rlink"><input type="checkbox" data-link="p03f12"${A.links.p03f12 ? ' checked' : ''}><span>${t(['প্রতিষ্ঠান বা ভিসার নির্দেশনায় নিশ্চিত হয়েছি যে জন্মসনদই সম্পর্কের প্রমাণ (F12) হিসেবে চলবে', 'The institution or visa instructions confirm the birth certificate also works as relationship proof (F12)'])}</span></label>`;
  if (x.id === 'A10' && x.coverLink) link = `<label class="ck rlink"><input type="checkbox" data-link="a11a10"${A.links.a11a10 ? ' checked' : ''}><span>${t(['নিশ্চিত হয়েছি যে কাজের চিঠি (A11) দিয়েই গ্যাপ ব্যাখ্যা চলবে', 'It is confirmed that the employment letter (A11) also explains the gap'])}</span></label>`;
  return `<li class="rrow s-${st || 'none'}${x.due !== 'now' || x.dupOf ? ' muted' : ''}" data-key="${x.key}">
    <button type="button" class="rexp" aria-expanded="false" aria-controls="${id}"><span class="rid">${c.id}</span><span class="rname">${t(c.name)}${partyName(x)}${c.add ? ` <small class="radd">${t(['অতিরিক্ত', 'Additional'])}</small>` : ''}</span>${lab}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    ${statuses}
    <div class="rbody" id="${id}" hidden>
      <dl>
        <div><dt>${t(['এটা কী, কেন কাজে লাগে', 'What it is and why it may help'])}</dt><dd>${t(c.what)}</dd></div>
        <div><dt>${t(['তুমি কেন দেখছ', 'Why you are seeing it'])}</dt><dd>${x.why ? t(x.why) : t(['লাইব্রেরির সাধারণ তালিকা।', 'Part of the general library.'])}</dd></div>
        <div><dt>${t(['কখন আর কী করবে', 'When, and one next step'])}</dt><dd>${t(R.LABELS[x.label] || R.LABELS[c.label])}: ${t(c.act)}</dd></div>
        <div><dt>${t(['কোথায় নিশ্চিত করবে', 'Where to confirm'])}</dt><dd>${srcLine(c)}</dd></div>
        <div><dt>${t(['অন্য কাগজে কি চলবে?', 'Could another document cover it?'])}</dt><dd>${t(c.cover)}</dd></div>
      </dl>
      ${c.note ? `<p class="rpriv">${t(c.note)}</p>` : ''}${link}
    </div></li>`;
}
function libRow(c) {
  // each card shows its own short description; the general hint is shown once above the list
  return row({ key: 'lib-' + c.id, id: c.id, label: c.label, due: 'lib', why: null }, 'l').replace(/<p class="rnote">.*?<\/p>/, `<p class="rnote">${t(c.what)}</p>`);
}

function onListClick(e) {
  const ex = e.target.closest('.rexp');
  if (ex) { const b = document.getElementById(ex.getAttribute('aria-controls')), o = ex.getAttribute('aria-expanded') === 'true'; ex.setAttribute('aria-expanded', !o); b.hidden = o; return; }
  const sb = e.target.closest('[data-st]');
  if (sb) {
    const k = sb.dataset.k, v = sb.dataset.st, prev = ST[k];
    if (prev === v) delete ST[k]; else ST[k] = v;
    undo.push({ k, prev }); if (undo.length > 20) undo.shift();
    const c = R.BY_ID[k.split(':')[0]];
    toast(ST[k] ? [`${c.id}: "${STAT.find(s => s[0] === v)[1][0]}" চিহ্নিত`, `${c.id} marked "${STAT.find(s => s[0] === v)[1][1]}"`] : [`${c.id}: চিহ্ন সরানো হয়েছে`, `${c.id} cleared`]);
    changed({ focusKey: k, focusSt: v, ctx: e.currentTarget.id });
  }
}
function onListChange(e) { const l = e.target.dataset.link; if (l) { A.links[l] = e.target.checked; changed({ reopen: e.target.closest('[data-key]').dataset.key }); } }
for (const el of [$('#qBody'), $('#rPanel'), $('#resWrap')]) { el.addEventListener('click', onListClick); el.addEventListener('change', onListChange); }

/* undo toast */
let toastT;
function toast(msg) {
  const el = $('#toast');
  el.innerHTML = `<span>${t(msg)}</span><button type="button" id="undoBtn">${t(['ফিরিয়ে নাও', 'Undo'])}</button>`;
  el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 6000);
}
$('#toast').addEventListener('click', e => {
  if (!e.target.closest('#undoBtn')) return;
  const u = undo.pop(); if (!u) return;
  if (u.prev) ST[u.k] = u.prev; else delete ST[u.k];
  changed({ focusKey: u.k, ctx: STEPS[step].k === 'docs' && $(`[data-key="${CSS.escape(u.k)}"]`, $('#qBody')) ? 'qBody' : 'rPanel' }); toastPlain(['আগের অবস্থায় ফেরানো হয়েছে।', 'Change undone.']);
});

/* ---------- category cards, list and summary ---------- */
function catCounts(tasks, c) {
  const L2 = tasks.filter(x => x.cat === c), now = L2.filter(x => x.due === 'now' && !x.dupOf);
  return { now: now.length, ready: now.filter(x => ST[x.key] === 'available').length, later: L2.filter(x => x.due === 'later').length, confirm: L2.filter(x => x.due === 'confirm').length, lib: R.CATALOGUE.filter(x => x.cat === c).length };
}
function renderCards() {
  const { tasks } = T();
  $('#libTitle').innerHTML = personal ? t(['তোমার ডকুমেন্ট চেকলিস্ট', 'Your document checklist']) : t(['ডকুমেন্টের পুরো লাইব্রেরি', 'The full document library']);
  $('#libSub').innerHTML = personal ? t(['তোমার উত্তর অনুযায়ী সাজানো। উত্তর বদলালে তালিকা সাথে সাথে বদলায়।', 'Arranged from your answers. Change an answer and the list updates straight away.']) + ` <button type="button" class="linkbtn" data-edit="0">${t(['উত্তর বদলাও', 'Edit answers'])}</button>`
    : t(['উত্তর ছাড়াই সব ৩১টা ডকুমেন্ট দেখো। সংখ্যাগুলো লাইব্রেরির মোট সংখ্যা, তোমার জন্য প্রযোজ্য সংখ্যা নয়।', 'Browse all 31 documents without answering. The numbers are library totals, not what applies to you.']);
  if ($('#rCards').contains($('#rMain'))) $('#rCards').after($('#rMain'));
  $('#rCards').innerHTML = Object.keys(R.CATS).map(c => {
    const n = catCounts(tasks, c);
    const sub = personal ? t([`এখন ${bd(n.now)}টা · প্রস্তুত ${bd(n.ready)} · পরে ${bd(n.later)} · নিশ্চিত করো ${bd(n.confirm)}`, `${n.now} now · ${n.ready} ready · ${n.later} later · ${n.confirm} to confirm`]) : t([`লাইব্রেরিতে ${bd(n.lib)}টা`, `${n.lib} in the library`]);
    return `<button type="button" class="rcard${c === cat ? ' on' : ''}" data-cat="${c}" aria-expanded="${c === cat}" aria-controls="rPanel"><span class="rcic">${ICON[c]}</span><b>${t(R.CATS[c])}</b><small>${sub}</small><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
  }).join('');
  placePanel();
}
function placePanel() {
  const card = $(`#rCards [data-cat="${cat}"]`), main = $('#rMain');
  if (MOB.matches) { if (card && card.nextElementSibling !== main) card.after(main); }
  else if ($('#rCards').contains(main)) $('#rCards').after(main);
}
MOB.addEventListener('change', placePanel);
$('#rCards').addEventListener('click', e => {
  const b = e.target.closest('.rcard'); if (!b) return;
  cat = b.dataset.cat; renderCards(); renderList();
  const nb = $(`#rCards [data-cat="${cat}"]`); nb.focus();
});
function renderList() {
  const { tasks } = T();
  if (!personal) {
    $('#rPanel').innerHTML = `<p class="libhint">${t(['প্রশ্নগুলোর উত্তর দিলে দেখাবে কোনটা তোমার জন্য প্রযোজ্য, আর তখন অবস্থা ট্র্যাক করতে পারবে। নিচে প্রতিটা কাগজ কী কাজে লাগে।', 'Answer the questions to see which items apply to you and track their status. Below, what each document is for.'])}</p><ul class="rlist">${R.CATALOGUE.filter(c => c.cat === cat).map(libRow).join('')}</ul>
      <div class="rcta"><button type="button" class="btn solid" data-edit="0">${t(['আমার প্রস্তুতি যাচাই করি', 'Check my preparation'])}</button></div>`;
    return;
  }
  const mine = tasks.filter(x => x.cat === cat);
  const order = { now: 0, confirm: 1, later: 2 };
  mine.sort((a, b) => (a.dupOf ? 1 : 0) - (b.dupOf ? 1 : 0) || order[a.due] - order[b.due]);
  const shown = new Set(mine.map(x => x.id));
  const hidden = R.CATALOGUE.filter(c => c.cat === cat && !shown.has(c.id));
  $('#rPanel').innerHTML = `${mine.length ? `<ul class="rlist">${mine.map(x => row(x, 'p')).join('')}</ul>` : `<div class="empty">${t(['এই ভাগে তোমার জন্য এখন কোনো কাজ নেই।', 'Nothing in this section applies to you right now.'])}</div>`}
    ${hidden.length ? `<button type="button" class="linkbtn" id="tHidden" aria-expanded="${showHidden}">${showHidden ? t(['লুকানো ডকুমেন্টগুলো বন্ধ করো', 'Hide documents that do not apply']) : t([`তোমার উত্তরে প্রযোজ্য নয় এমন ${bd(hidden.length)}টা ডকুমেন্ট দেখো`, `Show ${hidden.length} document${hidden.length > 1 ? 's' : ''} that do not apply to your answers`])}</button>
      ${showHidden ? `<ul class="rlist hiddenlist">${hidden.map(c => `<li class="rrow muted"><div class="rexp static"><span class="rid">${c.id}</span><span class="rname">${t(c.name)}</span><span class="rlab">${t(['এখন প্রযোজ্য নয়', 'Not applicable now'])}</span></div><p class="rnote">${t(['উত্তর বদলালে এটা তালিকায় ফিরতে পারে।', 'It may come back if you change an answer.'])} <button type="button" class="linkbtn" data-edit="${c.cat === 'financial' ? 3 : c.cat === 'academic' ? 1 : 0}">${t(['উত্তর বদলাও', 'Edit answers'])}</button></p></li>`).join('')}</ul>` : ''}` : ''}`;
}
$('#rPanel').addEventListener('click', e => { if (e.target.closest('#tHidden')) { showHidden = !showHidden; renderList(); $('#tHidden').focus(); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-edit]'); if (b) { step = +b.dataset.edit; renderStep(); go('#check'); setTimeout(() => $('#qTitle').focus({ preventScroll: true }), RM.matches ? 0 : 450); } });

function sentence(S) {
  const c = S.counts, parts = [[], []];
  if (c.progress) { parts[0].push(`${bd(c.progress)}টি চলছে`); parts[1].push(`${c.progress} in progress`); }
  if (c.missing) { parts[0].push(`${bd(c.missing)}টি বাকি`); parts[1].push(`${c.missing} missing`); }
  if (c.unanswered) { parts[0].push(`${bd(c.unanswered)}টির উত্তর দাওনি`); parts[1].push(`${c.unanswered} not answered yet`); }
  const join = (arr, and) => arr.length > 1 ? arr.slice(0, -1).join(', ') + `, ${and} ` + arr[arr.length - 1] : arr[0] || '';
  return t([`তোমার জন্য এখন প্রযোজ্য ${bd(S.applicable)}টি কাজের মধ্যে ${bd(c.available)}টি প্রস্তুত।${parts[0].length ? ' ' + join(parts[0], 'আর') + '।' : ''}`, `${c.available} of the ${S.applicable} tasks that apply to you now are ready.${parts[1].length ? ' ' + join(parts[1], 'and').replace(/^./, m => m.toUpperCase()) + '.' : ''}`]);
}
function meter(S) {
  if (S.pct != null && S.counts.unanswered === S.applicable) return `<div class="rmeter none"><b>${t(['ডকুমেন্টগুলোর অবস্থা চিহ্নিত করলে শতাংশ দেখাবে', 'Mark your documents to see a percentage'])}</b></div>`;
  return S.pct == null ? `<div class="rmeter none"><b>${t(['চলো, কী প্রযোজ্য তা আগে নিশ্চিত করি', 'Let’s confirm what applies'])}</b></div>`
    : `<div class="rmeter"><div class="rring" style="--p:${S.pct}"><b>${t([bd(S.pct) + '%', S.pct + '%'])}</b></div><small>${t(['নিজের দেওয়া তথ্যে ডকুমেন্ট প্রস্তুতি', 'Document preparation, self-reported'])}</small></div>`;
}
function renderSummary() {
  if (!personal) { $('#rSum').innerHTML = `<h3>${t(['লাইব্রেরি', 'Library'])}</h3><p>${t(['৫টা ব্যক্তিগত, ১৩টা একাডেমিক, ১৩টা আর্থিক। এর মধ্যে ৫টা শুধু বিশেষ ক্ষেত্রে লাগে।', '5 personal, 13 academic and 13 financial documents. Five of them only apply in specific cases.'])}</p><p class="tiny">${t(['এগুলো ব্যবসার দেওয়া পরিকল্পনার তালিকা, আইনি বা সব জায়গার বাধ্যতামূলক শর্ত নয়।', 'These are planning prompts, not legal or universal admission requirements.'])}</p>`; return; }
  const { tasks } = T(), S = R.summarise(tasks, ST);
  $('#rSum').innerHTML = `${meter(S)}<p class="rsent">${S.applicable ? sentence(S) : t(['এখন গোনার মতো কোনো কাজ নেই; নিচে "নিশ্চিত করতে হবে" তালিকা দেখো।', 'Nothing to count yet; see the "to confirm" list below.'])}</p>
    <ul class="rmini"><li><i class="d available"></i>${t(['প্রস্তুত', 'Available'])} <b>${N(S.counts.available)}</b></li><li><i class="d progress"></i>${t(['চলছে', 'In progress'])} <b>${N(S.counts.progress)}</b></li><li><i class="d missing"></i>${t(['বাকি', 'Missing'])} <b>${N(S.counts.missing)}</b></li><li><i class="d none"></i>${t(['উত্তর নেই', 'Not answered'])} <b>${N(S.counts.unanswered)}</b></li><li><i class="d confirm"></i>${t(['নিশ্চিত করতে হবে', 'To confirm'])} <b>${N(S.lists.confirm.length)}</b></li><li><i class="d later"></i>${t(['পরে', 'Later'])} <b>${N(S.lists.later.length)}</b></li></ul>
    <a class="btn ghost sm" href="#results">${t(['পুরো ফলাফল', 'Full results'])}</a>`;
}

/* ---------- results ---------- */
let resetArmed = false;
function renderResults() {
  const W = $('#resWrap');
  if (!personal) {
    W.innerHTML = `<p class="kick dark">${t(['৩ · ফলাফল', '3 · Results'])}</p><h2 id="resTitle" tabindex="-1">${t(['তোমার ফলাফল', 'Your results'])}</h2><div class="empty">${t(['প্রশ্নগুলোর উত্তর দিলে (বা বাদ দিয়ে শেষ পর্যন্ত গেলে) এখানে তোমার সারাংশ, পরের কাজ আর সময়রেখা আসবে।', 'Answer the questions (or skip through to the end) to see your summary, next actions and timeline here.'])}<div class="row"><button type="button" class="btn solid" data-edit="0">${t(['আমার প্রস্তুতি যাচাই করি', 'Check my preparation'])}</button></div></div>`;
    return;
  }
  const { tasks, notes } = T(), S = R.summarise(tasks, ST), acts = R.nextActions(A, tasks, ST);
  const name = x => `<b>${x.id}</b> ${t(R.BY_ID[x.id].name)}${partyName(x)}`;
  const LISTS = [['available', ['প্রস্তুত', 'Available']], ['progress', ['চলছে', 'In progress']], ['missing', ['বাকি (নেই)', 'Missing']], ['unanswered', ['উত্তর দাওনি', 'Not answered']], ['later', ['পরের ধাপে', 'Later stage']], ['confirm', ['নিশ্চিত করতে হবে', 'To confirm']], ['na', ['প্রযোজ্য নয় (তোমার চিহ্ন)', 'Not applicable (your choice)']], ['linked', ['অন্য ডকুমেন্টে কভার', 'Covered by another document']]];
  const catLine = c => { const n = catCounts(tasks, c); return `<li><span class="rcic sm">${ICON[c]}</span><b>${t(R.CATS[c])}</b> ${n.now ? t([`এখন প্রযোজ্য ${bd(n.now)}টার মধ্যে ${bd(n.ready)}টা প্রস্তুত`, `${n.ready} of ${n.now} ready now`]) : t(['এখন কিছু প্রযোজ্য নয়', 'nothing applies now'])}${n.confirm ? t([`, ${bd(n.confirm)}টা নিশ্চিত করতে হবে`, `, ${n.confirm} to confirm`]) : ''}${n.later ? t([`, ${bd(n.later)}টা পরে`, `, ${n.later} later`]) : ''}</li>`; };
  // timeline: order of preparation, with only student-entered or verified dates
  const tl = [{ h: ['এখন', 'Now'], tx: ['এখন প্রযোজ্য ব্যক্তিগত আর একাডেমিক কাগজ জোগাড় করো; পাসপোর্ট আগে।', 'Gather the personal and academic papers that apply now, starting with the passport.'] }];
  if (tasks.some(x => x.id === 'A09' && x.due !== 'now')) tl.push({ h: ['ইংরেজি', 'English'], tx: ['টেস্টের ফল এলে চেকলিস্টে যোগ করো।', 'Add your test result to the checklist when it arrives.'] });
  if (tasks.some(x => x.cat === 'financial' && x.due === 'now')) tl.push({ h: ['আর্থিক', 'Funding'], tx: ['আর্থিক কাগজ সাজাও; কত মাসের স্টেটমেন্ট লাগবে সরকারি পেজে দেখো।', 'Arrange the financial papers; check on the official page how many months of statements are needed.'] });
  if (A.deadline) tl.push({ h: ['তোমার দেওয়া শেষ তারিখ', 'Deadline you entered'], d: A.deadline });
  tl.push({ h: ['অফার ও ভিসা ধাপ', 'Offer and visa stage'], tx: ['ছবি, আর প্রতিষ্ঠান চাইলে SOP বা রেফারেন্সের মতো পরের ধাপের কাজ; প্রসেসিং সময় সরকারি পেজে দেখো।', 'Later-stage items such as photos, and SOPs or references if asked; check processing times on the official page.'] });
  if (A.intake) tl.push({ h: ['লক্ষ্য ইনটেক', 'Target intake'], d: A.intake });
  const used = A.dest && R.sourceFor(A.dest, R.BY_ID.P01) ? [...new Set(['personal', 'academic', 'financial'].map(k => R.sourceFor(A.dest, R.CATALOGUE.find(c => c.cat === k)).key).concat(R.sourceFor(A.dest, R.BY_ID.A09).key))].map(k => R.SOURCES[k]) : [];
  const gen = new Date(), genIso = `${gen.getFullYear()}-${String(gen.getMonth() + 1).padStart(2, '0')}-${String(gen.getDate()).padStart(2, '0')}`;
  W.innerHTML = `<p class="kick dark">${t(['৩ · ফলাফল', '3 · Results'])}</p>
    <h2 id="resTitle" tabindex="-1">${t(['তোমার প্রস্তুতির সারাংশ', 'Your preparation summary'])}</h2>
    <p class="print-only rgen">Next Stop Abroad · ${t(['স্টাডি অ্যাব্রড রেডিনেস হাব', 'Study Abroad Readiness Hub'])} · ${t(['তৈরি', 'Generated'])} ${fmtDate(genIso)}</p>
    <div class="rres">
      <div class="rhead">${meter(S)}<div><p class="rsent big">${S.applicable ? sentence(S) : t(['এখন গোনার মতো কোনো কাজ নেই। আগে নিচের বিষয়গুলো নিশ্চিত করি।', 'There is nothing to count yet. Let’s confirm the items below first.'])}</p>
        ${S.pct === 100 && S.lists.confirm.length ? `<p class="rwarn">${t([`১০০% মানে শুধু এখনকার তালিকা। এখনো ${bd(S.lists.confirm.length)}টা বিষয় নিশ্চিত করা বাকি।`, `100% covers today’s list only. ${S.lists.confirm.length} item${S.lists.confirm.length > 1 ? 's are' : ' is'} still to confirm.`])}</p>` : ''}
        <p class="tiny">${t(['শতাংশ শুধু তোমার নিজের চিহ্ন থেকে; এতে ভর্তি, টাকার যথেষ্টতা, কাগজের সত্যতা বা ভিসার সম্ভাবনা বোঝায় না।', 'The percentage comes only from your own marks; it says nothing about admission, whether funds are enough, document authenticity or visa chances.'])}</p></div></div>
      <ul class="rcats">${Object.keys(R.CATS).map(catLine).join('')}</ul>
      <h3 class="h3">${t(['পরের কাজ', 'Next actions'])}</h3>
      ${acts.length ? `<ol class="racts">${acts.map(x => `<li>${t(x.t)}${x.item ? ` <small>(${x.item.id}${x.item.party && x.item.party !== 'student' ? ' · ' + R.PARTY[x.item.party][L()] : ''})</small>` : ''}</li>`).join('')}</ol>` : `<p>${t(['এখনকার তালিকায় সব প্রস্তুত বলে চিহ্নিত। নিচের "নিশ্চিত করতে হবে" আর "পরের ধাপে" তালিকা দেখো।', 'Everything on today’s list is marked ready. Check the "to confirm" and "later stage" lists below.'])}</p>`}
      ${notes.length ? `<ul class="rnotes">${notes.map(n => `<li>${t(n.t)}</li>`).join('')}</ul>` : ''}
      <h3 class="h3">${t(['তালিকা', 'Lists'])}</h3>
      <div class="rlists">${LISTS.filter(l => S.lists[l[0]].length).map(l => `<details class="rl ${l[0]}"${['missing', 'unanswered', 'confirm'].includes(l[0]) ? ' open' : ''}><summary>${t(l[1])} <b>${N(S.lists[l[0]].length)}</b></summary><ul>${S.lists[l[0]].map(x => `<li>${name(x)}${x.flaggedNa ? ` <small class="rflag">${t(['তুমি "প্রযোজ্য নয়" চিহ্ন দিয়েছ; সাধারণত লাগে বলে নিশ্চিত করে নাও', 'You marked this not applicable; it is usually needed, so please confirm'])}</small>` : ''}${l[0] === 'linked' ? ` <small>→ ${x.dupOf}</small>` : ''}</li>`).join('')}</ul></details>`).join('')}</div>
      <h3 class="h3">${t(['প্রস্তুতির ক্রম', 'Preparation sequence'])}</h3>
      <ol class="rtl">${tl.map(s => s.d ? `<li class="own"><b>${t(s.h)}</b> ${fmtDate(s.d)} <small>${t(['তোমার দেওয়া লক্ষ্য, যাচাই করা নয়', 'Student-entered target, not verified'])}</small></li>` : `<li><b>${t(s.h)}</b> ${t(s.tx)}</li>`).join('')}</ol>
      <p class="tiny">${t(['এখানে কোনো সরকারি শেষ তারিখ বা প্রসেসিং সময় বানানো হয়নি। প্রতিষ্ঠানের যাচাই করা তারিখ ইনটেক প্ল্যানারে আছে।', 'No official deadlines or processing times are made up here. Verified institution dates are in the Intake Planner.'])} <a href="planner.html">${t(['ইনটেক প্ল্যানার', 'Intake Planner'])}</a></p>
      ${used.length ? `<h3 class="h3">${t(['সরকারি সূত্র', 'Official sources'])}</h3><ul class="rsrc">${used.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a> <span class="print-only">${esc(s.url)}</span> <small>${t(['যাচাই', 'Checked'])} ${fmtDate(s.checked)} · ${t(['আবার দেখো', 'Review by'])} ${fmtDate(s.review)}</small></li>`).join('')}</ul>` : ''}
      <p class="tiny print-only">${t(['এটা তোমার উত্তরের ভিত্তিতে তৈরি প্রস্তুতির চেকলিস্ট; শর্ত কোর্স, দেশ আর ধাপভেদে আলাদা। কোনো নিশ্চয়তা নয়।', 'A preparation checklist based on your answers; requirements vary by course, destination and stage. No guarantee.'])}</p>
      <div class="ractions">
        <button type="button" class="btn ghost sm" data-edit="0">${t(['উত্তর বদলাও', 'Edit answers'])}</button>
        <button type="button" class="btn ghost sm" id="rPrint">${t(['প্রিন্ট / PDF সেভ', 'Print / save as PDF'])}</button>
        <a class="btn ghost sm" href="courses.html">${t(['Course Finder-এ ফিরে যাও', 'Return to Finder'])}</a>
        <button type="button" class="btn solid sm" id="openBook">${t(['কনসালটেশন বুক করো', 'Book a Consultation'])}</button>
        ${resetArmed ? `<span class="rreset" role="alert">${t(['সব উত্তর আর চিহ্ন মুছে যাবে।', 'All answers and marks will be cleared.'])} <button type="button" class="btn solid sm" id="resetYes">${t(['হ্যাঁ, সব মুছে ফেলো', 'Yes, clear everything'])}</button> <button type="button" class="btn ghost sm" id="resetNo">${t(['না', 'Cancel'])}</button></span>` : `<button type="button" class="btn ghost sm" id="resetAsk">${t(['শুরু থেকে করো', 'Reset'])}</button>`}
      </div>
      <div class="rsave">
        <label class="ck" for="saveOn"><input id="saveOn" type="checkbox"${saveOn ? ' checked' : ''}><span>${t([`উত্তরগুলো শুধু এই ডিভাইসে ${bd(DAYS)} দিনের জন্য সেভ করো`, `Save my answers on this device only, for ${DAYS} days`])}</span></label>
        <p class="tiny">${t(['শেয়ার করা বা পাবলিক কম্পিউটারে সেভ কোরো না। সেভ করা উত্তর কোথাও পাঠানো হয় না; চাইলে যেকোনো সময় মুছতে পারো।', 'Do not save on a shared or public computer. Saved answers are never sent anywhere; you can delete them at any time.'])}${saveOn ? ` <button type="button" class="linkbtn" id="saveDel">${t(['সেভ করা উত্তর মুছে ফেলো', 'Delete saved answers'])}</button>` : ''}</p>
      </div>
    </div>`;
}
$('#resWrap').addEventListener('click', e => {
  if (e.target.closest('#rPrint')) { try { window.print(); } catch (err) {} toastPlain(['প্রিন্ট উইন্ডো না খুললে ব্রাউজারের Print (Ctrl+P / ⌘P) ব্যবহার করো।', 'If no print window opens, use your browser’s Print (Ctrl+P / ⌘P).']); return; }
  if (e.target.closest('#openBook')) { openBook(); return; }
  if (e.target.closest('#resetAsk')) { resetArmed = true; renderResults(); $('#resetNo').focus(); return; }
  if (e.target.closest('#resetNo')) { resetArmed = false; renderResults(); $('#resetAsk').focus(); return; }
  if (e.target.closest('#resetYes')) {
    A = R.blankAnswers(); ST = {}; personal = false; step = 0; resetArmed = false; undo.length = 0;
    if (saveOn) { store.del(SAVE_KEY); saveOn = false; }
    $('#savedNote').innerHTML = ''; renderStep(); renderAll(); go('#check'); $('#qTitle').focus({ preventScroll: true });
    toastPlain(['সব উত্তর মুছে ফেলা হয়েছে।', 'All answers have been cleared.']); return;
  }
  if (e.target.closest('#saveDel')) { store.del(SAVE_KEY); saveOn = false; $('#savedNote').innerHTML = ''; renderResults(); toastPlain(['এই ডিভাইস থেকে সেভ করা উত্তর মুছে ফেলা হয়েছে।', 'Saved answers deleted from this device.']); $('#saveOn').focus(); }
});
$('#resWrap').addEventListener('change', e => {
  if (e.target.id !== 'saveOn') return;
  saveOn = e.target.checked;
  if (saveOn) { persist(); toastPlain(['এই ডিভাইসে সেভ হয়েছে।', 'Saved on this device.']); } else { store.del(SAVE_KEY); toastPlain(['সেভ বন্ধ; এই ডিভাইস থেকে মুছে ফেলা হয়েছে।', 'Saving off; removed from this device.']); }
  renderResults(); $('#saveOn').focus();
});
function toastPlain(m) { const el = $('#toast'); el.innerHTML = `<span>${t(m)}</span>`; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 4000); }

/* ---------- bottom action (mobile) ---------- */
function renderBar() {
  const label = personal ? ['ফলাফল দেখো', 'See results'] : hasAnswers() ? [`ধাপ ${bd(step + 1)} চালিয়ে যাও`, `Continue step ${step + 1}`] : ['আমার প্রস্তুতি যাচাই করি', 'Check my preparation'];
  $('#rBar').innerHTML = `<a class="btn solid" href="${personal ? '#results' : '#check'}">${t(label)}</a>`;
}

/* ---------- consultation (deliberate click only, basic details only) ---------- */
const ZONES = ['Asia/Dhaka', 'Australia/Sydney', 'Pacific/Auckland', 'Europe/London', 'America/Toronto'];
const DEST = [['', ['বাছাই করো', 'Choose']], ['au', ['অস্ট্রেলিয়া', 'Australia']], ['nz', ['নিউজিল্যান্ড', 'New Zealand']], ['uk', ['যুক্তরাজ্য', 'United Kingdom']], ['ca', ['কানাডা', 'Canada']], ['undecided', ['ঠিক করিনি', 'Not decided']]];
const B = { n: '', m: 'wa', v: '', d: '', i: '', tm: '', z: '' };
function renderBookForm() {
  const sel = (arr, v) => arr.map(o => `<option value="${o[0]}"${o[0] === v ? ' selected' : ''}>${esc(o[1][L()])}</option>`).join('');
  $('#bkD').innerHTML = sel(DEST, B.d);
  const months = [['', ['নিশ্চিত নই', 'Not sure']]]; const d0 = new Date(); for (let i = 1; i <= 24; i++) { const d = new Date(d0.getFullYear(), d0.getMonth() + i, 1); months.push([`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, [`${MON[d.getMonth()][0]} ${bd(d.getFullYear())}`, `${MON[d.getMonth()][1]} ${d.getFullYear()}`]]); }
  $('#bkI').innerHTML = sel(months, B.i);
  let local = ''; try { local = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const zs = [...new Set([local, ...ZONES].filter(Boolean))];
  if (!B.z) B.z = local || 'Asia/Dhaka';
  $('#bkZ').innerHTML = zs.map(z => `<option${z === B.z ? ' selected' : ''}>${esc(z)}</option>`).join('');
  $('#bkVL').innerHTML = B.m === 'wa' ? `${t(['WhatsApp নম্বর (দেশের কোডসহ)', 'WhatsApp number (with country code)'])}<input id="bkV" type="tel" autocomplete="tel" inputmode="tel" value="${esc(B.v)}" placeholder="+880…">` : `${t(['ইমেইল', 'Email'])}<input id="bkV" type="email" autocomplete="email" value="${esc(B.v)}" placeholder="you@example.com">`;
  renderShare();
}
function renderShare() {
  const dn = DEST.find(x => x[0] === B.d), items = [[['নাম', 'Name'], B.n || '—'], [B.m === 'wa' ? ['WhatsApp', 'WhatsApp'] : ['ইমেইল', 'Email'], B.v || '—'], [['গন্তব্য', 'Destination'], B.d ? dn[1][L()] : '—'], [['ইনটেক', 'Intake'], B.i ? `${MON[+B.i.slice(5) - 1][L()]} ${L() ? B.i.slice(0, 4) : bd(B.i.slice(0, 4))}` : '—'], [['পছন্দের সময়', 'Preferred time'], B.tm ? `${B.tm.replace('T', ' ')} (${B.z})` : '—']];
  $('#bkShare').innerHTML = `<h3>${t(['ঠিক যা শেয়ার হবে', 'Exactly what will be shared'])}</h3><dl>${items.map(x => `<div><dt>${t(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl><p class="tiny">${t(['চেকলিস্টের অবস্থা, স্কোর, আর্থিক উত্তর বা রিপোর্ট শেয়ার হয় না। ডকুমেন্ট আদান-প্রদান দরকার হলে পরে অনুমোদিত কর্মী আলাদা নিরাপদ মাধ্যমে ব্যবস্থা করবেন; কোনো পাবলিক লিংক নয়।', 'Checklist statuses, scores, financial answers and the report are not shared. Any later document exchange is arranged privately by authorised staff through a restricted channel, never a public link.'])}</p>`;
}
function openBook() {
  location.href = 'consult.html'; return; // one consultation form for the whole site
  const sec = $('#book'); sec.hidden = false;
  if (!B.d && A.dest) B.d = A.dest; if (!B.i && A.intake) B.i = A.intake;
  renderBookForm(); go('#book'); setTimeout(() => $('#bkN').focus({ preventScroll: true }), RM.matches ? 0 : 450);
}
$('#bkForm').addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'bkN') B.n = e.target.value.slice(0, 80); if (id === 'bkV') B.v = e.target.value.slice(0, 80); if (id === 'bkT') B.tm = e.target.value;
  renderShare();
});
$('#bkForm').addEventListener('change', e => {
  if (e.target.name === 'bkM') { B.m = e.target.value; B.v = ''; renderBookForm(); $('#bkV').focus(); return; }
  if (e.target.id === 'bkD') B.d = e.target.value; if (e.target.id === 'bkI') B.i = e.target.value; if (e.target.id === 'bkZ') B.z = e.target.value; if (e.target.id === 'bkT') B.tm = e.target.value;
  renderShare();
});
$('#bkX').addEventListener('click', () => { $('#book').hidden = true; const o = $('#openBook'); if (o) o.focus(); });
$('#bkForm').addEventListener('submit', e => {
  e.preventDefault();
  const out = $('#bkOut'), miss = [];
  const okV = B.m === 'wa' ? /^\+?[0-9 ()-]{8,20}$/.test(B.v.trim()) : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(B.v.trim());
  if (!B.n.trim()) miss.push(['নাম লেখো', 'add your name', 'bkN']);
  if (!okV) miss.push(B.m === 'wa' ? ['সঠিক WhatsApp নম্বর দাও', 'add a valid WhatsApp number', 'bkV'] : ['সঠিক ইমেইল দাও', 'add a valid email', 'bkV']);
  if (!$('#bkC').checked) miss.push(['সম্মতির ঘরে টিক দাও', 'tick the consent box', 'bkC']);
  if (miss.length) { out.innerHTML = `<p class="err" role="alert">${t([miss.map(m => m[0]).join(', ') + '।', 'Please ' + miss.map(m => m[1]).join(', ') + '.'])}</p>`; $('#' + miss[0][2]).focus(); return; }
  // There is no live booking backend on this site yet, so nothing is submitted and no success is claimed.
  const msg = `Hi Next Stop Abroad, I'd like to book a consultation. Name: ${B.n.trim()}. Contact by ${B.m === 'wa' ? 'WhatsApp' : 'email'}: ${B.v.trim()}.${B.d ? ' Destination: ' + DEST.find(x => x[0] === B.d)[1][1] + '.' : ''}${B.i ? ' Intake: ' + B.i + '.' : ''}${B.tm ? ` Preferred time: ${B.tm.replace('T', ' ')} (${B.z}).` : ''}`;
  out.innerHTML = `<div class="bkfail" role="status"><b>${t(['অনলাইন বুকিং এখনো চালু হয়নি, তাই কিছুই পাঠানো হয়নি।', 'Online booking is not connected yet, so nothing has been sent.'])}</b>
    <p>${t(['একই মৌলিক তথ্য দিয়ে নিজে WhatsApp-এ মেসেজ পাঠাতে পারো। WhatsApp খুললে Send চাপলে তবেই যাবে।', 'You can send the same basic details yourself on WhatsApp. It is only sent when you press Send there.'])}</p>
    <a class="btn solid sm" href="https://wa.me/61451869353?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${t(['WhatsApp-এ মেসেজ খোলো', 'Open the message in WhatsApp'])}</a></div>`;
});

/* ---------- render ---------- */
function changed(o = {}) {
  persist();
  renderCards(); renderList(); renderSummary(); renderResults(); renderBar();
  if (STEPS[step].k === 'docs') { const open = $$('.rexp[aria-expanded="true"]', $('#qBody')).map(b => b.closest('[data-key]').dataset.key); $('#qBody').innerHTML = stepBody('docs'); open.forEach(k => { const b = $(`[data-key="${CSS.escape(k)}"] .rexp`, $('#qBody')); if (b) { b.setAttribute('aria-expanded', true); document.getElementById(b.getAttribute('aria-controls')).hidden = false; } }); }
  if (o.reopen) for (const ctx of [$('#rPanel'), $('#qBody')]) { const b = $(`[data-key="${CSS.escape(o.reopen)}"] .rexp`, ctx); if (b) { b.setAttribute('aria-expanded', true); document.getElementById(b.getAttribute('aria-controls')).hidden = false; } }
  if (o.focusKey) {
    const ctx = document.getElementById(o.ctx || 'rPanel'), f = $(`[data-key="${CSS.escape(o.focusKey)}"] [data-st="${o.focusSt || ST[o.focusKey] || 'available'}"]`, ctx) || $(`[data-key="${CSS.escape(o.focusKey)}"] .rexp`, ctx);
    if (f) f.focus();
  }
}
function renderAll() { renderCards(); renderList(); renderSummary(); renderResults(); renderBar(); }
let wasOpen = [];
addEventListener('beforeprint', () => { wasOpen = $$('details.rl').map(d => d.open); $$('details.rl').forEach(d => { d.open = true; }); });
addEventListener('afterprint', () => { $$('details.rl').forEach((d, i) => { d.open = !!wasOpen[i]; }); });
renderStep(); renderAll(); renderBookForm();
$('#bkZ').addEventListener('change', e => { B.z = e.target.value; renderShare(); });
}
