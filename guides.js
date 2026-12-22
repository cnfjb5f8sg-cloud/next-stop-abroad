/* Practical guides page. Information only; nothing is stored except the language choice. */
(() => {
  const G = window.NSG, $ = (s, r = document) => r.querySelector(s), root = document.documentElement;
  const t = p => `<span class="bn">${p[0]}</span><span class="en">${p[1]}</span>`;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const setLang = l => { root.dataset.l = l; root.lang = l === 'bn' ? 'bn' : 'en'; store.set('nsa-lang', l); };
  setLang(store.get('nsa-lang') || 'bn');
  $('#lang')?.addEventListener('click', () => setLang(root.dataset.l === 'bn' ? 'en' : 'bn'));
  const links = $('#links'), burger = $('#burger');
  burger?.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links?.addEventListener('click', e => { if (e.target.closest('.ddm a, a.nl')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  const asof = $('#asof'); if (asof) asof.innerHTML = t(['গাইডের তথ্য: ', 'Guide facts: ']) + t(G.CHECKED);
  const C = { au: ['অস্ট্রেলিয়া', 'Australia'], ca: ['কানাডা', 'Canada'], nz: ['নিউজিল্যান্ড', 'New Zealand'], uk: ['যুক্তরাজ্য', 'United Kingdom'] };
  const bnNum = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const src = k => { const s = G.SRC[k]; return `<a href="${s.u}" target="_blank" rel="noopener">${s.n}</a>${s.linkOnly ? ` <em class="lo">${t(['শুধু লিংক', 'link only'])}</em>` : ''}`; };
  $('#gChecked').innerHTML = t(['সরকারি পেজে যাচাই: ', 'Checked on official pages: ']) + t(G.CHECKED);
  $('#gChips').innerHTML = G.GUIDES.map(g => `<a href="#${g.id}">${t(g.t)}</a>`).join('');
  $('#gList').innerHTML = G.GUIDES.map(g => {
    const srcs = [...new Set(g.rules.map(r => r[2]).concat(g.id === 'police' ? ['bdPcc'] : g.id === 'money' ? ['bb'] : g.id === 'attest' ? ['mofa'] : []))];
    return `<details class="guide" id="${g.id}"><summary><span class="gph">${t(['পর্ব ' + bnNum(g.phase), 'Phase ' + g.phase])}</span><h2>${t(g.t)}</h2><span class="gwhy">${t(g.why)}</span></summary>
      <div class="gbody">
        ${g.rules.length ? `<h3>${t(['দেশভেদে সরকারি নিয়ম', 'Official rules by country'])}</h3><div class="grules">${g.rules.map(r => `<div class="grule"><b>${t(C[r[0]])}</b><p>${t(r[1])}</p><p class="gsrc">${src(r[2])}</p></div>`).join('')}</div>` : ''}
        <h3>${t(['বাংলাদেশ থেকে কী করবে', 'What to do from Bangladesh'])}</h3><p>${t(g.bd)}</p>
        <div class="gcols"><div><h3>${t(['ধাপ', 'Steps'])}</h3><ol>${g.steps.map(s => `<li>${t(s)}</li>`).join('')}</ol></div>
        <div><h3>${t(['সাধারণ ভুল', 'Common mistakes'])}</h3><ul class="bad">${g.mistakes.map(s => `<li>${t(s)}</li>`).join('')}</ul></div></div>
        ${g.link ? `<p><a class="btn ghost sm" href="${g.link[0]}">${t(g.link[1])} →</a></p>` : ''}
        <p class="gsrc"><span class="okchip">${t(['সূত্র', 'Sources'])} · ${t(G.CHECKED)}</span> ${srcs.map(src).join(' · ')}</p>
      </div></details>`;
  }).join('') + `<p class="note">${t(['এখানে সাধারণ তথ্য; নিয়ম বদলায়। ব্যক্তিগত ইমিগ্রেশন পরামর্শের জন্য অনুমোদিত বা নিবন্ধিত পেশাদারের কাছে যাও। "শুধু লিংক" চিহ্নিত সাইট স্বয়ংক্রিয়ভাবে পড়া যায়নি, তাই সেগুলো থেকে কোনো নিয়ম লেখা হয়নি।', 'General information; rules change. For personal immigration advice, see an authorised or registered professional. Sites marked “link only” could not be read automatically, so no rule is taken from them.'])}</p>`;
  const openHash = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView({ block: 'start' }); } };
  addEventListener('hashchange', openHash); openHash();
})();
