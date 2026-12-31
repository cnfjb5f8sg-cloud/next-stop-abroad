{
const P = window.NPR, C = P.countries, order = ['au', 'ca', 'nz', 'uk'];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
const root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const L = () => root.dataset.l === 'en' ? 1 : 0;
const BN = '০১২৩৪৫৬৭৮৯', bd = s => String(s).replace(/\d/g, d => BN[d]);
const num = n => t([bd(n), String(n)]);
const link = s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`;
const okLine = srcs => `<span class="okchip">${t(['সরকারি সূত্রে যাচাই', 'Checked with official sources'])} · ${t(P.ASOF)}</span> ${srcs.map(link).join(' · ')}`;
const go = id => $(id).scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });

/* language and nav */
const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
setLang(store.get('nsa-lang') || 'en');
$('#lang').addEventListener('click', () => { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); refreshSelects(); });
const links = $('#links'), burger = $('#burger');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

const CAT = { study: ['পড়াশোনা', 'Study'], grad: ['পাসের পর কাজ', 'Graduate work'], employer: ['নিয়োগকর্তা', 'Employer'], skilled: ['দক্ষ অভিবাসন', 'Skilled migration'], regional: ['আঞ্চলিক / প্রাদেশিক', 'Regional / provincial'], perm: ['স্থায়ী', 'Permanent'], settle: ['Settlement', 'Settlement'], talent: ['বিশেষ প্রতিভা ও ব্যবসা', 'Talent and business'] };
const TYPE = { temp: ['অস্থায়ী', 'Temporary'], prov: ['প্রভিশনাল', 'Provisional'], perm: ['স্থায়ী', 'Permanent'] };
const flag = k => `<span class="flagbar" aria-hidden="true">${C[k].flag.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
const V = id => P.visas.find(v => v.id === id);
let cur = store.get('nsa-country'); if (!C[cur]) cur = 'au';

/* country cards */
$('#prCards').innerHTML = order.map(k => { const c = C[k]; return `<button type="button" class="pcard" data-c="${k}" aria-pressed="false">${flag(k)}<span class="pland"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(window.NSA_SCENE || {})[k] || ''}</svg></span><span class="pcard-b"><b>${t(c.name)}</b><dl><div><dt>${t(['পাসের পর কাজ', 'Graduate work'])}</dt><dd>${t(c.grad)}</dd></div><div><dt>${t(['PR-এর প্রধান পথ', 'Main PR routes'])}</dt><dd>${t(c.pr)}</dd></div><div><dt>${t(['মূল বিষয়', 'Key factors'])}</dt><dd>${t(c.factors)}</dd></div></dl><span class="pgo">${t(['পথ দেখো →', 'Explore pathways →'])}</span></span></button>`; }).join('');
$('#psegs').innerHTML = order.map(k => `<button type="button" class="seg" data-c="${k}" aria-pressed="false">${t(C[k].name)}</button>`).join('');
$('#prCards').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { setCountry(b.dataset.c); vc = b.dataset.c; renderDir(); go('#dash'); } });
$('#psegs').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) setCountry(b.dataset.c); });
function setCountry(k) {
  cur = k; store.set('nsa-country', k);
  for (const b of $$('[data-c]', $('#prCards'))) b.setAttribute('aria-pressed', b.dataset.c === k);
  for (const b of $$('[data-c]', $('#psegs'))) b.setAttribute('aria-pressed', b.dataset.c === k);
  renderDash(); renderPaths();
  if (typeof vc !== 'undefined' && vc !== 'all') { vc = k; renderDir(); }
}

/* 1. dashboard */
function renderDash() {
  const c = C[cur], vs = P.visas.filter(v => v.c === cur);
  $('#dTitle').innerHTML = t([`${c.name[0]}: অভিবাসন ব্যবস্থা`, `${c.name[1]}: how the system works`]);
  $('#dSys').innerHTML = t(c.sys);
  const f = [[['পাসের পর কাজ', 'Graduate work'], c.grad], [['PR-এর প্রধান পথ', 'Main PR routes'], c.pr], [['মূল বিষয়', 'Key factors'], c.factors], [['স্থায়ী বসবাসের নাম', 'Settlement term'], c.term], [['এই পেজে ভিসা', 'Visas on this page'], [`${bd(vs.length)}টা`, `${vs.length}`]], [['স্থায়ী বা settlement পথ', 'Permanent or settlement routes'], [`${bd(vs.filter(v => v.type === 'perm').length)}টা`, `${vs.filter(v => v.type === 'perm').length}`]]];
  $('#dFacts').innerHTML = f.map(x => `<div class="fact"><small>${t(x[0])}</small><b>${t(x[1])}</b></div>`).join('');
  $('#dSrc').innerHTML = okLine([...new Set(vs.flatMap(v => v.src))].slice(0, 4));
}

/* 2. directory */
let vc = cur, vcat = 'all'; // start on the page's country; 'All countries' stays one click away
$('#vC').innerHTML = `<button type="button" class="seg" data-c="all" aria-pressed="true">${t(['সব দেশ', 'All countries'])}</button>` + order.map(k => `<button type="button" class="seg" data-c="${k}" aria-pressed="false">${t(C[k].name)}</button>`).join('');
$('#vCat').innerHTML = `<button type="button" class="chip2" data-k="all" aria-pressed="true">${t(['সব ধরন', 'All types'])}</button>` + Object.keys(CAT).map(k => `<button type="button" class="chip2" data-k="${k}" aria-pressed="false">${t(CAT[k])}</button>`).join('');
$('#vC').addEventListener('click', e => { const b = e.target.closest('.seg'); if (b) { vc = b.dataset.c; renderDir(); } });
$('#vCat').addEventListener('click', e => { const b = e.target.closest('.chip2'); if (b) { vcat = b.dataset.k; renderDir(); } });
$('#vQ').addEventListener('input', renderDir);
function renderDir() {
  for (const b of $$('.seg', $('#vC'))) b.setAttribute('aria-pressed', b.dataset.c === vc);
  for (const b of $$('.chip2', $('#vCat'))) b.setAttribute('aria-pressed', b.dataset.k === vcat);
  const q = $('#vQ').value.trim().toLowerCase();
  const list = P.visas.filter(v => (vc === 'all' || v.c === vc) && (vcat === 'all' || v.cat === vcat) && (!q || (v.code + ' ' + v.name[1] + ' ' + v.name[0]).toLowerCase().includes(q)));
  $('#vCount').innerHTML = t([`${bd(list.length)}টা ভিসা বা পথ`, `${list.length} visas or routes`]);
  const H = [['দেশ', 'Country'], ['কোড', 'Code'], ['নাম', 'Name'], ['ধরন', 'Category'], ['অবস্থা', 'Status'], ['মেয়াদ', 'Length'], ['পরের ধাপ', 'Next step']];
  $('#vTable').innerHTML = list.length ? `<thead><tr>${H.map(h => `<th scope="col">${t(h)}</th>`).join('')}</tr></thead><tbody>${list.map(v => `<tr data-v="${v.id}"><td>${t(C[v.c].name)}</td><td><b>${esc(v.code)}</b></td><th scope="row"><button type="button" class="vbtn" data-v="${v.id}">${t(v.name)}</button></th><td>${t(CAT[v.cat])}</td><td><span class="ty ${v.type}">${t(TYPE[v.type])}</span></td><td>${v.f.dur ? t(v.f.dur) : '—'}</td><td>${v.f.next ? t(v.f.next) : '—'}</td></tr>`).join('')}</tbody>`
    : `<tbody><tr><td class="empty">${t(['কিছু পাওয়া যায়নি। ফিল্টার বদলাও।', 'Nothing found. Change the filters.'])}</td></tr></tbody>`;
}
$('#vTable').addEventListener('click', e => { const r = e.target.closest('[data-v]'); if (r) openVisa(r.dataset.v, e.target.closest('button') || r); });

/* saved pathways and comparison (device only) */
const getList = k => { try { return JSON.parse(store.get(k) || '[]').filter(V); } catch (e) { return []; } };
const setList = (k, a) => store.set(k, JSON.stringify(a));
function renderSaved() {
  const s = getList('nsa-pr-saved');
  $('#saved').innerHTML = s.length ? `<h3>${t(['সেভ করা পথ (শুধু এই ডিভাইসে)', 'Saved routes (this device only)'])}</h3><div class="chips">${s.map(id => `<button type="button" class="chip2" data-open="${id}">${esc(V(id).code)} · ${t(V(id).name)}</button>`).join('')}</div>` : '';
  const c = getList('nsa-pr-cmp');
  const F = [['dur', ['মেয়াদ', 'Length']], ['age', ['বয়স', 'Age']], ['eng', ['ইংরেজি', 'English']], ['exp', ['অভিজ্ঞতা', 'Experience']], ['spon', ['স্পনসর', 'Sponsor']], ['fee', ['ফি', 'Fee']], ['next', ['পরের ধাপ', 'Next step']]];
  $('#myCmp').innerHTML = c.length ? `<div class="scroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="cmp"><thead><tr><th></th>${c.map(id => `<th scope="col">${t(C[V(id).c].name)}<br>${esc(V(id).code)} <button type="button" class="chip2" data-rm="${id}" aria-label="Remove">×</button></th>`).join('')}</tr></thead><tbody>${F.map(f => `<tr><th scope="row">${t(f[1])}</th>${c.map(id => { const x = V(id).f[f[0]]; return `<td>${x ? t(x) : (f[0] in V(id).f ? t(['অফিশিয়াল পেজে দেখো', 'See the official page']) : '—')}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<p class="muted">${t(['ভিসার বিস্তারিত খুলে "তুলনায় যোগ করো" চাপো।', 'Open a visa and press "Add to compare".'])}</p>`;
}
$('#saved').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openVisa(b.dataset.open, b); });
$('#myCmp').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { setList('nsa-pr-cmp', getList('nsa-pr-cmp').filter(x => x !== b.dataset.rm)); renderSaved(); } });

/* visa modal */
const FIELDS = [['age', ['বয়স', 'Age']], ['eng', ['ইংরেজি', 'English']], ['qual', ['যোগ্যতা', 'Qualification']], ['exp', ['কাজের অভিজ্ঞতা', 'Work experience']], ['spon', ['স্পনসর', 'Sponsorship']], ['job', ['চাকরির অফার', 'Job offer']], ['dur', ['মেয়াদ', 'Visa length']], ['fee', ['সরকারি ফি', 'Government fee']], ['proc', ['প্রসেসিং', 'Processing']], ['work', ['কাজের অধিকার', 'Work rights']], ['fam', ['পরিবার', 'Family']], ['next', ['পরের ধাপ', 'Settlement pathway']]];
const TABS = [['ov', ['সারসংক্ষেপ', 'Overview']], ['el', ['যোগ্যতা', 'Eligibility']], ['fee', ['ফি ও প্রসেসিং', 'Fees and processing']], ['wk', ['কাজের অধিকার', 'Work rights']], ['fm', ['পরিবার', 'Family']], ['st', ['Settlement পথ', 'Settlement pathway']], ['mi', ['সাধারণ ভুল', 'Common mistakes']], ['up', ['নীতি পরিবর্তন', 'Policy updates']], ['sr', ['অফিশিয়াল সূত্র', 'Official sources']]];
const modal = $('#vModal'); let mv = null, mTab = 'ov', lastFocus = null;
const nv = k => k === 'fee' && mv && mv.c === 'au' ? `${t(['Visa Pricing Estimator-এ দেখো', 'See the Visa Pricing Estimator'])} (${link(P.SRC.auFees)})` : k === 'proc' && mv && mv.c === 'au' ? t(['Home Affairs-এর processing time টুলে দেখো', 'See the Home Affairs processing time tool']) : `<span class="nv">${t(['অফিশিয়াল পেজে দেখো', 'See the official page'])}</span>`;
const fv = k => mv.f[k] ? t(mv.f[k]) : nv(k);
function openVisa(id, from) {
  mv = V(id); if (!mv) return; lastFocus = from || document.activeElement; mTab = 'ov';
  $('#mFlag').innerHTML = C[mv.c].flag.map(c => `<i style="background:${c}"></i>`).join('');
  $('#mCode').textContent = `${C[mv.c].name[1]} · ${mv.code}`;
  $('#mName').innerHTML = t(mv.name);
  $('#mTags').innerHTML = `<span class="ty">${t(CAT[mv.cat])}</span><span class="ty ${mv.type}">${t(TYPE[mv.type])}</span>`;
  $('#mSum').innerHTML = t(mv.sum) + (mv.note ? ` <em>${t(mv.note)}</em>` : '');
  $('#mGrid').innerHTML = FIELDS.filter(f => f[0] in mv.f).map(f => `<div><small>${t(f[1])}</small><span>${fv(f[0])}</span></div>`).join('');
  $('#mTabs').innerHTML = TABS.map(x => `<button class="tab" role="tab" type="button" data-t="${x[0]}" aria-selected="${x[0] === mTab}">${t(x[1])}</button>`).join('');
  $('#mSrc').href = mv.src[0][1];
  modalBody(); modalBtns();
  if (!modal.open) modal.showModal();
  $('#mClose').focus();
}
function modalBtns() {
  const saved = getList('nsa-pr-saved').includes(mv.id), inC = getList('nsa-pr-cmp').includes(mv.id);
  $('#mSave').innerHTML = saved ? t(['সেভ করা আছে · সরাও', 'Saved · remove']) : t(['পথ সেভ করো', 'Save pathway']);
  $('#mCmp').innerHTML = inC ? t(['তুলনা থেকে সরাও', 'Remove from compare']) : t(['তুলনায় যোগ করো', 'Add to compare']);
}
function modalBody() {
  for (const b of $$('.tab', $('#mTabs'))) b.setAttribute('aria-selected', b.dataset.t === mTab);
  const li = a => `<ul>${a.map(x => `<li>${t(x)}</li>`).join('')}</ul>`, row = ks => li(ks.filter(k => k in mv.f).map(k => [FIELDS.find(f => f[0] === k)[1][0] + ': ' + (mv.f[k] ? mv.f[k][0] : 'অফিশিয়াল পেজে দেখো'), FIELDS.find(f => f[0] === k)[1][1] + ': ' + (mv.f[k] ? mv.f[k][1] : 'see the official page')]));
  const pol = P.policy.filter(p => p.c === mv.c);
  const b = {
    ov: `<p>${t(mv.sum)}</p><p>${t([`এটা একটা ${TYPE[mv.type][0]} ${mv.type === 'perm' ? 'বসবাসের অনুমতি' : 'ভিসা'}।`, `This is a ${TYPE[mv.type][1].toLowerCase()} ${mv.type === 'perm' ? 'status' : 'visa'}.`])}</p>`,
    el: row(['age', 'eng', 'qual', 'exp', 'spon', 'job']) + (mv.tabs && mv.tabs.elig ? li(mv.tabs.elig) : ''),
    fee: `<p>${t(['ফি', 'Fee'])}: ${fv('fee')}</p><p>${t(['প্রসেসিং', 'Processing'])}: ${fv('proc')}</p><p class="muted">${t(['প্রসেসিং সময় মানে যোগ্য হওয়ার মোট সময় নয়।', 'Processing time is not the total time it takes to become eligible.'])}</p>`,
    wk: `<p>${'work' in mv.f ? fv('work') : t(['এই ভিসার জন্য আলাদা তথ্য নেই; ভিসার শর্ত দেখো।', 'No separate note for this visa; check its conditions.'])}</p><p>${t(['মেয়াদ', 'Length'])}: ${'dur' in mv.f ? fv('dur') : '—'}</p>`,
    fm: `<p>${'fam' in mv.f ? fv('fam') : t(['পরিবারের শর্ত অফিশিয়াল পেজে দেখো।', 'Check family rules on the official page.'])}</p>`,
    st: `<p>${'next' in mv.f ? fv('next') : '—'}</p><p class="muted">${t(['কোনো পথই স্থায়ী বসবাস নিশ্চিত করে না।', 'No route guarantees permanent residence.'])}</p>`,
    mi: mv.mistakes ? li(mv.mistakes) : `<p>${t(['পুরোনো তথ্যে ভরসা করা; আবেদনের আগে সবসময় অফিশিয়াল পেজ দেখো।', 'Relying on old information; always check the official page before applying.'])}</p>`,
    up: pol.length ? li(pol.map(p => [`${p.title[0]} (${p.status === 'effective' ? 'কার্যকর' : p.status === 'future' ? 'আসছে' : 'প্রস্তাব'})`, `${p.title[1]} (${p.status === 'effective' ? 'in force' : p.status === 'future' ? 'coming' : 'proposal'})`])) : `<p>${t(['এই দেশের জন্য যাচাই করা নতুন পরিবর্তন তালিকায় নেই।', 'No verified update listed for this country.'])}</p>`,
    sr: `<p>${okLine(mv.src)}</p>`
  };
  $('#mBody').innerHTML = b[mTab];
}
$('#mTabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { mTab = b.dataset.t; modalBody(); } });
$('#mTabs').addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const i = TABS.findIndex(x => x[0] === mTab), n = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length; mTab = TABS[n][0]; modalBody(); $(`[data-t="${mTab}"]`, $('#mTabs')).focus(); });
$('#mClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
$('#mSave').addEventListener('click', () => { const s = getList('nsa-pr-saved'); setList('nsa-pr-saved', s.includes(mv.id) ? s.filter(x => x !== mv.id) : [...s, mv.id]); modalBtns(); renderSaved(); });
$('#mCmp').addEventListener('click', () => { let c = getList('nsa-pr-cmp'); if (c.includes(mv.id)) c = c.filter(x => x !== mv.id); else { if (c.length >= 4) c.shift(); c.push(mv.id); } setList('nsa-pr-cmp', c); modalBtns(); renderSaved(); });

/* 3. pathways */
function renderPaths() {
  const c = C[cur];
  $('#pTitle').innerHTML = t([`${c.name[0]}: সম্ভাব্য পথ`, `${c.name[1]}: possible routes`]);
  $('#pathList').innerHTML = P.paths[cur].map(p => `<div class="path"><h3>${t(p.name)}</h3><div class="pnodes">${p.steps.map((s, i) => { const v = V(s[0]); return `${i ? '<span class="parr" aria-hidden="true">→</span>' : ''}<button type="button" class="pnode${s[1] ? ' opt' : ''}${v.type === 'perm' ? ' perm' : ''}" data-v="${v.id}"><b>${esc(v.code)}</b><small>${t(v.name)}${s[1] ? ' · ' + t(['ঐচ্ছিক', 'optional']) : ''}</small></button>`; }).join('')}</div></div>`).join('') + `<p class="pnote2">${t(['যোগ্যতা, বাছাই (আমন্ত্রণ), মনোনয়ন আর চূড়ান্ত অনুমোদন আলাদা ধাপ। 485 সব পথে বাধ্যতামূলক নয়।', 'Eligibility, selection (invitation), nomination and final approval are separate steps. A 485 is not required for every route.'])}</p>`;
}
$('#pathList').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) openVisa(b.dataset.v, b); });

/* 4. calculators */
let ctab = 'au';
const opt = (v, p, sel) => `<option value="${v}"${sel === v ? ' selected' : ''}>${esc(p[L()])}</option>`;
const sel = (id, label, opts, val) => `<label><span>${t(label)}</span><select id="${id}">${opts.map(o => opt(o[0], o[1], val)).join('')}</select></label>`;
const chk = (id, label, v) => `<label class="inline ck"><input type="checkbox" id="${id}"${v ? ' checked' : ''}><span>${t(label)}</span></label>`;
const UNS = ['', ['বাছাই করো', 'Choose']];
const vals = {};
function readForm() { for (const el of $$('select,input', $('#cForm'))) vals[el.id] = el.type === 'checkbox' ? el.checked : el.value; }
function renderCalcForm() {
  readForm(); const v = id => vals[id];
  let h = '';
  if (ctab === 'au') {
    h = sel('aAge', ['বয়স', 'Age'], [UNS, ['30', ['১৮–২৪', '18–24']], ['31', ['২৫–৩২', '25–32']], ['32', ['৩৩–৩৯', '33–39']], ['33', ['৪০–৪৪', '40–44']], ['34', ['৪৫ বা বেশি', '45 or over']]], v('aAge'))
      + sel('aEng', ['ইংরেজি', 'English'], [UNS, ['0', ['Competent', 'Competent']], ['10', ['Proficient', 'Proficient']], ['20', ['Superior', 'Superior']]], v('aEng'))
      + sel('aOver', ['বিদেশে দক্ষ কাজ (গত ১০ বছরে)', 'Overseas skilled work'], [['0', ['৩ বছরের কম', 'Under 3 years']], ['5', ['৩–৪ বছর', '3–4 years']], ['10', ['৫–৭ বছর', '5–7 years']], ['15', ['৮ বছর+', '8+ years']]], v('aOver'))
      + sel('aAus', ['Australia-য় দক্ষ কাজ', 'Australian skilled work'], [['0', ['১ বছরের কম', 'Under 1 year']], ['5', ['১–২ বছর', '1–2 years']], ['10', ['৩–৪ বছর', '3–4 years']], ['15', ['৫–৭ বছর', '5–7 years']], ['20', ['৮ বছর+', '8+ years']]], v('aAus'))
      + sel('aEdu', ['সর্বোচ্চ যোগ্যতা', 'Highest qualification'], [UNS, ['0', ['কোনোটা নয়', 'None of these']], ['10', ['Australian diploma বা ট্রেড; অথবা assessor-স্বীকৃত যোগ্যতা', 'Australian diploma or trade, or an assessor-recognised award']], ['15', ['Bachelor বা উপরে', 'Bachelor or higher']], ['20', ['Doctorate', 'Doctorate']]], v('aEdu'))
      + sel('aPart', ['পার্টনার', 'Partner'], [UNS, ['10', ['সিঙ্গেল, বা পার্টনার Australian নাগরিক/PR', 'Single, or partner is an Australian citizen/PR']], ['10b', ['পার্টনার দক্ষ (বয়স, ইংরেজি, skills assessment)', 'Partner is skilled (age, English, skills)']], ['5', ['পার্টনারের শুধু Competent English', 'Partner has Competent English only']], ['0', ['এগুলোর কোনোটা নয়', 'None of these']]], v('aPart'))
      + sel('aNom', ['মনোনয়ন', 'Nomination'], [['0', ['নেই (189)', 'None (189)']], ['5', ['রাজ্যের মনোনয়ন (190)', 'State nomination (190)']], ['15', ['রাজ্য বা আত্মীয় (491)', 'State or relative (491)']]], v('aNom'))
      + `<fieldset><legend>${t(['আরও পয়েন্ট', 'Other points'])}</legend>${chk('aSpec', ['Australia-য় STEM research master’s বা doctorate (+১০)', 'Australian STEM research master’s or doctorate (+10)'], v('aSpec'))}${chk('aStudy', ['Australian study requirement (+৫)', 'Australian study requirement (+5)'], v('aStudy'))}${chk('aReg', ['আঞ্চলিক এলাকায় পড়া (+৫)', 'Study in regional Australia (+5)'], v('aReg'))}${chk('aPy', ['Professional Year (+৫)', 'Professional Year (+5)'], v('aPy'))}${chk('aCcl', ['Credentialled community language (+৫)', 'Credentialled community language (+5)'], v('aCcl'))}</fieldset>`;
  } else if (ctab === 'ca') {
    const ages = [['17', ['১৭ বা কম', '17 or less']], ...[18, 19].map(a => [String(a), [bd(a), String(a)]]), ['20', ['২০–২৯', '20–29']], ...[30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44].map(a => [String(a), [bd(a), String(a)]]), ['45', ['৪৫ বা বেশি', '45 or more']]];
    const edu = [UNS, ['none', ['মাধ্যমিকের কম', 'Less than secondary']], ['sec', ['মাধ্যমিক (HSC সমমান)', 'Secondary diploma']], ['one', ['১ বছরের প্রোগ্রাম', 'One-year program']], ['two', ['২ বছরের প্রোগ্রাম', 'Two-year program']], ['bach', ['Bachelor বা ৩+ বছরের প্রোগ্রাম', 'Bachelor’s or 3+ year program']], ['twoplus', ['দুই বা বেশি credential, একটা ৩+ বছরের', 'Two or more credentials, one 3+ years']], ['mast', ['Master’s বা পেশাদার ডিগ্রি', 'Master’s or professional degree']], ['phd', ['PhD', 'PhD']]];
    const clb = ['3', '4', '5', '6', '7', '8', '9', '10'].map(c => [c, [c === '3' ? 'CLB ৪-এর কম' : `CLB ${bd(c)}${c === '10' ? '+' : ''}`, c === '3' ? 'Below CLB 4' : `CLB ${c}${c === '10' ? '+' : ''}`]]);
    const ab = [['R', ['পড়া', 'Reading']], ['W', ['লেখা', 'Writing']], ['S', ['বলা', 'Speaking']], ['Li', ['শোনা', 'Listening']]];
    h = chk('cSp', ['স্বামী/স্ত্রী সাথে আসবে (কানাডার নাগরিক/PR নয়)', 'Spouse or partner is coming (not a Canadian citizen/PR)'], v('cSp'))
      + sel('cAge', ['বয়স', 'Age'], [UNS, ...ages], v('cAge')) + sel('cEdu', ['শিক্ষা', 'Education'], edu, v('cEdu'))
      + `<fieldset><legend>${t(['প্রথম ভাষা (প্রতি দক্ষতায় CLB)', 'First official language (CLB per ability)'])}</legend>${ab.map(a => sel('cL' + a[0], a[1], [UNS, ...clb], v('cL' + a[0]))).join('')}</fieldset>`
      + `<fieldset><legend>${t(['দ্বিতীয় ভাষা (ঐচ্ছিক)', 'Second official language (optional)'])}</legend>${ab.map(a => sel('cM' + a[0], a[1], [['4', ['নেই / CLB ৪ বা কম', 'None / CLB 4 or less']], ['5', ['CLB ৫–৬', 'CLB 5–6']], ['7', ['CLB ৭–৮', 'CLB 7–8']], ['9', ['CLB ৯+', 'CLB 9+']]], v('cM' + a[0]))).join('')}</fieldset>`
      + sel('cCwe', ['কানাডায় দক্ষ কাজ', 'Canadian skilled work'], [['0', ['নেই / ১ বছরের কম', 'None / under 1 year']], ['1', ['১ বছর', '1 year']], ['2', ['২ বছর', '2 years']], ['3', ['৩ বছর', '3 years']], ['4', ['৪ বছর', '4 years']], ['5', ['৫ বছর+', '5+ years']]], v('cCwe'))
      + sel('cHw', ['High-wage পেশায় কানাডার কাজ (১২ মাস+)', 'Canadian high-wage work (12+ months)'], [['none', ['নেই', 'None']], ['1.3', ['মিডিয়ান মজুরির ১.৩ গুণ', '1.3 × median wage']], ['1.5', ['১.৫ গুণ', '1.5 × median wage']], ['2', ['২ গুণ', '2 × median wage']]], v('cHw'))
      + sel('cOffer', ['High-wage job offer', 'High-wage job offer'], [['none', ['নেই বা high-wage নয়', 'None or not high-wage']], ['1.3', ['১.৩ গুণ', '1.3 × median']], ['1.5', ['১.৫ গুণ', '1.5 × median']], ['2', ['২ গুণ', '2 × median']]], v('cOffer'))
      + sel('cFw', ['বিদেশে দক্ষ কাজ', 'Foreign skilled work'], [['0', ['নেই', 'None']], ['1', ['১–২ বছর', '1–2 years']], ['3', ['৩ বছর+', '3+ years']]], v('cFw'))
      + chk('cCoq', ['ট্রেডের certificate of qualification আছে', 'Trade certificate of qualification'], v('cCoq'))
      + `<fieldset><legend>${t(['অতিরিক্ত পয়েন্ট', 'Additional points'])}</legend>${chk('cPnp', ['প্রাদেশিক মনোনয়ন (+৬০০)', 'Provincial nomination (+600)'], v('cPnp'))}${chk('cSib', ['কানাডায় নাগরিক/PR ভাই বা বোন (+১৫)', 'Sibling in Canada, citizen or PR (+15)'], v('cSib'))}${sel('cFr', ['ফরাসি (NCLC ৭+ চারটাতেই)', 'French (NCLC 7+ in all four)'], [['0', ['নেই', 'No']], ['25', ['হ্যাঁ, ইংরেজি CLB ৪ বা কম', 'Yes, English CLB 4 or less']], ['50', ['হ্যাঁ, ইংরেজি CLB ৫+ চারটাতেই', 'Yes, English CLB 5+ in all four']]], v('cFr'))}${sel('cCs', ['কানাডায় post-secondary পড়া', 'Canadian post-secondary study'], [['0', ['নেই', 'None']], ['15', ['১–২ বছরের credential', '1–2 year credential']], ['30', ['৩ বছর+ credential', '3+ year credential']]], v('cCs'))}</fieldset>`
      + (v('cSp') ? `<fieldset><legend>${t(['স্বামী/স্ত্রীর তথ্য', 'Spouse factors'])}</legend>${sel('sEdu', ['শিক্ষা', 'Education'], edu.slice(1), v('sEdu'))}${ab.map(a => sel('sL' + a[0], a[1], [['4', ['CLB ৪ বা কম', 'CLB 4 or less']], ['5', ['CLB ৫–৬', 'CLB 5–6']], ['7', ['CLB ৭–৮', 'CLB 7–8']], ['9', ['CLB ৯+', 'CLB 9+']]], v('sL' + a[0]))).join('')}${sel('sCwe', ['কানাডায় কাজ', 'Canadian work'], ['0', '1', '2', '3', '4', '5'].map(y => [y, [y === '0' ? 'নেই' : bd(y) + ' বছর' + (y === '5' ? '+' : ''), y === '0' ? 'None' : y + ' year' + (y === '1' ? '' : 's') + (y === '5' ? '+' : '')]]), v('sCwe'))}</fieldset>` : '');
  } else {
    h = sel('nCat', ['যে বিভাগ থেকে পয়েন্ট নেবে', 'Category you claim from'], [UNS, ['qualNz', ['NZ-এর যোগ্যতা', 'NZ qualification']], ['qualIntl', ['বিদেশি যোগ্যতা (IQA/LQEA)', 'International qualification (IQA/LQEA)']], ['reg', ['NZ-এর occupational registration', 'NZ occupational registration']], ['inc', ['আয়', 'Income']]], v('nCat'));
    const c = v('nCat');
    if (c === 'qualNz') h += sel('nVal', ['NZ যোগ্যতা', 'NZ qualification'], [UNS, ['bach', ['Level 7 Bachelor’s', 'Level 7 Bachelor’s']], ['hons', ['Level 8 Honours / PG Diploma / PG Certificate', 'Level 8 Honours / PG Diploma / PG Certificate']], ['mastPart', ['Level 9 Master’s (৩০ সপ্তাহ পূর্ণকালীন নয়)', 'Level 9 Master’s (not 30 weeks full-time)']], ['mastFt', ['Level 9 Master’s (NZ-এ ৩০ সপ্তাহ পূর্ণকালীন)', 'Level 9 Master’s (30 weeks full-time in NZ)']], ['phd', ['Level 10 Doctorate', 'Level 10 Doctorate']]], v('nVal'));
    if (c === 'qualIntl') h += sel('nVal', ['বিদেশি যোগ্যতা', 'International qualification'], [UNS, ['bach', ['Bachelor’s', 'Bachelor’s']], ['hons', ['Honours / PG Diploma / PG Certificate', 'Honours / PG Diploma / PG Certificate']], ['mast', ['Master’s', 'Master’s']], ['phd', ['Doctorate', 'Doctorate']]], v('nVal'));
    if (c === 'reg') h += sel('nVal', ['Registration-এর জন্য দরকারি প্রশিক্ষণ/অভিজ্ঞতা', 'Training or experience needed for registration'], [UNS, ['2', ['২ বছর', '2 years']], ['4', ['৪ বছর', '4 years']], ['5', ['৫ বছর', '5 years']], ['6', ['৬ বছর', '6 years']]], v('nVal'));
    if (c === 'inc') h += sel('nVal', ['SMC wage threshold-এর গুণিতক', 'Multiple of the SMC wage threshold'], [UNS, ['1.5', ['১.৫ গুণ', '1.5 ×']], ['2', ['২ গুণ', '2 ×']], ['3', ['৩ গুণ', '3 ×']]], v('nVal'));
    if (c === 'qualNz' || c === 'qualIntl') h += chk('nBach', ['আমার কোনো দেশের Bachelor’s আছে', 'I have a bachelor’s degree (any country)'], v('nBach'));
    h += sel('nWork', ['NZ-এ দক্ষ কাজ (দরকার হলে)', 'NZ skilled work (if needed)'], [['0', ['নেই', 'None']], ['1', ['১ বছর', '1 year']], ['1.5', ['১.৫ বছর', '1.5 years']], ['2', ['২ বছর', '2 years']]], v('nWork'));
  }
  $('#cForm').innerHTML = h;
  calc();
}
$('#cForm').addEventListener('change', e => { if (e.target.id === 'cSp' || e.target.id === 'nCat') renderCalcForm(); else calc(); });
$('#cTabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b) return; ctab = b.dataset.t; for (const x of $$('.tab', $('#cTabs'))) x.setAttribute('aria-selected', x === b); renderCalcForm(); });
function out(total, min, rows, missing, src, extra) {
  $('#cOut').innerHTML = `<p class="kick dark">${t(['আনুমানিক মোট', 'Indicative total'])}</p><div class="ctotal">${num(total)}</div><p class="cmin${min != null && total >= min ? ' ok2' : ''}">${min != null ? t([`ন্যূনতম ${bd(min)} ${total >= min ? '· ন্যূনতম পূরণ হয়েছে' : '· এখনো কম'}`, `Minimum ${min} ${total >= min ? '· minimum met' : '· not yet'}`]) : ''}</p><ul class="cbreak">${rows.map(r => `<li><span>${t(r[0])}</span><b>${num(r[1])}</b></li>`).join('')}</ul>${missing.length ? `<p class="cwarn"><b>${t(['যা এখনো বাছাই হয়নি', 'Not answered yet'])}:</b> ${missing.map(m => t(m)).join(', ')}</p>` : ''}${extra || ''}<p class="cwarn">${t(['শিক্ষামূলক হিসাব। ন্যূনতম পয়েন্ট মানেই আমন্ত্রণ নয়; আগের আমন্ত্রণের স্কোর যোগ্যতার শর্ত নয়। প্রতিটা দাবি প্রমাণ করতে হয়।', 'Educational estimate. Meeting a minimum is not an invitation; past invitation scores are not eligibility rules. Every claim must be evidenced.'])}</p><p class="ok">${okLine(src)}</p>`;
}
function calc() {
  readForm(); const v = id => vals[id];
  if (ctab === 'au') {
    const age = { 30: 25, 31: 30, 32: 25, 33: 15, 34: 0 }[v('aAge')] ?? 0, eng = +(v('aEng') || 0), emp = Math.min(20, +v('aOver') + +v('aAus')), edu = +(v('aEdu') || 0), part = v('aPart') === '10b' ? 10 : +(v('aPart') || 0), nom = +v('aNom');
    const ex = (v('aSpec') ? 10 : 0) + (v('aStudy') ? 5 : 0) + (v('aReg') ? 5 : 0) + (v('aPy') ? 5 : 0) + (v('aCcl') ? 5 : 0);
    const miss = [['aAge', ['বয়স', 'Age']], ['aEng', ['ইংরেজি', 'English']], ['aEdu', ['যোগ্যতা', 'Qualification']], ['aPart', ['পার্টনার', 'Partner']]].filter(m => !v(m[0])).map(m => m[1]);
    const rows = [[['বয়স', 'Age'], age], [['ইংরেজি', 'English'], eng], [['কাজের অভিজ্ঞতা (সর্বোচ্চ ২০)', 'Employment (max 20)'], emp], [['যোগ্যতা', 'Qualification'], edu], [['পার্টনার', 'Partner'], part], [['অন্যান্য', 'Other'], ex], [['মনোনয়ন', 'Nomination'], nom]];
    const total = rows.reduce((a, r) => a + r[1], 0);
    out(total, P.auPoints.min, rows, miss, [P.SRC.au189p, P.SRC.au190p, P.SRC.au491p], v('aAge') === '34' ? `<p class="cwarn">${t(['189/190/491-এ আমন্ত্রণের সময় বয়স ৪৫-এর কম হতে হয়।', 'For 189/190/491 you must be under 45 when invited.'])}</p>` : '');
  } else if (ctab === 'ca') {
    const sp = !!v('cSp'), col = sp ? 0 : 1, ab = ['R', 'W', 'S', 'Li'];
    const a = v('cAge'), age = a ? P.crs.age[+a >= 20 && +a <= 29 ? 20 : +a][col] : 0;
    const e = P.crs.edu.find(x => x[0] === v('cEdu')), edu = e ? e[1 + col] : 0;
    const l1v = ab.map(k => +(v('cL' + k) || 0)), l1 = ab.reduce((s, k) => s + (v('cL' + k) ? P.crs.l1[+v('cL' + k)][col] : 0), 0);
    const l2 = Math.min(sp ? 22 : 24, ab.reduce((s, k) => s + P.crs.l2[+v('cM' + k)], 0));
    const cy = +v('cCwe'), cwe = P.crs.cwe[cy][1 + col], hw = P.crs.hw.find(x => x[0] === v('cHw'))[1], off = P.crs.offer.find(x => x[0] === v('cOffer'))[1];
    const lmi = Math.max(cwe + hw, off);
    let sf = 0, sRows = [];
    if (sp) { const se = P.crs.sEdu.find(x => x[0] === (v('sEdu') || 'none'))[1], sl = Math.min(20, ab.reduce((s, k) => s + P.crs.sLang[+v('sL' + k)], 0)), sc = P.crs.sCwe[+v('sCwe')]; sf = Math.min(40, se + sl + sc); sRows = [[['স্বামী/স্ত্রীর বিষয়', 'Spouse factors'], sf]]; }
    const minL = Math.min(...l1v), hasL = l1v.every(x => x > 0);
    const eduLvl = { one: 1, two: 1, bach: 1, twoplus: 2, mast: 2, phd: 2 }[v('cEdu')] || 0;
    const pick = (lvl, high) => lvl === 0 ? 0 : lvl === 1 ? (high ? 25 : 13) : (high ? 50 : 25);
    const eL = hasL && minL >= 7 ? pick(eduLvl, minL >= 9) : 0, eC = cy >= 1 ? pick(eduLvl, cy >= 2) : 0;
    const fwl = { 0: 0, 1: 1, 3: 2 }[+v('cFw')];
    const fL = hasL && minL >= 7 ? pick(fwl, minL >= 9) : 0, fC = cy >= 1 ? pick(fwl, cy >= 2) : 0;
    const coq = v('cCoq') && hasL && minL >= 5 ? (minL >= 7 ? 50 : 25) : 0;
    const st = Math.min(100, Math.min(50, eL + eC) + Math.min(50, fL + fC) + coq);
    const add = Math.min(600, (v('cPnp') ? 600 : 0) + (v('cSib') ? 15 : 0) + +v('cFr') + +v('cCs'));
    const rows = [[['বয়স', 'Age'], age], [['শিক্ষা', 'Education'], edu], [['প্রথম ভাষা', 'First language'], l1], [['দ্বিতীয় ভাষা', 'Second language'], l2], [['Labour Market Integration (কানাডার কাজ বা high-wage অফার)', 'Labour Market Integration (Canadian work or high-wage offer)'], lmi], ...sRows, [['Skill transferability (সর্বোচ্চ ১০০)', 'Skill transferability (max 100)'], st], [['অতিরিক্ত পয়েন্ট', 'Additional points'], add]];
    const total = rows.reduce((s, r) => s + r[1], 0);
    const miss = [['cAge', ['বয়স', 'Age']], ['cEdu', ['শিক্ষা', 'Education']], ...ab.map(k => ['cL' + k, ['প্রথম ভাষার একটা দক্ষতা', 'A first-language ability']])].filter(m => !v(m[0])).map(m => m[1]).filter((m, i, a) => a.findIndex(x => x[1] === m[1]) === i);
    const dr = P.draws.slice(0, 10);
    out(total, null, rows, miss, [P.SRC.caCrs, P.SRC.caHw], `<p class="cwarn">${t(['কানাডার কাজের পয়েন্ট আর high-wage job offer একসাথে গোনা হয় না; যেটা বেশি সেটা ধরা হয়েছে।', 'Canadian work points and a high-wage job offer are not both counted; the higher one is used.'])}</p>`);
    $('#draws').innerHTML = `<div class="draws"><h3>${t(['সাম্প্রতিক Express Entry draw (ইতিহাস, ভবিষ্যতের পূর্বাভাস নয়)', 'Recent Express Entry draws (history, not a prediction)'])}</h3><div class="scroll" tabindex="0" role="region" aria-label="Table (scrolls sideways)"><table class="cmp"><thead><tr><th scope="col">${t(['তারিখ', 'Date'])}</th><th scope="col">${t(['ক্যাটাগরি', 'Category'])}</th><th scope="col">${t(['আমন্ত্রণ', 'Invitations'])}</th><th scope="col">${t(['সর্বনিম্ন CRS', 'Lowest CRS'])}</th></tr></thead><tbody>${dr.map(d => `<tr><td>${d[1]}</td><td>${esc(d[2])}</td><td>${d[3]}</td><td><b>${d[4]}</b></td></tr>`).join('')}</tbody></table></div><p class="ok">${okLine([P.SRC.caRounds])}</p></div>`;
    return;
  } else {
    const c = v('nCat'), val = v('nVal');
    let pts = 0, note = '';
    if (c === 'qualNz' && val) { pts = P.nzPoints.qualNz.find(x => x[0] === val)[1]; if (val === 'mastFt' && !v('nBach')) { pts = 5; note = t(['৩০ সপ্তাহ পূর্ণকালীন master’s-এ ৬ পয়েন্টের জন্য Bachelor’s লাগে; তাই ৫ ধরা হয়েছে।', 'Six points for a full-time master’s needs a bachelor’s, so 5 is used.']); } if (val === 'hons' && !v('nBach')) { pts = 0; note = t(['Level 8 যোগ্যতায় পয়েন্টের জন্য Bachelor’s লাগে।', 'Level 8 qualifications need a bachelor’s to claim points.']); } }
    if (c === 'qualIntl' && val) { pts = P.nzPoints.qualIntl.find(x => x[0] === val)[1]; if ((val === 'mast' || val === 'hons') && !v('nBach')) { pts = 0; note = t(['এই বিদেশি যোগ্যতায় পয়েন্টের জন্য Bachelor’s লাগে।', 'This international qualification needs a bachelor’s to claim points.']); } }
    if (c === 'reg' && val) pts = P.nzPoints.reg.find(x => x[0] === val)[1];
    if (c === 'inc' && val) pts = P.nzPoints.inc.find(x => x[0] === val)[1];
    const work = pts > 0 && pts < 6 ? P.nzPoints.work.find(x => x[0] === v('nWork'))[1] : 0;
    const rows = [[['এক বিভাগ থেকে', 'From one category'], pts], [['NZ-এর দক্ষ কাজ (সর্বোচ্চ ৩)', 'NZ skilled work (max 3)'], work]];
    out(Math.min(6, pts + work) === 6 ? 6 : pts + work, 6, rows, c && val ? [] : [['বিভাগ ও মান', 'Category and value']], [P.SRC.nzSmc], (note ? `<p class="cwarn">${note}</p>` : '') + `<p class="cwarn">${t(['বিভাগ মেশানো যায় না (যেমন যোগ্যতা + আয়)। এর বাইরে Skilled Work Experience আর Trades and Technician পথও আছে। আয়ের হিসাবে বর্তমান SMC wage threshold NZD 105/ঘণ্টা ধরা (পেজ অনুযায়ী)।', 'Categories cannot be combined (for example qualification plus income). Skilled Work Experience and Trades and Technician are separate pathways. The page lists the current SMC wage threshold as NZD 105 an hour.'])}</p>`);
  }
  $('#draws').innerHTML = '';
}

/* 5. timeline */
const LV = { au: [['bach', ['Bachelor', 'Bachelor’s']], ['mcw', ['Coursework master’s', 'Coursework master’s']], ['mres', ['Research master’s', 'Research master’s']], ['phd', ['PhD', 'PhD']]], ca: [['dip', ['কলেজ ডিপ্লোমা', 'College diploma']], ['bach', ['Bachelor', 'Bachelor’s']], ['mast', ['Master’s', 'Master’s']], ['phd', ['PhD', 'PhD']]], nz: [['bach', ['Bachelor', 'Bachelor’s']], ['mast', ['Master’s', 'Master’s']], ['phd', ['PhD', 'PhD']]], uk: [['bach', ['Bachelor', 'Bachelor’s']], ['mast', ['Master’s', 'Master’s']], ['phd', ['PhD', 'PhD']]] };
function fillTl() {
  const c = $('#tC').value || cur, keepP = $('#tP').value, keepL = $('#tL').value;
  $('#tC').innerHTML = order.map(k => opt(k, C[k].name, c)).join('');
  $('#tP').innerHTML = P.timelines[c].map(x => opt(x.id, x.name, keepP)).join('');
  $('#tL').innerHTML = LV[c].map(x => opt(x[0], x[1], keepL)).join('');
}
function gradYears(c, lvl, y, start) {
  if (c === 'au') return { bach: 2, mcw: 2, mres: 3, phd: 3 }[lvl];
  if (c === 'ca') return lvl === 'mast' && y < 2 ? 3 : y >= 2 ? 3 : Math.max(0.67, y);
  if (c === 'nz') return Math.min(3, y);
  return lvl === 'phd' ? 3 : (start + y >= 2027 ? 1.5 : 2);
}
function renderTl() {
  const c = $('#tC').value, tp = P.timelines[c].find(x => x.id === $('#tP').value) || P.timelines[c][0], y = +$('#tY').value, lvl = $('#tL').value, s0 = +$('#tS').value;
  let x = 0, gStart = 0; const bars = [];
  for (const st of tp.stages) {
    const [kind, vid, opt2, lab, yrs] = st;
    if (kind === 'study') { bars.push({ k: 'study', s: 0, d: y, l: ['পড়াশোনা', 'Study'] }); x = y; continue; }
    if (kind === 'grad') { const v = V(vid), d = gradYears(c, lvl, y, s0); gStart = x; bars.push({ k: 'grad', s: x, d, l: [`${v.code}${opt2 ? ' (ঐচ্ছিক)' : ''}`, `${v.code}${opt2 ? ' (optional)' : ''}`] }); x += d; continue; }
    if (kind === 'assess') { bars.push({ k: 'assess', s: gStart, d: 0.5, l: lab }); continue; }
    if (kind === 'wait') { bars.push({ k: 'wait', s: x, d: 0.75, l: lab }); x += 0.75; continue; }
    if (kind === 'law') { const overlap = ['tcec', 'tsmc', 'twtr'].includes(tp.id) && bars.filter(b => b.k === 'law').length === 0 && vid !== 'nzPrv'; const s = overlap ? gStart : x; bars.push({ k: 'law', s, d: yrs, l: lab }); x = Math.max(x, s + yrs); continue; }
    if (kind === 'proc') { bars.push({ k: 'proc', s: x, d: 0.5, l: ['প্রসেসিং (পরিবর্তনশীল)', 'Processing (varies)'] }); x += 0.5; }
  }
  const total = Math.ceil(x + 0.5), pct = v => (v / total * 100).toFixed(2) + '%';
  const proc = bars.filter(b => b.k === 'proc').pop();
  const earliest = proc ? s0 + Math.floor(proc.s) : null;
  $('#gantt').innerHTML = `<div class="gaxis"><i></i><div>${Array.from({ length: total + 1 }, (_, i) => i % (total > 10 ? 2 : 1) ? '' : `<span style="left:${pct(i)}">${s0 + i}</span>`).join('')}</div></div>`
    + bars.map(b => `<div class="grow"><span class="gl">${t(b.l)}<small>${b.k === 'wait' ? t(['সময় অনির্দিষ্ট', 'No set time']) : b.k === 'law' ? t(['আইনের ন্যূনতম সময়', 'Legal minimum period']) : b.k === 'study' ? t([`${bd(y)} বছর`, `${y} year${y > 1 ? 's' : ''}`]) : b.k === 'grad' ? t([`প্রায় ${bd(+b.d.toFixed(1))} বছর`, `About ${+b.d.toFixed(1)} years`]) : ''}</small></span><div class="gtrack"><span class="gbar ${b.k}" style="left:${pct(b.s)};width:${pct(b.d)}"></span></div></div>`).join('')
    + `<div class="glegend"><span><i style="background:var(--deep)"></i>${t(['পড়াশোনা', 'Study'])}</span><span><i style="background:#2f6fd6"></i>${t(['পাসের পর কাজের ভিসা', 'Graduate visa'])}</span><span><i style="background:#1f9d57"></i>${t(['আইনের ন্যূনতম সময়', 'Legal minimum period'])}</span><span><i style="background:repeating-linear-gradient(135deg,#a8b7c8 0 6px,#8c9cae 6px 12px)"></i>${t(['অনিশ্চিত অপেক্ষা', 'Unpredictable wait'])}</span><span><i style="background:#e0a100"></i>${t(['প্রসেসিং', 'Processing'])}</span></div>`
    + (earliest ? `<p class="pstatus tight">${t([`উদাহরণ: সব শর্ত মানলে আর বর্তমান নিয়ম থাকলে, আবেদনের সবচেয়ে আগের সম্ভাব্য সময় মোটামুটি ${bd(earliest)} সাল। অপেক্ষার সময় শূন্য ধরে নেওয়া যায় না, তাই আসল সময় পরে হতে পারে।`, `Illustration: if you meet every rule and current rules stay, the earliest possible application is roughly ${earliest}. Waiting times are not zero, so the real date may be later.`])}</p>` : '')
    + `<p class="ok">${okLine([...new Set(tp.stages.filter(s => s[1]).flatMap(s => V(s[1]).src))].slice(0, 3))}</p>`;
}
$('#tlForm').addEventListener('change', e => { if (e.target.id === 'tC') { $('#tP').value = ''; $('#tL').value = ''; fillTl(); } renderTl(); });

/* 6. compare */
$('#cmpTable').innerHTML = `<thead><tr><th></th>${order.map(k => `<th scope="col">${t(C[k].name)}</th>`).join('')}</tr></thead><tbody>${P.compare.map(r => `<tr><th scope="row">${t(r[0])}</th>${r.slice(1).map(c => `<td>${t(c)}</td>`).join('')}</tr>`).join('')}</tbody>`;

/* 7. careers */
const PC = { employer: ['নিয়োগকর্তার স্পনসর', 'Employer sponsorship'], skilled: ['দক্ষ অভিবাসন', 'Skilled migration'] };
function renderCareers() {
  const q = $('#crQ').value.trim().toLowerCase();
  const list = P.careers.filter(c => !q || (c.n[0] + c.n[1]).toLowerCase().includes(q));
  $('#crList').innerHTML = list.length ? list.map(c => `<article class="occ"><h3>${t(c.n)}</h3><p>${t(c.q)}</p><dl>${order.map(k => `<div><dt>${k.toUpperCase()}</dt><dd>${esc(c.reg[k])}</dd></div>`).join('')}</dl><div class="chips">${c.p.map(p => `<button type="button" class="chip2" data-cat="${p}">${t(PC[p])}</button>`).join('')}<a class="chip2" href="courses.html?subject=${c.k}">${t(['কোর্স খোঁজো', 'Find courses'])}</a></div></article>`).join('') + `<p class="note">${t(['নিয়ন্ত্রক সংস্থার নাম দেওয়া হয়েছে; শর্ত, ফি আর পেশার কোড (ANZSCO, NOC, SOC) তাদের অফিশিয়াল সাইটে যাচাই করো।', 'Regulator names are given; check conditions, fees and occupation codes (ANZSCO, NOC, SOC) on their official sites.'])}</p>` : `<div class="empty">${t(['পাওয়া যায়নি', 'Not found'])}</div>`;
}
$('#crQ').addEventListener('input', renderCareers);
$('#crList').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { vcat = b.dataset.cat; vc = 'all'; renderDir(); go('#dir'); } });

/* 8. policy updates */
let uf = 'all';
const ST = { effective: ['কার্যকর', 'In force'], future: ['আইন হয়েছে, পরে কার্যকর', 'Made, starts later'], proposal: ['ঘোষণা / প্রস্তাব', 'Announced / proposal'] };
$('#uFilter').innerHTML = `<button type="button" class="chip2" data-s="all" aria-pressed="true">${t(['সব', 'All'])}</button>` + Object.keys(ST).map(k => `<button type="button" class="chip2" data-s="${k}" aria-pressed="false">${t(ST[k])}</button>`).join('');
$('#uFilter').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { uf = b.dataset.s; renderUpdates(); } });
const dt = s => s ? (s.length === 7 ? s : s) : '—';
function renderUpdates() {
  for (const b of $$('[data-s]', $('#uFilter'))) b.setAttribute('aria-pressed', b.dataset.s === uf);
  $('#uList').innerHTML = P.policy.filter(p => uf === 'all' || p.status === uf).map((p, i) => `<details class="upd"${i < 2 ? ' open' : ''}><summary><span class="dflag">${t(C[p.c].name)}</span><span class="st ${p.status}">${t(ST[p.status])}</span><h3>${t(p.title)}</h3><span class="ueff">${p.eff || t(['তারিখ ঠিক হয়নি', 'Date not set'])}</span></summary><dl><div><dt>${t(['প্রকাশ', 'Published'])}</dt><dd>${dt(p.pub)}</dd></div><div><dt>${t(['কার্যকর', 'Effective'])}</dt><dd>${p.eff || t(['এখনো ঠিক হয়নি', 'Not set yet'])}</dd></div><div><dt>${t(['আগের নিয়ম', 'Previous rule'])}</dt><dd>${t(p.prev)}</dd></div><div><dt>${t(['নতুন নিয়ম', 'New rule'])}</dt><dd>${t(p.now)}</dd></div><div><dt>${t(['কারা প্রভাবিত', 'Who is affected'])}</dt><dd>${t(p.who)}</dd></div></dl><p class="ok">${okLine([p.src])}</p></details>`).join('');
}

/* 9. myths */
$('#mythList').innerHTML = P.myths.map((m, i) => `<button type="button" class="myth" aria-pressed="false" data-m="${i}"><span class="mi"><span class="mf"><small>${t(['শোনা কথা', 'Myth'])}</small><b>${t(m[0])}</b></span><span class="mb"><small>${t(['বাস্তব', 'Reality'])}</small><span>${t(m[1])}</span></span></span></button>`).join('');
$('#mythList').addEventListener('click', e => { const b = e.target.closest('.myth'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });

function refreshSelects() { renderCalcForm(); fillTl(); renderTl(); }

if ($('#asof')) $('#asof').innerHTML = t(P.ASOF);
/* start */
setCountry(cur); renderDir(); renderSaved(); renderCalcForm(); fillTl(); renderTl(); renderCareers(); renderUpdates();
}
