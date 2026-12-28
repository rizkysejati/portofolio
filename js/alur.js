// Dua efek gulir: (1) rancangan berubah jadi karya, (2) bagian Karya ditahan sampai deretannya habis.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const jepit = (n) => Math.max(0, Math.min(1, n));
  const tahap = (p, a, b) => jepit((p - a) / (b - a));

  // 1. Rancangan -> karya
  const sec = $('#alur');
  const ubin = [['panelProyek', DATA.proyek.length, 'Proyek'], ['panelSertifikat', DATA.sertifikat.length, 'Sertifikat'], ['panelGaleri', DATA.galeri.length, 'Foto & desain']];
  const kisi = (isi) => `<div class="alur-kisi">${isi}</div>`;
  const ikonUbin = {
    Proyek: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
    Sertifikat: '<circle cx="12" cy="9" r="6"/><path d="M8 14l-1 8 5-3 5 3-1-8"/>',
    'Foto & desain': '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    CV: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>'
  };
  const isiUbin = (n, l) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ikonUbin[l]}</svg><em>↗</em><strong data-ke="${n}">${n}</strong><span>${l}</span>`;
  const deret = DATA.proyek.map((p, i) => `<li><b>${i + 1}</b>${p.judul || p.nama}<small>${p.kategori}</small></li>`).join('');
  sec.innerHTML = `<div class="alur-layar">
    <svg class="alur-garis" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-40 120C260 180 330 520 190 610S20 430 300 300 760 40 900 190 660 520 880 650 1180 520 1240 700"/></svg>
    <div class="alur-serpih" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37) % 96 + 2}%;top:${(i * 53) % 90 + 5}%;--d:${-i * 0.7}s"></i>`).join('')}</div>
    <h2 class="alur-judul"><span class="alur-baris"><span>Dari bidikan,</span></span><span class="alur-baris"><span>jadi <em class="alur-pilih">karya.<i></i><i></i><i></i><i></i></em></span></span></h2>
    <div class="alur-jendela">
      <div class="alur-bilah" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="alur-isi">
        <div class="alur-rangka" aria-hidden="true">${kisi('<b></b><b></b><b></b><b></b><b></b>')}</div>
        <div class="alur-jadi">${kisi(ubin.map(([id, n, l]) => `<button type="button" data-panel="${id}">${isiUbin(n, l)}</button>`).join('') +
          `<a href="${CONFIG.fileCV}" download>${isiUbin('CV', 'CV')}</a>
           <aside><figure><img id="alurFoto" alt="" loading="lazy"><figcaption id="alurKet"></figcaption></figure><div class="alur-daftar"><ul>${deret}${deret}</ul></div></aside>`)}</div>
        <div class="alur-pendar" aria-hidden="true"></div>
      </div>
    </div></div>`;

  let n = 0;
  const ganti = () => { const f = DATA.galeri[(n++ * 7) % DATA.galeri.length]; const g = $('#alurFoto'); g.onerror = () => { g.onerror = null; g.src = f.foto; }; g.src = f.foto.replace('/galeri/', '/galeri/kecil/'); g.alt = f.teks; $('#alurKet').textContent = f.teks; };
  ganti();
  if (!diam) setInterval(() => { if (sec.classList.contains('terbuka')) ganti(); }, 2600);
  sec.querySelectorAll('[data-panel]').forEach((b) => b.addEventListener('click', () => {
    document.querySelector(`#tab [aria-controls="${b.dataset.panel}"]`).click();
    $('#proyek').scrollIntoView();
  }));

  const jendela = sec.querySelector('.alur-jendela'), garis = sec.querySelector('.alur-garis path'), layar = sec.querySelector('.alur-layar');
  const baris = [...sec.querySelectorAll('.alur-baris>span')];
  const rangka = sec.querySelector('.alur-rangka'), jadi = sec.querySelector('.alur-jadi'), pendar = sec.querySelector('.alur-pendar');
  const kotak = [...jadi.firstElementChild.children];
  const halus = (n) => n * n * (3 - 2 * n);
  let masuk = 0, p = 0, mx = 0, my = 0, terlihat = false, sudah = false;
  layar.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  new IntersectionObserver(([x]) => { terlihat = x.isIntersecting; }).observe(sec);
  let lalu = 0;
  function gambarAlur(t) {
    requestAnimationFrame(gambarAlur);
    const kejar = 1 - Math.pow(0.76, Math.min(64, t - lalu) / 16.7); lalu = t;
    if (!terlihat) return;
    const r = sec.getBoundingClientRect();
    // nilai dikejar pelan-pelan supaya gerakannya licin walau roda mouse meloncat
    masuk += (tahap(innerHeight - r.top, 0, innerHeight) - masuk) * kejar;
    p += (jepit(-r.top / (r.height - innerHeight)) - p) * kejar;
    garis.style.strokeDashoffset = 1 - jepit(masuk * 0.35 + p * 0.85);
    baris.forEach((x, i) => { x.style.transform = `translateY(${(1 - halus(tahap(masuk, 0.3 + i * 0.18, 0.75 + i * 0.18))) * 110}%)`; });
    const tegak = halus(jepit(tahap(masuk, 0.55, 1) * 0.4 + tahap(p, 0, 0.34) * 0.6));
    const buka = halus(tahap(p, 0.3, 0.66)), lentur = Math.sin(buka * Math.PI);
    const goyang = Math.sin(t / 900);
    jendela.style.opacity = tahap(masuk, 0.5, 0.95);
    jendela.style.transform = `perspective(1100px) translateY(${(1 - tegak) * 20 + goyang * 0.5}vh) rotateX(${(1 - tegak) * 38 - lentur * 4 - my * 6}deg) rotateY(${lentur * 14 + mx * 9}deg) rotateZ(${(1 - tegak) * -6}deg) scale(${0.82 + tegak * 0.18})`;
    const rad = buka * 130;
    jadi.style.clipPath = buka > 0.99 ? 'none' : `circle(${rad}% at 50% 52%)`;
    jadi.style.visibility = buka > 0.01 ? 'visible' : 'hidden';
    rangka.style.opacity = 1 - tahap(buka, 0.7, 1);
    pendar.style.opacity = lentur;
    pendar.style.transform = `translate(-50%,-50%) scale(${0.2 + buka * 2.4})`;
    kotak.forEach((x, i) => {
      const k = halus(tahap(p, 0.34 + i * 0.07, 0.62 + i * 0.07));
      x.style.transform = `translate(${(i === 4 ? 1 : i - 2) * (1 - k) * 26}px,${(1 - k) * (40 + i * 12)}px) rotate(${(1 - k) * (i % 2 ? 7 : -7)}deg) scale(${0.86 + k * 0.14})`;
    });
    sec.classList.toggle('pilih', masuk > 0.9);
    sec.classList.toggle('terbuka', p > 0.6);
    if (p > 0.55 && !sudah) {
      sudah = true;
      jadi.querySelectorAll('strong[data-ke]').forEach((s) => {
        const ke = +s.dataset.ke, awal = performance.now();
        if (!ke) return;
        const naik = (w) => { const f = jepit((w - awal) / 900); s.textContent = Math.round(ke * f); if (f < 1) requestAnimationFrame(naik); };
        requestAnimationFrame(naik);
      });
    } else if (p < 0.3) sudah = false;
  }

  // 2. Karya: gulir ke bawah menggeser deretan; baru lanjut ke Kontak setelah habis
  const karya = $('#proyek');
  const semat = document.createElement('div');
  semat.className = 'semat';
  semat.append(...karya.childNodes);
  karya.append(semat);
  let lebih = 0, rel = null, atas = 0;
  const geserKarya = () => {
    if (!lebih) return;
    rel.scrollLeft = Math.max(0, Math.min(lebih, atas - karya.getBoundingClientRect().top));
  };
  function ukur() {
    rel = [...karya.querySelectorAll('.panel')].find((x) => !x.hidden)?.querySelector('.rel') || null;
    karya.classList.add('coba');
    const sisa = rel ? rel.scrollWidth - rel.clientWidth : 0;
    const muat = semat.offsetHeight <= innerHeight;
    lebih = !diam && muat && sisa > 20 ? sisa : 0;
    karya.classList.remove('coba');
    karya.classList.toggle('ditahan', !!lebih);
    if (lebih) {
      atas = Math.max(0, (innerHeight - semat.offsetHeight) / 2);
      semat.style.top = `${atas}px`;
      karya.style.height = `${semat.offsetHeight + lebih}px`;
      geserKarya();
    } else karya.style.height = '';
  }
  let antre;
  const nanti = () => { clearTimeout(antre); antre = setTimeout(ukur, 120); };
  karya.addEventListener('click', (e) => { if (e.target.closest('#tab button, .filter button, #lagi')) nanti(); });
  karya.addEventListener('load', nanti, true);
  addEventListener('resize', nanti);
  addEventListener('load', nanti);
  nanti();

  addEventListener('scroll', () => requestAnimationFrame(geserKarya), { passive: true });
  if (!diam) requestAnimationFrame(gambarAlur); else sec.classList.add('statis', 'terbuka');
})();
