// Kartu nama bertali: bisa diseret, lalu berayun seperti digantung.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('div');
  el.className = 'gantung';
  el.innerHTML = `<i class="tali" aria-hidden="true"></i><i class="jepit" aria-hidden="true"></i><div class="id"><img src="${CONFIG.fotoHero}" alt="">
    <strong>${DATA.nama}</strong><span>Rekayasa Sistem Komputer<br>FMIPA Untan · Pontianak</span><small>@iky.ikyy_</small></div>`;
  const lebar = matchMedia('(min-width: 1100px)');
  const pasang = () => { if (lebar.matches) $('#beranda').append(el); else $('#kontak').prepend(el); };
  pasang(); lebar.addEventListener('change', pasang);
  let sudut = diam ? 0 : 14, laju = 0, x0 = null, t0 = 0;
  const kartu = el.querySelector('.id');
  kartu.addEventListener('pointerdown', (e) => { x0 = e.clientX; t0 = sudut; kartu.setPointerCapture(e.pointerId); });
  kartu.addEventListener('pointermove', (e) => { if (x0 !== null) sudut = Math.max(-45, Math.min(45, t0 - (e.clientX - x0) * 0.25)); });
  ['pointerup', 'pointercancel'].forEach((n) => kartu.addEventListener(n, () => { x0 = null; }));
  kartu.addEventListener('pointerenter', (e) => { if (x0 === null && !diam) laju += e.movementX > 0 ? -1.4 : 1.4; });
  (function ayun(t) {
    if (x0 === null) { laju = (laju - sudut * 0.012) * 0.975; sudut += laju; }
    el.style.transform = `rotate(${sudut + (diam || x0 !== null ? 0 : Math.sin((t || 0) / 1300) * 1.6)}deg)`;
    requestAnimationFrame(ayun);
  })();
})();
