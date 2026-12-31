/* Free profile assessment: 7-step wizard on top of profile-engine.js.
   Answers stay in this browser. They are saved on the device only if the student ticks "save". */
(() => {
  const E = window.NSPE, V = window.NSV, D = window.NSC;
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const L = () => root.dataset.l === 'en' ? 1 : 0;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
  const KEY = 'nsa-profile';
  const CN = { au: ['অস্ট্রেলিয়া', 'Australia'], ca: ['কানাডা', 'Canada'], nz: ['নিউজিল্যান্ড', 'New Zealand'], uk: ['যুক্তরাজ্য', 'United Kingdom'] };
  const MON = [['জানুয়ারি', 'January'], ['ফেব্রুয়ারি', 'February'], ['মার্চ', 'March'], ['এপ্রিল', 'April'], ['মে', 'May'], ['জুন', 'June'], ['জুলাই', 'July'], ['আগস্ট', 'August'], ['সেপ্টেম্বর', 'September'], ['অক্টোবর', 'October'], ['নভেম্বর', 'November'], ['ডিসেম্বর', 'December']];
  const O = (v, bn, en) => [v, [bn, en]];
  const intakeOpts = (() => { const out = [O('', 'বাছাই করো', 'Choose')], d = new Date(); for (let i = 1; i <= 24; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1), v = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; out.push([v, [`${MON[x.getMonth()][0]} ${V.bn(x.getFullYear())}`, `${MON[x.getMonth()][1]} ${x.getFullYear()}`]]); } return out; })();

  /* ---------- the questions ---------- */
  const STEPS = [
    null,
    { title: ['তোমার পরিচয়', 'About you'], fields: [
      { k: 'dest', type: 'chips', label: ['কোন দেশে পড়তে চাও? (একাধিক বাছতে পারো)', 'Where do you want to study? (choose any)'], opts: [O('au', 'অস্ট্রেলিয়া', 'Australia'), O('ca', 'কানাডা', 'Canada'), O('nz', 'নিউজিল্যান্ড', 'New Zealand'), O('uk', 'যুক্তরাজ্য', 'United Kingdom'), O('undecided', 'এখনো ঠিক করিনি', 'Not decided yet')] },
      { k: 'age', type: 'text', mode: 'numeric', label: ['বয়স', 'Age'], opt: true },
      { k: 'nationality', type: 'select', label: ['নাগরিকত্ব', 'Nationality'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('bd', 'বাংলাদেশি', 'Bangladeshi'), O('other', 'অন্য', 'Other')] },
      { k: 'residence', type: 'select', label: ['এখন কোথায় থাকো', 'Where you live now'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('bd', 'বাংলাদেশ', 'Bangladesh'), O('au', 'অস্ট্রেলিয়া', 'Australia'), O('other', 'অন্য দেশ', 'Another country')] },
      { k: 'status', type: 'select', label: ['এখন কী করছ', 'What you are doing now'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('school', 'স্কুল/কলেজে পড়ছি', 'At school or college'), O('uni', 'বিশ্ববিদ্যালয়ে পড়ছি', 'At university'), O('grad', 'পড়া শেষ', 'Finished studying'), O('working', 'চাকরি করছি', 'Working')] }
    ] },
    { title: ['পড়াশোনা', 'Your studies'], fields: [
      { k: 'qual', type: 'select', label: ['সর্বোচ্চ পড়াশোনা (শেষ করা বা চলমান)', 'Highest qualification (finished or in progress)'], opts: [O('', 'বাছাই করো', 'Choose'), O('ssc', 'SSC', 'SSC'), O('olevel', 'O Level', 'O Level'), O('hsc', 'HSC', 'HSC'), O('alevel', 'A Level', 'A Level'), O('diploma', 'ডিপ্লোমা', 'Diploma'), O('bachelor', 'ব্যাচেলর', 'Bachelor’s'), O('master', 'মাস্টার্স', 'Master’s'), O('other', 'অন্য', 'Other')] },
      { k: 'major', type: 'text', label: ['বিষয় / বিভাগ', 'Subject or group'], opt: true, ph: 'Science, CSE, BBA…' },
      { k: 'gradYear', type: 'text', mode: 'numeric', label: ['পাসের বছর (বা সম্ভাব্য)', 'Year finished (or expected)'], opt: true },
      { k: 'scale', type: 'select', label: ['রেজাল্টের ধরন', 'How your result is graded'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('pct', 'শতাংশ (%)', 'Percentage (%)'), O('gpa5', 'GPA (৫-এর মধ্যে)', 'GPA (out of 5)'), O('cgpa4', 'CGPA (৪-এর মধ্যে)', 'CGPA (out of 4)'), O('cgpa5', 'CGPA (৫-এর মধ্যে)', 'CGPA (out of 5)'), O('other', 'অন্য পদ্ধতি', 'Other system')] },
      { k: 'result', type: 'text', mode: 'decimal', label: ['রেজাল্ট', 'Result'], opt: true },
      { k: 'backlogs', type: 'radio', label: ['কোনো বিষয়ে ফেল বা রিপিট আছে?', 'Any failed or repeated subjects?'], opt: true, opts: [O('no', 'না', 'No'), O('yes', 'হ্যাঁ', 'Yes')] },
      { k: 'gapYears', type: 'text', mode: 'numeric', label: ['স্টাডি গ্যাপ (বছর)', 'Study gap (years)'], opt: true, ph: '0' },
      { k: 'workYears', type: 'text', mode: 'numeric', label: ['কাজের অভিজ্ঞতা (বছর)', 'Work experience (years)'], opt: true, ph: '0' }
    ] },
    { title: ['ইংরেজি', 'English'], fields: [
      { k: 'engTest', type: 'select', label: ['ইংরেজি টেস্ট', 'English test'], opts: [O('', 'বাছাই করো', 'Choose'), O('ielts', 'IELTS Academic', 'IELTS Academic'), O('pte', 'PTE Academic', 'PTE Academic'), O('toefl', 'TOEFL iBT', 'TOEFL iBT'), O('booked', 'বুক করেছি, এখনো দিইনি', 'Booked, not taken yet'), O('waiting', 'দিয়েছি, রেজাল্টের অপেক্ষায়', 'Taken, waiting for result'), O('exempt', 'ছাড় পেতে পারি (নিশ্চিত নই)', 'May be exempt (not confirmed)'), O('none', 'এখনো দিইনি', 'Not taken yet')] },
      { k: 'toeflVer', type: 'select', label: ['TOEFL স্কোরের ধরন', 'TOEFL score type'], show: p => p.engTest === 'toefl', opts: [O('band6', '১–৬ ব্যান্ড (২১ জানুয়ারি ২০২৬ থেকে)', '1–6 band (from 21 January 2026)'), O('legacy120', '০–১২০ (আগের টেস্ট)', '0–120 (older tests)')] },
      { k: 'engOverall', type: 'text', mode: 'decimal', label: ['ওভারঅল স্কোর', 'Overall score'], show: p => ['ielts', 'pte', 'toefl'].includes(p.engTest) },
      { k: 'engLowest', type: 'text', mode: 'decimal', label: ['সবচেয়ে কম অংশের স্কোর', 'Lowest section score'], opt: true, show: p => ['ielts', 'pte'].includes(p.engTest) },
      { k: 'engDate', type: 'date', label: ['টেস্টের তারিখ', 'Test date'], opt: true, show: p => ['ielts', 'pte', 'toefl', 'booked'].includes(p.engTest) },
      { k: 'engPrep', type: 'radio', label: ['প্রস্তুতি নিচ্ছ?', 'Preparing for it?'], opt: true, show: p => p.engTest === 'none', opts: [O('preparing', 'হ্যাঁ', 'Yes'), O('not', 'এখনো না', 'Not yet')] }
    ] },
    { title: ['টাকা-পয়সা', 'Money'], note: ['ব্যাংক অ্যাকাউন্ট নম্বর বা স্টেটমেন্ট লাগবে না। শুধু মোটামুটি পরিসর।', 'No bank account numbers or statements. Ranges only.'], fields: [
      { k: 'budget', type: 'select', label: ['প্রথম বছরের মোট বাজেট (টিউশন + থাকা-খাওয়া)', 'Total budget for the first year (tuition + living)'], opts: [O('', 'বাছাই করো', 'Choose'), O('u20', '২০ লাখ টাকার কম', 'Under 20 lakh BDT'), O('20-30', '২০–৩০ লাখ টাকা', '20 to 30 lakh BDT'), O('30-50', '৩০–৫০ লাখ টাকা', '30 to 50 lakh BDT'), O('50+', '৫০ লাখ টাকার বেশি', 'Over 50 lakh BDT'), O('unsure', 'এখনো জানি না', 'Not sure yet')] },
      { k: 'sponsor', type: 'select', label: ['খরচ কে দেবে', 'Who will pay'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('self', 'নিজে', 'Myself'), O('parents', 'বাবা-মা', 'Parents'), O('relative', 'অন্য আত্মীয়', 'Another relative'), O('mixed', 'কয়েকজন মিলে', 'A mix'), O('other', 'অন্য', 'Other')] },
      { k: 'scholarship', type: 'radio', label: ['স্কলারশিপ লাগবে?', 'Do you need a scholarship?'], opt: true, opts: [O('need', 'লাগবেই', 'Essential'), O('nice', 'পেলে ভালো', 'Helpful'), O('no', 'লাগবে না', 'Not needed')] },
      { k: 'finDocs', type: 'radio', label: ['আর্থিক কাগজ কতটা তৈরি', 'Financial documents ready?'], opt: true, opts: [O('none', 'শুরু করিনি', 'Not started'), O('partial', 'কিছুটা', 'Partly'), O('ready', 'তৈরি', 'Ready')] },
      { k: 'rates', type: 'rates', label: ['বিনিময় হার (খরচ টাকায় দেখতে; আজকের রেট নিজে বসাও)', 'Exchange rates (to see costs in taka; enter today’s rate yourself)'], opt: true }
    ] },
    { title: ['পছন্দ', 'Preferences'], fields: [
      { k: 'level', type: 'select', label: ['কোন লেভেলে পড়তে চাও', 'Level you want to study'], opts: [O('', 'বাছাই করো', 'Choose'), O('dip', 'ডিপ্লোমা', 'Diploma'), O('ug', 'ব্যাচেলর', 'Bachelor’s'), O('pg', 'মাস্টার্স', 'Master’s')] },
      { k: 'subject', type: 'select', label: ['আগ্রহের বিষয়', 'Subject of interest'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('any', 'এখনো ঠিক করিনি', 'Not decided yet'), ...Object.keys(D.subjects).map(k => [k, D.subjects[k]])] },
      { k: 'career', type: 'text', label: ['ভবিষ্যতে কী করতে চাও', 'Career goal'], opt: true, ph: 'Software engineer, nurse…' },
      { k: 'intake', type: 'select', label: ['কবে শুরু করতে চাও', 'When you want to start'], opt: true, opts: intakeOpts },
      { k: 'cityPref', type: 'select', label: ['শহর', 'City'], opt: true, opts: [O('', 'যেকোনো', 'Any'), O('metro', 'বড় শহর', 'Big city'), O('regional', 'ছোট শহর / আঞ্চলিক', 'Smaller city or regional'), O('london', 'লন্ডন (UK)', 'London (UK)')] }
    ] },
    { title: ['আবেদনের অবস্থা', 'Application so far'], fields: [
      { k: 'stage', type: 'select', label: ['এখন কোন পর্যায়ে', 'Where you are now'], opt: true, opts: [O('', 'বাছাই করো', 'Choose'), O('exploring', 'খোঁজ নিচ্ছি', 'Exploring'), O('choosing', 'কোর্স বাছাই করছি', 'Choosing a course'), O('preparing', 'আবেদনের প্রস্তুতি', 'Preparing to apply'), O('applying', 'আবেদন করেছি', 'Applied'), O('offer', 'অফার পেয়েছি', 'Have an offer'), O('visa', 'ভিসার আবেদন করেছি', 'Visa lodged')] },
      { k: 'docs', type: 'radio', label: ['কাগজপত্র কতটা তৈরি', 'Documents ready?'], opt: true, opts: [O('none', 'শুরু করিনি', 'Not started'), O('some', 'কিছু', 'Some'), O('most', 'বেশিরভাগ', 'Most'), O('all', 'সব', 'All')] },
      { k: 'prevApply', type: 'radio', label: ['আগে কোথাও পড়ার আবেদন করেছ?', 'Applied to study abroad before?'], opt: true, opts: [O('no', 'না', 'No'), O('yes', 'হ্যাঁ', 'Yes')] },
      { k: 'refusal', type: 'radio', label: ['আগে কোনো ভিসা রিফিউজাল? (ঐচ্ছিক)', 'Any previous visa refusal? (optional)'], opt: true, opts: [O('no', 'না', 'No'), O('yes', 'হ্যাঁ', 'Yes'), O('skip', 'বলতে চাই না', 'Prefer not to say')] },
      { k: 'prevAbroad', type: 'radio', label: ['আগে বিদেশে পড়েছ?', 'Studied abroad before?'], opt: true, opts: [O('no', 'না', 'No'), O('yes', 'হ্যাঁ', 'Yes')] },
      { k: 'dependants', type: 'radio', label: ['সাথে পরিবার (স্বামী/স্ত্রী বা সন্তান) যাবে?', 'Will family (partner or children) come with you?'], opt: true, opts: [O('no', 'না', 'No'), O('yes', 'হ্যাঁ', 'Yes')] }
    ] }
  ];
  const LAST = 6; // step 7 = results

  /* ---------- state ---------- */
  let P = E.blank(), step = 1, errs = {}, touched = new Set(), saveOn = false, parent = false;
  try { const s = JSON.parse(store.get(KEY) || 'null'); if (s && s.v === 1) { P = Object.assign(E.blank(), s.p); saveOn = true; } } catch (e) {}
  // Coming from the homepage quick start: countries and level from the link (no personal details travel in links).
  if (!saveOn) { const u = new URLSearchParams(location.search); const d = (u.get('dest') || '').split(',').filter(c => CN[c]); if (d.length) P.dest = d; if (['dip', 'ug', 'pg'].includes(u.get('level'))) P.level = u.get('level'); }
  const persist = () => { if (saveOn) store.set(KEY, JSON.stringify({ v: 1, p: P, at: Date.now() })); };

  /* ---------- rendering ---------- */
  const app = $('#aApp'), bar = $('#aBar'), stepsEl = $('#aSteps');
  function fieldHtml(f) {
    if (f.show && !f.show(P)) return '';
    const id = 'f-' + f.k, e = errs[f.k], lab = `${t(f.label)}${f.opt ? ` <small>${t(['ঐচ্ছিক', 'optional'])}</small>` : ''}`;
    const err = `<small class="ferr" id="er-${f.k}" role="alert">${e ? t(e) : ''}</small>`;
    const inv = e ? ' aria-invalid="true"' : '';
    if (f.type === 'chips') return `<fieldset class="af wide"><legend>${lab}</legend><div class="achips">${f.opts.map(o => `<label class="achip"><input type="checkbox" name="${f.k}" value="${o[0]}"${(P[f.k] || []).includes(o[0]) ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}</div>${err}</fieldset>`;
    if (f.type === 'radio') return `<fieldset class="af"><legend>${lab}</legend><div class="aradio">${f.opts.map(o => `<label><input type="radio" name="${f.k}" value="${o[0]}"${P[f.k] === o[0] ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}</div>${err}</fieldset>`;
    if (f.type === 'select') return `<label class="af" for="${id}">${lab}<select id="${id}" name="${f.k}"${inv} aria-describedby="er-${f.k}">${f.opts.map(o => `<option value="${esc(o[0])}"${String(P[f.k]) === String(o[0]) ? ' selected' : ''}>${esc(o[1][L()])}</option>`).join('')}</select>${err}</label>`;
    if (f.type === 'date') return `<label class="af" for="${id}">${lab}<input id="${id}" name="${f.k}" type="date" value="${esc(P[f.k])}"${inv} aria-describedby="er-${f.k}">${err}</label>`;
    if (f.type === 'rates') {
      const cs = (P.dest || []).filter(c => CN[c]); const list = cs.length ? cs : ['au', 'ca', 'nz', 'uk'];
      return `<fieldset class="af wide"><legend>${lab}</legend><div class="arates">${list.map(c => { const cur = E.CUR[c], k = 'rate_' + cur; return `<label for="f-${k}">১ ${cur} = ৳<input id="f-${k}" name="${k}" data-rate="${cur}" type="text" inputmode="decimal" autocomplete="off" value="${esc((P.rates || {})[cur] || '')}"${errs[k] ? ' aria-invalid="true"' : ''} aria-describedby="er-${k}"><small class="ferr" id="er-${k}" role="alert">${errs[k] ? t(errs[k]) : ''}</small></label>`; }).join('')}</div></fieldset>`;
    }
    return `<label class="af" for="${id}">${lab}<input id="${id}" name="${f.k}" type="text"${f.mode ? ` inputmode="${f.mode}"` : ''} autocomplete="off" value="${esc(P[f.k])}"${f.ph ? ` placeholder="${esc(f.ph)}"` : ''}${inv} aria-describedby="er-${f.k}">${err}</label>`;
  }
  function chrome() {
    bar.style.width = Math.round((Math.min(step, 7) - 1) / 6 * 100) + '%';
    stepsEl.innerHTML = [1, 2, 3, 4, 5, 6, 7].map(i => `<li class="${i === step ? 'cur' : i < step ? 'done' : ''}"><button type="button" data-go="${i}"${i > step && !canJump(i) ? ' disabled' : ''} aria-label="${L() ? 'Step ' + i : 'ধাপ ' + i}"${i === step ? ' aria-current="step"' : ''}>${i < step ? '✓' : V.bn(i).replace(/./, d => L() ? String(i) : d)}</button><span>${t(i === 7 ? ['ফল', 'Results'] : STEPS[i].title)}</span></li>`).join('');
  }
  const canJump = i => { for (let s = 1; s < i && s <= LAST; s++) if (Object.keys(E.validateStep(s, P)).length) return false; return true; };
  function render(focus) {
    chrome(); lastShown = shown();
    if (step <= LAST) {
      const S = STEPS[step];
      app.innerHTML = `<form id="aForm" class="aform" novalidate><h2 id="aH" tabindex="-1">${t([`ধাপ ${V.bn(step)} / ৬: ${S.title[0]}`, `Step ${step} of 6: ${S.title[1]}`])}</h2>${S.note ? `<p class="anote">${t(S.note)}</p>` : ''}<div class="agrid">${S.fields.map(fieldHtml).join('')}</div>
        <div class="anav">${step > 1 ? `<button type="button" class="btn ghost" id="aBack">${t(['পেছনে', 'Back'])}</button>` : '<span></span>'}<button type="submit" class="btn solid">${step === LAST ? t(['ফল দেখাও', 'See my results']) : t(['পরের ধাপ', 'Next'])} →</button></div></form>`;
    } else app.innerHTML = results();
    if (focus) { const h = $('#aH'); if (h) h.focus({ preventScroll: true }); $('#assess').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
  }

  /* ---------- results ---------- */
  const LV = { strong: ['ভালো মিল', 'Strong'], moderate: ['মাঝামাঝি', 'Moderate'], weak: ['উন্নতি দরকার', 'Needs work'], info: ['আরও তথ্য দরকার', 'More information required'], review: ['ব্যক্তিগত যাচাই দরকার', 'Needs individual review'] };
  const badge = x => `<span class="ab ${x.level}">${t(LV[x.level])}</span>`;
  const bdt = n => { const f = V.bdt(n); return t([f.short ? f.short.bn : f.bn, f.short ? f.short.en : f.en]); };
  const money = (n, cur) => t([`${cur} ${V.bn(Math.round(n).toLocaleString('en-US'))}`, `${cur} ${Math.round(n).toLocaleString('en-US')}`]);
  const courseName = id => { const c = D.courses.find(x => x.id === id); return c ? `${esc(c.name)} · ${esc(c.inst)}` : id; };
  function results() {
    const R = E.assess(P, { courses: D.courses, funds: D.funds, subjects: D.subjects }, new Date());
    const top = `<h2 id="aH" tabindex="-1">${t(['তোমার ফলাফল', 'Your results'])}</h2>
      <p class="print-only aprt">Next Stop Abroad · ${t(['প্রোফাইল রিপোর্ট', 'Profile report'])} · ${new Date().toLocaleDateString(L() ? 'en-AU' : 'bn-BD')}</p>
      <div class="atools no-print"><button type="button" class="btn solid sm" id="aPrint">${t(['রিপোর্ট PDF / প্রিন্ট', 'Report as PDF / print'])}</button><label class="ck"><input type="checkbox" id="aParent"${parent ? ' checked' : ''}><span>${t(['অভিভাবকদের জন্য সহজ সারাংশ', 'Simple summary for parents'])}</span></label><button type="button" class="btn ghost sm" data-go="1">${t(['উত্তর বদলাও', 'Edit answers'])}</button></div>
      ${!R.complete ? `<p class="awarn">${t(['কিছু উত্তর বাকি বা ঠিক নেই, তাই কিছু ঘরে "আরও তথ্য দরকার" দেখাচ্ছে।', 'Some answers are missing or invalid, so some boxes say "More information required".'])}</p>` : ''}`;
    if (parent) return top + parentView(R) + foot();
    const prep = R.prep == null ? `<b>${t(LV.info)}</b>` : `<b>${t([V.bn(R.prep) + '%', R.prep + '%'])}</b>`;
    const cards = R.countries.map(x => `<article class="acard"><h3>${t(CN[x.c])}</h3><dl>
      <div><dt>${t(['একাডেমিক', 'Academic fit'])}</dt><dd>${badge(x.academic)}<small>${t(x.academic.why)}</small></dd></div>
      <div><dt>${t(['ইংরেজি', 'English readiness'])}</dt><dd>${badge(x.english)}<small>${t(x.english.why)}</small></dd></div>
      <div><dt>${t(['বাজেট', 'Budget fit'])}</dt><dd>${badge(x.budget)}<small>${t(x.budget.why)}</small>${x.cost ? `<small class="acost">${t(['প্রথম বছর আনুমানিক', 'First year, estimate'])}: <b>${money(x.cost.local, x.cost.cur)}</b> ≈ <b>${bdt(x.cost.bdt)}</b>${x.cost.gap ? ` · ${t(['ঘাটতি অন্তত', 'gap at least'])} <b>${bdt(x.cost.gap)}</b>` : ''}</small>` : ''}</dd></div>
      <div><dt>${t(['ইনটেক', 'Intakes'])}</dt><dd>${x.intakes.length ? x.intakes.map(m => t(MON[m - 1])).join(', ') + (x.intakeMatch === false ? ` <small>${t(['তোমার বাছাই করা মাসে যাচাই করা কোর্স শুরু হয় না', 'no verified course starts in your chosen month'])}</small>` : '') : `<small>${t(['যাচাই করা কোর্স নেই', 'no verified course'])}</small>`}</dd></div>
      <div><dt>${t(['যাচাই করা কোর্স', 'Verified courses'])}</dt><dd>${x.courses.length ? `<b>${t([V.bn(x.courses.length), String(x.courses.length)])}</b>` : `<small>${t(['তোমার লেভেল/বিষয়ে এখনো নেই', 'none yet for your level/subject'])}</small>`}</dd></div>
      <div><dt>${t(['প্রস্তুতি', 'Preparation'])}</dt><dd>${prep}</dd></div></dl></article>`).join('');
    const flags = R.flags.length ? `<section class="asec"><h3>${t(['ব্যক্তিগতভাবে দেখে নেওয়া ভালো', 'Worth an individual review'])}</h3><ul>${R.flags.map(f => `<li>${t(f)}</li>`).join('')}</ul><p class="tiny">${t(['এগুলো কোনো রেটিং কমায়নি। প্রতিটা পরিস্থিতি আলাদা, তাই আলাদা করে দেখা দরকার।', 'None of these lowered any rating. Each situation is different and needs its own look.'])}</p></section>` : '';
    const acts = `<section class="asec"><h3>${t(['এরপর কী করবে', 'What to do next'])}</h3><ol class="aacts">${R.actions.map(a => `<li><a href="${a[0] === '#step4' ? '#' : a[0]}"${a[0] === '#step4' ? ' data-go="4"' : ''}>${t(a[1])}</a></li>`).join('')}</ol></section>`;
    const crs = `<section class="asec"><h3>${t(['তোমার সাথে মেলে এমন যাচাই করা কোর্স', 'Verified courses to look at'])}</h3>${R.courses.length ? `<ul>${R.courses.map(id => `<li><a href="courses.html?q=${encodeURIComponent((D.courses.find(c => c.id === id) || {}).name || '')}">${courseName(id)}</a></li>`).join('')}</ul>` : `<p>${t(['তোমার বাছাই করা দেশ, লেভেল আর বিষয়ে এখনো কোনো কোর্স যাচাই শেষ হয়নি। অফিশিয়াল পেজ না পড়ে আমরা কোনো কোর্স দেখাই না।', 'No course has finished verification yet for your countries, level and subject. We never show a course before reading its official page.'])}</p>`}</section>`;
    const order = R.order && R.order.length > 1 ? `<section class="asec apick"><h3>${t(['আগে কোন দেশ দেখবে', 'Countries to look at first'])}</h3><ol class="aorder">${R.order.map((c, i) => `<li>${t(CN[c])}${i === 0 && R.topPick ? ` <span class="ab strong">${t(['তোমার উত্তরে সবচেয়ে ভালো মিল', 'Best match for your answers'])}</span>` : ''}</li>`).join('')}</ol><p class="tiny">${t(['নিচের রেটিংগুলো গুনে সাজানো; এটা ভর্তি বা ভিসার সম্ভাবনা নয়।', 'Ordered by the ratings below; this is not a chance of admission or a visa.'])}</p></section>` : '';
    const paths = R.pathways && R.pathways.length ? `<section class="asec"><h3>${t(['তোমার জন্য সম্ভাব্য পথ', 'Possible routes for you'])}</h3><div class="apaths">${R.pathways.map(x => `<article class="apath"><h4>${t(x.t)}</h4><p>${t(x.d)}</p>${x.href ? `<a href="${x.href}">${t(['দেখো', 'Look'])} →</a>` : ''}</article>`).join('')}</div><p class="tiny">${t(['এগুলো সাধারণ পথ। কোন প্রতিষ্ঠান কোন পথ দেয় আর শর্ত কী, তা প্রতিটা কোর্সের অফিশিয়াল পেজে মিলিয়ে নিতে হয়।', 'These are general routes. Which institution offers which route, and on what terms, must be checked on each course’s official page.'])} <a href="consult.html">${t(['তোমার জন্য সঠিক পথ বেছে নিতে কনসালটেশন বুক করো', 'Book a consultation to choose the right route'])}</a></p></section>` : '';
    return top + order + `<div class="acards">${cards}</div>` + paths + flags + acts + crs + how() + foot();
  }
  function parentView(R) {
    const rows = R.countries.filter(x => x.cost).map(x => { const months = x.c === 'uk' ? 9 : 12, liv = x.cost.living ? (x.cost.living.base ?? x.cost.living.amt) : 0; return `<tr><th scope="row">${t(CN[x.c])}</th><td>${bdt(x.cost.bdt)}</td><td>${bdt(V.toBdt(x.cost.tuition, x.cost.rate))}</td><td>${bdt(V.toBdt(liv / months, x.cost.rate))}</td></tr>`; }).join('');
    return `<section class="asec parent"><h3>অভিভাবকদের জন্য সহজ সারাংশ</h3>
      ${rows ? `<div class="scroll" tabindex="0" role="region" aria-label="Costs"><table class="cmp"><thead><tr><th></th><th scope="col">প্রথম বছরে মোট (আনুমানিক)</th><th scope="col">এর মধ্যে টিউশন</th><th scope="col">প্রতি মাসে থাকা-খাওয়া</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p>খরচ দেখাতে বাজেট আর বিনিময় হার দরকার। "উত্তর বদলাও" চেপে ৪ নম্বর ধাপে রেট বসাও।</p>`}
      <ul><li>টিউশন ধরা হয়েছে এই দেশে যাচাই করা সবচেয়ে কম টিউশনের কোর্স থেকে; অন্য কোর্সে বেশি হতে পারে।</li>
        <li>থাকা-খাওয়ার অঙ্ক সরকারের দেওয়া ন্যূনতম হিসাব; শহরভেদে আসল খরচ বেশি হতে পারে।</li>
        <li>যাওয়ার আগে সাধারণত টিউশনের একটা অংশ (ডিপোজিট), ভিসা ফি, স্বাস্থ্য বিমা আর বিমান ভাড়া দিতে হয়।</li>
        <li>টাকার দাম কমলে খরচ বাড়ে; ৫–১০% বাড়তি হাতে রাখা ভালো।</li>
        <li>পার্ট-টাইম কাজের আয়কে নিশ্চিত টাকা ধরবেন না। ভর্তি দেয় প্রতিষ্ঠান আর ভিসা দেয় সরকার; কেউ নিশ্চয়তা দিতে পারে না।</li></ul></section>`;
  }
  const how = () => `<details class="ahow"><summary>${t(['প্রতিটা রেটিং কীভাবে হিসাব হয়', 'How each rating is worked out'])}</summary><ul>
    <li>${t(['একাডেমিক: লেভেলের জন্য সাধারণ যোগ্যতা আছে কিনা, তারপর শতাংশ রেজাল্ট হলে নমুনা ন্যূনতম (ডিপ্লোমা ৫০%, ব্যাচেলর ৬০%, মাস্টার্স ৫৫%)। GPA/CGPA বদলানো হয় না। সব দেশে একই নিয়ম।', 'Academic: is your qualification the usual one for the level, then, for a percentage only, the sample minimum (Diploma 50%, Bachelor 60%, Master’s 55%). GPA/CGPA is never converted. Same rule in every country.'])}</li>
    <li>${t(['ইংরেজি: ওই দেশে তোমার লেভেলের যাচাই করা কোর্সের প্রকাশিত IELTS শর্তের সাথে মেলানো।', 'English: compared with the published IELTS requirement of verified courses at your level in that country.'])}</li>
    <li>${t(['বাজেট: যাচাই করা সবচেয়ে কম বার্ষিক টিউশন + সরকারের জীবনযাত্রার অঙ্ক, তোমার দেওয়া রেটে টাকায়, তোমার বাজেটের পরিসরের সাথে মেলানো।', 'Budget: lowest verified yearly tuition + the government living-cost figure, in taka at your rate, against your budget range.'])}</li>
    <li>${t(['প্রস্তুতি: ইংরেজির রেজাল্ট, আর্থিক কাগজ, অন্য কাগজ, কোর্স বাছাই আর আবেদনের পর্যায়ের গড়।', 'Preparation: the average of English result, financial documents, other documents, course choice and application stage.'])}</li>
    <li>${t(['ভর্তি বা ভিসার সম্ভাবনা কখনো হিসাব করা হয় না। নাগরিকত্ব, গ্যাপ, রিফিউজাল বা পরিবারের কারণে কোনো রেটিং কমানো হয় না।', 'Admission or visa chances are never calculated. No rating is lowered for nationality, a gap, a refusal or family circumstances.'])}</li></ul></details>`;
  const foot = () => `<p class="tiny adisc">${t(['এটা পরিকল্পনার জন্য শিক্ষামূলক ধারণা, ভর্তি, ভিসা, চাকরি বা PR-এর নিশ্চয়তা নয়। Next Stop Abroad নিবন্ধিত মাইগ্রেশন এজেন্ট নয়। যাচাই করা তথ্যের তারিখ:', 'This is educational guidance for planning, not a guarantee of admission, a visa, a job or PR. Next Stop Abroad is not a registered migration agent. Verified data as of:'])} ${t(D.asof)}. <a href="disclaimer.html">${t(['বিস্তারিত', 'Details'])}</a></p>
    <div class="anav no-print"><a class="btn ghost" href="journey.html">${t(['রোডম্যাপ বানাও', 'Build my roadmap'])}</a><a class="btn solid" href="consult.html">${t(['কনসালটেশন বুক করো', 'Book a consultation'])}</a></div>`;

  /* ---------- reading answers ---------- */
  function read() {
    const f = $('#aForm'); if (!f) return;
    for (const fd of STEPS[step].fields) {
      if (fd.type === 'chips') { let v = [...f.querySelectorAll(`input[name="${fd.k}"]:checked`)].map(i => i.value); P[fd.k] = v; }
      else if (fd.type === 'radio') { const r = f.querySelector(`input[name="${fd.k}"]:checked`); P[fd.k] = r ? r.value : ''; }
      else if (fd.type === 'rates') { P.rates = Object.assign({}, P.rates); f.querySelectorAll('[data-rate]').forEach(i => { P.rates[i.dataset.rate] = i.value.trim(); }); }
      else { const el = f.querySelector(`[name="${fd.k}"]`); if (el) P[fd.k] = el.value.trim(); }
    }
    // "not decided yet" with a country makes no sense: keep only one meaning
    if (P.dest.includes('undecided') && P.dest.length > 1) P.dest = P.dest.filter(x => x !== 'undecided');
  }
  const liveCheck = () => { errs = {}; const all = E.validateStep(step, P); for (const k in all) if (touched.has(k) || touched.has('*')) errs[k] = all[k]; };

  app.addEventListener('input', e => { if (!e.target.name) return; touched.add(e.target.name); read(); liveCheck(); persist(); for (const k of Object.keys(E.validateStep(step, P)).concat(Object.keys(errs))) { const el = $('#er-' + k); if (el) el.innerHTML = errs[k] ? t(errs[k]) : ''; } });
  // which conditional fields are on screen: re-draw the step when that changes (e.g. IELTS shows score boxes)
  const shown = () => JSON.stringify(step <= LAST ? STEPS[step].fields.map(f => f.show ? !!f.show(P) : 1) : []);
  let lastShown = '';
  app.addEventListener('change', e => { if (!e.target.name) return; touched.add(e.target.name); read(); liveCheck(); persist(); if (shown() !== lastShown || e.target.name === 'dest') { const pos = e.target.name; render(); const el = app.querySelector(`[name="${pos}"]`); if (el) el.focus(); } });
  app.addEventListener('submit', e => {
    e.preventDefault(); read(); touched.add('*'); errs = E.validateStep(step, P);
    if (Object.keys(errs).length) { render(); const k = Object.keys(errs)[0], el = app.querySelector(`[name="${k}"], [name="rate_${k}"], #f-${k}`); if (el) el.focus(); return; }
    errs = {}; touched = new Set(); step = step + 1; persist(); render(true);
  });
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g && (app.contains(g) || stepsEl.contains(g))) { e.preventDefault(); if (step <= LAST) read(); const n = +g.dataset.go; if (n <= step || canJump(n)) { step = n; errs = {}; touched = new Set(); render(true); } return; }
    if (e.target.closest('#aBack')) { read(); step = Math.max(1, step - 1); errs = {}; touched = new Set(); render(true); }
    if (e.target.closest('#aPrint')) { try { window.print(); } catch (err) {} }
  });
  app.addEventListener('change', e => { if (e.target.id === 'aParent') { parent = e.target.checked; render(); $('#aParent') && $('#aParent').focus(); } });

  /* ---------- save / clear ---------- */
  const save = $('#aSave'), clear = $('#aClear'), msg = $('#aSaveMsg');
  save.checked = saveOn;
  save.addEventListener('change', () => { saveOn = save.checked; if (saveOn) { persist(); msg.innerHTML = t(['এই ডিভাইসে সেভ হচ্ছে। আমাদের কাছে কিছু যায় না।', 'Saving on this device. Nothing is sent to us.']); } else { store.del(KEY); msg.innerHTML = t(['এই ডিভাইস থেকে মুছে দেওয়া হয়েছে।', 'Removed from this device.']); } });
  clear.addEventListener('click', () => { store.del(KEY); P = E.blank(); step = 1; errs = {}; touched = new Set(); saveOn = false; save.checked = false; parent = false; msg.innerHTML = t(['সব উত্তর মুছে ফেলা হয়েছে।', 'All answers cleared.']); render(true); });

  // language switch: answers are kept, only the words change
  const langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', () => setTimeout(() => { if (step <= LAST) read(); render(); }, 0));
  // the printed report shows how each rating is worked out
  window.addEventListener('beforeprint', () => document.querySelectorAll('.ahow').forEach(d => { d.open = true; }));
  render();
})();
