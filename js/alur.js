// Dua efek gulir: (1) rancangan berubah jadi karya, (2) bagian Karya ditahan sampai deretannya habis.
(function () {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const jepit = (n) => Math.max(0, Math.min(1, n));
  const tahap = (p, a, b) => jepit((p - a) / (b - a));

  // 1. Rancangan -> karya
  const sec = $('#alur');
  const ubin = [['panelProyek', DATA.proyek.length, 'Proyek'], ['panelSertifikat', DATA.sertifikat.length, 'Sertifikat'], ['panelGaleri', DATA.galeri.length, 'Foto & desain']];
  const kisi = (isi) => `<div class="alur-kisi">${isi}</div>`;
  sec.innerHTML = `<div class="alur-layar">
    <svg class="alur-garis" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-40 120C260 180 330 520 190 610S20 430 300 300 760 40 900 190 660 520 880 650 1180 520 1240 700"/></svg>
    <h2 class="alur-judul">Dari bidikan,<br>jadi <em class="sorot">karya.</em></h2>
    <div class="alur-jendela">
      <div class="alur-bilah" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="alur-isi">
        <div class="alur-rangka" aria-hidden="true">${kisi('<b></b><b></b><b></b><b></b><b></b>')}</div>
        <div class="alur-jadi">${kisi(ubin.map(([id, n, l]) => `<button type="button" data-panel="${id}"><strong>${n}</strong><span>${l}</span></button>`).join('') +
          `<a href="${CONFIG.fileCV}" download><strong>CV</strong><span>Unduh</span></a>
           <figure><img id="alurFoto" alt="" loading="lazy"><figcaption id="alurKet"></figcaption></figure>`)}</div>
      </div>
    </div></div>`;

  let n = 0;
  const ganti = () => { const f = DATA.galeri[(n++ * 7) % DATA.galeri.length]; const g = $("#alurFoto"); g.src = f.foto; g.alt = f.teks; $("#alurKet").textContent = f.teks; };
  ganti();
  if (!diam) setInterval(() => { if (sec.classList.contains('terbuka')) ganti(); }, 2600);
  sec.querySelectorAll('[data-panel]').forEach((b) => b.addEventListener('click', () => {
    document.querySelector(`#tab [aria-controls="${b.dataset.panel}"]`).click();
    $('#proyek').scrollIntoView();
  }));

  const jendela = sec.querySelector('.alur-jendela'), judul = sec.querySelector('.alur-judul'), jadi = sec.querySelector('.alur-jadi'), garis = sec.querySelector('path');
  function gambarAlur() {
    const r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const masuk = tahap(innerHeight - r.top, 0, innerHeight), p = jepit(-r.top / (r.height - innerHeight));
    garis.style.strokeDashoffset = 1 - jepit(masuk * 0.35 + p * 0.85);
    const tegak = tahap(masuk * 0.5 + p, 0.15, 0.75), buka = tahap(p, 0.32, 0.72);
    jendela.style.transform = `perspective(1100px) translateY(${(1 - tegak) * 12}vh) rotateX(${(1 - tegak) * 38}deg) rotateZ(${(1 - tegak) * -4}deg) scale(${0.82 + tegak * 0.18})`;
    jadi.style.clipPath = `circle(${buka * 115}% at 50% 55%)`;
    judul.style.opacity = 1 - tahap(p, 0.28, 0.5);
    judul.style.translate = `0 ${-tahap(p, 0.2, 0.6) * 60}px`;
    sec.classList.toggle('terbuka', buka > 0.6);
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

  addEventListener('scroll', () => requestAnimationFrame(() => { if (!diam) gambarAlur(); geserKarya(); }), { passive: true });
  addEventListener('resize', () => { if (!diam) gambarAlur(); });
  if (!diam) gambarAlur(); else sec.classList.add('statis', 'terbuka');
})();
