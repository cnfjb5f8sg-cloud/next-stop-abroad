/* Shared input checks and money formatting for every tool on the site.
   Pure functions, no DOM: used in the browser (window.NSV) and in Node tests.
   Each check returns { ok: true, value } or { ok: false, err: [bangla, english] }.
   Rule: an invalid or missing answer never produces a positive result anywhere. */
(function (root) {
  'use strict';
  const E = (bn, en) => ({ ok: false, err: [bn, en] });
  const OK = value => ({ ok: true, value });
  const num = v => {
    if (v === null || v === undefined) return NaN;
    const s = String(v).trim().replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g, '');
    if (s === '' || !/^-?\d*\.?\d+$/.test(s)) return NaN;
    return Number(s);
  };
  const isStep = (n, step) => Math.abs(n / step - Math.round(n / step)) < 1e-9;

  /* ---------- academic results ---------- */
  // Scales a student can choose. No scale is converted into another: there is no official
  // universal GPA-to-percentage formula, so non-percentage results go to manual assessment.
  const SCALES = {
    pct: { min: 0, max: 100, step: 0.01, label: ['শতাংশ (%)', 'Percentage (%)'] },
    gpa5: { min: 0, max: 5, step: 0.01, label: ['SSC/HSC GPA (৫-এর মধ্যে)', 'SSC/HSC GPA (out of 5)'] },
    cgpa4: { min: 0, max: 4, step: 0.01, label: ['বিশ্ববিদ্যালয়ের CGPA (৪-এর মধ্যে)', 'University CGPA (out of 4)'] },
    cgpa5: { min: 0, max: 5, step: 0.01, label: ['বিশ্ববিদ্যালয়ের CGPA (৫-এর মধ্যে)', 'University CGPA (out of 5)'] },
    other: { label: ['অন্য পদ্ধতি (A Level, O Level, ডিপ্লোমা ইত্যাদি)', 'Other system (A Level, O Level, diploma, etc.)'] }
  };
  function academic(scale, value) {
    const s = SCALES[scale];
    if (!s) return E('রেজাল্টের ধরন বেছে নাও।', 'Choose how your result is graded.');
    if (scale === 'other') return OK({ scale, value: null, manual: true });
    if (String(value == null ? '' : value).trim() === '') return E('রেজাল্ট লেখো।', 'Enter your result.');
    const n = num(value);
    if (!Number.isFinite(n)) return E('শুধু সংখ্যা লেখো।', 'Enter a number only.');
    if (n < 0) return E('রেজাল্ট শূন্যের কম হতে পারে না।', 'A result cannot be below zero.');
    if (n > s.max) return E(`এই ধরনে রেজাল্ট সর্বোচ্চ ${bn(s.max)} হতে পারে।`, `On this scale the highest possible result is ${s.max}.`);
    if (!isStep(n, s.step)) return E('দশমিকের পর সর্বোচ্চ ২ ঘর লেখো।', 'Use at most 2 decimal places.');
    return OK({ scale, value: n, manual: scale !== 'pct' });
  }

  /* ---------- English tests ---------- */
  // IELTS overall = average of the 4 bands, rounded to the nearest half band (.25 rounds up to .5, .75 up to the next whole band).
  function ieltsOverallFrom(bands) {
    const avg = bands.reduce((a, b) => a + b, 0) / bands.length;
    const q = Math.floor(avg * 4 + 1e-9) / 4;          // whole quarters
    const frac = q - Math.floor(q);
    if (frac === 0.25) return Math.floor(q) + 0.5;
    if (frac === 0.75) return Math.floor(q) + 1;
    return q;
  }
  function band(v, name) {
    if (String(v == null ? '' : v).trim() === '') return E(`${name[0]} লেখো।`, `Enter ${name[1]}.`);
    const n = num(v);
    if (!Number.isFinite(n)) return E(`${name[0]}: শুধু সংখ্যা লেখো।`, `${name[1]}: numbers only.`);
    if (n < 0 || n > 9) return E(`${name[0]} ০ থেকে ৯-এর মধ্যে হয়।`, `${name[1]} must be between 0 and 9.`);
    if (!isStep(n, 0.5)) return E(`${name[0]} আধা ব্যান্ড ধাপে হয় (যেমন ৬.০, ৬.৫)।`, `${name[1]} goes in half bands (e.g. 6.0, 6.5).`);
    return OK(n);
  }
  /** IELTS with an overall and either the lowest band or all four bands. */
  function ielts(a) {
    const o = band(a.overall, ['ওভারঅল স্কোর', 'the overall score']);
    if (!o.ok) return o;
    const fields = [['listening', ['লিসেনিং', 'Listening']], ['reading', ['রিডিং', 'Reading']], ['writing', ['রাইটিং', 'Writing']], ['speaking', ['স্পিকিং', 'Speaking']]];
    const given = fields.filter(([k]) => a[k] != null && String(a[k]).trim() !== '');
    if (given.length) {
      if (given.length < 4) return E('চারটা অংশের স্কোরই দাও, অথবা কোনোটাই না।', 'Give all four section scores, or none.');
      const bands = [];
      for (const [k, nm] of fields) { const r = band(a[k], nm); if (!r.ok) return r; bands.push(r.value); }
      const calc = ieltsOverallFrom(bands);
      if (calc !== o.value) return E(`চার অংশের হিসাবে ওভারঅল ${bn(calc.toFixed(1))} হয়, তুমি লিখেছ ${bn(o.value.toFixed(1))}। টেস্ট রিপোর্ট দেখে আবার লেখো।`, `Your four sections give an overall of ${calc.toFixed(1)}, but you entered ${o.value.toFixed(1)}. Check your test report.`);
      return OK({ overall: o.value, lowest: Math.min(...bands), bands });
    }
    if (a.lowest == null || String(a.lowest).trim() === '') return OK({ overall: o.value, lowest: null });
    const l = band(a.lowest, ['সবচেয়ে কম ব্যান্ড', 'the lowest band']);
    if (!l.ok) return l;
    if (l.value > o.value) return E('সবচেয়ে কম ব্যান্ড ওভারঅলের চেয়ে বেশি হতে পারে না।', 'Your lowest band cannot be higher than your overall score.');
    // with three bands at 9, how high can the overall be?
    const maxO = ieltsOverallFrom([l.value, 9, 9, 9]);
    if (o.value > maxO) return E(`সবচেয়ে কম ব্যান্ড ${bn(l.value.toFixed(1))} হলে ওভারঅল ${bn(maxO.toFixed(1))}-এর বেশি হতে পারে না।`, `With a lowest band of ${l.value.toFixed(1)}, the overall cannot be above ${maxO.toFixed(1)}.`);
    return OK({ overall: o.value, lowest: l.value });
  }
  // PTE Academic: overall and each skill are whole numbers from 10 to 90.
  function pte(a) {
    const one = (v, nm) => {
      if (String(v == null ? '' : v).trim() === '') return E(`${nm[0]} লেখো।`, `Enter ${nm[1]}.`);
      const n = num(v);
      if (!Number.isFinite(n) || !Number.isInteger(n)) return E(`${nm[0]} পূর্ণসংখ্যা হয় (যেমন ৫৮)।`, `${nm[1]} is a whole number (e.g. 58).`);
      if (n < 10 || n > 90) return E(`${nm[0]} ১০ থেকে ৯০-এর মধ্যে হয়।`, `${nm[1]} must be between 10 and 90.`);
      return OK(n);
    };
    const o = one(a.overall, ['PTE ওভারঅল', 'the PTE overall']);
    if (!o.ok) return o;
    if (a.lowest == null || String(a.lowest).trim() === '') return OK({ overall: o.value, lowest: null });
    const l = one(a.lowest, ['সবচেয়ে কম স্কিল স্কোর', 'the lowest skill score']);
    if (!l.ok) return l;
    if (l.value > o.value + 10) return E('সবচেয়ে কম স্কিল স্কোর ওভারঅলের চেয়ে এত বেশি হতে পারে না। রিপোর্ট দেখে আবার লেখো।', 'Your lowest skill score cannot be that far above the overall. Check your score report.');
    return OK({ overall: o.value, lowest: l.value });
  }
  // TOEFL iBT: tests before 21 January 2026 report 0–120 (each section 0–30);
  // tests from 21 January 2026 report a 1–6 band score in half steps. Confirm with ETS for your test date.
  function toefl(a) {
    const v = a.version === 'band6' ? 'band6' : 'legacy120';
    const n = num(a.overall);
    if (String(a.overall == null ? '' : a.overall).trim() === '') return E('TOEFL স্কোর লেখো।', 'Enter your TOEFL score.');
    if (!Number.isFinite(n)) return E('শুধু সংখ্যা লেখো।', 'Enter a number only.');
    if (v === 'legacy120') {
      if (!Number.isInteger(n) || n < 0 || n > 120) return E('পুরোনো TOEFL iBT স্কোর ০ থেকে ১২০-এর পূর্ণসংখ্যা।', 'An older TOEFL iBT total is a whole number from 0 to 120.');
    } else if (n < 1 || n > 6 || !isStep(n, 0.5)) return E('নতুন TOEFL iBT স্কোর ১ থেকে ৬, আধা ধাপে।', 'A new TOEFL iBT score is 1 to 6 in half steps.');
    return OK({ overall: n, version: v });
  }
  const ENG_STATUS = ['none', 'booked', 'waiting', 'exempt'];
  function testDate(iso, status) {
    if (!iso) return status === 'booked' ? E('টেস্টের তারিখ দাও।', 'Enter your test date.') : OK(null);
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return E('তারিখটা ঠিক নেই।', 'That date is not valid.');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (status === 'booked' && d < today) return E('বুক করা টেস্টের তারিখ আজ বা পরে হবে।', 'A booked test date should be today or later.');
    if (status === 'taken') {
      if (d > today) return E('দেওয়া টেস্টের তারিখ ভবিষ্যতে হতে পারে না।', 'A test you have taken cannot be in the future.');
      const two = new Date(today); two.setFullYear(two.getFullYear() - 2);
      if (d < two) return OK({ date: iso, old: true }); // most tests are accepted for 2 years
    }
    return OK({ date: iso, old: false });
  }

  /* ---------- simple counts ---------- */
  function wholeNumber(v, min, max, name) {
    if (String(v == null ? '' : v).trim() === '') return E(`${name[0]} লেখো।`, `Enter ${name[1]}.`);
    const n = num(v);
    if (!Number.isFinite(n) || !Number.isInteger(n)) return E(`${name[0]} পূর্ণসংখ্যায় লেখো।`, `Enter ${name[1]} as a whole number.`);
    if (n < min) return E(`${name[0]} ${bn(min)}-এর কম হতে পারে না।`, `${name[1]} cannot be below ${min}.`);
    if (n > max) return E(`${name[0]} ${bn(max)}-এর বেশি হতে পারে না।`, `${name[1]} cannot be above ${max}.`);
    return OK(n);
  }
  function amount(v, name, opts) {
    const o = opts || {};
    if (String(v == null ? '' : v).trim() === '') return o.optional ? OK(0) : E(`${name[0]} লেখো।`, `Enter ${name[1]}.`);
    const n = num(v);
    if (!Number.isFinite(n)) return E(`${name[0]}: শুধু সংখ্যা লেখো।`, `${name[1]}: numbers only.`);
    if (n < 0) return E(`${name[0]} শূন্যের কম হতে পারে না।`, `${name[1]} cannot be negative.`);
    if (o.max != null && n > o.max) return E(`${name[0]} অনেক বেশি মনে হচ্ছে, আবার দেখো।`, `${name[1]} looks too high; please check it.`);
    return OK(n);
  }

  /* ---------- exchange rates ---------- */
  // Rough sanity ranges in taka per unit; outside them the rate is almost certainly a typo.
  const RATE_RANGE = { AUD: [20, 300], NZD: [20, 300], CAD: [20, 300], GBP: [40, 500], USD: [30, 400], EUR: [40, 450], BDT: [1, 1] };
  function rate(v, cur) {
    if (String(v == null ? '' : v).trim() === '') return E('বিনিময় হার লেখো, নইলে টাকার হিসাব দেখানো যাবে না।', 'Enter an exchange rate; without it the taka amount cannot be shown.');
    const n = num(v);
    if (!Number.isFinite(n)) return E('বিনিময় হারে শুধু সংখ্যা লেখো।', 'The exchange rate must be a number.');
    if (n <= 0) return E('বিনিময় হার শূন্য বা তার কম হতে পারে না।', 'An exchange rate must be greater than zero.');
    const r = RATE_RANGE[cur];
    if (r && (n < r[0] || n > r[1])) return E(`১ ${cur} = ৳${bn(n)} ঠিক মনে হচ্ছে না। আজকের রেট দেখে আবার লেখো।`, `1 ${cur} = BDT ${n} does not look right. Check today’s rate.`);
    return OK(n);
  }
  // Exact money maths: work in paisa (1/100 taka) and round once.
  const toBdt = (amt, r) => Math.round(Math.round(amt * 100) * Math.round(r * 10000) / 10000) / 100;
  const scenarios = (amt, r) => [0, 5, 10].map(p => ({ pct: p, rate: Math.round(r * (100 + p)) / 100, bdt: Math.round(toBdt(amt, r * (100 + p) / 100)) }));

  /* ---------- Bangladeshi number formatting ---------- */
  const BN = '০১২৩৪৫৬৭৮৯';
  function bn(x) { return String(x).replace(/\d/g, d => BN[d]); }
  // 1250000 -> "12,50,000"
  function groupIN(n) {
    const neg = n < 0, s = String(Math.round(Math.abs(n)));
    const last3 = s.slice(-3), rest = s.slice(0, -3);
    const g = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3;
    return (neg ? '-' : '') + g;
  }
  // 1250000 -> { bn: "৳১২,৫০,০০০ (১২.৫০ লাখ টাকা)", en: "BDT 12,50,000 (12.50 lakh)" }
  function bdt(n) {
    const g = groupIN(n), a = Math.abs(n);
    let words = null;
    if (a >= 1e7) words = [(n / 1e7).toFixed(2), 'কোটি', 'crore'];
    else if (a >= 1e5) words = [(n / 1e5).toFixed(2), 'লাখ', 'lakh'];
    return {
      bn: `৳${bn(g)}` + (words ? ` (${bn(words[0])} ${words[1]} টাকা)` : ''),
      en: `৳${g}` + (words ? ` (${words[0]} ${words[2]} BDT)` : ''),
      short: words ? { bn: `${bn(words[0])} ${words[1]} টাকা`, en: `${words[0]} ${words[2]} BDT` } : null
    };
  }

  const api = { SCALES, academic, ielts, ieltsOverallFrom, pte, toefl, testDate, ENG_STATUS, wholeNumber, amount, rate, RATE_RANGE, toBdt, scenarios, groupIN, bdt, bn, num };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NSV = api;
})(typeof window !== 'undefined' ? window : globalThis);
