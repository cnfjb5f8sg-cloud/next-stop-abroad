/* /dashboard/ : the student's own dashboard. Every number here comes from the student's database rows. */
(() => {
  const P = window.NSAP, { t, esc, sb } = P, app = document.getElementById('pApp');
  if (!P.configured) return P.notReady(app);
  const KEYS = ['dest', 'qual', 'result', 'engTest', 'budget', 'level', 'intake', 'stage', 'docs', 'finDocs'];
  const completionOf = a => Math.round(100 * KEYS.filter(k => Array.isArray(a[k]) ? a[k].length : a[k] != null && String(a[k]).trim() !== '').length / KEYS.length);
  const CN = { au: ['অস্ট্রেলিয়া', 'Australia'], ca: ['কানাডা', 'Canada'], nz: ['নিউজিল্যান্ড', 'New Zealand'], uk: ['যুক্তরাজ্য', 'United Kingdom'] };
  const LVL = { dip: ['ডিপ্লোমা', 'Diploma'], ug: ['ব্যাচেলর', 'Bachelor’s'], pg: ['মাস্টার্স', 'Master’s'] };
  let me = null, sp = null, consultant = null, view = (location.hash.slice(1) || 'overview');

  async function load() {
    const s = await P.session();
    if (!s) return location.replace('/login/');
    const rs = await P.roles();
    if (P.isStaff(rs)) return location.replace('/admin/');
    const [a, b, c] = await Promise.all([
      sb.from('profiles').select('student_no, full_name, email, country, preferred_lang, whatsapp, comms_consent, email_verified_at, created_at, status').eq('id', s.user.id).single(),
      sb.from('student_profiles').select('answers, dest, level, intake, completion, updated_at').eq('user_id', s.user.id).single(),
      sb.rpc('my_consultant')
    ]);
    if (a.error) { app.innerHTML = `<div class="pcard pnarrow"><p class="perr">${t(['তোমার তথ্য আনা যায়নি। পাতাটা আবার খোলো।', 'Could not load your details. Please reload the page.'])}</p></div>`; return; }
    me = a.data; sp = b.data || { answers: {}, dest: [], completion: 0 }; consultant = c.data || null;
    P.heartbeat(); render();
  }
  const nav = () => `<nav class="pside" aria-label="Dashboard">${[['overview', ['ওভারভিউ', 'Overview']], ['profile', ['আমার প্রোফাইল', 'My Profile']], ['settings', ['সেটিংস', 'Settings']]].map(([k, l]) => `<a href="#${k}"${view === k ? ' aria-current="page"' : ''} data-v="${k}">${t(l)}</a>`).join('')}
    <small>${t(['ফ্রি টুল', 'Free tools'])}</small><a href="/journey.html">${t(['জার্নি প্ল্যানার', 'Journey Planner'])}</a><a href="/courses.html">${t(['কোর্স ফাইন্ডার', 'Course Finder'])}</a><a href="/readiness.html">${t(['ডকুমেন্ট চেকলিস্ট', 'Document checklist'])}</a><a href="/consult.html">${t(['কনসালটেশন বুক করো', 'Book a consultation'])}</a></nav>`;
  const mnav = () => `<nav class="pmnav" style="--n:3" aria-label="Dashboard">${[['overview', ['হোম', 'Home']], ['profile', ['প্রোফাইল', 'Profile']], ['settings', ['সেটিংস', 'Settings']]].map(([k, l]) => `<a href="#${k}"${view === k ? ' aria-current="page"' : ''} data-v="${k}">${t(l)}</a>`).join('')}</nav>`;

  function actions() {
    const a = sp.answers || {}, out = [];
    if (!sp.completion) out.push(['#profile', ['প্রোফাইল চেক শুরু করো (৫ মিনিট)', 'Start your profile check (5 minutes)']]);
    else if (sp.completion < 100) out.push(['#profile', ['প্রোফাইলের বাকি ঘরগুলো পূরণ করো', 'Fill in the rest of your profile']]);
    if (!a.engTest || a.engTest === 'none') out.push(['/english.html', ['ইংরেজি টেস্ট বেছে তারিখ ঠিক করো', 'Choose an English test and plan a date']]);
    if (a.docs !== 'all') out.push(['/readiness.html', ['কোন কাগজ বাকি, চেকলিস্টে দেখো', 'See which documents are missing']]);
    out.push(['/journey.html', ['তারিখসহ রোডম্যাপ বানাও', 'Build your roadmap with dates']]);
    return out.slice(0, 3);
  }
  function overview() {
    const dest = (sp.dest || []).filter(c => CN[c]);
    return `<div class="phead"><div><p class="tiny">${t(['স্টুডেন্ট আইডি', 'Student ID'])}: <b>${esc(me.student_no)}</b></p><h1>${t([`স্বাগতম, ${esc(me.full_name || '')}`, `Welcome, ${esc(me.full_name || '')}`])}</h1></div></div>
      ${!me.email_verified_at ? `<p class="pcard" style="margin-bottom:14px">${t(['ইমেইল এখনো যাচাই হয়নি। ইনবক্সে যাচাইয়ের লিংক দেখো।', 'Your email is not verified yet. Check your inbox for the link.'])}</p>` : ''}
      <div class="pkpis">
        <div class="pkpi"><small>${t(['প্রোফাইল পূরণ', 'Profile completion'])}</small><b>${sp.completion}%</b><div class="pbar"><i style="width:${sp.completion}%"></i></div></div>
        <div class="pkpi"><small>${t(['পছন্দের দেশ', 'Preferred destination'])}</small><b style="font-size:17px">${dest.length ? dest.map(c => t(CN[c])).join(', ') : '—'}</b></div>
        <div class="pkpi"><small>${t(['লেভেল', 'Intended qualification'])}</small><b style="font-size:17px">${sp.level ? t(LVL[sp.level]) : '—'}</b></div>
        <div class="pkpi"><small>${t(['ইনটেক', 'Intended intake'])}</small><b style="font-size:17px">${esc(sp.intake || '—')}</b></div>
        <div class="pkpi"><small>${t(['তোমার কনসালট্যান্ট', 'Your consultant'])}</small><b style="font-size:17px">${consultant ? esc(consultant) : t(['এখনো ঠিক হয়নি', 'Not assigned yet'])}</b></div>
      </div>
      <div class="pgrid2"><section class="pcard"><h2>${t(['এরপর কী করবে', 'What to do next'])}</h2><ol class="pacts">${actions().map(a => `<li><a href="${a[0]}"${a[0][0] === '#' ? ` data-v="${a[0].slice(1)}"` : ''}>${t(a[1])}<span aria-hidden="true">→</span></a></li>`).join('')}</ol></section>
      <section class="pcard"><h2>${t(['সাহায্য দরকার?', 'Need help?'])}</h2><p>${t(['আবেদনে ব্যক্তিগত সাহায্য চাইলে জানাও; আমাদের টিম যোগাযোগ করবে।', 'Ask for help with your application and our team will contact you.'])}</p><button class="btn solid" id="askHelp" type="button">${t(['সাহায্য চাই', 'Request assistance'])}</button><p class="pok" id="helpOk" role="status"></p><p class="tiny">${t(['আবেদন, ডকুমেন্ট আর মেসেজের অংশ শিগগিরই আসছে।', 'Applications, documents and messages are coming soon.'])}</p></section></div>`;
  }
  function profile() {
    let local = null; try { const d = JSON.parse(localStorage.getItem('nsa-profile') || 'null'); local = d && d.v === 1 ? d.p : null; } catch (e) {}
    return `<div class="phead"><h1>${t(['আমার প্রোফাইল', 'My Profile'])}</h1></div><div class="pcard">
      <p>${t(['প্রোফাইলের প্রশ্নগুলো ফ্রি প্রোফাইল চেকের মতোই। উত্তর দিলে চার দেশের সাথে মিলিয়ে ফল দেখাবে, আর তোমার অ্যাকাউন্টে সেভ থাকবে।', 'The profile questions are the same as the free profile check. Your answers are compared with four countries and saved to your account.'])}</p>
      <p><b>${t(['পূরণ হয়েছে', 'Completed'])}: ${sp.completion}%</b>${sp.updated_at ? ` · <span class="tiny">${t(['শেষ আপডেট', 'Last updated'])}: ${P.fmt(sp.updated_at)}</span>` : ''}</p>
      <p><a class="btn solid" href="/assess.html">${sp.completion ? t(['উত্তর দেখো ও বদলাও', 'View and edit answers']) : t(['প্রোফাইল চেক শুরু করো', 'Start the profile check'])}</a></p>
      ${local ? `<p class="tiny">${t(['এই ডিভাইসে আগে সেভ করা প্রোফাইল চেকের উত্তর পাওয়া গেছে।', 'Answers from an earlier profile check were found on this device.'])} <button class="btn sm" id="imp" type="button">${t(['অ্যাকাউন্টে যোগ করো', 'Add them to my account'])}</button></p><p class="pok" id="impOk" role="status"></p>` : ''}</div>`;
  }
  function settings() {
    return `<div class="phead"><h1>${t(['সেটিংস', 'Settings'])}</h1></div><form class="pcard" id="sf" style="max-width:560px">
      <p class="tiny">${esc(me.email)} · ${t(['অ্যাকাউন্ট খোলা', 'Joined'])} ${P.fmt(me.created_at)}</p>
      <label>${t(['পুরো নাম', 'Full name'])}<input id="sName" value="${esc(me.full_name)}" maxlength="120"></label>
      <label>${t(['পছন্দের ভাষা', 'Preferred language'])}<select id="sLang"><option value="bn"${me.preferred_lang === 'bn' ? ' selected' : ''}>বাংলা</option><option value="en"${me.preferred_lang === 'en' ? ' selected' : ''}>English</option></select></label>
      <label>${t(['WhatsApp (দেশের কোডসহ)', 'WhatsApp (with country code)'])}<input id="sWa" value="${esc(me.whatsapp || '')}" placeholder="+8801XXXXXXXXX"></label>
      <label class="ck"><input id="sCc" type="checkbox"${me.comms_consent ? ' checked' : ''}><span>${t(['পড়াশোনা নিয়ে আপডেট আর মনে করিয়ে দেওয়ার মেসেজ পেতে চাই', 'Send me study updates and reminders'])}</span></label>
      <p class="perr" id="sErr" role="alert"></p><p class="pok" id="sOk" role="status"></p><button class="btn solid" type="submit">${t(['সেভ করো', 'Save'])}</button></form>
      <div class="pcard" style="max-width:560px;margin-top:14px"><h2>${t(['নিরাপত্তা', 'Security'])}</h2><p><button class="btn" id="out1" type="button">${t(['লগ আউট', 'Log out'])}</button> <button class="btn" id="outAll" type="button">${t(['সব ডিভাইস থেকে লগ আউট', 'Log out of all devices'])}</button></p>
      <h2 style="margin-top:16px">${t(['অ্যাকাউন্ট মুছে ফেলা', 'Delete account'])}</h2><p class="tiny">${t(['অনুরোধ করলে আমরা যাচাই করে তোমার অ্যাকাউন্ট আর তথ্য মুছে দেব।', 'Request deletion and we will verify and delete your account and data.'])}</p>${me.status === 'deletion_requested' ? `<p class="pok">${t(['মুছে ফেলার অনুরোধ পাঠানো হয়েছে।', 'Deletion has been requested.'])}</p>` : `<button class="btn" id="del" type="button">${t(['মুছে ফেলার অনুরোধ করো', 'Request deletion'])}</button>`}</div>`;
  }
  function render() {
    if (!me) return;
    app.innerHTML = `<div class="pshell">${nav()}<div>${view === 'profile' ? profile() : view === 'settings' ? settings() : overview()}</div></div>${mnav()}`;
  }
  app.addEventListener('click', async e => {
    const v = e.target.closest('[data-v]'); if (v) { e.preventDefault(); view = v.dataset.v; history.replaceState(null, '', '#' + view); render(); window.scrollTo(0, 0); return; }
    if (e.target.closest('#askHelp')) { const { error } = await sb.rpc('log_event', { p_kind: 'assistance_requested', p_meta: {} }); document.getElementById('helpOk').innerHTML = error ? t(['পাঠানো যায়নি, আবার চেষ্টা করো।', 'Could not send. Please try again.']) : t(['অনুরোধ পাঠানো হয়েছে। আমাদের টিম যোগাযোগ করবে।', 'Request sent. Our team will contact you.']); }
    if (e.target.closest('#imp')) { let d; try { d = JSON.parse(localStorage.getItem('nsa-profile')).p; } catch (x) { d = null; } if (!d) return; const c = completionOf(d); const { error } = await sb.rpc('save_student_profile', { p_answers: d, p_completion: c }); document.getElementById('impOk').innerHTML = error ? t(['যোগ করা যায়নি।', 'Could not add them.']) : t(['যোগ হয়েছে।', 'Added.']); if (!error) { sp.answers = d; sp.completion = c; sp.dest = d.dest || []; sp.level = d.level; sp.intake = d.intake; } }
    if (e.target.closest('#out1')) { await sb.rpc('log_event', { p_kind: 'logout', p_meta: {} }).then(() => {}, () => {}); await sb.auth.signOut(); location.replace('/'); }
    if (e.target.closest('#outAll')) { await sb.auth.signOut({ scope: 'global' }); location.replace('/login/'); }
    if (e.target.closest('#del') && confirm(document.documentElement.dataset.l === 'en' ? 'Request deletion of your account?' : 'অ্যাকাউন্ট মুছে ফেলার অনুরোধ পাঠাবে?')) { const { error } = await sb.rpc('request_account_deletion'); if (!error) { me.status = 'deletion_requested'; render(); } }
  });
  app.addEventListener('submit', async e => {
    if (e.target.id !== 'sf') return; e.preventDefault();
    const $ = id => document.getElementById(id), wa = $('sWa').value.replace(/[\s-]/g, ''), name = $('sName').value.trim();
    $('sErr').innerHTML = ''; $('sOk').innerHTML = '';
    if (name.length < 2) return $('sErr').innerHTML = t(['পুরো নাম লেখো।', 'Please enter your full name.']);
    if (wa && !/^\+[0-9]{8,15}$/.test(wa)) return $('sErr').innerHTML = t(['WhatsApp নম্বর দেশের কোডসহ লেখো।', 'Enter WhatsApp with country code.']);
    const s = await P.session();
    const { error } = await sb.from('profiles').update({ full_name: name, preferred_lang: $('sLang').value, whatsapp: wa || null, comms_consent: $('sCc').checked }).eq('id', s.user.id);
    if (error) $('sErr').innerHTML = t(['সেভ করা যায়নি।', 'Could not save.']); else { Object.assign(me, { full_name: name, preferred_lang: $('sLang').value, whatsapp: wa || null, comms_consent: $('sCc').checked }); $('sOk').innerHTML = t(['সেভ হয়েছে।', 'Saved.']); }
  });
  document.addEventListener('nsa-lang', render);
  sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT') location.replace('/login/'); });
  app.innerHTML = `<div class="pcard pnarrow"><span class="skel" style="width:60%"></span><br><span class="skel"></span></div>`;
  load();
})();
