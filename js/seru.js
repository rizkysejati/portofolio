// Huruf yang menghindari kursor, deretan karya yang jalan sendiri, dan percikan saat klik.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ikon gambar sendiri (bukan logo merek)
  const bentuk = {
    kamera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    kode: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
    klep: '<path d="M3 10h18v10H3zM3 10l-1-4 17-3 1 4zM8 5l2 4M13 4l2 4"/>',
    pena: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    lensa: '<circle cx="12" cy="12" r="9"/><path d="M12 3l4 8M21 12l-9 1M17 20l-5-8M7 20l5-8M3 12l9-1M7 4l5 8"/>',
    wifi: '<path d="M3 9a13 13 0 0118 0M6 13a8 8 0 0112 0M9.5 16.5a3.5 3.5 0 015 0"/><circle cx="12" cy="20" r="1"/>',
    putar: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>'
  };
  const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${bentuk[n]}</svg>`;
  const nama = Object.keys(bentuk);

  // Hiasan melayang di latar
  const latar = document.createElement('div');
  latar.className = 'hiasan'; latar.setAttribute('aria-hidden', 'true');
  latar.innerHTML = [[6, 18], [90, 24], [12, 68], [86, 72], [4, 44], [93, 50], [20, 88], [78, 10], [72, 90], [28, 8]]
    .map(([x, y], i) => `<span style="--x:${x}%;--y:${y}%;--u:${30 + (i % 3) * 14}px;--t:${5 + (i % 4)}s">${svg(nama[i % 8])}</span>`).join('');
  document.body.prepend(latar);
  if (!diam) addEventListener('scroll', () => [...latar.children].forEach((h, i) => { h.style.translate = `0 ${-(scrollY * (0.03 + (i % 3) * 0.02)) % 90}px`; }), { passive: true });

  // Ikon latar: ketuk untuk memutar, seret untuk memindahkan
  const hias = [...latar.children].map((el) => ({ el, x: 0, y: 0 }));
  const bebas = (t) => !t.closest('a,button,input,textarea,label,summary,dialog,nav,footer,figure,img,.kartu-id,.gulir,.rel,.alur-jendela,.surat,.slr');
  const kena = (e) => hias.find((h) => { const r = h.el.getBoundingClientRect(); return r.width && e.clientX > r.left - 16 && e.clientX < r.right + 16 && e.clientY > r.top - 16 && e.clientY < r.bottom + 16; });
  const taruh = (h) => { h.el.style.transform = `translate(${h.x}px,${h.y}px)`; };
  let pegang = null;
  addEventListener('pointerdown', (e) => {
    const h = bebas(e.target) && kena(e);
    if (!h) return;
    const s = h.el.firstElementChild;
    s.animate([{ scale: 1, rotate: '0deg' }, { scale: 1.9, rotate: '200deg' }, { scale: 1, rotate: '360deg' }], { duration: 700, easing: 'ease-out' });
    h.el.animate([{ opacity: 0.9 }, { opacity: 0.35 }], { duration: 1200 });
    if (e.pointerType === 'mouse') { pegang = { h, x: e.clientX - h.x, y: e.clientY - h.y }; e.preventDefault(); }
  });
  addEventListener('pointermove', (e) => {
    if (pegang) { pegang.h.x = e.clientX - pegang.x; pegang.h.y = e.clientY - pegang.y; taruh(pegang.h); return; }
    if (e.pointerType === 'mouse') document.documentElement.style.cursor = bebas(e.target) && kena(e) ? 'grab' : '';
  }, { passive: false });
  ['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => { pegang = null; }));

  // Stiker di atas nama besar, bisa diseret
  const warnaStiker = [['#2F63E8', '#fff'], ['#FF9DB8', '#1B2142'], ['#FFD37A', '#1B2142'], ['#171E45', '#FF9DB8']];
  const panggung = document.querySelector('.panggung');
  [[4, 52], [15, 6], [27, 48], [38, 4], [49, 50], [62, 8], [74, 54], [89, 6]].forEach(([x, y], i) => {
    const s = document.createElement('span');
    s.className = 'stiker';
    const [bg, fg] = warnaStiker[i % 4];
    s.style.cssText = `--x:${x}%;--y:${y}%;--bg:${bg};--fg:${fg};--r:${(i % 2 ? 1 : -1) * (6 + i)}deg;--d:${-i * 0.45}s`;
    s.innerHTML = svg(nama[i]);
    panggung.append(s);
    let gx = 0, gy = 0, ax = null, ay = 0;
    s.addEventListener('pointerdown', (e) => { ax = e.clientX - gx; ay = e.clientY - gy; s.setPointerCapture(e.pointerId); });
    s.addEventListener('pointermove', (e) => { if (ax === null) return; gx = e.clientX - ax; gy = e.clientY - ay; s.style.transform = `translate(${gx}px,${gy}px)`; });
    ['pointerup', 'pointercancel'].forEach((n) => s.addEventListener(n, () => { ax = null; }));
  });

  // Nama besar di footer: ketuk, hurufnya melompat bergelombang dan ikon berhamburan
  const raksasa = document.querySelector('.raksasa');
  const warnaHuruf = ['#FFD37A', '#FF9DB8', '#9CC0FF', ''];
  let ketukan = 0, tekan = [0, 0];
  panggung.addEventListener('pointerdown', (e) => { tekan = [e.clientX, e.clientY]; });
  panggung.addEventListener('click', (e) => {
    if (Math.hypot(e.clientX - tekan[0], e.clientY - tekan[1]) > 8) return; // itu menyeret ikon
    const huruf = [...raksasa.querySelectorAll('i')];
    const sasaran = huruf.length ? huruf : [raksasa];
    const kotak = panggung.getBoundingClientRect(), x = e.clientX - kotak.left, y = e.clientY - kotak.top;
    const dekat = sasaran.map((h) => { const r = h.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - e.clientX); });
    const mulai = dekat.indexOf(Math.min(...dekat));
    const warna = warnaHuruf[ketukan++ % warnaHuruf.length];
    sasaran.forEach((h, i) => {
      const tunda = Math.abs(i - mulai) * (diam ? 0 : 45);
      setTimeout(() => { h.style.color = warna; }, tunda);
      if (!diam) h.animate([{ transform: 'none' }, { transform: 'translateY(-28%) rotate(-8deg) scale(1.08)' }, { transform: 'none' }], { duration: 520, delay: tunda, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    });
    if (diam) return;
    for (let i = 0; i < 9; i++) {
      const b = document.createElement('span'), sudut = (i / 9) * Math.PI * 2;
      b.className = 'percik-ikon'; b.innerHTML = svg(nama[i % nama.length]);
      b.style.left = `${x}px`; b.style.top = `${y}px`; panggung.append(b);
      b.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(sudut) * 90}px),calc(-50% + ${Math.sin(sudut) * 70 - 30}px)) rotate(${i * 40}deg)`, opacity: 0 }], { duration: 750, easing: 'ease-out' }).onfinish = () => b.remove();
    }
  });

  // Semua judul: huruf menghindari kursor (judul besar beranda hanya bergeser tipis)
  if (!diam) {
    document.querySelectorAll('main h2, main h3.sub, .raksasa').forEach((j) => {
      j.setAttribute('aria-label', [...j.childNodes].map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim());
      j.classList.add('goyang');
      const jalan = document.createTreeWalker(j, NodeFilter.SHOW_TEXT), teks = [];
      while (jalan.nextNode()) if (!jalan.currentNode.parentElement.closest('small')) teks.push(jalan.currentNode);
      teks.forEach((n) => {
        const potong = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((k) => {
          if (!k.trim()) { potong.append(k); return; }
          const kata = document.createElement('span'); kata.className = 'kata'; kata.setAttribute('aria-hidden', 'true');
          [...k].forEach((h) => { const i = document.createElement('i'); i.textContent = h; kata.append(i); });
          potong.append(kata);
        });
        n.replaceWith(potong);
      });
    });
    const semua = [...document.querySelectorAll('.goyang i, #judul .huruf')].map((el) => ({ el, x: 0, y: 0, hero: el.classList.contains('huruf') }));
    let tikus = null, antre = false;
    const hitung = () => {
      antre = false;
      semua.forEach((h, n) => {
        let dx = 0, dy = 0, putar = 0;
        if (tikus) {
          const r = h.el.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight && r.width) {
            const ux = r.left + r.width / 2 - h.x - tikus[0], uy = r.top + r.height / 2 - h.y - tikus[1], d = Math.hypot(ux, uy) || 1;
            const k = Math.max(0, 1 - d / (h.hero ? 150 : 100));
            dx = ux / d * k * (h.hero ? 12 : 24); dy = uy / d * k * (h.hero ? 12 : 24);
            putar = (n % 2 ? 1 : -1) * k * (h.hero ? 6 : 22);
          }
        }
        if (dx !== h.x || dy !== h.y) { h.x = dx; h.y = dy; h.el.style.translate = `${dx}px ${dy}px`; h.el.style.rotate = `${putar}deg`; }
      });
    };
    const gerak = (p) => { tikus = p; if (!antre) { antre = true; requestAnimationFrame(hitung); } };
    addEventListener('pointermove', (e) => gerak([e.clientX, e.clientY]), { passive: true });
    addEventListener('pointerdown', (e) => gerak([e.clientX, e.clientY]), { passive: true });
    addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') setTimeout(() => gerak(null), 350); });
    addEventListener('pointercancel', () => gerak(null));
    addEventListener('scroll', () => { if (tikus) gerak(tikus); }, { passive: true });
  }

  // Deretan karya: jalan pelan bolak-balik, roda mouse dan seret menggesernya
  document.querySelectorAll('.panel').forEach((p) => {
    let arah = 1, tahan = false, pos = 0, x0 = null, geser = 0, lalu = 0;
    const rel = () => p.querySelector('.rel');
    let tampak = false;
    new IntersectionObserver((d) => { tampak = d.at(-1).isIntersecting; }).observe(p);
    p.addEventListener('pointerenter', () => { tahan = true; });
    p.addEventListener('pointerleave', () => { tahan = false; x0 = null; rel()?.classList.remove('seret'); });
    p.addEventListener('focusin', () => { tahan = true; });
    p.addEventListener('focusout', () => { tahan = false; });
    p.addEventListener('wheel', (e) => {
      const r = e.target.closest('.rel');
      if (p.closest('.ditahan')) return;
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
      if (p.closest('.ditahan')) scrollBy({ top: d, behavior: 'instant' }); else rel().scrollLeft += d;
    });
    p.addEventListener('pointerup', () => { x0 = null; rel()?.classList.remove('seret'); });
    // setelah menyeret, jangan ikut membuka kartu
    p.addEventListener('click', (e) => { if (geser > 5 && e.target.closest('.rel')) { e.preventDefault(); e.stopPropagation(); } geser = 0; }, true);
    if (diam) return;
    const jalan = (t) => {
      const r = rel(), dt = Math.min(50, t - lalu); lalu = t;
      if (r && tampak && !p.hidden && !tahan && !p.closest('.ditahan') && !document.querySelector('dialog[open]')) {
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

  const warna = ['#2F63E8', '#FF9DB8', '#FFD37A'];
  if (!diam) addEventListener('click', (e) => {
    if (!e.clientX && !e.clientY) return;
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('i'), a = (i / 12) * 6.28 + Math.random() * 0.5, r = 55 + Math.random() * 50;
      p.className = 'percik';
      p.style.cssText = `left:${e.clientX - 9}px;top:${e.clientY - 9}px;color:${warna[i % 3]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`;
      if (i % 3 === 0) p.style.borderRadius = '50%';
      else if (i % 3 === 1) { p.style.clipPath = 'polygon(50% 0,100% 100%,0 100%)'; p.style.background = warna[i % 3]; }
      else p.style.borderWidth = '2px 0 0 2px';
      document.body.append(p);
      p.addEventListener('animationend', () => p.remove());
    }
  });
})();
