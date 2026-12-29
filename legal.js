/* Language switch and phone menu for the simple information pages (privacy, terms, etc.). */
(() => {
  const root = document.documentElement;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const setLang = l => { root.dataset.l = l; root.lang = l === 'en' ? 'en' : 'bn'; store.set('nsa-lang', l); };
  setLang(store.get('nsa-lang') === 'en' ? 'en' : 'bn');
  const lang = document.getElementById('lang');
  if (lang) lang.addEventListener('click', () => setLang(root.dataset.l === 'bn' ? 'en' : 'bn'));
  const links = document.getElementById('links'), burger = document.getElementById('burger');
  if (links && burger) {
    burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
    links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  }
})();
