// Tentang (kamera hidup), meja kerja skill, marquee, dan linimasa pendidikan & pengalaman.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;

  const huruf = (teks) => teks.split(' ').map((k) => `<span class="kata">${[...k].map((h) => `<i>${h}</i>`).join('')}</span>`).join(' ');
  const akhir = (w) => /sekarang/i.test(w) ? 9999 : Math.max(...w.match(/\d{4}/g).map(Number));
  const linimasa = [...DATA.pendidikan.map((d) => ({ ...d, jenis: 'Pendidikan' })), ...DATA.pengalaman.map((d) => ({ ...d, jenis: 'Pengalaman' }))]
    .sort((a, b) => akhir(b.waktu) - akhir(a.waktu));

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
      <h2 class="sapa goyang" aria-label="Halo, saya Rizky"><span class="kecil" aria-hidden="true">${huruf('Halo, saya')}</span><span class="besar" aria-hidden="true">${huruf('Rizky')}</span></h2>${t.cerita.map((c) => `<p>${warnai(c)}</p>`).join('')}
      <ul class="angka">${t.statistik.map(([n, l]) => `<li><b data-ke="${n}">${n}</b><span>${l}</span></li>`).join('')}</ul>
      <div class="tombol-baris"><a class="aksi-utama" href="#proyek">Lihat karya →</a><a class="aksi-garis" href="${CONFIG.fileCV}" download>Unduh CV</a></div>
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

  <div class="jalur muncul-scroll">
    <h3 class="sub">Pendidikan &amp; <em class="sorot">pengalaman</em></h3>
    <ol class="gulir" id="jalur" tabindex="0" aria-label="Pendidikan dan pengalaman">${linimasa.map((d, i) => `<li class="butir ${i % 2 ? 'kanan' : 'kiri'}${i ? '' : ' aktif'}">
      <span class="titik" aria-hidden="true"></span>
      <div class="isi"><small class="jenis">${d.jenis}</small><time>${d.waktu}</time><h4>${d.judul}</h4><p class="peranan">${d.sub}</p>
        <div class="rinci"><div>${d.foto ? `<img src="${d.foto}" alt="${d.judul}" loading="lazy">` : ''}<p>${d.ket}</p></div></div></div></li>`).join('')}</ol>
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

  // Linimasa: jalan sendiri, bisa digulir dengan mouse, berhenti saat disorot
  const jalur = $('#jalur'), butir = [...jalur.children];
  let kini = 0, tahan = false, otomatis = false, jeda;
  const aktif = (n) => { kini = n; butir.forEach((x, i) => x.classList.toggle('aktif', i === n)); };
  const keTengah = (n) => { otomatis = true; aktif(n); jalur.scrollTo({ top: butir[n].offsetTop - jalur.clientHeight * 0.28, behavior: 'smooth' }); clearTimeout(jeda); jeda = setTimeout(() => { otomatis = false; }, 900); };
  jalur.addEventListener('scroll', () => {
    if (otomatis) return;
    const sisa = jalur.scrollHeight - jalur.clientHeight;
    if (sisa > 0) aktif(Math.min(butir.length - 1, Math.round(jalur.scrollTop / sisa * (butir.length - 1))));
  }, { passive: true });
  jalur.addEventListener('pointerenter', () => { tahan = true; });
  jalur.addEventListener('pointerleave', () => { tahan = false; });
  jalur.addEventListener('focusin', () => { tahan = true; });
  jalur.addEventListener('focusout', () => { tahan = false; });
  butir.forEach((b, i) => { b.addEventListener('click', () => aktif(i)); if (hover) b.addEventListener('pointerenter', () => aktif(i)); });
  let tampak = false;
  new IntersectionObserver(([x]) => { tampak = x.isIntersecting; }, { threshold: 0.6 }).observe(jalur);
  if (!diam) setInterval(() => { if (tampak && !tahan) keTengah((kini + 1) % butir.length); }, 3000);
})();
