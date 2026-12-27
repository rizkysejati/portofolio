// Tentang (kamera hidup), meja kerja skill, marquee, dan perjalanan ala rol film.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;

  // Gambar sampul buatan sendiri
  const G = (isi) => `<svg viewBox="0 0 120 100" aria-hidden="true" stroke="#1B2142" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${isi}</svg>`;
  const STIKER = {
    kamera: G('<path fill="#2B3160" d="M14 34h20l9-14h30l9 14h24v50H14z"/><path fill="#FFD37A" d="M20 25h14v9H20z"/><circle cx="60" cy="59" r="21" fill="#FFF4EA"/><circle cx="60" cy="59" r="13" fill="#2F63E8"/><circle cx="54" cy="53" r="4" fill="#fff" stroke="none"/><circle cx="93" cy="45" r="4" fill="#FF9DB8"/>'),
    tablet: G('<rect x="8" y="30" width="86" height="58" rx="9" fill="#2B3160"/><rect x="24" y="39" width="61" height="40" rx="3" fill="#FFF4EA"/><path fill="none" stroke="#C93366" d="M32 68c8-22 14 8 22-6s10-14 22-4"/><path fill="#FFD37A" d="M104 10l11 8-30 45-13 6 2-15z"/><path fill="none" d="M14 46h4M14 57h4M14 68h4"/>'),
    laptop: G('<rect x="22" y="16" width="76" height="56" rx="7" fill="#2B3160"/><rect x="30" y="24" width="60" height="40" rx="2" fill="#FFF4EA"/><path fill="none" stroke="#2F63E8" stroke-width="5" d="M49 35l-9 9 9 9M71 35l9 9-9 9"/><path fill="none" stroke="#C93366" stroke-width="5" d="M64 33l-8 22"/><path fill="#AFC1F5" d="M8 72h104l-7 13H15z"/>'),
    papan: G('<path fill="#1F8A8A" d="M16 20h80l10 10v52H16z"/><rect x="5" y="28" width="22" height="18" rx="2" fill="#C9D2E6"/><rect x="8" y="58" width="18" height="15" rx="2" fill="#2B3160"/><rect x="50" y="47" width="42" height="18" rx="3" fill="#2B3160"/><path fill="none" stroke="#FFD37A" stroke-width="5" stroke-dasharray="1 8" d="M42 28h50M42 75h50"/><circle cx="40" cy="43" r="5" fill="#FF9DB8"/>')
  };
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
    <div class="langit" aria-hidden="true"><i class="bintang2"></i><i class="bintang2 b"></i><b class="bulan"></b>
      ${Array.from({ length: 9 }, (_, i) => `<span class="kertas" style="--x:${(i * 41 + 4) % 96}%;--y:${(i * 29 + 6) % 78}%;--t:${6 + (i % 4)}s;--d:${-i * 0.9}s;--s:${0.6 + (i % 3) * 0.3}"></span>`).join('')}</div>
    <div class="panggung-buku">
      <div class="buku-besar" id="bukuBesar" aria-live="polite">
        <div class="sisi kiri"><span class="nomor" id="bNomor"></span><div class="gambar-buku" id="bGambar"></div><h4 id="bJudul"></h4><p id="bAlat"></p></div>
        <div class="sisi kanan"><ul id="bIsi"></ul></div>
        <i class="lembar l1"></i><i class="lembar l2"></i><i class="lembar l3"></i>
      </div>
    </div>
    <div class="deret" role="group" aria-label="Daftar buku">
      ${DATA.skill.map((s, i) => `<button type="button" class="pilih-buku s-${i}" data-i="${i}" aria-pressed="false">
        <span class="buku-apung"><span class="buku3d"><span class="depan-b">${STIKER[s.stiker] || ''}<strong>${s.nama}</strong></span><i class="punggung"></i><i class="tepi"></i><i class="atas-b"></i></span></span>
        <small>0${i + 1}</small></button>`).join('')}
    </div>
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

  // Rak buku: pilih buku, lembarannya membalik, lalu isinya berganti
  const rak = $('#rak'), besar = $('#bukuBesar'), pilihan = [...document.querySelectorAll('.pilih-buku')];
  let kini = -1, tunda;
  function tulis(i) {
    const s = DATA.skill[i];
    besar.className = `buku-besar s-${i} terbuka`;
    $('#bNomor').textContent = `0${i + 1} / 0${DATA.skill.length}`;
    $('#bGambar').innerHTML = STIKER[s.stiker] || '';
    $('#bJudul').textContent = s.nama; $('#bAlat').textContent = s.alat;
    $('#bIsi').innerHTML = s.isi.map(([n, l], u) => `<li style="animation-delay:${u * 90}ms"><span>${n}</span><em>${l}</em></li>`).join('');
  }
  function pilih(i) {
    if (i === kini) return;
    const pertama = kini < 0; kini = i;
    pilihan.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    clearTimeout(tunda);
    if (pertama || diam) return tulis(i);
    besar.classList.remove('balik'); void besar.offsetWidth; besar.classList.add('balik');
    tunda = setTimeout(() => tulis(i), 330);
  }
  pilihan.forEach((b) => b.addEventListener('click', () => pilih(+b.dataset.i)));
  pilih(0);
  new IntersectionObserver(([x]) => {
    rak.classList.toggle('jeda', !x.isIntersecting);
    if (x.intersectionRatio > 0.25) rak.classList.add('hidup');
  }, { threshold: [0, 0.3] }).observe(rak);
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
