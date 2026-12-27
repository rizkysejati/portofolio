// Latar "kisi titik fokus": titik bernapas, membesar di dekat kursor, dan membentuk kotak fokus.
(function () {
  const k = document.getElementById('pola'), c = k.getContext('2d');
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;
  const JARAK = 34, RADIUS = 150;
  let w, h, warna, sorot, tx = -999, ty = -999, x = -999, y = -999, riak = null;

  function bacaWarna() {
    const s = getComputedStyle(document.documentElement);
    warna = s.getPropertyValue('--titik').trim();
    sorot = s.getPropertyValue('--sorot').trim();
  }
  function ukur() {
    const r = hover ? Math.min(devicePixelRatio || 1, 2) : 1;
    w = innerWidth; h = innerHeight;
    k.width = w * r; k.height = h * r;
    c.setTransform(r, 0, 0, r, 0, 0);
  }
  let terakhir = 0;
  function lukis(t) {
    // di layar sentuh cukup sekitar 24 gambar per detik
    if (!hover && !diam && t - terakhir < 40) { requestAnimationFrame(lukis); return; }
    terakhir = t;
    c.clearRect(0, 0, w, h);
    // Tanpa mouse (HP), titik fokus berjalan sendiri.
    if (!hover && !diam) { tx = w * (0.5 + 0.38 * Math.sin(t / 3100)); ty = h * (0.5 + 0.34 * Math.cos(t / 4300)); }
    x += (tx - x) * 0.12; y += (ty - y) * 0.12;
    const geser = -(scrollY * 0.15) % JARAK;
    const umur = riak ? (t - riak.t) / 700 : 2;
    for (let gx = JARAK / 2; gx < w; gx += JARAK) {
      for (let gy = geser; gy < h + JARAK; gy += JARAK) {
        const d = Math.hypot(gx - x, gy - y);
        let kuat = Math.max(0, 1 - d / RADIUS);
        if (umur < 1) kuat = Math.max(kuat, Math.max(0, 1 - Math.abs(Math.hypot(gx - riak.x, gy - riak.y) - umur * 320) / 40) * (1 - umur));
        const napas = diam ? 0 : Math.sin(t / 900 + (gx + gy) / 130);
        c.fillStyle = kuat > 0.25 ? sorot : `rgb(${warna})`;
        c.globalAlpha = 0.13 + napas * 0.06 + kuat * 0.7;
        c.beginPath(); c.arc(gx, gy, 1.4 + kuat * 3.2, 0, 7); c.fill();
      }
    }
    // Kotak fokus ala kamera
    if (x > -500) {
      const s = 34 + (diam ? 0 : Math.sin(t / 500) * 3), p = 12;
      c.globalAlpha = 0.55; c.strokeStyle = sorot; c.lineWidth = 2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
        c.beginPath(); c.moveTo(x + a * s, y + b * (s - p)); c.lineTo(x + a * s, y + b * s); c.lineTo(x + a * (s - p), y + b * s); c.stroke();
      });
    }
    c.globalAlpha = 1;
    if (!diam) requestAnimationFrame(lukis);
  }
  const ulang = () => { bacaWarna(); if (diam) lukis(0); };
  addEventListener('resize', () => { ukur(); ulang(); });
  new MutationObserver(ulang).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  if (hover && !diam) {
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  }
  if (!diam) addEventListener('pointerdown', (e) => { riak = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  ukur(); bacaWarna(); lukis(0);
})();
