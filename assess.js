/* Free profile assessment: 3-step wizard on top of profile-engine.js.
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
  // One short page: only what the results need. Countries: all four are compared. Level: worked out.
  const STEPS = [
    null,
    { title: ['তোমার তথ্য', 'Your details'], fields: [
      { k: 'ssc', type: 'text', mode: 'decimal', label: ['SSC GPA (৫-এর মধ্যে)', 'SSC GPA (out of 5)'], ph: '4.50' },
      { k: 'hsc', type: 'text', mode: 'decimal', label: ['HSC GPA (৫-এর মধ্যে)', 'HSC GPA (out of 5)'], ph: '4.25' },
      { k: 'bach', type: 'radio', label: ['সর্বোচ্চ পড়াশোনা', 'Highest study'], opts: [O('no', 'HSC পর্যন্ত', 'Up to HSC'), O('studying', 'ব্যাচেলর চলছে', 'Bachelor’s in progress'), O('done', 'ব্যাচেলর শেষ', 'Bachelor’s finished'), O('master', 'মাস্টার্স শেষ', 'Master’s finished')] },
      { k: 'cgpa', type: 'text', mode: 'decimal', label: ['সর্বশেষ ডিগ্রির CGPA (৪-এর মধ্যে)', 'CGPA of your latest degree (out of 4)'], show: p => ['studying', 'done', 'master'].includes(p.bach) },
      { k: 'gapYears', type: 'text', mode: 'numeric', label: ['স্টাডি গ্যাপ (বছর)', 'Study gap (years)'], ph: '0', opt: true },
      { k: 'engOverall', type: 'text', mode: 'decimal', label: ['IELTS ওভারঅল (দাওনি হলে ফাঁকা রাখো)', 'IELTS overall (leave blank if not taken)'], opt: true },
      { k: 'engLowest', type: 'text', mode: 'decimal', label: ['IELTS সবচেয়ে কম ব্যান্ড', 'IELTS lowest band'], opt: true },
      { k: 'budget', type: 'select', label: ['প্রথম বছরের মোট বাজেট', 'Total budget for the first year'], opts: [O('', 'বাছাই করো', 'Choose'), O('u20', '২০ লাখ টাকার কম', 'Under 20 lakh BDT'), O('20-30', '২০–৩০ লাখ টাকা', '20 to 30 lakh BDT'), O('30-50', '৩০–৫০ লাখ টাকা', '30 to 50 lakh BDT'), O('50+', '৫০ লাখ টাকার বেশি', 'Over 50 lakh BDT'), O('unsure', 'এখনো জানি না', 'Not sure yet')] }
    ] }
  ];
  // Sample exchange rates for the taka estimate (the same sample rates as the homepage planner). Shown as sample.
  const SAMPLE_RATE = { AUD: 80, CAD: 88, NZD: 72, GBP: 160 };
  // Main intakes per country, as in the homepage country table (each course sets its own start dates).
  const INTAKE = { au: ['ফেব্রুয়ারি ও জুলাই', 'February and July'], ca: ['সেপ্টেম্বর, জানুয়ারি ও মে', 'September, January and May'], nz: ['ফেব্রুয়ারি ও জুলাই', 'February and July'], uk: ['সেপ্টেম্বর ও জানুয়ারি', 'September and January'] };
  const blankIs = v => v == null || String(v).trim() === '';
  function vstep() {
    const e = {};
    if (blankIs(P.ssc)) e.ssc = ['SSC GPA লেখো।', 'Enter your SSC GPA.']; else { const r = V.academic('gpa5', P.ssc); if (!r.ok) e.ssc = r.err; }
    if (blankIs(P.hsc)) e.hsc = ['HSC GPA লেখো।', 'Enter your HSC GPA.']; else { const r = V.academic('gpa5', P.hsc); if (!r.ok) e.hsc = r.err; }
    if (!P.bach) e.bach = ['সর্বোচ্চ পড়াশোনা বেছে নাও।', 'Choose your highest study.'];
    if (['studying', 'done', 'master'].includes(P.bach)) { if (blankIs(P.cgpa)) e.cgpa = ['CGPA লেখো।', 'Enter your CGPA.']; else { const r = V.academic('cgpa4', P.cgpa); if (!r.ok) e.cgpa = r.err; } }
    if (!blankIs(P.gapYears)) { const r = V.wholeNumber(P.gapYears, 0, 40, ['স্টাডি গ্যাপ', 'Study gap']); if (!r.ok) e.gapYears = r.err; }
    if (!blankIs(P.engOverall)) { const r = V.ielts({ overall: P.engOverall, lowest: P.engLowest }); if (!r.ok) e[/lowest/i.test(r.err[1]) ? 'engLowest' : 'engOverall'] = r.err; }
    if (!P.budget) e.budget = ['বাজেটের পরিসর বেছে নাও (না জানলে "এখনো জানি না")।', 'Choose a budget range (or "not sure yet").'];
    return e;
  }
  // Turn the short answers into the engine's profile (no GPA is converted into anything).
  function toEngine(a) {
    const done = a.bach === 'done' || a.bach === 'master';
    return Object.assign({}, a, {
      dest: [], level: done ? 'pg' : 'ug', qual: a.bach === 'master' ? 'master' : done ? 'bachelor' : 'hsc',
      scale: done ? 'cgpa4' : 'gpa5', result: done ? a.cgpa : a.hsc,
      engTest: blankIs(a.engOverall) ? 'none' : 'ielts', rates: SAMPLE_RATE, subject: ''
    });
  }
  const LAST = 1; // step 2 = results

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
    bar.style.width = Math.round((Math.min(step, LAST + 1) - 1) / LAST * 100) + '%';
    stepsEl.innerHTML = Array.from({ length: LAST + 1 }, (_, n) => n + 1).map(i => `<li class="${i === step ? 'cur' : i < step ? 'done' : ''}"><button type="button" data-go="${i}"${i > step && !canJump(i) ? ' disabled' : ''} aria-label="${L() ? 'Step ' + i : 'ধাপ ' + i}"${i === step ? ' aria-current="step"' : ''}>${i < step ? '✓' : V.bn(i).replace(/./, d => L() ? String(i) : d)}</button><span>${t(i === LAST + 1 ? ['ফল', 'Results'] : STEPS[i].title)}</span></li>`).join('');
  }
  const canJump = i => { for (let s = 1; s < i && s <= LAST; s++) if (Object.keys(vstep(s)).length) return false; return true; };
  function render(focus) {
    chrome(); lastShown = shown();
    if (step <= LAST) {
      const S = STEPS[step];
      app.innerHTML = `<form id="aForm" class="aform" novalidate><h2 id="aH" tabindex="-1">${t([S.title[0], S.title[1]])}</h2>${S.note ? `<p class="anote">${t(S.note)}</p>` : ''}<div class="agrid">${S.fields.map(fieldHtml).join('')}</div>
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
    const R = E.assess(toEngine(P), { courses: D.courses, funds: D.funds, subjects: D.subjects }, new Date());
    const top = `<h2 id="aH" tabindex="-1">${t(['তোমার ফলাফল', 'Your results'])}</h2>
      <p class="print-only aprt">Next Stop Abroad · ${t(['প্রোফাইল রিপোর্ট', 'Profile report'])} · ${new Date().toLocaleDateString(L() ? 'en-AU' : 'bn-BD')}</p>
      <div class="atools no-print"><button type="button" class="btn solid sm" id="aPrint">${t(['রিপোর্ট PDF / প্রিন্ট', 'Report as PDF / print'])}</button><label class="ck"><input type="checkbox" id="aParent"${parent ? ' checked' : ''}><span>${t(['অভিভাবকদের জন্য সহজ সারাংশ', 'Simple summary for parents'])}</span></label><button type="button" class="btn ghost sm" data-go="1">${t(['উত্তর বদলাও', 'Edit answers'])}</button></div>
      ${Object.keys(vstep()).length ? `<p class="awarn">${t(['কিছু উত্তর বাকি বা ঠিক নেই, তাই কিছু ঘরে "আরও তথ্য দরকার" দেখাচ্ছে।', 'Some answers are missing or invalid, so some boxes say "More information required".'])}</p>` : ''}`;
    if (parent) return top + parentView(R) + foot();
    const prep = R.prep == null ? `<b>${t(LV.info)}</b>` : `<b>${t([V.bn(R.prep) + '%', R.prep + '%'])}</b>`;
    const cards = R.countries.map(x => `<article class="acard"><h3>${t(CN[x.c])}</h3><dl>
      <div><dt>${t(['একাডেমিক', 'Academic fit'])}</dt><dd>${badge(x.academic)}<small>${t(x.academic.why)}</small></dd></div>
      <div><dt>${t(['ইংরেজি', 'English readiness'])}</dt><dd>${badge(x.english)}<small>${t(x.english.why)}</small></dd></div>
      <div><dt>${t(['বাজেট', 'Budget fit'])}</dt><dd>${badge(x.budget)}<small>${t(x.budget.why)}</small>${x.cost ? `<small class="acost">${t(['প্রথম বছর আনুমানিক', 'First year, estimate'])}: <b>${money(x.cost.local, x.cost.cur)}</b> ≈ <b>${bdt(x.cost.bdt)}</b>${x.cost.gap ? ` · ${t(['ঘাটতি অন্তত', 'gap at least'])} <b>${bdt(x.cost.gap)}</b>` : ''}</small>` : ''}</dd></div>
      <div><dt>${t(['সাধারণ ইনটেক', 'Main intakes'])}</dt><dd>${t(INTAKE[x.c])}${x.intakes.length ? `<small>${t(['আমাদের যাচাই করা কোর্সগুলোর ক্লাস শুরু:', 'Our verified courses start in:'])} ${x.intakes.map(m => t(MON[m - 1])).join(', ')}</small>` : ''}</dd></div>
      <div><dt>${t(['যাচাই করা কোর্স', 'Verified courses'])}</dt><dd>${x.courses.length ? `<b>${t([V.bn(x.courses.length), String(x.courses.length)])}</b>` : `<small>${t(['তোমার লেভেল/বিষয়ে এখনো নেই', 'none yet for your level/subject'])}</small>`}</dd></div></dl></article>`).join('');
    const flags = R.flags.length ? `<section class="asec"><h3>${t(['ব্যক্তিগতভাবে দেখে নেওয়া ভালো', 'Worth an individual review'])}</h3><ul>${R.flags.map(f => `<li>${t(f)}</li>`).join('')}</ul><p class="tiny">${t(['এগুলো কোনো রেটিং কমায়নি। প্রতিটা পরিস্থিতি আলাদা, তাই আলাদা করে দেখা দরকার।', 'None of these lowered any rating. Each situation is different and needs its own look.'])}</p></section>` : '';
    const acts = `<section class="asec"><h3>${t(['এরপর কী করবে', 'What to do next'])}</h3><ol class="aacts">${R.actions.map(a => `<li><a href="${a[0] === '#step4' ? '#' : a[0]}"${a[0] === '#step4' ? ' data-go="1"' : ''}>${t(a[1])}</a></li>`).join('')}</ol></section>`;
    const crs = `<section class="asec"><h3>${t(['তোমার সাথে মেলে এমন যাচাই করা কোর্স', 'Verified courses to look at'])}</h3>${R.courses.length ? `<ul>${R.courses.map(id => `<li><a href="courses.html?q=${encodeURIComponent((D.courses.find(c => c.id === id) || {}).name || '')}">${courseName(id)}</a></li>`).join('')}</ul>` : `<p>${t(['তোমার বাছাই করা দেশ, লেভেল আর বিষয়ে এখনো কোনো কোর্স যাচাই শেষ হয়নি। অফিশিয়াল পেজ না পড়ে আমরা কোনো কোর্স দেখাই না।', 'No course has finished verification yet for your countries, level and subject. We never show a course before reading its official page.'])}</p>`}</section>`;
    const order = R.order && R.order.length > 1 ? `<section class="asec apick"><h3>${t(['আগে কোন দেশ দেখবে', 'Countries to look at first'])}</h3><ol class="aorder">${R.order.map((c, i) => `<li>${t(CN[c])}${i === 0 && R.topPick ? ` <span class="ab strong">${t(['তোমার উত্তরে সবচেয়ে ভালো মিল', 'Best match for your answers'])}</span>` : ''}</li>`).join('')}</ol><p class="tiny">${t(['নিচের রেটিংগুলো গুনে সাজানো; এটা ভর্তি বা ভিসার সম্ভাবনা নয়।', 'Ordered by the ratings below; this is not a chance of admission or a visa.'])}</p></section>` : '';
    const paths = R.pathways && R.pathways.length ? `<section class="asec"><h3>${R.academic && R.academic.level === 'review' ? t(['সরাসরি ভর্তি না হলে যে পথগুলো আছে', 'Routes if direct entry does not work out']) : t(['তোমার জন্য সম্ভাব্য পথ', 'Possible routes for you'])}</h3><div class="apaths">${R.pathways.map(x => `<article class="apath"><h4>${t(x.t)}</h4><p>${t(x.d)}</p>${x.href ? `<a href="${x.href}">${t(['দেখো', 'Look'])} →</a>` : ''}</article>`).join('')}</div><p class="tiny">${t(['এগুলো সাধারণ পথ। কোন প্রতিষ্ঠান কোন পথ দেয় আর শর্ত কী, তা প্রতিটা কোর্সের অফিশিয়াল পেজে মিলিয়ে নিতে হয়।', 'These are general routes. Which institution offers which route, and on what terms, must be checked on each course’s official page.'])} <a href="consult.html">${t(['তোমার জন্য সঠিক পথ বেছে নিতে কনসালটেশন বুক করো', 'Book a consultation to choose the right route'])}</a></p></section>` : '';
    const rateNote = `<p class="tiny">${t([`টাকার হিসাব নমুনা রেটে: ১ AUD = ৳${V.bn(SAMPLE_RATE.AUD)}, ১ CAD = ৳${V.bn(SAMPLE_RATE.CAD)}, ১ NZD = ৳${V.bn(SAMPLE_RATE.NZD)}, ১ GBP = ৳${V.bn(SAMPLE_RATE.GBP)}। আজকের রেটে আলাদা হতে পারে; নিজের রেটে হিসাব করতে <a href="index.html#budget">খরচ পরিকল্পনা</a> দেখো।`, `Taka figures use sample rates: 1 AUD = BDT ${SAMPLE_RATE.AUD}, 1 CAD = BDT ${SAMPLE_RATE.CAD}, 1 NZD = BDT ${SAMPLE_RATE.NZD}, 1 GBP = BDT ${SAMPLE_RATE.GBP}. Today’s rate may differ; use the <a href="index.html#budget">cost planner</a> with your own rate.`])}</p>`;
    const phd = P.bach === 'master' ? `<section class="asec"><h3>${t(['তোমার জন্য পরের ধাপ: পিএইচডি', 'Your next level: a PhD'])}</h3><div class="apaths">
      <article class="apath"><h4>${t(['সুপারভাইজার খোঁজো', 'Find a supervisor'])}</h4><p>${t(['পিএইচডিতে সাধারণত আগে একজন সুপারভাইজারের সম্মতি লাগে। তোমার বিষয়ে যিনি গবেষণা করেন, তাঁর প্রোফাইল পড়ে সংক্ষিপ্ত ইমেইল করো।', 'A PhD usually needs a supervisor to agree first. Read the profiles of researchers in your field and send a short email.'])}</p></article>
      <article class="apath"><h4>${t(['রিসার্চ প্রপোজাল', 'Research proposal'])}</h4><p>${t(['কী গবেষণা করবে, কেন জরুরি আর কীভাবে করবে, তা ২–৪ পাতায় লেখো। মাস্টার্সের থিসিস বা প্রকাশনা থাকলে সেটা সবচেয়ে বড় শক্তি।', 'Write 2 to 4 pages on what you will research, why it matters and how. A master’s thesis or publications are your strongest evidence.'])}</p></article>
      <article class="apath"><h4>${t(['রিসার্চ স্কলারশিপ', 'Research scholarships'])}</h4><p>${t(['অনেক বিশ্ববিদ্যালয় পিএইচডির টিউশন আর জীবনযাত্রার খরচের জন্য স্কলারশিপ দেয়; শেষ তারিখ সাধারণত ভর্তির অনেক আগে। প্রতিটা বিশ্ববিদ্যালয়ের পেজে দেখো।', 'Many universities fund PhD tuition and living costs through scholarships, usually with deadlines well before the start. Check each university’s page.'])}</p></article>
      <article class="apath"><h4>${t(['ইংরেজি আর সময়', 'English and timing'])}</h4><p>${t(['পিএইচডিতে IELTS-এর শর্ত সাধারণত মাস্টার্সের সমান বা বেশি। সুপারভাইজার আর স্কলারশিপের জন্য ৯–১২ মাস আগে শুরু করো।', 'PhD English requirements are usually the same as or higher than a master’s. Start 9 to 12 months ahead for supervisor and scholarship time.'])}</p></article>
      </div><p class="tiny">${t(['এটা সাধারণ নির্দেশনা; প্রতিটা বিশ্ববিদ্যালয়ের নিয়ম আলাদা।', 'This is general guidance; every university’s rules differ.'])} <a href="consult.html">${t(['পিএইচডি পরিকল্পনা নিয়ে কনসালটেশন বুক করো', 'Book a consultation about a PhD plan'])}</a></p></section>` : '';
    return top + order + `<div class="acards">${cards}</div>` + rateNote + phd + (P.bach === 'master' ? '' : paths) + flags + acts + crs + how() + foot();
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
  const liveCheck = () => { errs = {}; const all = vstep(step); for (const k in all) if (touched.has(k) || touched.has('*')) errs[k] = all[k]; };

  app.addEventListener('input', e => { if (!e.target.name) return; touched.add(e.target.name); read(); liveCheck(); persist(); for (const k of Object.keys(vstep(step)).concat(Object.keys(errs))) { const el = $('#er-' + k); if (el) el.innerHTML = errs[k] ? t(errs[k]) : ''; } });
  // which conditional fields are on screen: re-draw the step when that changes (e.g. IELTS shows score boxes)
  const shown = () => JSON.stringify(step <= LAST ? STEPS[step].fields.map(f => f.show ? !!f.show(P) : 1) : []);
  let lastShown = '';
  app.addEventListener('change', e => { if (!e.target.name) return; touched.add(e.target.name); read(); liveCheck(); persist(); if (shown() !== lastShown || e.target.name === 'dest') { const pos = e.target.name; render(); const el = app.querySelector(`[name="${pos}"]`); if (el) el.focus(); } });
  app.addEventListener('submit', e => {
    e.preventDefault(); read(); touched.add('*'); errs = vstep(step);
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
