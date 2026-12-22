/* Shared menu dropdowns for the subpages (the homepage has the same code in app.js). */
(() => {
  const links = document.getElementById('links'); if (!links) return;
  const dds = [...links.querySelectorAll('.dd')];
  const close = except => dds.forEach(d => { if (d !== except) { d.classList.remove('open'); d.querySelector('.ddb').setAttribute('aria-expanded', false); } });
  dds.forEach(d => { const b = d.querySelector('.ddb'); b.addEventListener('click', () => { const o = !d.classList.contains('open'); close(d); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }); });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) close(); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const d = dds.find(x => x.classList.contains('open')); if (d) { close(); d.querySelector('.ddb').focus(); } });
  links.addEventListener('click', e => { if (e.target.closest('.ddm a')) close(); });
})();
