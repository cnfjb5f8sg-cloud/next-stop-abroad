/* Shared code for the student portal pages (/login/, /dashboard/, /admin/ ...).
   Security lives in the database (row-level security and checked functions); this file only
   drives the screens. It never sees or stores passwords beyond passing them to Supabase Auth. */
(() => {
  const root = document.documentElement;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const setLang = l => { root.dataset.l = l; root.lang = l === 'en' ? 'en' : 'bn'; store.set('nsa-lang', l); };
  setLang(store.get('nsa-lang') === 'en' ? 'en' : 'bn');
  const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const C = window.NSA_PORTAL || {};
  const configured = !!(C.url && C.anonKey && window.supabase);
  const sb = configured ? window.supabase.createClient(C.url, C.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } }) : null;

  // Friendly messages for Supabase Auth errors (never echo raw server text that could leak details)
  const AUTH_ERR = [
    [/invalid login credentials/i, ['ইমেইল বা পাসওয়ার্ড মিলছে না।', 'The email or password is not right.']],
    [/email not confirmed/i, ['ইমেইল এখনো যাচাই হয়নি। ইনবক্সে যাচাইয়ের লিংক দেখো।', 'Your email is not verified yet. Check your inbox for the link.']],
    [/already registered|already exists/i, ['এই ইমেইলে আগেই অ্যাকাউন্ট আছে। সাইন ইন করো বা পাসওয়ার্ড ভুলে গেলে রিসেট করো।', 'An account already exists for this email. Sign in, or reset your password.']],
    [/password should be|weak password|at least/i, ['পাসওয়ার্ড অন্তত ১০ অক্ষরের হোক, অক্ষর আর সংখ্যা মিলিয়ে।', 'Use a password of at least 10 characters with letters and numbers.']],
    [/rate limit|too many|security purposes/i, ['অনেকবার চেষ্টা হয়েছে। কয়েক মিনিট পরে আবার চেষ্টা করো।', 'Too many attempts. Please wait a few minutes and try again.']],
    [/network|fetch/i, ['ইন্টারনেট সংযোগ দেখো, তারপর আবার চেষ্টা করো।', 'Check your internet connection and try again.']],
    [/invalid.*(code|totp|mfa)/i, ['কোডটা মিলছে না। অ্যাপে নতুন কোড দেখে আবার দাও।', 'That code is not right. Enter the newest code from your app.']]
  ];
  const authMsg = e => { const m = String(e && (e.message || e.error_description || e) || ''); const hit = AUTH_ERR.find(([re]) => re.test(m)); return hit ? hit[1] : ['কিছু একটা ঠিকমতো হয়নি। আবার চেষ্টা করো।', 'Something went wrong. Please try again.']; };

  async function session() { if (!sb) return null; const { data } = await sb.auth.getSession(); return data.session; }
  async function roles() { if (!sb) return []; const s = await session(); if (!s) return []; const { data, error } = await sb.from('user_roles').select('role').eq('user_id', s.user.id); return error ? [] : data.map(r => r.role); }
  const isStaff = rs => rs.some(r => ['consultant', 'admin', 'founder'].includes(r));

  // "Last active": one tiny update a minute while the tab is visible; nothing while hidden.
  let hb = null;
  function heartbeat() {
    if (!sb) return;
    const beat = () => { if (document.visibilityState === 'visible') sb.rpc('touch_presence').then(() => {}, () => {}); };
    const start = () => { if (!hb) { beat(); hb = setInterval(beat, 60000); } };
    const stop = () => { clearInterval(hb); hb = null; };
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' ? start() : stop());
    if (document.visibilityState === 'visible') start();
  }

  // Staff need a second step (authenticator app). Returns 'ok', or renders the enrol/challenge screen.
  async function requireMfa(el) {
    const { data: aal } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal && aal.currentLevel === 'aal2') return 'ok';
    const { data: f } = await sb.auth.mfa.listFactors();
    const totp = (f && f.totp || []).find(x => x.status === 'verified');
    if (totp) {
      el.innerHTML = `<form class="pcard pnarrow" id="mfaForm"><h2>${t(['দ্বিতীয় ধাপের যাচাই', 'Second-step check'])}</h2><p>${t(['অথেনটিকেটর অ্যাপে দেখানো ৬ অঙ্কের কোড দাও।', 'Enter the 6-digit code from your authenticator app.'])}</p>
        <label>${t(['কোড', 'Code'])}<input id="mfaCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required></label><p class="perr" id="mfaErr" role="alert"></p><button class="btn solid" type="submit">${t(['যাচাই করো', 'Verify'])}</button></form>`;
      return new Promise(res => document.getElementById('mfaForm').addEventListener('submit', async e => {
        e.preventDefault();
        const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: totp.id, code: document.getElementById('mfaCode').value.trim() });
        if (error) document.getElementById('mfaErr').innerHTML = t(authMsg(error)); else res('ok');
      }));
    }
    const { data: en, error } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Next Stop Abroad staff' });
    if (error) { el.innerHTML = `<div class="pcard pnarrow"><p class="perr">${t(authMsg(error))}</p></div>`; return 'blocked'; }
    el.innerHTML = `<form class="pcard pnarrow" id="mfaForm"><h2>${t(['স্টাফ অ্যাকাউন্টের সুরক্ষা চালু করো', 'Turn on staff account protection'])}</h2>
      <p>${t(['Google Authenticator বা Microsoft Authenticator অ্যাপে এই QR কোড স্ক্যান করো, তারপর অ্যাপের ৬ অঙ্কের কোড দাও। এরপর থেকে প্রতিবার লগইনে কোড লাগবে।', 'Scan this QR code with Google Authenticator or Microsoft Authenticator, then enter the 6-digit code. You will need a code each time you sign in.'])}</p>
      <img class="pqr" alt="QR code" src="${en.totp.qr_code}"><p class="tiny">${t(['স্ক্যান না হলে এই কোড হাতে দাও:', 'If scanning fails, type this key:'])} <code>${esc(en.totp.secret)}</code></p>
      <label>${t(['কোড', 'Code'])}<input id="mfaCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required></label><p class="perr" id="mfaErr" role="alert"></p><button class="btn solid" type="submit">${t(['চালু করো', 'Turn on'])}</button></form>`;
    return new Promise(res => document.getElementById('mfaForm').addEventListener('submit', async e => {
      e.preventDefault();
      const { error: er } = await sb.auth.mfa.challengeAndVerify({ factorId: en.id, code: document.getElementById('mfaCode').value.trim() });
      if (er) document.getElementById('mfaErr').innerHTML = t(authMsg(er)); else res('ok');
    }));
  }

  // Shown on every portal page until the Supabase project is connected.
  const notReady = el => { el.innerHTML = `<div class="pcard pnarrow"><h2>${t(['স্টুডেন্ট অ্যাকাউন্ট এখনো চালু হয়নি', 'Student accounts are not open yet'])}</h2><p>${t(['আমরা অ্যাকাউন্ট ব্যবস্থা প্রস্তুত করছি। এর মধ্যে সব ফ্রি টুল অ্যাকাউন্ট ছাড়াই ব্যবহার করতে পারো।', 'We are setting up accounts. Meanwhile, every free tool works without an account.'])}</p><p><a class="btn solid" href="/assess.html">${t(['ফ্রি প্রোফাইল চেক', 'Free profile check'])}</a> <a class="btn ghost" href="/">${t(['হোম', 'Home'])}</a></p></div>`; };

  const fmt = (iso, tz) => { if (!iso) return '—'; try { return new Date(iso).toLocaleString(root.dataset.l === 'en' ? 'en-AU' : 'bn-BD', { timeZone: tz || undefined, dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return new Date(iso).toLocaleString(); } };

  document.addEventListener('click', e => { if (e.target.closest('#lang')) { setLang(root.dataset.l === 'bn' ? 'en' : 'bn'); document.dispatchEvent(new CustomEvent('nsa-lang')); } });
  window.NSAP = { sb, configured, t, esc, session, roles, isStaff, heartbeat, requireMfa, notReady, authMsg, fmt, consentVersion: C.consentVersion || 'unknown' };
})();
