/* Setmore booking window: the calendar loads only when a student presses a "book" button,
   so no booking-site scripts run for visitors who never open it. */
(() => {
  const url = (window.NSA_CONSULT || {}).booking, m = document.getElementById('bookModal');
  if (!url || !m) return;
  const card = document.getElementById('bookCard'); if (card) card.hidden = false;
  const fr = document.getElementById('bookFrame'), load = document.getElementById('bookLoad');
  document.getElementById('bookNew').href = url;
  let last = null;
  const open = () => {
    last = document.activeElement;
    if (!fr.src) { fr.addEventListener('load', () => { load.hidden = true; }, { once: true }); fr.src = url; }
    m.hidden = false; document.body.style.overflow = 'hidden';
    document.getElementById('bookClose').focus();
  };
  const close = () => { m.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); };
  document.addEventListener('click', e => { if (e.target.closest('[data-book]')) { e.preventDefault(); open(); } });
  document.getElementById('bookClose').addEventListener('click', close);
  m.addEventListener('click', e => { if (e.target === m) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) close(); });
})();
