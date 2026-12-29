/* /admin/ : founder, admin and consultant dashboard. Every figure comes from database functions that
   check the caller's role on the server; consultants only ever receive their assigned students. */
(() => {
  const P = window.NSAP, { t, esc, sb } = P, app = document.getElementById('pApp');
  if (!P.configured) return P.notReady(app);
  const CN = { au: 'AU', ca: 'CA', nz: 'NZ', uk: 'UK' };
  const STAGES = ['new_registration', 'profile_incomplete', 'assessment_completed', 'assistance_requested', 'consultant_assigned', 'contact_attempted', 'contact_established', 'documents_pending', 'application_ready', 'application_submitted', 'offer_received', 'enrolment_confirmed', 'completed', 'inactive'];
  const label = s => String(s || '').replace(/_/g, ' ');
  const KIND = { account_created: ['অ্যাকাউন্ট খুলেছে', 'Account created'], email_verified: ['ইমেইল যাচাই', 'Email verified'], login: ['লগইন', 'Signed in'], logout: ['লগ আউট', 'Signed out'], profile_completed: ['প্রোফাইল সম্পূর্ণ', 'Profile completed'], assessment_completed: ['প্রোফাইল চেক শেষ', 'Assessment completed'], course_shortlisted: ['কোর্স শর্টলিস্ট', 'Course shortlisted'], assistance_requested: ['সাহায্য চেয়েছে', 'Assistance requested'], document_uploaded: ['ডকুমেন্ট', 'Document uploaded'], application_submitted: ['আবেদন জমা', 'Application submitted'], offer_received: ['অফার', 'Offer received'], message_sent: ['মেসেজ', 'Message'], report_generated: ['রিপোর্ট', 'Report generated'] };
  let roles = [], admin = false, tz = 'Australia/Sydney', ov = null, view = location.hash.slice(1) || 'overview';
  const F = { search: '', dest: '', stage: '', status: '', range: '', page: 0 };
  const PER = 25;
  let timer = null;

  const status = ls => { if (!ls) return ['x', ['নিষ্ক্রিয়', 'Inactive']]; const m = (Date.now() - new Date(ls)) / 60000; return m <= 5 ? ['g', ['এখন সক্রিয়', 'Active now']] : m <= 30 ? ['o', ['কিছুক্ষণ আগে', 'Recently active']] : ['x', ['নিষ্ক্রিয়', 'Inactive']]; };
  const since = () => { if (!F.range) return null; const d = new Date(); if (F.range === 'today') { return ov && ov.day_start ? ov.day_start : new Date(d.toDateString()).toISOString(); } const days = { '7': 7, '30': 30, '1': 1 }[F.range]; return new Date(Date.now() - days * 864e5).toISOString(); };

  async function boot() {
    const s = await P.session(); if (!s) return location.replace('/login/');
    roles = await P.roles();
    if (!P.isStaff(roles)) { location.replace('/dashboard/'); return; }
    const m = await P.requireMfa(app); if (m !== 'ok') return;
    admin = roles.includes('admin') || roles.includes('founder');
    P.heartbeat(); render(); refresh();
    const tick = () => { clearInterval(timer); timer = setInterval(() => { if (document.visibilityState === 'visible') refresh(true); }, 30000); };
    tick(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(true); });
  }
  const nav = () => `<nav class="pside" aria-label="Admin">${[['overview', ['ওভারভিউ', 'Overview']], ['live', ['লাইভ অ্যাক্টিভিটি', 'Live Activity']], ['students', ['রেজিস্টার্ড স্টুডেন্ট', 'Registered Students']]].map(([k, l]) => `<a href="#${k}" data-v="${k}"${view === k ? ' aria-current="page"' : ''}>${t(l)}</a>`).join('')}
    <small>${t(['শিগগিরই', 'Coming next'])}</small><span class="tiny" style="padding:0 12px">${t(['আবেদন, ডকুমেন্ট, টাস্ক, মেসেজ, স্টাফ, রিপোর্ট', 'Applications, documents, tasks, messages, staff, reports'])}</span>
    <small>${t(['অ্যাকাউন্ট', 'Account'])}</small><button type="button" id="aOut">${t(['লগ আউট', 'Log out'])}</button></nav>`;
  const mnav = () => `<nav class="pmnav" style="--n:3" aria-label="Admin">${[['overview', ['ওভারভিউ', 'Overview']], ['live', ['লাইভ', 'Live']], ['students', ['স্টুডেন্ট', 'Students']]].map(([k, l]) => `<a href="#${k}" data-v="${k}"${view === k ? ' aria-current="page"' : ''}>${t(l)}</a>`).join('')}</nav>`;
  function render() {
    app.innerHTML = `<div class="pshell">${nav()}<div id="aView"></div></div>${mnav()}`;
    const v = document.getElementById('aView');
    if (view === 'overview') v.innerHTML = `<div class="phead"><div><p class="tiny">${new Date().toLocaleDateString(document.documentElement.dataset.l === 'en' ? 'en-AU' : 'bn-BD', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' })}</p><h1>${t([greetBn(), greetEn()])}</h1></div><button class="btn sm" data-refresh>${t(['রিফ্রেশ', 'Refresh'])}</button></div>
      ${admin ? `<div class="pkpis" id="kpis">${'<div class="pkpi"><span class="skel"></span></div>'.repeat(6)}</div>` : `<p class="pcard">${t(['কনসালট্যান্ট হিসেবে তুমি শুধু তোমাকে দেওয়া স্টুডেন্টদের দেখবে।', 'As a consultant you see only the students assigned to you.'])}</p>`}
      <div class="pgrid2"><section class="pcard"><h2>${t(['সর্বশেষ কার্যকলাপ', 'Latest activity'])}</h2><ul class="pfeed" id="feed"><li><span class="skel"></span></li></ul></section>
      <section class="pcard"><h2>${t(['মেট্রিক কীভাবে গোনা হয়', 'How metrics are counted'])}</h2><ul class="tiny"><li>${t(['"আজ" মানে তোমার সময় অঞ্চলের (Australia/Sydney) মধ্যরাত থেকে।', '"Today" starts at midnight in your timezone (Australia/Sydney).'])}</li><li>${t(['লগইন: Supabase Auth-এ সফল সাইন-ইন, প্রতি স্টুডেন্ট একবার গোনা।', 'Signed in: successful Supabase Auth sign-ins, each student counted once.'])}</li><li>${t(['এখন সক্রিয়: গত ৫ মিনিটে পাতা খোলা ছিল (আনুমানিক)।', 'Active now: had a page open in the last 5 minutes (approximate).'])}</li><li>${t(['স্টাফ অ্যাকাউন্ট স্টুডেন্ট হিসেবে গোনা হয় না।', 'Staff accounts are not counted as students.'])}</li></ul></section></div>`;
    else v.innerHTML = `<div class="phead"><h1>${view === 'live' ? t(['লাইভ অ্যাক্টিভিটি', 'Live Activity']) : t(['রেজিস্টার্ড স্টুডেন্ট', 'Registered Students'])}</h1><button class="btn sm" data-refresh>${t(['রিফ্রেশ', 'Refresh'])}</button></div>
      <div class="pfilters"><input type="search" id="fS" placeholder="${document.documentElement.dataset.l === 'en' ? 'Name, email or student ID' : 'নাম, ইমেইল বা স্টুডেন্ট আইডি'}" value="${esc(F.search)}" aria-label="Search">
      <select id="fR" aria-label="Date range"><option value="">${document.documentElement.dataset.l === 'en' ? 'Any time' : 'যেকোনো সময়'}</option><option value="today"${F.range === 'today' ? ' selected' : ''}>${document.documentElement.dataset.l === 'en' ? 'Today' : 'আজ'}</option><option value="1"${F.range === '1' ? ' selected' : ''}>24h</option><option value="7"${F.range === '7' ? ' selected' : ''}>7 days</option><option value="30"${F.range === '30' ? ' selected' : ''}>30 days</option></select>
      <select id="fD" aria-label="Destination"><option value="">${document.documentElement.dataset.l === 'en' ? 'Any destination' : 'যেকোনো দেশ'}</option>${Object.keys(CN).map(k => `<option value="${k}"${F.dest === k ? ' selected' : ''}>${CN[k]}</option>`).join('')}</select>
      <select id="fT" aria-label="Stage"><option value="">${document.documentElement.dataset.l === 'en' ? 'Any stage' : 'যেকোনো পর্যায়'}</option>${STAGES.map(s => `<option value="${s}"${F.stage === s ? ' selected' : ''}>${label(s)}</option>`).join('')}</select>
      <select id="fX" aria-label="Filter"><option value="">—</option><option value="unassigned"${F.status === 'unassigned' ? ' selected' : ''}>Unassigned</option><option value="assistance"${F.status === 'assistance' ? ' selected' : ''}>Assistance requested</option><option value="incomplete"${F.status === 'incomplete' ? ' selected' : ''}>Profile incomplete</option><option value="deletion"${F.status === 'deletion' ? ' selected' : ''}>Deletion requested</option></select></div>
      <div class="pscroll"><table class="ptable"><thead><tr id="thead"></tr></thead><tbody id="rows"><tr><td colspan="9"><span class="skel"></span></td></tr></tbody></table><div class="ppager" id="pager"></div></div>`;
  }
  const hour = () => +new Date().toLocaleString('en-AU', { timeZone: tz, hour: 'numeric', hour12: false });
  const greetEn = () => (hour() < 12 ? 'Good morning' : hour() < 18 ? 'Good afternoon' : 'Good evening') + ', Shuvo';
  const greetBn = () => (hour() < 12 ? 'সুপ্রভাত' : hour() < 18 ? 'শুভ দুপুর' : 'শুভ সন্ধ্যা') + ', শুভ';
  async function refresh(quiet) {
    if (admin) { const { data, error } = await sb.rpc('admin_overview'); if (!error) { ov = data; tz = data.timezone || tz; } else if (!quiet) toastErr(); }
    if (view === 'overview') {
      const k = document.getElementById('kpis');
      if (k && ov) k.innerHTML = [[['আজ রেজিস্ট্রেশন', 'Registered today'], ov.registered_today], [['আজ লগইন', 'Signed in today'], ov.logged_in_today], [['আজ ফিরে এসেছে', 'Returning today'], ov.returning_today], [['এখন সক্রিয়', 'Active now'], ov.active_now], [['আজ সাহায্য চেয়েছে', 'Assistance requested today'], ov.assistance_requested_today], [['কনসালট্যান্ট ছাড়া', 'Unassigned students'], ov.unassigned], [['মোট স্টুডেন্ট', 'Total students'], ov.students_total], [['প্রোফাইল সম্পূর্ণ', 'Profiles completed'], ov.profiles_completed], [['প্রোফাইল চেক শেষ', 'Assessments completed'], ov.assessments_completed], [['মুছে ফেলার অনুরোধ', 'Deletion requests'], ov.deletion_requests]].map(x => `<div class="pkpi"><small>${t(x[0])}</small><b>${Number(x[1] || 0).toLocaleString('en-US')}</b></div>`).join('');
      const { data: ev } = await sb.rpc('staff_activity', { p_limit: 20 });
      const f = document.getElementById('feed'); if (f) f.innerHTML = ev && ev.length ? ev.map(e => `<li><time>${P.fmt(e.at, tz)}</time><span><b>${esc(e.full_name || e.student_no)}</b> · ${t(KIND[e.kind] || [e.kind, e.kind])}</span></li>`).join('') : `<li class="pempty">${t(['এখনো কোনো কার্যকলাপ নেই।', 'No activity yet.'])}</li>`;
      return;
    }
    const { data, error } = await sb.rpc('staff_students', { p_search: F.search || null, p_dest: F.dest || null, p_stage: F.stage || null, p_since: since(), p_status: F.status || null, p_limit: PER, p_offset: F.page * PER });
    const rows = document.getElementById('rows'), head = document.getElementById('thead'), pager = document.getElementById('pager'); if (!rows) return;
    const live = view === 'live';
    head.innerHTML = (live ? ['', 'Student ID', 'Name', 'Last active', 'Last sign-in', 'Method', 'Verified', 'Profile', 'Consultant'] : ['Student ID', 'Name', 'Email', 'WhatsApp', 'Destination', 'Qualification', 'English', 'Intake', 'Profile', 'Stage', 'Consultant', 'Joined']).map(h => `<th scope="col">${h}</th>`).join('');
    if (error) { rows.innerHTML = `<tr><td colspan="12" class="pempty">${t(['তথ্য আনা যায়নি।', 'Could not load data.'])}</td></tr>`; return; }
    if (!data.length) { rows.innerHTML = `<tr><td colspan="12" class="pempty">${t(['এই ফিল্টারে কোনো স্টুডেন্ট নেই।', 'No students match these filters.'])}</td></tr>`; pager.innerHTML = ''; return; }
    rows.innerHTML = data.map(r => { const s = status(r.last_seen); return live
      ? `<tr><td><span class="dot ${s[0]}" title="${s[1][1]}"></span><span class="tiny">${t(s[1])}</span></td><td>${esc(r.student_no)}</td><td><b>${esc(r.full_name)}</b><br><span class="tiny">${esc(r.email)}</span></td><td>${P.fmt(r.last_seen, tz)}</td><td>${P.fmt(r.last_login, tz)}</td><td>${esc(r.sign_in_method || '—')}</td><td>${r.email_verified ? '<span class="pill ok">✓</span>' : '<span class="pill warn">—</span>'}</td><td>${r.completion}%</td><td>${esc(r.consultant_name || '—')}</td></tr>`
      : `<tr><td>${esc(r.student_no)}</td><td><b>${esc(r.full_name)}</b></td><td>${esc(r.email)}</td><td>${esc(r.whatsapp || '—')}</td><td>${(r.dest || []).map(d => CN[d] || '').join(', ') || '—'}</td><td>${esc(r.qual || '—')}</td><td>${esc(r.eng_test || '—')}</td><td>${esc(r.intake || '—')}</td><td>${r.completion}%</td><td><span class="pill">${esc(label(r.lead_stage))}</span></td><td>${esc(r.consultant_name || '—')}</td><td>${P.fmt(r.created_at, tz)}</td></tr>`; }).join('');
    const total = data[0].total; pager.innerHTML = `<span class="tiny">${F.page * PER + 1}–${F.page * PER + data.length} / ${total}</span><span><button class="btn sm" data-pg="-1"${F.page ? '' : ' disabled'}>←</button> <button class="btn sm" data-pg="1"${(F.page + 1) * PER < total ? '' : ' disabled'}>→</button></span>`;
  }
  const toastErr = () => { const v = document.getElementById('aView'); if (v && !v.querySelector('.perr')) v.insertAdjacentHTML('afterbegin', `<p class="perr" role="alert">${t(['সার্ভার থেকে তথ্য আনা যায়নি। পরে আবার চেষ্টা করো।', 'Could not reach the server. Try again shortly.'])}</p>`); };
  app.addEventListener('click', async e => {
    const v = e.target.closest('[data-v]'); if (v) { e.preventDefault(); view = v.dataset.v; F.page = 0; history.replaceState(null, '', '#' + view); render(); refresh(); return; }
    if (e.target.closest('[data-refresh]')) refresh();
    const pg = e.target.closest('[data-pg]'); if (pg) { F.page = Math.max(0, F.page + +pg.dataset.pg); refresh(); }
    if (e.target.closest('#aOut')) { await sb.auth.signOut(); location.replace('/login/'); }
  });
  let deb = null;
  app.addEventListener('input', e => { if (e.target.id === 'fS') { clearTimeout(deb); deb = setTimeout(() => { F.search = e.target.value.trim().slice(0, 60); F.page = 0; refresh(); }, 300); } });
  app.addEventListener('change', e => { const m = { fR: 'range', fD: 'dest', fT: 'stage', fX: 'status' }[e.target.id]; if (m) { F[m] = e.target.value; F.page = 0; refresh(); } });
  document.addEventListener('nsa-lang', () => { render(); refresh(true); });
  sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT') location.replace('/login/'); });
  app.innerHTML = `<div class="pcard pnarrow"><span class="skel"></span></div>`;
  boot();
})();
