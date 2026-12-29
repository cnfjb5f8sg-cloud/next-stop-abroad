/* Course search: relevance ranking with abbreviations, Bangla keywords and small typos.
   Pure functions, no DOM. Used by courses.js in the browser and by tests in Node.
   Rule that fixes the old bug: a short word like "it" only matches a whole word or a known
   abbreviation, never letters inside another word ("Univers-it-y", "Commun-it-y"). */
(function (root) {
  'use strict';

  // Each entry: words a student may type -> what they mean.
  // subj: subject keys from courses-data.js; phrases: whole phrases to look for in course names.
  const SYN = [
    { keys: ['it', 'i.t', 'ict', 'information technology', 'আইটি', 'তথ্যপ্রযুক্তি', 'তথ্য প্রযুক্তি'], subj: ['it'], phrases: ['information technology', 'information and communication technology', 'computing'] },
    { keys: ['cs', 'computer science', 'কম্পিউটার সায়েন্স', 'কম্পিউটার বিজ্ঞান'], subj: [], phrases: ['computer science'] },
    { keys: ['cse', 'computer science and engineering', 'সিএসই'], subj: [], phrases: ['computer science', 'computer systems engineering', 'software engineering'] },
    { keys: ['computing', 'computer', 'কম্পিউটার', 'কম্পিউটিং'], subj: ['it'], phrases: ['computing', 'computer'] },
    { keys: ['software', 'সফটওয়্যার'], subj: [], phrases: ['software'] },
    { keys: ['cyber', 'cybersecurity', 'cyber security', 'সাইবার', 'সাইবার সিকিউরিটি'], subj: [], phrases: ['cyber security', 'cybersecurity', 'cyber'] },
    { keys: ['ai', 'artificial intelligence', 'এআই', 'কৃত্রিম বুদ্ধিমত্তা'], subj: [], phrases: ['artificial intelligence'] },
    { keys: ['data', 'data science', 'data analytics', 'ডেটা', 'ডাটা', 'ডেটা সায়েন্স', 'ডাটা সায়েন্স'], subj: ['data'], phrases: ['data science', 'data analytics', 'data'] },
    { keys: ['nursing', 'nurse', 'rn', 'নার্সিং', 'নার্স'], subj: ['nurse'], phrases: ['nursing'] },
    { keys: ['mba', 'master of business administration', 'এমবিএ'], subj: [], phrases: ['master of business administration', 'mba'] },
    { keys: ['business', 'বিজনেস', 'ব্যবসা'], subj: ['acc'], phrases: ['business'] },
    { keys: ['accounting', 'accountancy', 'cpa', 'ca', 'অ্যাকাউন্টিং', 'একাউন্টিং', 'হিসাববিজ্ঞান'], subj: ['acc'], phrases: ['accounting', 'professional accounting', 'accountancy'] },
    { keys: ['engineering', 'engineer', 'ইঞ্জিনিয়ারিং', 'প্রকৌশল'], subj: ['eng'], phrases: ['engineering'] },
    { keys: ['civil', 'সিভিল'], subj: [], phrases: ['civil'] },
    { keys: ['eee', 'electrical engineering', 'ইইই'], subj: [], phrases: ['electrical'] },
    { keys: ['early childhood', 'ece', 'childcare', 'child care', 'চাইল্ড কেয়ার', 'আর্লি চাইল্ডহুড'], subj: ['ece'], phrases: ['early childhood', 'children\'s education and care'] },
    { keys: ['teaching', 'teacher', 'education', 'শিক্ষকতা', 'শিক্ষক'], subj: ['teach'], phrases: ['teaching', 'education'] },
    { keys: ['social work', 'social worker', 'msw', 'bsw', 'সোশ্যাল ওয়ার্ক', 'সমাজকর্ম'], subj: ['sw'], phrases: ['social work'] },
    { keys: ['community services', 'community service', 'কমিউনিটি সার্ভিস'], subj: ['sw', 'care'], phrases: ['community services', 'community service'] },
    { keys: ['aged care', 'disability', 'care', 'health support', 'এজড কেয়ার', 'কেয়ার'], subj: ['care'], phrases: ['ageing support', 'aged care', 'disability', 'individual support', 'health'] },
    { keys: ['public health', 'health', 'পাবলিক হেলথ', 'স্বাস্থ্য'], subj: [], phrases: ['public health', 'health'] },
    { keys: ['cookery', 'cooking', 'chef', 'commercial cookery', 'রান্না', 'শেফ', 'কুকারি'], subj: ['cook'], phrases: ['cookery', 'kitchen'] },
    { keys: ['hospitality', 'hotel', 'হসপিটালিটি', 'হোটেল'], subj: ['cook'], phrases: ['hospitality'] },
    { keys: ['electrical', 'electrician', 'electrotechnology', 'ইলেকট্রিক্যাল', 'ইলেকট্রিশিয়ান'], subj: ['elec'], phrases: ['electrotechnology', 'electrical'] },
    { keys: ['masters', 'master', 'msc', 'ma', 'মাস্টার্স'], level: 'pg' },
    { keys: ['bachelor', 'bachelors', 'undergraduate', 'bsc', 'ba', 'ব্যাচেলর', 'অনার্স'], level: 'ug' },
    { keys: ['diploma', 'ডিপ্লোমা'], level: 'dip' }
  ];
  const STOP = new Set(['of', 'in', 'and', 'the', 'for', 'a', 'an', 'course', 'courses', 'degree', 'program', 'programme', 'study', 'কোর্স', 'ডিগ্রি', 'পড়াশোনা', 'ও', 'এবং']);

  const norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFC')
    .replace(/[’'`]/g, '\'').replace(/&/g, ' and ').replace(/[^\p{L}\p{N}.\s'-]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const words = s => norm(s).split(/[\s\-–/,()]+/).map(w => w.replace(/^[.']+|[.']+$/g, '')).filter(Boolean);
  // Does `hay` contain `phrase` as whole words?
  const hasPhrase = (hay, phrase) => { const h = ' ' + words(hay).join(' ') + ' ', p = ' ' + words(phrase).join(' ') + ' '; return p.trim() !== '' && h.includes(p); };

  // Edit distance where swapping two neighbouring letters counts as one typo ("nursnig").
  function editDist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  // A typo is allowed only on longer words: 1 letter for 5+, 2 letters for 8+.
  const typoOk = (q, w) => { const max = q.length >= 8 ? 2 : q.length >= 5 ? 1 : 0; return max > 0 && /^[a-z]+$/.test(q) && editDist(q, w, max) <= max; };

  // Pull out known terms (longest first) so "computer science" is one term, not two words.
  function parse(query) {
    let rest = ' ' + words(query).join(' ') + ' ';
    const found = [];
    const all = [];
    SYN.forEach(s => s.keys.forEach(k => all.push([words(k).join(' '), s])));
    all.sort((a, b) => b[0].length - a[0].length);
    for (const [k, s] of all) {
      if (!k) continue;
      const pat = ' ' + k + ' ';
      if (rest.includes(pat)) { found.push(s); rest = rest.split(pat).join(' '); }
    }
    const free = rest.trim().split(' ').filter(w => w && !STOP.has(w));
    return { syn: [...new Set(found)], free };
  }

  /** Score one course; 0 means "not a match". */
  function scoreCourse(c, query, opts) {
    const subjects = (opts && opts.subjects) || {};
    const q = norm(query);
    if (!q) return 1;
    const { syn, free } = parse(query);
    if (!syn.length && !free.length) return 1;
    const name = c.name || '', inst = [c.inst, c.short].filter(Boolean).join(' ');
    const city = Array.isArray(c.city) ? c.city.join(' ') : (c.city || '');
    const code = Array.isArray(c.code) ? c.code.join(' ') : (c.code || '');
    const subjText = (c.subj || []).map(k => (subjects[k] || []).join(' ')).join(' ');
    let score = 0;

    if (norm(name) === q) score += 120;
    else if (hasPhrase(name, q)) score += 70;

    // every known term must fit the course somehow
    for (const s of syn) {
      let hit = 0;
      if (s.level) hit = c.lvl === s.level ? 15 : 0;
      else {
        if ((s.phrases || []).some(p => hasPhrase(name, p))) hit = Math.max(hit, 50);
        if ((s.subj || []).some(k => (c.subj || []).includes(k))) hit = Math.max(hit, 40);
      }
      if (!hit) return 0;
      score += hit;
    }
    // every other word must match a whole word (or a near spelling of one)
    const fields = [[name, 30, 8], [inst, 25, 6], [city, 15, 4], [code, 20, 0], [subjText, 18, 5]];
    for (const w of free) {
      let best = 0;
      for (const [txt, full, typo] of fields) {
        const ws = words(txt);
        if (ws.includes(w)) best = Math.max(best, full);
        else if (w.length >= 4 && ws.some(x => x.startsWith(w))) best = Math.max(best, full - 6);
        else if (typo && ws.some(x => typoOk(w, x))) best = Math.max(best, typo);
      }
      if (!best) return 0;
      score += best;
    }
    return score;
  }

  /** Filter and rank. Returns [{course, score}] best first; an empty query keeps everything with score 1. */
  function search(list, query, opts) {
    return list.map((c, i) => ({ course: c, score: scoreCourse(c, query, opts), i }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score || a.i - b.i);
  }

  /** Suggestions for an empty result: which known terms the query looked like. */
  function suggest(query) {
    const { syn, free } = parse(query);
    const out = [];
    syn.forEach(s => { if (s.keys) out.push(s.keys[0]); });
    const vocab = [...new Set(SYN.flatMap(s => s.keys).filter(k => /^[a-z ]+$/.test(k) && k.length >= 4))];
    free.forEach(w => vocab.forEach(k => { if (typoOk(w, k)) out.push(k); }));
    return [...new Set(out)].slice(0, 5);
  }

  const api = { search, scoreCourse, suggest, parse, norm, words, editDist };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NSSearch = api;
})(typeof window !== 'undefined' ? window : globalThis);
