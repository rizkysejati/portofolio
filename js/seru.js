// Huruf yang menghindari kursor, deretan karya yang jalan sendiri, dan percikan saat klik.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Huruf terdorong menjauh dari kursor, lalu kembali membal
  document.querySelectorAll('.goyang').forEach((j) => {
    const huruf = [...j.querySelectorAll('i')];
    if (diam) return;
    const dorong = (e) => {
      huruf.forEach((h, n) => {
        const r = h.parentElement.getBoundingClientRect();
        const x = r.left + h.offsetLeft - h.parentElement.offsetLeft + h.offsetWidth / 2;
        const y = r.top + r.height / 2;
        const dx = x - e.clientX, dy = y - e.clientY, d = Math.hypot(dx, dy) || 1;
        const k = Math.max(0, 1 - d / 110);
        h.style.transform = k ? `translate(${dx / d * k * 26}px,${dy / d * k * 26}px) rotate(${(n % 2 ? 1 : -1) * k * 24}deg)` : '';
      });
    };
    const pulang = () => huruf.forEach((h) => { h.style.transform = ''; });
    j.addEventListener('pointermove', dorong);
    j.addEventListener('pointerdown', dorong);
    j.addEventListener('pointerleave', pulang);
    j.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') setTimeout(pulang, 300); });
    j.addEventListener('pointercancel', pulang);
  });

  // Deretan karya: jalan pelan bolak-balik, roda mouse dan seret menggesernya
  document.querySelectorAll('.panel').forEach((p) => {
    let arah = 1, tahan = false, pos = 0, x0 = null, geser = 0, lalu = 0;
    const rel = () => p.querySelector('.rel');
    p.addEventListener('pointerenter', () => { tahan = true; });
    p.addEventListener('pointerleave', () => { tahan = false; x0 = null; rel()?.classList.remove('seret'); });
    p.addEventListener('focusin', () => { tahan = true; });
    p.addEventListener('focusout', () => { tahan = false; });
    p.addEventListener('wheel', (e) => {
      const r = e.target.closest('.rel');
      if (!r || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const sisa = r.scrollWidth - r.clientWidth;
      if ((e.deltaY < 0 && r.scrollLeft <= 0) || (e.deltaY > 0 && r.scrollLeft >= sisa - 1)) return;
      e.preventDefault();
      r.scrollLeft += e.deltaY;
    }, { passive: false });
    p.addEventListener('pointerdown', (e) => {
      geser = 0;
      if (e.pointerType === 'mouse' && e.button === 0 && e.target.closest('.rel')) x0 = e.clientX;
    });
    p.addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      const d = x0 - e.clientX; x0 = e.clientX; geser += Math.abs(d);
      if (geser > 5) rel().classList.add('seret');
      rel().scrollLeft += d;
    });
    p.addEventListener('pointerup', () => { x0 = null; rel()?.classList.remove('seret'); });
    // setelah menyeret, jangan ikut membuka kartu
    p.addEventListener('click', (e) => { if (geser > 5 && e.target.closest('.rel')) { e.preventDefault(); e.stopPropagation(); } geser = 0; }, true);
    if (diam) return;
    const jalan = (t) => {
      const r = rel(), dt = Math.min(50, t - lalu); lalu = t;
      if (r && !p.hidden && !tahan && !document.querySelector('dialog[open]')) {
        const sisa = r.scrollWidth - r.clientWidth;
        if (Math.abs(r.scrollLeft - pos) > 2) pos = r.scrollLeft;
        pos = Math.max(0, Math.min(sisa, pos + arah * dt * 0.035));
        if (pos >= sisa) arah = -1; else if (pos <= 0) arah = 1;
        r.scrollLeft = pos;
      }
      requestAnimationFrame(jalan);
    };
    requestAnimationFrame(jalan);
  });

  const warna = ['#C2561F', '#F0A56B', '#E8D5B5'];
  if (!diam) addEventListener('click', (e) => {
    if (!e.clientX && !e.clientY) return;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i'), a = (i / 8) * 6.28 + Math.random() * 0.5, r = 34 + Math.random() * 30;
      p.className = 'percik';
      p.style.cssText = `left:${e.clientX - 5}px;top:${e.clientY - 5}px;color:${warna[i % 3]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`;
      if (i % 2) p.style.borderRadius = '50%';
      else p.style.borderWidth = '2px 0 0 2px';
      document.body.append(p);
      p.addEventListener('animationend', () => p.remove());
    }
  });
})();
