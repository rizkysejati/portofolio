// Tentang (kamera hidup), meja kerja skill, marquee, dan perjalanan ala rol film.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;

  $('#tentang').innerHTML = `
  <div class="profil">
    <div class="kamera muncul-scroll">
      <figure class="vf" id="vf">
        <div class="vf-layar"><img src="${t.foto}" alt="Foto ${DATA.nama} duduk" loading="lazy">
          <i class="sudut"></i><i class="sapu"></i><i class="fokus"></i><span class="rec">REC</span><span class="tc" id="tc">00:00:00</span>
          <span class="histo" aria-hidden="true">${'<i></i>'.repeat(14)}</span><span class="kilat" id="kilat"></span></div>
        <figcaption><span>ISO 200 · f/2.8 · 1/250</span><button type="button" id="jepret">Jepret</button></figcaption>
      </figure>
      <span class="apung a1" aria-hidden="true">f/2.8</span><span class="apung a2" aria-hidden="true">50mm</span>
      <div class="hasil" id="hasil" aria-live="polite"></div>
    </div>
    <div class="cerita muncul-scroll">
      <h2>${warnai(t.judul)}</h2>${t.cerita.map((c) => `<p>${warnai(c)}</p>`).join('')}
      <ul class="angka">${t.statistik.map(([n, l]) => `<li><b data-ke="${n}">${n}</b><span>${l}</span></li>`).join('')}</ul>
      <a class="tombol utama" href="#proyek">Lihat proyek →</a>
    </div>
  </div>

  <h3 class="sub muncul-scroll">Meja <em class="sorot">kerja</em></h3>
  <p class="muncul-scroll">Pilih alat di meja, lihat apa yang saya kerjakan dengannya.</p>
  <div class="meja muncul-scroll">
    ${DATA.skill.map((s, i) => `<button type="button" class="alat a-${i}" data-i="${i}" aria-pressed="false">
      <span class="cetak"><img src="${s.gambar}" alt="${s.alat}" loading="lazy" referrerpolicy="no-referrer"></span>
      <strong>${s.nama}</strong></button>`).join('')}
  </div>
  <ul class="isi-modul" id="isiModul" aria-live="polite"></ul>
  <p class="kredit">${DATA.skill.filter((s) => s.kredit).length ? 'Foto alat dari Wikimedia Commons: ' : ''}${DATA.skill.filter((s) => s.kredit).map((s) => `<a href="${s.kredit[1]}" target="_blank" rel="noopener">${s.alat} (${s.kredit[0]})</a>`).join(' · ')}</p>

  <div class="marquee" aria-label="Tools: ${DATA.tools.join(', ')}">
    <div aria-hidden="true">${[...DATA.tools, ...DATA.tools].map((x) => `<span>${x}</span>`).join('')}</div>
  </div>

  <h3 class="sub muncul-scroll">Perjalanan <em class="sorot">saya</em></h3>
  <p class="muncul-scroll">Gulir ke bawah, tiap frame tercetak satu per satu.</p>
  <ol class="rol" id="rol">
    <li class="benang" aria-hidden="true"><i id="isiBenang"></i></li>
    ${DATA.perjalanan.map((d, i) => `<li class="babak ${d.jenis.toLowerCase()}">
      <span class="nomor" aria-hidden="true">${i + 1}</span>
      <figure class="film"><div class="layar"><span class="buram" style="background-image:url(${d.foto})"></span><img src="${d.foto}" alt="${d.judul}" loading="lazy"></div></figure>
      <div class="catatan"><span class="jenis">${d.jenis}</span><small>${d.waktu}</small><h4>${d.judul}</h4><p>${d.sub}</p><ul>${d.poin.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </li>`).join('')}
  </ol>`;

  // Kamera: waktu rekam, miring mengikuti kursor, jepret jadi polaroid
  let detik = 0;
  if (!diam) setInterval(() => { detik++; $('#tc').textContent = [detik / 3600, detik / 60 % 60, detik % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':'); }, 1000);
  const vf = $('#vf');
  if (hover && !diam) {
    vf.addEventListener('pointermove', (e) => {
      const r = vf.getBoundingClientRect();
      vf.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 8}deg)`;
    });
    vf.addEventListener('pointerleave', () => { vf.style.transform = ''; });
  }
  let jumlah = 0;
  $('#jepret').addEventListener('click', () => {
    const k = $('#kilat'); k.classList.remove('nyala'); void k.offsetWidth; k.classList.add('nyala');
    const p = document.createElement('figure');
    p.className = 'polaroid';
    p.style.setProperty('--miring', `${(jumlah % 3 - 1) * 9}deg`);
    p.innerHTML = `<img src="${t.foto}" alt="Hasil jepretan ${jumlah + 1}"><figcaption>Jepretan #${++jumlah}</figcaption>`;
    $('#hasil').append(p);
    if ($('#hasil').children.length > 3) $('#hasil').firstElementChild.remove();
  });

  // Angka naik
  const hitung = new IntersectionObserver((d) => d.forEach((x) => {
    if (!x.isIntersecting) return;
    hitung.unobserve(x.target);
    const el = x.target, ke = +el.dataset.ke, awal = performance.now();
    if (diam) return;
    const langkah = (w) => { const f = Math.max(0, Math.min(1, (w - awal) / 900)); el.textContent = Math.round(ke * f); if (f < 1) requestAnimationFrame(langkah); };
    requestAnimationFrame(langkah);
  }), { threshold: 1 });
  document.querySelectorAll('.angka b').forEach((b) => hitung.observe(b));

  // Meja kerja
  const alat = [...document.querySelectorAll('.alat')];
  function pilih(i) {
    alat.forEach((a, n) => a.setAttribute('aria-pressed', n === i));
    $('#isiModul').innerHTML = DATA.skill[i].isi.map(([n, l], u) => `<li style="animation-delay:${u * 70}ms"><span>${n}</span><em>${l}</em></li>`).join('');
  }
  alat.forEach((a) => a.addEventListener('click', () => pilih(+a.dataset.i)));
  // Kalau foto alat gagal dimuat, tampilkan namanya saja.
  alat.forEach((a) => { const g = a.querySelector('img'); g.addEventListener('error', () => { g.parentElement.textContent = DATA.skill[+a.dataset.i].alat; }); });
  pilih(0);

  // Rol film
  const babak = [...document.querySelectorAll('.babak')];
  const cuci = new IntersectionObserver((d) => d.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('tercetak'); cuci.unobserve(x.target); } }), { threshold: 0.3 });
  babak.forEach((b) => cuci.observe(b));
  function benang() {
    const r = $('#rol').getBoundingClientRect();
    $('#isiBenang').style.transform = `scaleY(${Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height))})`;
  }
  addEventListener('scroll', benang, { passive: true });
  benang();
})();
