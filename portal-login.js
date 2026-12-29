/* /login/ : sign in, register, email link, Google, forgot password. Also used by /reset-password/ and /verify-email/. */
(() => {
  const P = window.NSAP, { t, sb } = P, app = document.getElementById('pApp');
  if (!P.configured) return P.notReady(app);
  const page = document.body.dataset.page;
  const origin = location.origin;
  const after = async () => { const rs = await P.roles(); location.replace(P.isStaff(rs) ? '/admin/' : '/dashboard/'); };

  if (page === 'verify') {
    P.session().then(s => { app.innerHTML = `<div class="pcard pnarrow"><h1>${s ? t(['ইমেইল যাচাই হয়েছে', 'Your email is verified']) : t(['যাচাইয়ের লিংক কাজ করেনি', 'The verification link did not work'])}</h1><p>${s ? t(['এখন তোমার ড্যাশবোর্ডে যেতে পারো।', 'You can now open your dashboard.']) : t(['লিংকটা পুরোনো হতে পারে। সাইন ইন করে আবার যাচাইয়ের ইমেইল চাও।', 'The link may have expired. Sign in to request a new one.'])}</p><a class="btn solid" href="${s ? '/dashboard/' : '/login/'}">${s ? t(['ড্যাশবোর্ড', 'Dashboard']) : t(['সাইন ইন', 'Sign in'])}</a></div>`; });
    return;
  }
  if (page === 'reset') {
    app.innerHTML = `<form class="pcard pnarrow" id="rf" novalidate><h1>${t(['নতুন পাসওয়ার্ড দাও', 'Set a new password'])}</h1><label>${t(['নতুন পাসওয়ার্ড', 'New password'])}<input id="rp" type="password" autocomplete="new-password" minlength="10" required></label><label>${t(['আবার লেখো', 'Type it again'])}<input id="rp2" type="password" autocomplete="new-password" required></label><p class="perr" id="re" role="alert"></p><p class="pok" id="ro" role="status"></p><button class="btn solid" type="submit">${t(['সেভ করো', 'Save'])}</button></form>`;
    document.getElementById('rf').addEventListener('submit', async e => {
      e.preventDefault(); const a = document.getElementById('rp').value, b = document.getElementById('rp2').value, er = document.getElementById('re'); er.innerHTML = '';
      if (a.length < 10 || !/[A-Za-z]/.test(a) || !/\d/.test(a)) return er.innerHTML = t(['পাসওয়ার্ড অন্তত ১০ অক্ষরের হোক, অক্ষর আর সংখ্যা মিলিয়ে।', 'Use at least 10 characters with letters and numbers.']);
      if (a !== b) return er.innerHTML = t(['দুটো পাসওয়ার্ড মিলছে না।', 'The two passwords do not match.']);
      if (!(await P.session())) return er.innerHTML = t(['রিসেট লিংকটা পুরোনো। আবার "পাসওয়ার্ড ভুলে গেছি" থেকে নতুন লিংক নাও।', 'This reset link has expired. Request a new one from "Forgot password".']);
      const { error } = await sb.auth.updateUser({ password: a });
      if (error) er.innerHTML = t(P.authMsg(error)); else { document.getElementById('ro').innerHTML = t(['পাসওয়ার্ড বদলেছে।', 'Password changed.']); setTimeout(after, 900); }
    });
    return;
  }

  // already signed in: go straight to the right dashboard
  P.session().then(s => { if (s) after(); });
  let mode = (location.hash.slice(1) || 'signin');
  if (!['signin', 'register', 'link', 'forgot'].includes(mode)) mode = 'signin';
  const utm = (() => { const u = new URLSearchParams(location.search), o = {}; ['utm_source', 'utm_medium', 'utm_campaign'].forEach(k => { const v = u.get(k); if (v) o[k] = v.slice(0, 60); }); return o; })();
  function render() {
    const tab = (m, l) => `<button type="button" role="tab" aria-selected="${mode === m}" data-m="${m}">${t(l)}</button>`;
    let body = '';
    if (mode === 'signin') body = `<label>${t(['ইমেইল', 'Email'])}<input id="em" type="email" autocomplete="email" required></label><label>${t(['পাসওয়ার্ড', 'Password'])}<input id="pw" type="password" autocomplete="current-password" required></label>
      <p class="tiny"><a href="#forgot" data-m="forgot">${t(['পাসওয়ার্ড ভুলে গেছি', 'Forgot password'])}</a> · <a href="#link" data-m="link">${t(['পাসওয়ার্ড ছাড়া ইমেইল লিংকে ঢোকো', 'Sign in with an email link instead'])}</a></p>`;
    if (mode === 'register') body = `<label>${t(['পুরো নাম', 'Full name'])}<input id="fn" autocomplete="name" maxlength="120" required></label><label>${t(['ইমেইল', 'Email'])}<input id="em" type="email" autocomplete="email" required></label>
      <label>${t(['এখন কোন দেশে থাকো', 'Country you live in'])}<select id="co"><option value="">—</option><option>Bangladesh</option><option>Australia</option><option>Canada</option><option>New Zealand</option><option>United Kingdom</option><option>Other</option></select></label>
      <label>${t(['পছন্দের ভাষা', 'Preferred language'])}<select id="pl"><option value="bn">বাংলা</option><option value="en">English</option></select></label>
      <label>${t(['WhatsApp নম্বর (ঐচ্ছিক, দেশের কোডসহ)', 'WhatsApp number (optional, with country code)'])}<input id="wa" type="tel" autocomplete="tel" placeholder="+8801XXXXXXXXX"></label>
      <label>${t(['পাসওয়ার্ড (অন্তত ১০ অক্ষর, অক্ষর আর সংখ্যা)', 'Password (at least 10 characters, letters and numbers)'])}<input id="pw" type="password" autocomplete="new-password" minlength="10" required></label>
      <label class="ck"><input id="pa" type="checkbox" required><span>${t(['আমি <a href="/privacy.html" target="_blank">গোপনীয়তা নীতি</a> পড়েছি; আমার অ্যাকাউন্ট আর অগ্রগতি সংরক্ষণ হবে, আর লগইন ও সর্বশেষ সক্রিয় থাকার সময় রেকর্ড হবে।', 'I have read the <a href="/privacy.html" target="_blank">privacy policy</a>; my account and progress are stored, and sign-ins and last-active times are recorded.'])}</span></label>
      <label class="ck"><input id="cc" type="checkbox"><span>${t(['(ঐচ্ছিক) পড়াশোনা নিয়ে আপডেট আর মনে করিয়ে দেওয়ার মেসেজ পেতে চাই। যেকোনো সময় বন্ধ করা যায়।', '(Optional) Send me study updates and reminders. I can turn this off any time.'])}</span></label>`;
    if (mode === 'link') body = `<label>${t(['ইমেইল', 'Email'])}<input id="em" type="email" autocomplete="email" required></label><p class="tiny">${t(['ইমেইলে একটা লিংক যাবে; সেটা চাপলেই সাইন ইন। নতুন অ্যাকাউন্ট খোলার জন্য "নতুন অ্যাকাউন্ট" ব্যবহার করো।', 'We email you a link that signs you in. To open a new account, use "Create account".'])}</p>`;
    if (mode === 'forgot') body = `<label>${t(['ইমেইল', 'Email'])}<input id="em" type="email" autocomplete="email" required></label><p class="tiny">${t(['এই ইমেইলে অ্যাকাউন্ট থাকলে পাসওয়ার্ড রিসেটের লিংক যাবে।', 'If an account exists for this email, we will send a reset link.'])}</p>`;
    const btn = { signin: ['সাইন ইন', 'Sign in'], register: ['অ্যাকাউন্ট খোলো', 'Create account'], link: ['লিংক পাঠাও', 'Send link'], forgot: ['রিসেট লিংক পাঠাও', 'Send reset link'] }[mode];
    app.innerHTML = `<form class="pcard pnarrow" id="af" novalidate><h1>${t(['আমার ড্যাশবোর্ড', 'My Dashboard'])}</h1>
      <div class="ptabs" role="tablist">${tab('signin', ['সাইন ইন', 'Sign in'])}${tab('register', ['নতুন অ্যাকাউন্ট', 'Create account'])}</div>
      ${mode === 'signin' || mode === 'register' ? `<button type="button" class="btn pgoogle" id="gg">${t(['Google দিয়ে চালিয়ে যাও', 'Continue with Google'])}</button><div class="por">${t(['অথবা', 'or'])}</div>` : `<p><a href="#signin" data-m="signin">← ${t(['সাইন ইনে ফিরে যাও', 'Back to sign in'])}</a></p>`}
      ${body}<p class="perr" id="ae" role="alert"></p><p class="pok" id="ao" role="status"></p><button class="btn solid" type="submit" id="ab" style="width:100%;margin-top:14px">${t(btn)}</button>
      <p class="tiny" style="margin-top:14px">${t(['অ্যাকাউন্ট ছাড়াও সব ফ্রি টুল ব্যবহার করা যায়।', 'Every free tool also works without an account.'])} <a href="/">${t(['হোম', 'Home'])}</a></p></form>`;
  }
  render();
  app.addEventListener('click', async e => {
    const m = e.target.closest('[data-m]'); if (m) { e.preventDefault(); mode = m.dataset.m; history.replaceState(null, '', '#' + mode); render(); return; }
    if (e.target.closest('#gg')) { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: origin + '/dashboard/' } }); if (error) document.getElementById('ae').innerHTML = t(P.authMsg(error)); }
  });
  app.addEventListener('submit', async e => {
    e.preventDefault();
    const $ = id => document.getElementById(id), er = $('ae'), ok = $('ao'), b = $('ab'); er.innerHTML = ''; ok.innerHTML = '';
    const em = ($('em') || {}).value ? $('em').value.trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return er.innerHTML = t(['ইমেইলটা ঠিক আছে কিনা দেখো।', 'Please check your email address.']);
    b.disabled = true;
    try {
      if (mode === 'signin') {
        const { error } = await sb.auth.signInWithPassword({ email: em, password: $('pw').value });
        if (error) throw error; await after();
      } else if (mode === 'register') {
        const name = $('fn').value.trim(), pw = $('pw').value, wa = $('wa').value.replace(/[\s-]/g, '');
        if (name.length < 2) throw { ui: ['পুরো নাম লেখো।', 'Please enter your full name.'] };
        if (wa && !/^\+[0-9]{8,15}$/.test(wa)) throw { ui: ['WhatsApp নম্বর দেশের কোডসহ লেখো, যেমন +8801712345678।', 'Enter WhatsApp with country code, e.g. +8801712345678.'] };
        if (pw.length < 10 || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) throw { ui: ['পাসওয়ার্ড অন্তত ১০ অক্ষরের হোক, অক্ষর আর সংখ্যা মিলিয়ে।', 'Use a password of at least 10 characters with letters and numbers.'] };
        if (!$('pa').checked) throw { ui: ['এগোতে গোপনীয়তা নীতির ঘরে টিক দাও।', 'Please tick the privacy box to continue.'] };
        const { error } = await sb.auth.signUp({ email: em, password: pw, options: { emailRedirectTo: origin + '/verify-email/', data: { full_name: name, country: $('co').value, preferred_lang: $('pl').value, whatsapp: wa || null, privacy_ack: 'true', comms_consent: $('cc').checked ? 'true' : 'false', consent_version: P.consentVersion, source: utm.utm_source ? 'other' : 'direct', utm } } });
        if (error) throw error;
        ok.innerHTML = t(['প্রায় হয়ে গেছে! তোমার ইমেইলে যাচাইয়ের লিংক পাঠানো হয়েছে। লিংক চাপলেই অ্যাকাউন্ট চালু হবে।', 'Almost done! We sent a verification link to your email. Open it to activate your account.']);
      } else if (mode === 'link') {
        const { error } = await sb.auth.signInWithOtp({ email: em, options: { shouldCreateUser: false, emailRedirectTo: origin + '/dashboard/' } });
        if (error && !/signups not allowed|not found/i.test(error.message)) throw error;
        ok.innerHTML = t(['এই ইমেইলে অ্যাকাউন্ট থাকলে সাইন ইনের লিংক পাঠানো হয়েছে।', 'If an account exists for this email, a sign-in link is on its way.']);
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: origin + '/reset-password/' });
        if (error && /rate|too many/i.test(error.message)) throw error;
        ok.innerHTML = t(['এই ইমেইলে অ্যাকাউন্ট থাকলে রিসেটের লিংক পাঠানো হয়েছে।', 'If an account exists for this email, a reset link is on its way.']);
      }
    } catch (x) { er.innerHTML = t(x.ui || P.authMsg(x)); }
    b.disabled = false;
  });
})();
