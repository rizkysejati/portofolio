// Kartu nama bertali: tali bersimulasi fisika, kartunya bebas diseret, diayun, dan diketuk untuk dibalik.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('div');
  el.className = 'gantung';
  const nama = 'RIZKY SEJATI  •  ';
  el.innerHTML = `<svg class="tali" aria-hidden="true"><path id="jalurTali" class="pita"/><path class="jahit"/><text dy="3.5"><textPath href="#jalurTali">${nama.repeat(7)}</textPath></text></svg>
    <div class="kartu-id"><i class="pengait" aria-hidden="true"></i>
      <div class="balik" role="button" tabindex="0" aria-label="Kartu nama ${DATA.nama}. Ketuk untuk membalik">
        <div class="muka depan-id"><header><b>RIZKY SEJATI</b><span>’25</span></header>
          <figure><img src="assets/img/kartu.webp" alt="" draggable="false"></figure>
          <footer><strong>Kreator visual × IoT</strong><span>Rekayasa Sistem Komputer<br>FMIPA Untan · Pontianak</span></footer></div>
        <div class="muka belakang-id"><b>Yang saya kerjakan</b>
          <ul><li>Fotografi</li><li>Videografi</li><li>Desain</li><li>Web</li><li>Arduino / IoT</li></ul>
          <span>@iky.ikyy_<br>github.com/rizkysejati</span></div>
      </div></div>`;
  const lebar = matchMedia('(min-width: 1100px)');
  const jalur = el.querySelectorAll('path'), kartu = el.querySelector('.kartu-id'), balik = el.querySelector('.balik');

  const N = 9, H = 118;
  let RUAS = 20; // titik tali, panjang ruas, jarak pengait ke tengah kartu
  let titik = [];
  const susun = () => {
    RUAS = lebar.matches ? Math.max(14, Math.min(26, (innerHeight - 390) / N)) : 18;
    titik = Array.from({ length: N + 2 }, (_, i) => {
      const x = diam ? 0 : i * 7, y = i <= N ? i * RUAS : N * RUAS + H;
      return { x, y, px: x, py: y };
    });
  };
  const pasang = () => { if (lebar.matches) $('#beranda').append(el); else el.remove(); susun(); };
  let terlihat = true;
  const pantau = new IntersectionObserver((d) => { terlihat = d.at(-1).isIntersecting; });
  const awasi = () => { pantau.disconnect(); if (el.parentElement) pantau.observe(el.parentElement); else terlihat = false; };
  pasang(); awasi(); lebar.addEventListener('change', () => { pasang(); awasi(); });

  let seret = null, gerak = 0, miring = 0, balikan = 0;
  const ke = (e) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  kartu.addEventListener('pointerdown', (e) => {
    const [x, y] = ke(e), u = titik[N + 1];
    seret = { dx: u.x - x, dy: u.y - y, x: u.x, y: u.y, awal: [e.clientX, e.clientY] };
    gerak = 0; kartu.setPointerCapture(e.pointerId);
  });
  kartu.addEventListener('pointermove', (e) => {
    if (!seret) return;
    const [x, y] = ke(e);
    seret.x = x + seret.dx; seret.y = Math.max(30, y + seret.dy);
    gerak = Math.max(gerak, Math.hypot(e.clientX - seret.awal[0], e.clientY - seret.awal[1]));
  });
  const lepas = (e) => { if (seret && e.type === 'pointerup' && gerak < 6) balikan += 180; seret = null; };
  kartu.addEventListener('pointerup', lepas); kartu.addEventListener('pointercancel', lepas);
  balik.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); balikan += 180; } });

  function hitung(t) {
    const u = titik[N + 1];
    titik.forEach((p, i) => {
      if (!i || (seret && i === N + 1)) return;
      const vx = (p.x - p.px) * 0.992, vy = (p.y - p.py) * 0.992;
      p.px = p.x; p.py = p.y;
      p.x += vx + (diam ? 0 : Math.sin(t / 1400) * 0.004 * (i / N)); p.y += vy + 0.16;
    });
    if (seret) { u.px = u.x; u.py = u.y; u.x = seret.x; u.y = seret.y; }
    for (let k = 0; k < 14; k++) {
      for (let i = 0; i <= N; i++) {
        const a = titik[i], b = titik[i + 1], panjang = i < N ? RUAS : H;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, s = (d - panjang) / d;
        const wa = i === 0 ? 0 : 1, wb = seret && i + 1 === N + 1 ? 0 : (i === N ? 0.45 : 1), w = wa + wb;
        if (!w) continue;
        a.x += dx * s * wa / w; a.y += dy * s * wa / w; b.x -= dx * s * wb / w; b.y -= dy * s * wb / w;
      }
    }
  }
  let sisa = 0, lalu = 0, putar = 0;
  function gambar(t) {
    requestAnimationFrame(gambar);
    if (!terlihat && !seret) { lalu = t; return; }
    sisa += Math.min(50, t - lalu); lalu = t;
    while (sisa >= 8.33) { hitung(t); sisa -= 8.33; }
    const a = titik[N], u = titik[N + 1];
    let d = `M${titik[0].x} ${titik[0].y}`;
    for (let i = 1; i < N; i++) d += ` Q${titik[i].x} ${titik[i].y} ${(titik[i].x + titik[i + 1].x) / 2} ${(titik[i].y + titik[i + 1].y) / 2}`;
    d += ` L${a.x} ${a.y}`;
    jalur[0].setAttribute('d', d); jalur[1].setAttribute('d', d);
    const sudut = Math.atan2(a.x - u.x, u.y - a.y) * 180 / Math.PI;
    miring += (Math.max(-28, Math.min(28, (u.x - u.px) * 5)) - miring) * 0.08;
    putar += (balikan - putar) * 0.11;
    kartu.style.transform = `translate(${a.x}px,${a.y}px) rotate(${sudut}deg)`;
    balik.style.transform = `perspective(900px) rotateY(${putar + miring}deg)`;
    balik.style.setProperty('--kilap', `${50 + miring * 2.4}%`);
  }
  requestAnimationFrame(gambar);
})();
