// Tentang (kamera hidup), meja kerja skill, marquee, dan perjalanan ala rol film.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;

  $('#tentang').innerHTML = `
  <div class="profil">
    <div class="kamera muncul-scroll">
      <figure class="slr" id="vf">
        <div class="slr-atas" aria-hidden="true"><i class="roda"></i><i class="punuk"><b></b></i><i class="sepatu"></i></div>
        <button type="button" id="pelatuk" class="pelatuk" tabindex="-1" aria-label="Jepret"></button>
        <div class="slr-bodi">
          <i class="kait ki" aria-hidden="true"></i><i class="kait ka" aria-hidden="true"></i>
          <div class="slr-kiri">
            <div class="slr-layar"><img src="${t.foto}" alt="Foto ${DATA.nama} duduk" loading="lazy"><i class="sudut"></i><i class="fokus"></i><span class="rec">REC</span><span class="tc" id="tc">00:00:00</span><span class="exif">1/250 &nbsp; F2.8 &nbsp; ISO 200</span><span class="kilat" id="kilat"></span></div>
            <div class="slr-bawah" aria-hidden="true"><i>MENU</i><i>INFO</i><i>▶</i></div>
          </div>
          <div class="slr-grip" aria-hidden="true"><div class="dua-tombol"><i>AF-ON</i><i>✱</i></div><i class="pad"><b>OK</b></i><i class="lampu"></i></div>
        </div>
        <figcaption><button type="button" id="jepret">Jepret</button></figcaption>
      </figure>
      <div class="hasil" id="hasil" aria-live="polite"></div>
    </div>
    <div class="cerita muncul-scroll">
      <h2 class="sapa"><span class="kecil">Halo, saya</span><span class="besar">Rizky</span></h2>${t.cerita.map((c) => `<p>${warnai(c)}</p>`).join('')}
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
  // Bunyi rana dibuat langsung oleh browser (dua ketukan cermin), tanpa file suara
  let audio;
  function cekrek() {
    const K = window.AudioContext || window.webkitAudioContext; if (!K) return;
    audio = audio || new K(); audio.resume();
    [[0, 0.9, 2600], [0.09, 0.6, 1500]].forEach(([mulai, keras, nada]) => {
      const n = Math.floor(audio.sampleRate * 0.05), buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
      const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      src.buffer = buf; f.type = 'bandpass'; f.frequency.value = nada; f.Q.value = 0.8; g.gain.value = keras;
      src.connect(f).connect(g).connect(audio.destination); src.start(audio.currentTime + mulai);
    });
  }
  $('#pelatuk').addEventListener('click', () => $('#jepret').click());
  let jumlah = 0;
  $('#jepret').addEventListener('click', () => {
    cekrek();
    const k = $('#kilat'); k.classList.remove('nyala'); void k.offsetWidth; k.classList.add('nyala');
    const p = document.createElement('figure');
    p.className = 'polaroid';
    p.style.setProperty('--miring', `${(jumlah % 3 - 1) * 9}deg`);
    p.innerHTML = `<img src="${t.foto}" alt="Hasil jepretan ${jumlah + 1}"><figcaption>Jepretan #${++jumlah}</figcaption>`;
    $('#hasil').append(p);
    if ($('#hasil').children.length > 3) $('#hasil').firstElementChild.remove();
    setTimeout(() => p.remove(), 3200);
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

  // Pendidikan lalu pengalaman maju mengikuti gulir halaman, setelah habis baru lanjut ke bawah
  const dua = document.querySelector('.dua'), rumah = document.createElement('div');
  rumah.className = 'rumah-dua'; dua.before(rumah); rumah.append(dua);
  const daftar = [...dua.querySelectorAll('.gulir')], isi = daftar.map((g) => [...g.children]);
  const LANGKAH = 140, total = isi[0].length + isi[1].length;
  let ditahan = false, atas = 0, kini = -1;
  function pilihButir(n) {
    if (n === kini) return;
    kini = n;
    const i = [Math.min(n, isi[0].length - 1), Math.max(0, n - isi[0].length)];
    daftar.forEach((g, k) => {
      isi[k].forEach((x, j) => x.classList.toggle('aktif', j === i[k] && (k === 0 ? n < isi[0].length : n >= isi[0].length)));
      const tutup = (x) => x.offsetHeight - x.querySelector(".rinci").offsetHeight;
      const muat = isi[k].reduce((t, x) => t + tutup(x), 0) - 320 + 170 <= g.clientHeight;
      const tinggi = muat ? 0 : isi[k].slice(0, i[k]).reduce((t, x) => t + tutup(x), 0);
      g.scrollTo({ top: tinggi, behavior: 'smooth' });
    });
  }
  function ikuti() {
    if (!ditahan) return;
    const p = atas - rumah.getBoundingClientRect().top;
    pilihButir(Math.max(0, Math.min(total - 1, Math.floor(p / LANGKAH))));
  }
  function ukurDua() {
    rumah.classList.add('ditahan');
    ditahan = !diam && dua.offsetHeight <= innerHeight;
    rumah.classList.toggle('ditahan', ditahan);
    if (ditahan) {
      atas = Math.max(0, (innerHeight - dua.offsetHeight) / 2);
      dua.style.top = `${atas}px`;
      rumah.style.height = `${dua.offsetHeight + total * LANGKAH}px`;
      ikuti();
    } else rumah.style.height = '';
  }
  addEventListener('scroll', ikuti, { passive: true });
  addEventListener('resize', ukurDua);
  addEventListener('load', ukurDua);
  setTimeout(ukurDua, 200);
  isi.flat().forEach((b) => b.addEventListener('click', () => b.classList.add('aktif')));
})();
