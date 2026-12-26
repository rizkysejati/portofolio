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
      <h2 class="sapa" aria-label="Halo, saya Rizky">${['Halo,', 'saya', 'Rizky'].map((k, a) => `<span class="kata" aria-hidden="true">${[...k].map((h, i) => `<i style="--w:${(a * 2 + i) % 4}">${h}</i>`).join('')}</span>`).join(' ')}</h2>${t.cerita.map((c) => `<p>${warnai(c)}</p>`).join('')}
      <ul class="angka">${t.statistik.map(([n, l]) => `<li><b data-ke="${n}">${n}</b><span>${l}</span></li>`).join('')}</ul>
      <div class="tombol-lari"><a class="lari" href="#proyek"><span>Lihat karya →</span></a><a class="lari" href="${CONFIG.fileCV}" download><span>Unduh CV</span></a></div>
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

  <div class="dua">
    ${[['Pendidikan', DATA.pendidikan], ['Pengalaman', DATA.pengalaman]].map(([nama, daftar]) => `<section class="kolom muncul-scroll">
      <h3>${nama} <small>${daftar.length}</small></h3>
      <ol class="gulir" tabindex="0" aria-label="${nama}">${daftar.map((d, i) => `<li class="butir${i ? '' : ' aktif'}">
        <span class="titik" aria-hidden="true">${i + 1}</span>
        <div><time>${d.waktu}</time><h4>${d.judul}</h4><p class="peranan">${d.sub}</p>
          <div class="rinci"><div>${d.foto ? `<img src="${d.foto}" alt="${d.judul}" loading="lazy">` : ''}<p>${d.ket}</p></div></div></div></li>`).join('')}</ol>
    </section>`).join('')}
  </div>`;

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

  // Pendidikan & pengalaman: yang aktif mengikuti gulir di dalam kotak, sorot, atau klik
  document.querySelectorAll('.gulir').forEach((g) => {
    const butir = [...g.children];
    const aktif = (b) => butir.forEach((x) => x.classList.toggle('aktif', x === b));
    g.addEventListener('scroll', () => {
      const sisa = g.scrollHeight - g.clientHeight;
      if (sisa > 0) aktif(butir[Math.round(g.scrollTop / sisa * (butir.length - 1))]);
    }, { passive: true });
    butir.forEach((b) => { b.addEventListener('click', () => aktif(b)); if (hover) b.addEventListener('pointerenter', () => aktif(b)); });
  });
})();
