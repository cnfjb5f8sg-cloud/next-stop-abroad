/* Student profile engine: one set of answers, reused by every tool.
   Pure functions, no page code (tested in Node: node tests/profile-engine.test.js).

   HOW EACH RATING IS WORKED OUT (shown to students on the results page too):
   - Academic fit: is the highest qualification the usual one for the chosen level
     (Diploma or Bachelor: HSC / A Level or higher; Master's: a bachelor's degree)? Then, for a
     percentage result only, compare with SAMPLE minimums (Diploma 50%, Bachelor 60%, Master's 55%).
     GPA/CGPA and other systems are never converted: they get "Needs individual review".
     This is the same for every country, because course-specific entry rules must be read per course.
   - English readiness: compare the IELTS result with the published requirement of the VERIFIED
     courses at that level (and subject, if chosen) in that country. Meets at least one: Strong.
     Within half a band of the lowest requirement: Needs improvement. Further below: Needs a higher score.
     PTE/TOEFL, a booked test or no test: More information required (compare on the course page).
   - Budget fit: lowest verified tuition a year for that level/subject in that country + the
     government living-cost figure (+ Australia's travel figure), converted with the student's own
     exchange rate, compared with the student's budget range. Not the real total: other courses cost more.
   - Intakes: months the matching verified courses start.
   - Preparation progress: English result, financial documents, other documents, course choice
     and application stage, averaged. Same for every country.
   Never: admission chances, visa chances, PR, or penalties for nationality, study gaps, refusals
   or family circumstances. Those are flagged for an individual review instead. */
(function (root, factory) {
  const api = factory(typeof require === 'function' && typeof module !== 'undefined' ? require('./validate.js') : root.NSV);
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NSPE = api;
})(typeof window !== 'undefined' ? window : globalThis, function (V) {
  'use strict';
  const B = (bn, en) => [bn, en];
  const COUNTRIES = ['au', 'ca', 'nz', 'uk'];
  const CUR = { au: 'AUD', ca: 'CAD', nz: 'NZD', uk: 'GBP' };
  const QRANK = { ssc: 1, olevel: 1, hsc: 2, alevel: 2, diploma: 2.5, bachelor: 3, master: 4, other: null };
  const NEED = { dip: 2, ug: 2, pg: 3 };
  const SAMPLE_MIN = { dip: 50, ug: 60, pg: 55 }; // sample rule, same as the homepage checker
  const BUDGET = { u20: [0, 2e6], '20-30': [2e6, 3e6], '30-50': [3e6, 5e6], '50+': [5e6, Infinity] };
  const GAP_REVIEW = { dip: 2, ug: 2, pg: 5 };

  function blank() {
    return { age: '', nationality: '', residence: '', status: '', dest: [], qual: '', major: '', gradYear: '', scale: '', result: '', backlogs: '', gapYears: '', workYears: '',
      engTest: '', engDate: '', engOverall: '', engLowest: '', toeflVer: 'band6', engPrep: '', budget: '', sponsor: '', scholarship: '', finDocs: '', rates: {},
      level: '', subject: '', career: '', intake: '', cityPref: '', prevApply: '', refusal: '', prevAbroad: '', stage: '', docs: '', dependants: '' };
  }

  /* ---------- per-step checks: { field: [bn, en] } ---------- */
  const req = (p, k, msg, errs) => { const v = p[k]; if (v == null || v === '' || (Array.isArray(v) && !v.length)) errs[k] = msg; };
  function validateStep(step, p) {
    const e = {};
    if (step === 1) {
      req(p, 'dest', B('অন্তত একটা দেশ বাছো (নিশ্চিত না হলে "এখনো ঠিক করিনি")।', 'Choose at least one country (or "not decided yet").'), e);
      if (String(p.age).trim() !== '') { const r = V.wholeNumber(p.age, 14, 70, B('বয়স', 'Age')); if (!r.ok) e.age = r.err; }
    }
    if (step === 2) {
      req(p, 'qual', B('সর্বোচ্চ পড়াশোনা বেছে নাও।', 'Choose your highest qualification.'), e);
      if (p.scale && p.scale !== 'other' && String(p.result).trim() !== '') { const r = V.academic(p.scale, p.result); if (!r.ok) e.result = r.err; }
      if (String(p.result).trim() !== '' && !p.scale) e.scale = B('রেজাল্টের ধরন বেছে নাও।', 'Choose how your result is graded.');
      if (String(p.gradYear).trim() !== '') { const y = new Date().getFullYear(); const r = V.wholeNumber(p.gradYear, 1980, y + 6, B('পাসের বছর', 'Graduation year')); if (!r.ok) e.gradYear = r.err; }
      if (String(p.gapYears).trim() !== '') { const r = V.wholeNumber(p.gapYears, 0, 40, B('স্টাডি গ্যাপ', 'Study gap')); if (!r.ok) e.gapYears = r.err; }
      if (String(p.workYears).trim() !== '') { const r = V.wholeNumber(p.workYears, 0, 50, B('কাজের অভিজ্ঞতা', 'Work experience')); if (!r.ok) e.workYears = r.err; }
    }
    if (step === 3) {
      req(p, 'engTest', B('ইংরেজি টেস্টের অবস্থা বেছে নাও।', 'Choose your English test status.'), e);
      const scored = ['ielts', 'pte', 'toefl'].includes(p.engTest);
      if (scored) {
        const r = p.engTest === 'ielts' ? V.ielts({ overall: p.engOverall, lowest: p.engLowest }) : p.engTest === 'pte' ? V.pte({ overall: p.engOverall, lowest: p.engLowest }) : V.toefl({ overall: p.engOverall, version: p.toeflVer });
        if (!r.ok) e[/lowest|section|skill/i.test(r.err[1]) ? 'engLowest' : 'engOverall'] = r.err;
        const d = V.testDate(p.engDate, 'taken'); if (!d.ok) e.engDate = d.err;
      }
      if (p.engTest === 'booked') { const d = V.testDate(p.engDate, 'booked'); if (!d.ok) e.engDate = d.err; }
    }
    if (step === 4) {
      req(p, 'budget', B('বাজেটের পরিসর বেছে নাও (না জানলে "এখনো জানি না")।', 'Choose a budget range (or "not sure yet").'), e);
      for (const c of COUNTRIES) { const v = (p.rates || {})[CUR[c]]; if (v != null && String(v).trim() !== '') { const r = V.rate(v, CUR[c]); if (!r.ok) e['rate_' + CUR[c]] = r.err; } }
    }
    if (step === 5) {
      req(p, 'level', B('কোন লেভেলে পড়তে চাও, বেছে নাও।', 'Choose the level you want to study.'), e);
      if (p.intake && !/^\d{4}-\d{2}$/.test(p.intake)) e.intake = B('ইনটেক মাস বেছে নাও।', 'Choose an intake month.');
    }
    return e;
  }
  const validateAll = p => { const out = {}; for (let s = 1; s <= 6; s++) Object.assign(out, validateStep(s, p)); return out; };

  /* ---------- helpers ---------- */
  const okNum = (v, f) => { const r = f(v); return r && r.ok ? r.value : null; };
  function matching(p, courses, c, search, subjects) {
    let list = courses.filter(x => x.status === 'published' && x.c === c && (!p.level || x.lvl === p.level));
    if (p.subject && p.subject !== 'any') list = list.filter(x => x.subj.includes(p.subject) || (p.subject === 'it' && x.subj.includes('data')));
    return list;
  }
  const monthsAhead = (m, today) => ((m - (today.getMonth() + 1) + 12) % 12) || 12;
  function livingCost(c, funds, p) {
    const f = funds[c]; if (!f) return null;
    if (c === 'uk') return { amt: (p.cityPref === 'london' ? f.london : f.other) * 9, base: (p.cityPref === 'london' ? f.london : f.other) * 9, txt: p.cityPref === 'london' ? B('লন্ডনে ৯ মাস (GOV.UK)', '9 months in London (GOV.UK)') : B('লন্ডনের বাইরে ৯ মাস (GOV.UK)', '9 months outside London (GOV.UK)') };
    return { amt: f.amt + (f.extra ? f.extra.amt : 0), base: f.amt, txt: f.txt };
  }

  /* ---------- the assessment ---------- */
  function assess(p, data, today) {
    today = today || new Date();
    const { courses, funds, subjects } = data;
    const errors = validateAll(p);
    const R = { complete: !Object.keys(errors).length, errors, countries: [], flags: [], actions: [], courses: [], prep: null, academic: null };
    const dests = (p.dest || []).filter(c => COUNTRIES.includes(c));
    const show = dests.length ? dests : COUNTRIES;

    /* academic (same for every country) */
    const rank = QRANK[p.qual];
    const acad = okNum(p.scale && p.scale !== 'other' ? p.result : '', v => p.scale ? V.academic(p.scale, v) : null);
    let A;
    if (!p.level || !p.qual) A = { level: 'info', why: B('পড়াশোনা আর লক্ষ্য লেভেল দাওনি, তাই বলা যাচ্ছে না।', 'Your qualification or target level is missing, so this cannot be worked out.') };
    else if (rank == null) A = { level: 'review', why: B('এই ধরনের যোগ্যতা প্রতিটা প্রতিষ্ঠান নিজের মতো দেখে; ব্যক্তিগতভাবে যাচাই দরকার।', 'Institutions assess this qualification individually; it needs a personal review.') };
    else if (rank < NEED[p.level]) A = { level: 'weak', why: p.level === 'pg' ? B('মাস্টার্সে সাধারণত আগে ব্যাচেলর লাগে। Pre-Masters বা Graduate Diploma পথ দেখো।', 'A master’s usually needs a bachelor’s first. Look at Pre-Masters or Graduate Diploma routes.') : B('এই লেভেলে সাধারণত আগে HSC বা A Level লাগে। Foundation পথ দেখো।', 'This level usually needs HSC or A Levels first. Look at Foundation routes.') };
    else if (!p.scale || String(p.result).trim() === '') A = { level: 'info', why: B('যোগ্যতার ধাপ ঠিক আছে; রেজাল্ট দিলে আরও বলা যাবে।', 'Your qualification is the usual one for this level; add your result for more.') };
    else if (p.scale !== 'pct') A = { level: 'review', why: B('GPA/CGPA শতাংশে বদলানো হয় না; প্রতিটা প্রতিষ্ঠান নিজের নিয়মে দেখে। ব্যক্তিগতভাবে যাচাই দরকার।', 'GPA/CGPA is not converted to a percentage; each institution assesses it its own way. It needs a personal review.') };
    else if (acad == null) A = { level: 'info', why: B('রেজাল্টটা ঠিক নেই, আগে ঠিক করো।', 'Your result is not valid; fix it first.') };
    else if (acad.value >= SAMPLE_MIN[p.level]) A = { level: 'strong', why: B(`রেজাল্ট ${V.bn(acad.value)}% নমুনা ন্যূনতম ${V.bn(SAMPLE_MIN[p.level])}%-এর সমান বা বেশি।`, `Your ${acad.value}% meets the sample minimum of ${SAMPLE_MIN[p.level]}%.`) };
    else if (acad.value >= SAMPLE_MIN[p.level] - 10) A = { level: 'moderate', why: p.level === 'pg' ? B('রেজাল্ট নমুনা ন্যূনতমের একটু নিচে; Pre-Masters বা Graduate Certificate পথ থাকতে পারে।', 'Your result is a little below the sample minimum; a Pre-Masters or Graduate Certificate route may suit.') : B('রেজাল্ট নমুনা ন্যূনতমের একটু নিচে; Foundation বা Diploma পথ থাকতে পারে।', 'Your result is a little below the sample minimum; a Foundation or Diploma route may suit.') };
    else A = { level: 'weak', why: B('রেজাল্ট নমুনা ন্যূনতমের অনেক নিচে; নিচের লেভেল থেকে শুরু করা ভালো হতে পারে।', 'Your result is well below the sample minimum; starting one level lower may suit.') };
    R.academic = A;

    /* English values */
    const isIelts = p.engTest === 'ielts';
    const iel = isIelts ? V.ielts({ overall: p.engOverall, lowest: p.engLowest }) : null;

    for (const c of show) {
      const list = matching(p, courses, c, null, subjects);
      const card = { c, courses: list.map(x => x.id), academic: A };
      // English
      // Specialist courses (nursing, teaching, social work) set their own higher English rules. Unless the student
      // chose that subject, they are not used to rate general English readiness.
      const SPECIALIST = ['nurse', 'teach', 'sw'];
      const general = x => !x.subj.some(k => SPECIALIST.includes(k)) || (p.subject && SPECIALIST.includes(p.subject));
      const withEng = list.filter(x => x.eng && general(x));
      const specialOnly = !withEng.length && list.some(x => x.eng && !general(x));
      const names = cs => cs.map(x => `${x.name} (${x.short || x.inst}): IELTS ${x.eng.ielts.toFixed(1)}`).join('; ');
      if (!p.engTest || ['none', 'booked', 'waiting'].includes(p.engTest)) card.english = { level: 'info', why: B('এখনো রেজাল্ট নেই; রেজাল্ট এলে দেখো।', 'No result yet; check again when you have one.') };
      else if (p.engTest === 'exempt') card.english = { level: 'review', why: B('ছাড় পাওয়া যাবে কিনা প্রতিটা প্রতিষ্ঠান নিজে নিশ্চিত করে।', 'Each institution confirms whether an exemption applies.') };
      else if (!isIelts) card.english = { level: 'info', why: B('PTE/TOEFL-এর শর্ত কোর্সভেদে আলাদা; কোর্সের পেজে মিলিয়ে নাও।', 'PTE/TOEFL requirements differ by course; compare on the course page.') };
      else if (!iel || !iel.ok) card.english = { level: 'info', why: B('IELTS স্কোর ঠিক নেই, আগে ঠিক করো।', 'Your IELTS score is not valid; fix it first.') };
      else if (specialOnly) card.english = { level: 'info', why: B(`আমাদের যাচাই করা তালিকায় এই লেভেলে এখানে শুধু বিশেষায়িত কোর্স আছে (${names(list.filter(x => x.eng))}), যার ইংরেজির শর্ত বেশি। অন্য কোর্সের শর্ত আলাদা; কোর্সের পেজে দেখো।`, `Our verified list only has specialist courses at this level here (${names(list.filter(x => x.eng))}), which ask for more. Other courses differ; check the course page.`) };
      else if (!withEng.length) card.english = { level: 'info', why: B('এই দেশে তোমার লেভেলে প্রকাশিত শর্তসহ যাচাই করা কোর্স এখনো নেই।', 'No verified course at your level here has a published English requirement yet.') };
      else {
        const { overall, lowest } = iel.value;
        const meets = withEng.filter(x => overall >= x.eng.ielts && (lowest == null || lowest >= x.eng.band));
        const minReq = Math.min(...withEng.map(x => x.eng.ielts));
        if (meets.length && lowest != null) card.english = { level: 'strong', why: B(`${V.bn(withEng.length)}টা যাচাই করা কোর্সের ${V.bn(meets.length)}টার শর্ত পূরণ হয়: ${names(meets)}।`, `Meets the requirement of ${meets.length} of ${withEng.length} verified course${withEng.length === 1 ? '' : 's'}: ${names(meets)}.`) };
        else if (meets.length) card.english = { level: 'info', why: B('ওভারঅল ঠিক আছে; সবচেয়ে কম অংশের স্কোর দিলে পুরোটা দেখা যাবে।', 'The overall is enough; add your lowest section score for a full check.') };
        else if (overall >= minReq - 0.5) card.english = { level: 'moderate', why: B(`আমাদের যাচাই করা কোর্সগুলোর (${names(withEng)}) চেয়ে একটু কম; তুমি কাছাকাছি আছ।`, `A little below our verified courses (${names(withEng)}); you are close.`) };
        else card.english = { level: 'weak', why: B(`আমাদের যাচাই করা কোর্সগুলোর (${names(withEng)}) শর্তের চেয়ে কম। অন্য কোর্সের শর্ত আলাদা হতে পারে।`, `Below our verified courses (${names(withEng)}). Other courses may differ.`) };
      }
      // Budget
      const cur = CUR[c], rate = okNum((p.rates || {})[cur], v => V.rate(v, cur));
      const tuitions = list.filter(x => x.perYear != null && x.fee && x.fee.cur === cur).map(x => x.perYear);
      const live = livingCost(c, funds, p);
      card.cost = null;
      if (!p.budget || p.budget === 'unsure') card.budget = { level: 'info', why: B('বাজেটের পরিসর দাওনি।', 'No budget range given.') };
      else if (!tuitions.length) card.budget = { level: 'info', why: B('এই দেশে তোমার লেভেল/বিষয়ে প্রকাশিত টিউশনসহ যাচাই করা কোর্স এখনো নেই।', 'No verified course at your level/subject here has a published tuition yet.') };
      else if (!rate) card.budget = { level: 'info', why: B(`১ ${cur} = কত টাকা, সেটা দাওনি।`, `No ${cur} exchange rate given.`) };
      else {
        const local = Math.min(...tuitions) + (live ? live.amt : 0), bdt = Math.round(V.toBdt(local, rate)), [lo, hi] = BUDGET[p.budget];
        card.cost = { local, cur, bdt, tuition: Math.min(...tuitions), living: live, rate };
        if (bdt <= lo) card.budget = { level: 'strong', why: B('প্রথম বছরের আনুমানিক খরচ তোমার বাজেটের মধ্যে।', 'The estimated first year fits your budget.') };
        else if (bdt <= hi) card.budget = { level: 'moderate', why: B('প্রথম বছরের আনুমানিক খরচ তোমার বাজেটের পরিসরের ভেতরে, তবে কাছাকাছি।', 'The estimated first year is within your budget range, but close.') };
        else { card.cost.gap = bdt - hi; card.budget = { level: 'weak', why: B('প্রথম বছরের আনুমানিক খরচ তোমার বাজেটের চেয়ে বেশি।', 'The estimated first year is above your budget.') }; }
      }
      // Intakes
      const months = [...new Set(list.flatMap(x => x.months))].sort((a, b) => monthsAhead(a, today) - monthsAhead(b, today));
      card.intakes = months;
      if (p.intake && months.length) card.intakeMatch = months.includes(Number(p.intake.slice(5)));
      R.countries.push(card);
    }

    /* preparation (same for every country) */
    const parts = [];
    if (p.engTest) parts.push(['ielts', 'pte', 'toefl'].includes(p.engTest) && !errors.engOverall ? 1 : ['booked', 'waiting', 'exempt'].includes(p.engTest) ? 0.5 : p.engPrep === 'preparing' ? 0.25 : 0);
    if (p.finDocs) parts.push({ ready: 1, partial: 0.5, none: 0 }[p.finDocs] ?? 0);
    if (p.docs) parts.push({ all: 1, most: 0.75, some: 0.4, none: 0 }[p.docs] ?? 0);
    if (p.level) parts.push(p.subject && p.subject !== 'any' ? 1 : 0.5);
    if (p.stage) parts.push(['applying', 'offer', 'visa', 'departing', 'arrived'].includes(p.stage) ? 1 : p.stage === 'preparing' ? 0.5 : 0.2);
    R.prep = parts.length >= 3 ? Math.round(100 * parts.reduce((a, b) => a + b, 0) / parts.length) : null;

    /* circumstances for an individual review: flagged, never scored */
    const gap = okNum(p.gapYears, v => V.wholeNumber(v, 0, 40, B('', '')));
    if (p.refusal === 'yes') R.flags.push(B('আগে ভিসা রিফিউজাল হয়েছে: এটা নিজে বাধা নয়, তবে আবেদনে সঠিকভাবে জানাতে হয়। ব্যক্তিগতভাবে দেখে নেওয়া ভালো।', 'A previous visa refusal is not a bar in itself, but it must be declared correctly. It is worth an individual review.'));
    if (gap != null && p.level && gap > GAP_REVIEW[p.level]) R.flags.push(B('স্টাডি গ্যাপ আছে: ব্যাখ্যা আর কাজের প্রমাণ গুছিয়ে রাখো।', 'There is a study gap: prepare an explanation and evidence such as work records.'));
    if (p.backlogs === 'yes') R.flags.push(B('ফেল বা রিপিট বিষয় আছে: কিছু প্রতিষ্ঠান এটা আলাদা করে দেখে।', 'There are failed or repeated subjects: some institutions look at this separately.'));
    if (p.dependants === 'yes') R.flags.push(B('সাথে পরিবার যাবে: খরচ আর ভিসার শর্ত আলাদা হয়।', 'Family members coming with you change the costs and visa rules.'));
    const age = okNum(p.age, v => V.wholeNumber(v, 14, 70, B('', '')));
    if (age != null && age < 18) R.flags.push(B('১৮ বছরের কম: অভিভাবক বা থাকার ব্যবস্থার বাড়তি শর্ত থাকতে পারে।', 'Under 18: there may be extra guardian or accommodation rules.'));
    if (p.scale && p.scale !== 'pct') R.flags.push(B('GPA/CGPA রেজাল্ট: প্রতিষ্ঠান নিজে মূল্যায়ন করে।', 'GPA/CGPA result: the institution assesses it.'));

    /* next actions */
    const has = (k, lv) => R.countries.some(x => x[k] && x[k].level === lv);
    if (!p.engTest || p.engTest === 'none') R.actions.push(['english.html', B('ইংরেজি টেস্ট বেছে তারিখ ঠিক করো', 'Choose an English test and plan a date')]);
    else if (has('english', 'weak') || has('english', 'moderate')) R.actions.push(['english.html', B('স্কোর বাড়ানোর পরিকল্পনা করো', 'Plan how to raise your score')]);
    if (A.level === 'weak') R.actions.push(['courses.html', B('Foundation, Diploma বা Pre-Masters পথ দেখো', 'Look at Foundation, Diploma or Pre-Masters routes')]);
    if (R.countries.some(x => x.budget && /exchange rate/.test(x.budget.why[1]))) R.actions.push(['#step4', B('দেশের মুদ্রার বিনিময় হার দাও, যাতে খরচ হিসাব করা যায়', 'Add exchange rates so costs can be worked out')]);
    if (has('budget', 'weak')) R.actions.push(['courses.html#cost', B('কম টিউশনের কোর্স বা স্কলারশিপ দেখো, খরচের হিসাব মিলাও', 'Look at lower-tuition courses or scholarships and check the costs')]);
    if (p.finDocs !== 'ready') R.actions.push(['readiness.html', B('আর্থিক কাগজ গোছানো শুরু করো', 'Start getting your financial documents ready')]);
    if (p.docs !== 'all') R.actions.push(['readiness.html', B('কোন কাগজ বাকি, চেকলিস্টে দেখো', 'See which documents are missing in the checklist')]);
    R.actions.push(['journey.html', B('তারিখসহ রোডম্যাপ বানাও', 'Build your roadmap with dates')]);
    if (R.flags.length) R.actions.push(['consult.html', B('তোমার পরিস্থিতি নিয়ে ব্যক্তিগত পরামর্শ নাও', 'Get individual advice about your situation')]);

    /* countries to look at first: more "strong" and fewer "needs work" ratings first. Not a chance of admission. */
    const score = x => ['academic', 'english', 'budget'].reduce((a, k) => a + ({ strong: 2, moderate: 1, info: 0, review: 0, weak: -2 }[x[k] && x[k].level] || 0), 0) + (x.courses.length ? 1 : 0);
    R.order = R.countries.slice().sort((a, b) => score(b) - score(a)).map(x => x.c);
    R.topPick = R.countries.length > 1 && score(R.countries.find(x => x.c === R.order[0])) > score(R.countries.find(x => x.c === R.order[1])) ? R.order[0] : null;

    /* pathways: the usual routes when a direct place may not fit (general guidance; each course sets its own rules) */
    const P = [], eng = R.countries.map(x => x.english && x.english.level);
    const engShort = eng.includes('weak') || eng.includes('moderate');
    if (p.level === 'ug' && (rank != null && rank < NEED.ug || ['weak', 'moderate'].includes(A.level))) {
      P.push({ k: 'foundation', t: B('Foundation প্রোগ্রাম → ব্যাচেলর', 'Foundation programme → Bachelor’s'), d: B('সাধারণত ৮–১২ মাসের প্রস্তুতিমূলক কোর্স। ভালোভাবে শেষ করলে নির্দিষ্ট বিশ্ববিদ্যালয়ের ব্যাচেলরের প্রথম বর্ষে ঢোকা যায়। অস্ট্রেলিয়া, নিউজিল্যান্ড আর যুক্তরাজ্যে বেশি দেখা যায়।', 'Usually an 8 to 12 month preparation course. Finishing it well leads into year 1 of a bachelor’s at a named university. Common in Australia, New Zealand and the UK.') });
      P.push({ k: 'diploma', t: B('ডিপ্লোমা যা ব্যাচেলরে নিয়ে যায়', 'Diploma leading to a Bachelor’s'), d: B('অনেক পাথওয়ে কলেজের ডিপ্লোমা ব্যাচেলরের প্রথম বর্ষের সমান ধরা হয়; পাস করলে সরাসরি দ্বিতীয় বর্ষে যাওয়া যায় (যুক্তরাজ্যে একে International Year One বলে)। কানাডায় কলেজের ডিপ্লোমা থেকে বিশ্ববিদ্যালয়ে ক্রেডিট ট্রান্সফার করা যায়।', 'Many pathway colleges teach a diploma that counts as year 1 of a bachelor’s; passing it leads straight into year 2 (the UK calls this International Year One). In Canada, college diplomas can transfer credit to a university.'), href: 'courses.html?l=dip' });
    }
    if (p.level === 'pg' && rank != null && rank < NEED.pg) P.push({ k: 'ug-first', t: B('আগে ব্যাচেলর', 'A bachelor’s first'), d: B('মাস্টার্সে সাধারণত আগে ব্যাচেলর লাগে। ব্যাচেলর বা ডিপ্লোমা-থেকে-ব্যাচেলর পথ দেখো।', 'A master’s usually needs a bachelor’s first. Look at a bachelor’s or a diploma-to-bachelor’s route.'), href: 'courses.html?l=ug' });
    if (p.level === 'pg' && rank != null && rank >= NEED.pg && ['weak', 'moderate', 'review'].includes(A.level)) {
      P.push({ k: 'premasters', t: B('Pre-Masters → মাস্টার্স (যুক্তরাজ্য)', 'Pre-Masters → Master’s (UK)'), d: B('এক বা দুই টার্মের প্রস্তুতি কোর্স, রেজাল্ট বা ইংরেজি একটু কম থাকলে নির্দিষ্ট মাস্টার্সে ঢোকার পথ।', 'A one or two term preparation course: a route into a named master’s when results or English are a little short.') });
      P.push({ k: 'gradcert', t: B('Graduate Certificate / Diploma → মাস্টার্স (অস্ট্রেলিয়া, নিউজিল্যান্ড)', 'Graduate Certificate or Diploma → Master’s (Australia, New Zealand)'), d: B('ছোট পোস্টগ্র্যাজুয়েট কোর্স; ভালো ফল করলে অনেক সময় একই বিশ্ববিদ্যালয়ের মাস্টার্সে ক্রেডিটসহ যাওয়া যায়।', 'A short postgraduate course; good results often move you into the same university’s master’s with credit.') });
      P.push({ k: 'pgcert', t: B('Postgraduate Certificate (কানাডার কলেজ)', 'Postgraduate certificate (Canadian college)'), d: B('কানাডার কলেজে ব্যাচেলরের পরে ১–২ বছরের প্র্যাক্টিক্যাল প্রোগ্রাম। সব প্রোগ্রাম কাজের পারমিটের যোগ্য নয়, তাই আলাদা করে যাচাই করো।', 'A 1 to 2 year practical programme at a Canadian college after a bachelor’s. Not every programme qualifies for a work permit, so check each one.') });
    }
    if (engShort || p.engTest === 'none' || p.engTest === 'booked') P.push({ k: 'english', t: B('ইংরেজি কোর্সসহ অফার', 'An offer packaged with English'), d: B('ইংরেজি স্কোর একটু কম হলে কোর্সের আগে প্রতিষ্ঠানের ইংরেজি কোর্স করা যায়: অস্ট্রেলিয়ায় packaged ELICOS, যুক্তরাজ্যে pre-sessional English। কোন কোর্স এটা মানে আর কত সপ্তাহ লাগে, তা প্রতিষ্ঠান ঠিক করে।', 'If your English is a little short, you can take the institution’s English course first: packaged ELICOS in Australia, pre-sessional English in the UK. Each institution decides which courses accept this and for how many weeks.'), href: 'english.html' });
    const gapYrs = okNum(p.gapYears, v => V.wholeNumber(v, 0, 40, B('', '')));
    if (gapYrs != null && gapYrs > 0) P.push({ k: 'gap', t: B('স্টাডি গ্যাপ থাকলে', 'With a study gap'), d: B('গ্যাপ নিজে বাধা নয়। কী করেছ (কাজ, প্রশিক্ষণ, পরিবার) তার প্রমাণসহ ব্যাখ্যা রাখো। মাস্টার্সে প্রাসঙ্গিক কাজের অভিজ্ঞতা অনেক সময় সাহায্য করে।', 'A gap is not a bar in itself. Keep an explanation with evidence of what you did (work, training, family). For a master’s, relevant work experience often helps.') });
    R.pathways = P;

    /* course matches across the chosen countries */
    const seen = new Set();
    for (const card of R.countries) for (const id of card.courses) if (!seen.has(id)) { seen.add(id); R.courses.push(id); }
    return R;
  }

  return { blank, validateStep, validateAll, assess, COUNTRIES, CUR, BUDGET, SAMPLE_MIN };
});
