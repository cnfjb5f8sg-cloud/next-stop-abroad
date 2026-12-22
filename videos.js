/* Latest videos slider: centre card opens the video on YouTube in a new tab,
   side cards, arrows, dots, swipe and the keyboard move the slider. */
(() => {
  const V = window.NSA_VIDEOS, stage = document.getElementById('vStage'); if (!V || !stage || !V.list.length) return;
  const root = document.documentElement, dots = document.getElementById('vDots');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const YT = '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#ff0033"/><path d="M11 6l7 4-7 4z" fill="#fff"/></svg>';
  const n = V.list.length; let cur = 0;
  stage.innerHTML = V.list.map((v, i) => `<a class="vcard" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener" draggable="false" data-i="${i}">
    <span class="th"><img src="${V.base || ''}assets/yt/${encodeURIComponent(v.id)}.webp" alt="" loading="lazy" decoding="async" width="960" height="540" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg'"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></span>
    <span class="meta">${YT}<span><b>${esc(v.title)}</b><small>${esc(V.author)} · YouTube</small></span></span></a>`).join('');
  dots.innerHTML = V.list.map((v, i) => `<button type="button" aria-label="Video ${i + 1}"></button>`).join('');
  const cards = [...stage.children], dotBtns = [...dots.children];
  function render() {
    cards.forEach((c, i) => {
      let d = (i - cur + n) % n; if (d > n / 2) d -= n;
      const pos = Math.abs(d) <= 1 ? String(d) : 'hide';
      c.dataset.pos = pos;
      c.tabIndex = pos === 'hide' ? -1 : 0;
      c.setAttribute('aria-hidden', pos === 'hide');
      const title = V.list[i].title;
      c.setAttribute('aria-label', pos === '0' ? `${title} (YouTube, new tab)` : `${root.dataset.l === 'en' ? 'Show' : 'দেখাও'}: ${title}`);
    });
    dotBtns.forEach((b, i) => b.setAttribute('aria-current', i === cur));
  }
  const go = i => { cur = (i + n) % n; render(); };
  // side cards move the slider instead of opening YouTube
  stage.addEventListener('click', e => { const c = e.target.closest('.vcard'); if (!c) return; if (moved) { e.preventDefault(); return; } if (c.dataset.pos !== '0') { e.preventDefault(); go(+c.dataset.i); } });
  document.getElementById('vPrev').addEventListener('click', () => go(cur - 1));
  document.getElementById('vNext').addEventListener('click', () => go(cur + 1));
  dotBtns.forEach((b, i) => b.addEventListener('click', () => go(i)));
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); cards[cur].focus(); } if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); cards[cur].focus(); } });
  // swipe
  let sx = null, moved = false;
  stage.addEventListener('dragstart', e => e.preventDefault());
  stage.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
  stage.addEventListener('pointermove', e => { if (sx !== null && Math.abs(e.clientX - sx) > 12) moved = true; });
  stage.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); setTimeout(() => { moved = false; }, 0); });
  stage.addEventListener('pointercancel', () => { sx = null; });
  document.getElementById('vAll').href = V.channel + '/videos';
  render();
})();
