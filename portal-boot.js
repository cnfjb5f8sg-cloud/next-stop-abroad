/* Public pages: shows "My Dashboard" in the header only once student accounts are switched on
   (portal-config.js filled in). Until then it does nothing, so there is never a dead button. */
(() => {
  const C = window.NSA_PORTAL || {};
  if (!C.url || !C.anonKey) return;
  const navr = document.querySelector('.nav .navr');
  if (navr && !document.getElementById('myDash')) {
    const a = document.createElement('a');
    a.id = 'myDash'; a.className = 'btn ghost sm mydash'; a.href = '/dashboard/';
    a.innerHTML = '<span class="bn">আমার ড্যাশবোর্ড</span><span class="en">My Dashboard</span>';
    navr.insertBefore(a, navr.firstChild);
  }
})();
