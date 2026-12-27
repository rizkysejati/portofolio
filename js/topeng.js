// "Lapisan IoT": versi sirkuit dari foto hero tersingkap mengikuti kursor.
(function () {
  const asli = $('#fotoHero'), hero = $('#beranda');
  const lapis = document.createElement('img');
  lapis.className = 'sirkuit'; lapis.alt = ''; const muat = () => { lapis.src = 'assets/img/foto-sirkuit.webp'; };
  if (document.readyState === 'complete') muat(); else addEventListener('load', muat);
  asli.after(lapis);
  // tiga gumpalan yang saling menyusul, jadi bentuknya cair
  const titik = [[0, 0], [0, 0], [0, 0]];
  let tuju = [0, 0], r = 0, rTuju = 0, tampak = true;
  new IntersectionObserver(([x]) => { tampak = x.isIntersecting; }).observe(hero);
  const arah = (e) => {
    const k = lapis.getBoundingClientRect();
    const x = e.clientX - k.left, y = e.clientY - k.top;
    if (x > -60 && x < k.width + 60 && y > -60 && y < k.height) { tuju = [x, y]; rTuju = Math.max(60, k.width * 0.24); }
    else rTuju = 0;
  };
  hero.addEventListener('pointermove', arah, { passive: true });
  hero.addEventListener('pointerdown', arah, { passive: true });
  const tutup = () => { rTuju = 0; };
  hero.addEventListener('pointerleave', tutup);
  hero.addEventListener('pointercancel', tutup);
  hero.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') setTimeout(tutup, 900); });
  function gambar() {
    requestAnimationFrame(gambar);
    if (!tampak) return;
    lapis.style.left = `${asli.offsetLeft}px`; lapis.style.top = `${asli.offsetTop}px`;
    lapis.style.width = `${asli.offsetWidth}px`; lapis.style.height = `${asli.offsetHeight}px`;
    r += (rTuju - r) * 0.08;
    titik.forEach((p, i) => { const c = [0.3, 0.14, 0.08][i]; p[0] += (tuju[0] - p[0]) * c; p[1] += (tuju[1] - p[1]) * c; });
    const m = titik.map((p, i) => `radial-gradient(circle ${Math.max(0.1, r * [1, 0.75, 0.5][i])}px at ${p[0]}px ${p[1]}px, #000 98%, transparent 100%)`).join(',');
    lapis.style.maskImage = m; lapis.style.webkitMaskImage = m;
  }
  requestAnimationFrame(gambar);
})();
