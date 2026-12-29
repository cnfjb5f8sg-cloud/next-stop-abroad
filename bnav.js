/* Phone bottom navigation: Home | Explore | Assess | My plan | More.
   Shown only on screens up to 760px wide. "More" opens the page's existing menu.
   Not loaded on the consultation page, so the booking flow is untouched. */
(function () {
  'use strict';
  if (document.getElementById('bnav')) return;
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const I = {
    home: '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',
    explore: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    assess: '<path d="M8 4h8l1 2h2v14H5V6h2z"/><path d="m9 13 2 2 4-4"/>',
    plan: '<path d="M5 19c3-6 5-9 7-9s3 3 5 3 2-2 2-2"/><circle cx="5" cy="19" r="1.6"/><path d="M17 5h3v3"/><path d="m20 5-5 5"/>',
    more: '<circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/>'
  };
  const ITEMS = [
    ['home', 'index.html', ['হোম', 'Home'], p => p === 'index.html' || p === ''],
    ['explore', 'courses.html', ['কোর্স', 'Explore'], p => p === 'courses.html' || p === 'pr.html' || p === 'guides.html'],
    ['assess', 'index.html#check', ['প্রোফাইল চেক', 'Assess'], () => false],
    ['plan', 'journey.html', ['আমার প্ল্যান', 'My plan'], p => ['journey.html', 'planner.html', 'readiness.html', 'english.html'].includes(p)],
    ['more', null, ['আরও', 'More'], () => false]
  ];
  const svg = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const label = l => `<span class="bn">${l[0]}</span><span class="en">${l[1]}</span>`;
  const nav = document.createElement('nav');
  nav.id = 'bnav'; nav.className = 'bnav';
  nav.setAttribute('aria-label', 'Quick navigation');
  nav.innerHTML = ITEMS.map(([k, href, l, cur]) => href
    ? `<a href="${href}"${cur(page) ? ' aria-current="page"' : ''}>${svg(k)}${label(l)}</a>`
    : `<button type="button" id="bnavMore" aria-haspopup="true" aria-controls="links" aria-expanded="false">${svg(k)}${label(l)}</button>`).join('');
  const css = document.createElement('style');
  css.textContent = `
.bnav{display:none}
@media (max-width:760px){
  .bnav{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:70;
    background:rgba(255,255,255,.97);border-top:1px solid #e2e9f1;box-shadow:0 -6px 20px -14px rgba(13,37,80,.35);
    padding:4px 4px calc(4px + env(safe-area-inset-bottom));font-family:"Hind Siliguri","Manrope",system-ui,sans-serif}
  .bnav a,.bnav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:52px;
    border:0;background:none;color:#4a5a73;font:inherit;font-size:11.5px;font-weight:600;line-height:1.15;text-decoration:none;border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .bnav [aria-current="page"]{color:#0d2550}
  .bnav [aria-current="page"] svg{color:#d23e12}
  .bnav a:focus-visible,.bnav button:focus-visible{outline:3px solid #b8350f;outline-offset:-3px}
  html.has-bnav body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}
  html.has-bnav .buddy,html.has-bnav .nsc{bottom:calc(76px + env(safe-area-inset-bottom))!important}
  html.has-bnav .toast{bottom:calc(84px + env(safe-area-inset-bottom))!important}
  html.has-bnav .toast:not(.on){transform:translate(-50%,calc(100% + 120px))!important}
  html.has-bnav .rbar{bottom:calc(60px + env(safe-area-inset-bottom))!important;padding-bottom:10px!important}
}
@media print{.bnav{display:none!important}}`;
  document.head.appendChild(css);
  document.body.appendChild(nav);
  document.documentElement.classList.add('has-bnav');
  // "More" opens the existing header menu (the same one the ☰ button opens)
  const more = document.getElementById('bnavMore'), burger = document.getElementById('burger');
  if (!burger) more.remove();
  else {
    more.addEventListener('click', () => {
      burger.click();
      const open = burger.getAttribute('aria-expanded') === 'true';
      more.setAttribute('aria-expanded', String(open));
      if (open) { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); const first = document.querySelector('#links a, #links button'); if (first) setTimeout(() => first.focus({ preventScroll: true }), 50); }
    });
    new MutationObserver(() => more.setAttribute('aria-expanded', burger.getAttribute('aria-expanded') || 'false')).observe(burger, { attributes: true, attributeFilter: ['aria-expanded'] });
  }
  // "Assess" on the home page: scroll to the checker without reloading
  const assess = nav.querySelector('a[href="index.html#check"]');
  if (page === 'index.html' || page === '') assess.setAttribute('href', '#check');
})();
