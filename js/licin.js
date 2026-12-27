// Gulir halaman dibuat licin untuk roda mouse. Layar sentuh memakai momentum bawaan HP.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let tuju = scrollY, kini = scrollY, jalan = false, lalu = 0, id = 0;
  // klik, sentuhan, tombol keyboard, atau pindah bagian: hentikan supaya tidak melawan lompatan menu
  const henti = () => { jalan = false; cancelAnimationFrame(id); };
  ['pointerdown', 'keydown', 'click', 'hashchange'].forEach((n) => addEventListener(n, henti, true));
  const maks = () => document.documentElement.scrollHeight - innerHeight;
  function langkah(t) {
    // kalau halaman digeser cara lain (batang gulir, papan ketik, tautan), berhenti mengejar
    if (Math.abs(scrollY - kini) > 3) { jalan = false; return; }
    const dt = Math.min(64, t - lalu); lalu = t;
    kini += (tuju - kini) * (1 - Math.pow(0.88, dt / 16.7));
    if (Math.abs(tuju - kini) < 0.6) { kini = tuju; jalan = false; }
    scrollTo({ top: kini, behavior: 'instant' });
    kini = scrollY;
    if (jalan) id = requestAnimationFrame(langkah);
  }
  addEventListener('wheel', (e) => {
    if (e.defaultPrevented || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest('dialog, textarea')) return;
    // kotak yang masih bisa digulir sendiri (pengalaman) dibiarkan
    const g = e.target.closest('.gulir, #kDaftar');
    if (g && (e.deltaY > 0 ? g.scrollTop < g.scrollHeight - g.clientHeight - 1 : g.scrollTop > 0)) return;
    e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1);
    if (!jalan) { tuju = kini = scrollY; lalu = performance.now() - 16; }
    tuju = Math.max(0, Math.min(maks(), tuju + d));
    if (!jalan) { jalan = true; id = requestAnimationFrame(langkah); }
  }, { passive: false });
})();
