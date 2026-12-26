// Percikan saat klik (bidik, lingkaran, segi enam) dan stiker footer yang bisa digeser.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const warna = ['#2F63E8', '#FF9DB8', '#FFC857', '#5CE1E6'];
  if (!diam) addEventListener('click', (e) => {
    if (!e.clientX && !e.clientY) return;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i'), a = (i / 8) * 6.28 + Math.random() * 0.5, r = 34 + Math.random() * 30;
      p.className = 'percik';
      p.style.cssText = `left:${e.clientX - 5}px;top:${e.clientY - 5}px;color:${warna[i % 4]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`;
      if (i % 3 === 0) p.style.borderRadius = '50%';
      else if (i % 3 === 1) p.style.clipPath = 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)', p.style.background = warna[i % 4];
      else p.style.borderWidth = '2px 0 0 2px';
      document.body.append(p);
      p.addEventListener('animationend', () => p.remove());
    }
  });
  document.querySelectorAll('.raksasa b').forEach((s) => {
    let x = 0, y = 0, ax = null, ay = 0;
    s.addEventListener('pointerdown', (e) => { ax = e.clientX - x; ay = e.clientY - y; s.setPointerCapture(e.pointerId); });
    s.addEventListener('pointermove', (e) => { if (ax === null) return; x = e.clientX - ax; y = e.clientY - ay; s.style.transform = `translate(${x}px,${y}px)`; });
    s.addEventListener('pointerup', () => { ax = null; });
    s.addEventListener('pointercancel', () => { ax = null; });
  });
})();
