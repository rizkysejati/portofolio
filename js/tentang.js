// Tentang (kamera hidup), meja kerja skill, marquee, dan perjalanan ala rol film.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;

  // Foto sampul buku dari Unsplash (lisensi bebas). Kalau gagal dimuat, gradasi sampul tetap tampil.
  const FOTO = { kamera: '1516035069371-29a1b244cc32', tablet: '1611241893603-3c359704e0ee', laptop: '1555066931-4365d14bab8c', papan: '1631378297854-185cff6b0986' };
  const foto = (k, l) => `<img src="https://images.unsplash.com/photo-${FOTO[k]}?auto=format&fit=crop&w=${l}&q=70" alt="" loading="lazy" referrerpolicy="no-referrer" draggable="false">`;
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
  <p class="muncul-scroll">Pilih satu buku, halamannya akan terbuka.</p>
  <div class="rak" id="rak">
    <div class="latar-rak" aria-hidden="true"><i class="aurora a1"></i><i class="aurora a2"></i><i class="aurora a3"></i>
      <div class="bk-gema" id="bkGema"><div></div></div>
      ${Array.from({ length: 14 }, (_, i) => `<span class="debu" style="--x:${(i * 37 + 5) % 97}%;--t:${5 + (i % 5)}s;--d:${-i * 0.7}s;--s:${3 + (i % 3) * 2}px"></span>`).join('')}
      <i class="butiran"></i></div>
    <div class="pentas" id="pentas">
      <div class="lantai" aria-hidden="true"></div>
      ${DATA.skill.map((s, i) => `<div class="jilid s-${i}" data-i="${i}">
        <div class="gerak"><div class="bk-badan">
          <div class="halaman"><ul>${s.isi.map(([n, l], u) => `<li style="--u:${u}"><span>${n}</span><em>${l}</em></li>`).join('')}</ul></div>
          <i class="lembar l1"></i><i class="lembar l2"></i><i class="lembar l3"></i>
          <div class="sampul">
            <div class="bk-depan"><span class="pudar">${foto(s.stiker, 640)}</span><span class="no">0${i + 1}</span><strong>${s.nama}</strong><i class="kilau"></i></div>
            <div class="dalam"><span class="pudar">${foto(s.stiker, 640)}</span><div><span class="no">0${i + 1} / 0${DATA.skill.length}</span><h4>${s.nama}</h4><p>${s.alat}</p></div></div>
          </div>
          <button type="button" class="tombol-jilid" aria-expanded="false" aria-label="${s.nama}"></button>
        </div></div>
      </div>`).join('')}
    </div>
    <div class="kendali">
      <button type="button" class="panah" data-geser="-1" aria-label="Buku sebelumnya">←</button>
      <div class="deret" role="group" aria-label="Daftar buku">${DATA.skill.map((s, i) => `<button type="button" class="pilih-buku s-${i}" data-i="${i}" aria-pressed="false"><b>0${i + 1}</b><span>${s.nama}</span></button>`).join('')}</div>
      <button type="button" class="panah" data-geser="1" aria-label="Buku berikutnya">→</button>
    </div>
    <p class="petunjuk">Ketuk buku untuk membuka atau menutup</p>
  </div>

  <div class="marquee" aria-label="Tools: ${DATA.tools.join(', ')}">
    <div aria-hidden="true">${[...DATA.tools, ...DATA.tools].map((x) => `<span>${x}</span>`).join('')}</div>
  </div>

  <div class="dua">
    ${[['Pendidikan', DATA.pendidikan], ['Pengalaman', DATA.pengalaman]].map(([nama, daftar]) => `<section class="kolom muncul-scroll">
      <h3>${nama} <small>${daftar.length}</small></h3>
      <ol class="gulir" tabindex="0" aria-label="${nama}">${daftar.map((d, i) => `<li class="butir${i ? '' : ' aktif'}">
        <span class="titik" aria-hidden="true">${i + 1}</span>
        <div class="isi-butir"><div class="kepala">${d.logo ? `<span class="lambang l-${d.logo}"><img src="assets/img/logo/${d.logo}.webp" alt="" loading="lazy"></span>` : ''}<div><time>${d.waktu}</time><h4>${d.judul}</h4><p class="peranan">${d.sub}</p></div></div>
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

  // Rak buku: jajaran sampul (coverflow); buku depan diketuk untuk membuka sampulnya
  const rak = $('#rak'), pentas = $('#pentas'), jilid = [...pentas.querySelectorAll('.jilid')], pilihan = [...rak.querySelectorAll('.pilih-buku')];
  const n = jilid.length;
  let kini = 0, buka = false, disentuh = false, geserX = null;
  rak.querySelectorAll('.jilid img').forEach((g) => g.addEventListener('error', () => g.remove()));
  function susun() {
    jilid.forEach((j, i) => {
      let o = (i - kini + n) % n; if (o === n - 1) o = -1;
      j.dataset.posisi = o;
      j.classList.toggle('terbuka', buka && o === 0);
      const tb = j.querySelector('.tombol-jilid');
      tb.setAttribute('aria-expanded', buka && o === 0);
      tb.tabIndex = o ? -1 : 0;
      j.querySelector('.halaman').setAttribute('aria-hidden', !(buka && o === 0));
    });
    pentas.classList.toggle('ada-terbuka', buka);
    pilihan.forEach((b, i) => b.setAttribute('aria-pressed', i === kini));
  }
  function gema() {
    const el = $('#bkGema'), teks = DATA.skill[kini].nama;
    el.firstElementChild.innerHTML = `<span>${teks}</span><span>${teks}</span><span>${teks}</span><span>${teks}</span>`;
    el.classList.remove('ganti'); void el.offsetWidth; el.classList.add('ganti');
  }
  function ke(i, lalubuka) {
    i = (i + n) % n;
    const pindah = i !== kini;
    kini = i; buka = lalubuka; susun();
    if (pindah) gema();
  }
  jilid.forEach((j, i) => j.querySelector('.tombol-jilid').addEventListener('click', () => {
    disentuh = true;
    if (i === kini) ke(i, !buka); else ke(i, false);
  }));
  pilihan.forEach((b, i) => b.addEventListener('click', () => { disentuh = true; ke(i, true); }));
  rak.querySelectorAll('.panah').forEach((b) => b.addEventListener('click', () => { disentuh = true; ke(kini + +b.dataset.geser, false); }));
  rak.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); disentuh = true; ke(kini + (e.key === 'ArrowRight' ? 1 : -1), false);
  });
  let digeser = false;
  pentas.addEventListener('pointerdown', (e) => { geserX = e.clientX; digeser = false; });
  pentas.addEventListener('pointerup', (e) => {
    if (geserX === null) return;
    const d = e.clientX - geserX; geserX = null;
    if (Math.abs(d) > 45) { digeser = disentuh = true; ke(kini + (d < 0 ? 1 : -1), false); }
  });
  pentas.addEventListener('pointercancel', () => { geserX = null; });
  pentas.addEventListener('click', (e) => { if (digeser) { e.stopPropagation(); digeser = false; } }, true);
  susun(); gema();
  new IntersectionObserver(([x]) => {
    rak.classList.toggle('jeda', !x.isIntersecting);
    if (x.intersectionRatio > 0.35 && !rak.classList.contains('hidup')) {
      rak.classList.add('hidup');
      setTimeout(() => { if (!disentuh) ke(kini, true); }, diam ? 0 : 1500);
    }
  }, { threshold: [0, 0.45] }).observe(rak);
  if (hover && !diam) {
    rak.addEventListener('pointermove', (e) => {
      const r = rak.getBoundingClientRect();
      rak.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      rak.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    rak.addEventListener('pointerleave', () => { rak.style.setProperty('--mx', 0); rak.style.setProperty('--my', 0); });
  }

  // Pendidikan tampil utuh. Di pengalaman, butir aktif mengikuti gulir di dalamnya.
  document.querySelectorAll('.gulir').forEach((g, k) => {
    const butir = [...g.children];
    if (!k) {
      butir.forEach((b) => {
        b.classList.remove('aktif');
        const buka = (ya) => butir.forEach((x) => x.classList.toggle('aktif', ya && x === b));
        b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') buka(true); });
        b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') buka(false); });
        b.addEventListener('click', (e) => buka(e.pointerType === 'mouse' || !b.classList.contains('aktif')));
      });
      return;
    }
    const aktif = (b) => { if (k) butir.forEach((x) => x.classList.toggle('aktif', x === b)); };
    g.addEventListener('scroll', () => {
      const sisa = g.scrollHeight - g.clientHeight;
      if (sisa > 0) aktif(butir[Math.round(g.scrollTop / sisa * (butir.length - 1))]);
    }, { passive: true });
    butir.forEach((b) => b.addEventListener('click', () => aktif(b)));
  });
})();
