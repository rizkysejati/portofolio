// Muncul saat scroll, progress bar, parallax, dan bintang.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lihat = new IntersectionObserver((daftar) => daftar.forEach((d) => {
    if (d.isIntersecting) { d.target.classList.add('tampil'); lihat.unobserve(d.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll('.muncul-scroll').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; lihat.observe(el); });

  const lapis = [...document.querySelectorAll('.lapis')];
  let mx = 0, my = 0, menunggu = false;
  function gerak() {
    menunggu = false;
    const maks = document.documentElement.scrollHeight - innerHeight;
    $('#progres').style.transform = `scaleX(${maks > 0 ? scrollY / maks : 0})`;
    if (diam || scrollY > innerHeight) return;
    lapis.forEach((el) => {
      const d = +el.dataset.dalam;
      // Lapisan belakang ikut turun (terlihat lambat), foto hampir tidak tertahan (terlihat cepat).
      el.style.setProperty('--px', `${mx * d * 40}px`);
      el.style.setProperty('--py', `${scrollY * (0.45 - d) + (el.classList.contains('orang') ? 0 : my * d * 30)}px`);
    });
  }
  const minta = () => { if (!menunggu) { menunggu = true; requestAnimationFrame(gerak); } };
  addEventListener('scroll', minta, { passive: true });
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; minta(); }, { passive: true });
  }
  gerak();

  const k = $('#bintang'), c = k.getContext('2d');
  let bintang = [], tampak = true;
  function ukur() {
    k.width = k.clientWidth; k.height = k.clientHeight;
    bintang = Array.from({ length: Math.min(90, k.width / 14) }, () => ({ x: Math.random() * k.width, y: Math.random() * k.height * 0.6, r: Math.random() * 1.4 + 0.3, f: Math.random() * 6 }));
  }
  function lukis(t) {
    if (tampak) {
      c.clearRect(0, 0, k.width, k.height);
      c.fillStyle = '#fff';
      bintang.forEach((b) => { c.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t / 1400 + b.f)); c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); });
    }
    if (!diam) requestAnimationFrame(lukis);
  }
  new IntersectionObserver(([d]) => { tampak = d.isIntersecting; }).observe(k);
  addEventListener('resize', () => { ukur(); if (diam) lukis(0); });
  ukur(); lukis(0);
})();
