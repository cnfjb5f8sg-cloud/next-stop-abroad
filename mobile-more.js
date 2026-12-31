/* Phones only: long lists show their first few items and a "Show more" button.
   Works with lists that scripts re-draw (filters, language switch). Desktop untouched. */
(() => {
  const MQ = matchMedia('(max-width: 640px)');
  const CFG = { '#crList': 3, '#uList': 3, '#mythList': 4, '#pathList': 3, '#dirList': 5, '#sList': 6, '#cmpBody': 2, 'ol.rmap': 4, '#uGrid': 4 };
  const BN = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const open = new WeakSet();
  const shown = k => k.getClientRects().length > 0;

  function apply(el, n) {
    const kids = [...el.children];
    kids.forEach(k => k.classList.remove('m-hide'));
    let btn = el.nextElementSibling && el.nextElementSibling.classList.contains('m-morebtn') ? el.nextElementSibling : null;
    const vis = kids.filter(shown);
    const extra = vis.length - n;
    if (!MQ.matches || open.has(el) || extra <= 0) { if (btn) btn.hidden = true; return; }
    vis.slice(n).forEach(k => k.classList.add('m-hide'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-morebtn';
      btn.addEventListener('click', () => {
        const first = [...el.children].find(k => k.classList.contains('m-hide'));
        open.add(el); apply(el, n);
        if (first) { if (!first.hasAttribute('tabindex')) first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: false }); }
      });
      el.after(btn);
    }
    btn.hidden = false;
    btn.innerHTML = `<span class="bn">আরও দেখাও (${BN(extra)})</span><span class="en">Show more (${extra})</span>`;
  }

  function init() {
    for (const [sel, n] of Object.entries(CFG)) {
      document.querySelectorAll(sel).forEach(el => {
        let raf = 0;
        const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { mo.disconnect(); apply(el, n); watch(); }); };
        const mo = new MutationObserver(run);
        const watch = () => mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'style'] });
        apply(el, n); watch();
        MQ.addEventListener('change', run);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
