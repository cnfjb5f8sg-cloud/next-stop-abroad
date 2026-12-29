/* Consultation form: 3 short steps, sent to the Google Apps Script web app in consult-config.js.
   Privacy: answers live only in this page's memory until the student submits; nothing is put in the URL,
   stored on the device or sent anywhere else. Success is shown only after the server confirms the save. */
(() => {
  const CFG = window.NSA_CONSULT || {}, $ = (s, r = document) => r.querySelector(s), root = document.documentElement;
  const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
  const tx = p => root.dataset.l === 'en' ? p[1] : p[0];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); render(); };
  root.dataset.l = store.get('nsa-lang') || 'bn';
  $('#lang')?.addEventListener('click', () => setLang(root.dataset.l === 'bn' ? 'en' : 'bn'));
  const links = $('#links'), burger = $('#burger');
  burger?.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  const asof = $('#asof'); if (asof) asof.innerHTML = t(['ফর্মের শর্ত: ২৮ ডিসেম্বর ২০২৬', 'Form terms: 28 December 2026']);

  /* ---------- questions ---------- */
  const O = (v, bn, en) => ({ v, l: [bn, en] });
  const thisYear = new Date().getFullYear();
  const intakeOpts = (() => { const out = [O('Not sure', 'এখনো ঠিক করিনি', 'Not sure yet')]; const d = new Date(); d.setDate(1); for (let i = 1; i <= 24; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1); const v = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; out.push(O(v, x.toLocaleDateString('bn-BD', { month: 'long', year: 'numeric' }), x.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }))); } return out; })();
  const STEPS = [
    { k: 'you', l: ['তোমার পরিচয়', 'About you'], f: [
      { n: 'fullName', type: 'text', l: ['পুরো নাম', 'Full name'], req: 1, ac: 'name', max: 100 },
      { n: 'whatsapp', type: 'tel', l: ['WhatsApp নম্বর (দেশের কোডসহ)', 'WhatsApp number (with country code)'], req: 1, ac: 'tel', ph: '+8801XXXXXXXXX', hint: ['যেমন +8801712345678', 'For example +8801712345678'] },
      { n: 'email', type: 'email', l: ['ইমেইল (ঐচ্ছিক)', 'Email (optional)'], ac: 'email' },
      { n: 'residence', type: 'select', l: ['এখন কোন দেশে থাকো', 'Where do you live now?'], o: [O('Bangladesh', 'বাংলাদেশ', 'Bangladesh'), O('Australia', 'অস্ট্রেলিয়া', 'Australia'), O('Canada', 'কানাডা', 'Canada'), O('New Zealand', 'নিউজিল্যান্ড', 'New Zealand'), O('United Kingdom', 'যুক্তরাজ্য', 'United Kingdom'), O('Other', 'অন্য দেশ', 'Other')] }
    ] },
    { k: 'plan', l: ['পড়াশোনার পরিকল্পনা', 'Your study plan'], f: [
      { n: 'destination', type: 'select', l: ['কোন দেশে পড়তে চাও', 'Where do you want to study?'], req: 1, half: 1, o: [O('Australia', 'অস্ট্রেলিয়া', 'Australia'), O('Canada', 'কানাডা', 'Canada'), O('New Zealand', 'নিউজিল্যান্ড', 'New Zealand'), O('United Kingdom', 'যুক্তরাজ্য', 'United Kingdom'), O('Not sure yet', 'এখনো ঠিক করিনি', 'Not sure yet')] },
      { n: 'level', type: 'select', l: ['কোন লেভেলে', 'Study level'], req: 1, half: 1, o: [O('Diploma', 'ডিপ্লোমা', 'Diploma'), O("Bachelor's", 'ব্যাচেলর', "Bachelor's"), O("Master's", 'মাস্টার্স', "Master's"), O('PhD', 'পিএইচডি', 'PhD'), O('Not sure yet', 'এখনো ঠিক করিনি', 'Not sure yet')] },
      { n: 'subject', type: 'text', l: ['পছন্দের বিষয় বা কোর্স', 'Subject or course'], max: 100, half: 1, ph: ['যেমন: IT, Nursing', 'e.g. IT, Nursing'] },
      { n: 'intake', type: 'select', l: ['কোন ইনটেকে যেতে চাও', 'Target intake'], half: 1, o: intakeOpts },
      { n: 'qualification', type: 'select', l: ['সর্বশেষ পাস করা ডিগ্রি', 'Last qualification'], half: 1, o: [O('SSC / O Level', 'SSC / O Level', 'SSC / O Level'), O('HSC / A Level', 'HSC / A Level', 'HSC / A Level'), O('Diploma', 'ডিপ্লোমা', 'Diploma'), O("Bachelor's", 'ব্যাচেলর', "Bachelor's"), O("Master's", 'মাস্টার্স', "Master's"), O('Other', 'অন্য', 'Other')] },
      { n: 'result', type: 'text', l: ['রেজাল্ট (GPA বা CGPA)', 'Result (GPA or CGPA)'], max: 40, half: 1, ph: ['যেমন 4.50 / 5', 'e.g. 3.40 / 4'] },
      { n: 'engStatus', type: 'radio', l: ['IELTS / PTE-এর অবস্থা', 'IELTS / PTE status'], o: [O('Not taken yet', 'এখনো দিইনি', 'Not taken yet'), O('Booked', 'বুক করেছি', 'Booked'), O('Taken', 'দিয়েছি', 'Taken')] },
      { n: 'engScore', type: 'text', l: ['স্কোর', 'Score'], max: 40, ph: ['যেমন IELTS 6.5', 'e.g. IELTS 6.5'], when: a => a.engStatus === 'Taken' }
    ] },
    { k: 'last', l: ['শেষ ধাপ', 'Last step'], f: [
      { n: 'budget', type: 'select', l: ['আনুমানিক বাজেট (প্রথম বছর)', 'Rough budget (first year)'], half: 1, o: [O('Under 20 lakh BDT', '২০ লাখ টাকার কম', 'Under 20 lakh BDT'), O('20 to 30 lakh BDT', '২০ থেকে ৩০ লাখ টাকা', '20 to 30 lakh BDT'), O('30 to 50 lakh BDT', '৩০ থেকে ৫০ লাখ টাকা', '30 to 50 lakh BDT'), O('Over 50 lakh BDT', '৫০ লাখ টাকার বেশি', 'Over 50 lakh BDT'), O('Not sure yet', 'এখনো জানি না', 'Not sure yet')] },
      { n: 'prefWindow', type: 'select', l: ['কথা বলার পছন্দের সময়', 'Best time to talk'], half: 1, o: [O('Morning (9am to 12pm)', 'সকাল (৯টা থেকে ১২টা)', 'Morning (9am to 12pm)'), O('Afternoon (12pm to 5pm)', 'দুপুর (১২টা থেকে ৫টা)', 'Afternoon (12pm to 5pm)'), O('Evening (5pm to 9pm)', 'সন্ধ্যা (৫টা থেকে ৯টা)', 'Evening (5pm to 9pm)'), O('Any time', 'যেকোনো সময়', 'Any time')] },
      { n: 'refusal', type: 'radio', l: ['আগে কখনো ভিসা রিফিউজ হয়েছে?', 'Any previous visa refusal?'], o: [O('No', 'না', 'No'), O('Yes', 'হ্যাঁ', 'Yes'), O('Prefer not to say', 'বলতে চাই না', 'Prefer not to say')] },
      { n: 'message', type: 'textarea', l: ['আর কিছু জানাতে চাও? (ঐচ্ছিক)', 'Anything else? (optional)'], max: 1000 },
      { n: 'consent', type: 'consent', req: 1 }
    ] }
  ];
  const CONSENT = ['আমি সম্মতি দিচ্ছি যে Next Stop Abroad (সিডনি, অস্ট্রেলিয়া; Sharowar Shuvo পরিচালিত) এই উত্তরগুলো আমার কনসালটেশনের জন্য সংরক্ষণ করবে আর WhatsApp বা ইমেইলে আমার সাথে যোগাযোগ করবে। তথ্য Next Stop Abroad-এর প্রাইভেট Google Sheets ফাইলে রাখা হয়, শুধু Next Stop Abroad দেখতে পায়, আর বিক্রি বা অন্য কাউকে দেওয়া হয় না। মুছে ফেলতে চাইলে WhatsApp বা ইমেইলে জানালেই হবে।', 'I agree that Next Stop Abroad (Sydney, Australia; run by Sharowar Shuvo) may keep these answers for my consultation and contact me by WhatsApp or email. The details are kept in a private Google Sheets file that only Next Stop Abroad can see, and are never sold or shared. I can ask for them to be deleted by WhatsApp or email.'];

  /* ---------- state ---------- */
  const A = { residence: 'Bangladesh', timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka' };
  let step = 0, sending = false, startedAt = Date.now();
  let submissionKey = (crypto.randomUUID ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2))).replace(/[^A-Za-z0-9-]/g, '');
  const LAST = STEPS.length - 1;
  // Prefill from the Journey Planner / Readiness Hub handoff (only after the student consented there; read once, then removed).
  try { const h = JSON.parse(sessionStorage.getItem('nsa-book-handoff') || 'null'); sessionStorage.removeItem('nsa-book-handoff'); if (h && h.v === 1) { if (h.country) A.destination = ({ Australia: 'Australia', Canada: 'Canada', 'New Zealand': 'New Zealand', 'United Kingdom': 'United Kingdom' })[h.country] || A.destination; if (h.msg) A.message = String(h.msg).slice(0, 900); A._handoff = true; } } catch (e) {}

  const visible = f => !f.when || f.when(A);
  const fieldErr = f => {
    if (!visible(f)) return null;
    const v = A[f.n];
    if (f.type === 'consent') return v === true ? null : ['এগোতে সম্মতির ঘরে টিক দাও।', 'Please tick the consent box to continue.'];
    const s = String(v ?? '').trim();
    if (!s) return f.req ? ['এই ঘরটা পূরণ করো।', 'Please fill this in.'] : null;
    if (f.n === 'fullName' && s.length < 2) return ['পুরো নাম লেখো।', 'Please enter your full name.'];
    if (f.n === 'whatsapp' && !(/^\+\d[\d\s-]{6,20}$/.test(s) && s.replace(/\D/g, '').length >= 8 && s.replace(/\D/g, '').length <= 15)) return ['দেশের কোডসহ নম্বর দাও, যেমন +8801712345678।', 'Include the country code, for example +8801712345678.'];
    if (f.n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return ['সঠিক ইমেইল দাও।', 'Please enter a valid email.'];
    return null;
  };

  /* ---------- rendering ---------- */
  const control = f => {
    const id = 'f-' + f.n, v = A[f.n] ?? '', ph = Array.isArray(f.ph) ? tx(f.ph) : (f.ph || '');
    const lab = f.l ? `${t(f.l)}${f.req ? ' <b class="rq" aria-hidden="true">*</b>' : ''}` : '';
    const hint = f.hint ? `<small class="hint" id="${id}-h">${t(f.hint)}</small>` : '';
    const describedBy = `${f.hint ? id + '-h ' : ''}${id}-e`;
    if (f.type === 'consent') return `<label class="ck consent" for="${id}"><input type="checkbox" id="${id}" data-n="consent"${A.consent ? ' checked' : ''} aria-describedby="${id}-e"><span>${t(CONSENT)}</span></label><small class="ferr" id="${id}-e"></small>`;
    if (f.type === 'radio') return `<fieldset class="fset" aria-describedby="${id}-e"><legend>${lab}</legend><div class="radios">${f.o.map((o, i) => `<label class="radio"><input type="radio" name="${f.n}" data-n="${f.n}" value="${esc(o.v)}"${v === o.v ? ' checked' : ''}${i === 0 && f.req ? ' required' : ''}><span>${t(o.l)}</span></label>`).join('')}</div><small class="ferr" id="${id}-e"></small></fieldset>`;
    let input;
    if (f.type === 'select') input = `<select id="${id}" data-n="${f.n}"${f.req ? ' required' : ''} aria-describedby="${describedBy}"><option value="">${t(['বেছে নাও', 'Choose'])}</option>${f.o.map(o => `<option value="${esc(o.v)}"${v === o.v ? ' selected' : ''}>${tx(o.l)}</option>`).join('')}</select>`;
    else if (f.type === 'textarea') input = `<textarea id="${id}" data-n="${f.n}" rows="3" maxlength="${f.max || 1000}" aria-describedby="${describedBy}">${esc(v)}</textarea>`;
    else input = `<input id="${id}" data-n="${f.n}" type="${f.type === 'number' ? 'text' : f.type}"${f.mode ? ` inputmode="${f.mode}"` : ''}${f.ac ? ` autocomplete="${f.ac}"` : ' autocomplete="off"'}${f.max ? ` maxlength="${f.max}"` : ''}${ph ? ` placeholder="${esc(ph)}"` : ''} value="${esc(v)}"${f.req ? ' required' : ''} aria-describedby="${describedBy}">`;
    return `<label class="field${f.half ? ' half' : ''}" for="${id}"><span class="fl">${lab}</span>${input}${hint}<small class="ferr" id="${id}-e"></small></label>`;
  };
  const label = (f, v) => { if (f.o) { const o = f.o.find(x => x.v === v); return o ? tx(o.l) : v; } return v; };
  function render() {
    if (!$('#cStep')) return;
    $('#cProg').innerHTML = STEPS.map((s, i) => `<li class="${i < step ? 'done' : i === step ? 'cur' : ''}"${i === step ? ' aria-current="step"' : ''}><span>${i + 1}</span><b>${t(s.l)}</b></li>`).join('');
    const s = STEPS[step], last = step === LAST;
    $('#cStep').innerHTML = `<h2 tabindex="-1" id="cH">${t(['ধাপ ' + '১২৩'[step] + ' / ৩: ', 'Step ' + (step + 1) + ' of 3: '])}${t(s.l)}</h2>${A._handoff && step === 0 ? `<p class="handoff">${t(['তোমার Journey Planner বা Readiness Hub থেকে কিছু তথ্য বসানো হয়েছে; বদলাতে পারো। এখনো কিছু পাঠানো হয়নি।', 'Some details from your Journey Planner or Readiness Hub were filled in; you can change them. Nothing has been sent yet.'])}</p>` : ''}<div class="fgrid2c">${s.f.filter(visible).map(control).join('')}</div>${last && !CFG.endpoint ? `<p class="notlive">${t(['অনলাইনে পাঠানো এখনো চালু হয়নি, তাই "জমা দাও" চাপলে কিছু সংরক্ষণ হবে না। চাইলে নিচের বাটনে WhatsApp-এ পাঠানোর জন্য মেসেজ তৈরি হবে; সেটা তুমি নিজে পাঠাবে।', 'Online sending is not connected yet, so nothing will be saved. The button below prepares a WhatsApp message instead, which you send yourself.'])}</p>` : ''}`;
    $('#cNext').innerHTML = !last ? t(['পরের ধাপ', 'Next']) + ' <span aria-hidden="true">→</span>' : CFG.endpoint ? t(['জমা দাও', 'Submit']) : t(['WhatsApp মেসেজ তৈরি করো', 'Prepare WhatsApp message']);
    $('#cBack').hidden = step === 0;
    $('#cErr').hidden = true;
  }

  /* ---------- events ---------- */
  const form = $('#cForm');
  form.addEventListener('input', e => { const n = e.target.dataset.n; if (!n) return; A[n] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; });
  form.addEventListener('change', e => { const n = e.target.dataset.n; if (!n) return; A[n] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; if (['engStatus'].includes(n)) { const keep = e.target.id || ''; render(); const el = keep ? document.getElementById(keep) : form.querySelector(`[name="${n}"]:checked`); el?.focus(); } });
  $('#cBack').addEventListener('click', () => { step = Math.max(0, step - 1); render(); $('#cH')?.focus(); });
  $('#cStep').addEventListener('click', e => { const b = e.target.closest('[data-edit]'); if (b) { step = +b.dataset.edit; render(); $('#cH')?.focus(); } });

  function checkStep() {
    let first = null;
    for (const f of STEPS[step].f) {
      if (!visible(f)) continue;
      const err = fieldErr(f), box = document.getElementById(`f-${f.n}-e`), el = document.getElementById(`f-${f.n}`) || form.querySelector(`[name="${f.n}"]`);
      if (box) box.innerHTML = err ? t(err) : '';
      if (el) el.setAttribute('aria-invalid', err ? 'true' : 'false');
      if (err && !first) first = el;
    }
    if (first) { $('#cErr').innerHTML = t(['লাল চিহ্নিত ঘরগুলো দেখো।', 'Please check the highlighted answers.']); $('#cErr').hidden = false; first.focus(); return false; }
    return true;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!checkStep()) return;
    if (step < LAST) { step++; render(); $('#cH')?.focus(); return; }
    if (sending) return;
    const payload = { ...A };
    delete payload._handoff;
    for (const s of STEPS) for (const f of s.f) if (!visible(f)) payload[f.n] = '';
    Object.assign(payload, { website: $('#cHp').value, elapsedMs: Date.now() - startedAt, submissionKey, consentVersion: CFG.consentVersion || '', lang: root.dataset.l });
    if (!CFG.endpoint) { waFallback(payload); return; }
    sending = true; const btn = $('#cNext'); btn.disabled = true; btn.innerHTML = t(['পাঠানো হচ্ছে…', 'Sending…']);
    let res = null;
    try {
      const r = await fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), redirect: 'follow' });
      res = await r.json();
    } catch (err) { res = null; }
    sending = false; btn.disabled = false;
    if (res && res.ok && res.id) { done(res.id, !!res.duplicate); return; }
    // Until the sheet's script is updated it still expects the old long form; send the answers by WhatsApp instead of losing them.
    if (res && res.code === 'invalid' && Array.isArray(res.fields) && res.fields.some(f => ['gpa', 'scale', 'passingYear', 'background', 'currency', 'readiness'].includes(f))) { waFallback(payload, true); return; }
    if (res && res.code === 'invalid' && Array.isArray(res.fields)) { const i = STEPS.findIndex(st => st.f.some(f => res.fields.includes(f.n))); if (i >= 0 && i !== step) { step = i; render(); } checkStep(); }
    const msg = !res ? ['সার্ভারের সাথে যোগাযোগ হয়নি, তাই তোমার অনুরোধ সংরক্ষণ হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করো, বা WhatsApp-এ লেখো।', 'We could not reach the server, so your enquiry was not saved. Check your connection and try again, or message us on WhatsApp.']
      : res.code === 'invalid' ? ['কিছু উত্তর ঠিক নেই বলে সংরক্ষণ হয়নি। লাল চিহ্নিত ঘরগুলো দেখে আবার জমা দাও।', 'Some answers need fixing, so nothing was saved. Check the highlighted answers and submit again.']
      : res.code === 'too_fast' ? ['একটু সময় নিয়ে আবার "জমা দাও" চাপো।', 'Please wait a moment and press Submit again.']
      : res.code === 'busy' || res.code === 'limit' ? [res.code === 'limit' ? 'আজ তোমার অনুরোধ আমরা আগেই পেয়েছি; শিগগির যোগাযোগ করব।' : 'এই মুহূর্তে অনেক অনুরোধ আসছে; কয়েক মিনিট পরে আবার চেষ্টা করো।', res.message || '']
      : ['সংরক্ষণ হয়নি। আবার চেষ্টা করো, বা WhatsApp-এ লেখো।', 'Your enquiry was not saved. Please try again or message us on WhatsApp.'];
    $('#cErr').innerHTML = t(msg) + ` <a href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`; $('#cErr').hidden = false; $('#cErr').focus?.();
    if (res && res.code === 'too_fast') startedAt = Date.now() - 8000;
  });

  function done(id, dup) {
    form.hidden = true; $('#cProg').hidden = true;
    const d = $('#cDone'); d.hidden = false;
    d.innerHTML = `<div class="okicon" aria-hidden="true">✓</div><h2>${t(dup ? ['আমরা তোমার অনুরোধ আগেই পেয়েছি', 'We already have your enquiry'] : ['তোমার অনুরোধ সংরক্ষণ হয়েছে', 'Your enquiry has been saved'])}</h2><p>${t(['রেফারেন্স নম্বর:', 'Reference number:'])} <b class="refid">${esc(id)}</b></p><p>${t(['শিগগিরই WhatsApp বা ইমেইলে যোগাযোগ করা হবে। এর মধ্যে চাইলে জার্নি প্ল্যানারে নিজের রোডম্যাপ দেখে নাও।', 'We will contact you soon on WhatsApp or email. Meanwhile, you can build your roadmap in the Journey Planner.'])}</p><p class="donebtns">${CFG.booking ? `<button type="button" class="btn solid" data-book>${t(['এখনই সময় বেছে নাও', 'Pick a time now'])} →</button>` : ''}${CFG.docUpload ? `<a class="btn ghost" href="${CFG.docUpload}" target="_blank" rel="noopener">${t(['কাগজপত্র জমা দাও', 'Send your documents'])} →</a>` : ''}<a class="btn ghost" href="journey.html">${t(['জার্নি প্ল্যানার', 'Journey Planner'])} →</a></p>`;
    d.focus();
  }
  function waFallback(p, serverOld) {
    const lines = [`Hi Next Stop Abroad, I'd like a consultation.`, `Name: ${p.fullName}`, `WhatsApp: ${p.whatsapp}`, p.email ? `Email: ${p.email}` : '', p.residence ? `Lives in: ${p.residence}` : '', `Plan: ${p.destination} · ${p.level}${p.subject ? ' · ' + p.subject : ''}${p.intake ? ' · intake ' + p.intake : ''}`, p.qualification ? `Last qualification: ${p.qualification}${p.result ? ' · ' + p.result : ''}` : '', p.engStatus ? `English: ${p.engStatus}${p.engScore ? ' · ' + p.engScore : ''}` : '', p.budget ? `Budget: ${p.budget}` : '', p.refusal ? `Visa refusal: ${p.refusal}` : '', p.prefWindow ? `Best time: ${p.prefWindow}` : ''].filter(Boolean);
    if (p.message) lines.push(`Note: ${p.message}`);
    const a = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    if (serverOld) { $('#cErr').innerHTML = `${t(['অনলাইনে জমা এই মুহূর্তে চালু নেই, তাই তোমার উত্তর এখনো সংরক্ষণ হয়নি। নিচের বাটনে তোমার সব উত্তরসহ WhatsApp মেসেজ তৈরি আছে: WhatsApp খুলে Send চাপলেই আমরা পেয়ে যাব।', 'Online sending is not available right now, so your answers have not been saved yet. A WhatsApp message with all your answers is ready below: open WhatsApp and press Send and we will receive it.'])} <a href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}" target="_blank" rel="noopener">${t(['WhatsApp খোলো', 'Open WhatsApp'])} →</a>`; $('#cErr').hidden = false; $('#cErr').focus?.(); return; }
    $('#cErr').innerHTML = `${t(['মেসেজ তৈরি হয়েছে, কিন্তু এখনো পাঠানো হয়নি: WhatsApp খুলে Send চাপতে হবে।', 'The message is ready but not sent yet: open WhatsApp and press Send.'])} <a href="${a}" target="_blank" rel="noopener">${t(['WhatsApp খোলো', 'Open WhatsApp'])} →</a>`;
    $('#cErr').hidden = false;
  }
  render();
})();
