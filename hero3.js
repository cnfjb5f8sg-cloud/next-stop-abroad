/* Full-screen 3D hero: flags, country shortcuts, pointer depth. Runs after app.js. */
(() => {
  const hx = document.querySelector('.hx'); if (!hx) return;
  const UJ = '<path d="M0 0h30v15H0z" fill="#012169"/><path d="M0 0l30 15M30 0L0 15" stroke="#fff" stroke-width="3"/><path d="M0 0l30 15M30 0L0 15" stroke="#c8102e" stroke-width="1"/><path d="M15 0v15M0 7.5h30" stroke="#fff" stroke-width="5"/><path d="M15 0v15M0 7.5h30" stroke="#c8102e" stroke-width="3"/>';
  const FL = {
    au: `<path d="M0 0h60v30H0z" fill="#012169"/>${UJ}<g fill="#fff"><circle cx="15" cy="23" r="3"/><circle cx="45" cy="25" r="1.6"/><circle cx="39" cy="14" r="1.6"/><circle cx="45" cy="6" r="1.6"/><circle cx="51" cy="12" r="1.6"/><circle cx="48" cy="17" r="1"/></g>`,
    ca: '<path d="M0 0h60v30H0z" fill="#fff"/><path d="M0 0h15v30H0zM45 0h15v30H45z" fill="#d52b1e"/><path d="M30 6l1.8 3.6 2.4-1-1 5.2 2.8-2.6.8 1.8 3-.6-1 3.2 1.2.8-5.8 4.4.6 1.8-4-.6V24h-1.6v-2.4l-4 .6.6-1.8-5.8-4.4 1.2-.8-1-3.2 3 .6.8-1.8 2.8 2.6-1-5.2 2.4 1z" fill="#d52b1e"/>',
    nz: `<path d="M0 0h60v30H0z" fill="#012169"/>${UJ}<g fill="#c8102e" stroke="#fff" stroke-width=".8"><circle cx="45" cy="24" r="2"/><circle cx="39" cy="13" r="1.8"/><circle cx="45" cy="6" r="1.8"/><circle cx="51" cy="11" r="1.6"/></g>`,
    uk: '<path d="M0 0h60v30H0z" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>'
  };
  hx.querySelectorAll('svg[data-f]').forEach(s => { s.innerHTML = FL[s.dataset.f] || ''; });
  // a flag or ticket opens that country's guide, the same way the destination buttons do
  hx.addEventListener('click', e => {
    const b = e.target.closest('[data-hc]'); if (!b) return;
    const c = document.querySelector(`#ctryBtns .cbtn[data-c="${b.dataset.hc}"]`);
    if (c) c.click(); else location.hash = '#destinations';
  });
  // depth: layers move by different amounts with the pointer
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  let raf = 0;
  hx.addEventListener('pointermove', e => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = hx.getBoundingClientRect();
      hx.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      hx.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
  });
  hx.addEventListener('pointerleave', () => { hx.style.setProperty('--mx', 0); hx.style.setProperty('--my', 0); });
})();
