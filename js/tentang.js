// Tentang (viewfinder), papan sirkuit skill, marquee, dan timeline ala editor video.
(function () {
  const t = DATA.tentang, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = t.proyekUnggulan;
  $('#tentang').innerHTML = `
  <div class="profil">
    <figure class="vf muncul-scroll">
      <div class="vf-layar"><img src="${t.foto}" alt="Foto ${DATA.nama} duduk" loading="lazy">
        <i class="sudut"></i><i class="fokus"></i><span class="rec">REC</span><span class="tc" id="tc">00:00:00</span><span class="kilat" id="kilat"></span></div>
      <figcaption><span>ISO 200 · f/2.8 · 1/250</span><button type="button" id="jepret">Jepret</button></figcaption>
    </figure>
    <div class="cerita muncul-scroll">
      <h2>${t.judul}</h2>${t.cerita.map((c) => `<p>${c}</p>`).join('')}
      <ul class="angka">${t.statistik.map(([n, l]) => `<li><b data-ke="${n}">${n}</b><span>${l}</span></li>`).join('')}</ul>
      <p class="unggulan">Proyek online: <strong>${p.nama}</strong>, ${p.teks.toLowerCase()}. <a href="${p.demo}" target="_blank" rel="noopener">Lihat</a> · <a href="${p.kode}" target="_blank" rel="noopener">Kode</a></p>
    </div>
  </div>

  <h3 class="sub muncul-scroll">Papan skill</h3>
  <p class="muncul-scroll">Pilih modul untuk menyalakan jalurnya.</p>
  <div class="papan muncul-scroll">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${['M50 50H32V17H18', 'M50 50H68V17H82', 'M50 50H32V83H18', 'M50 50H68V83H82'].map((d) => `<path class="jalur" d="${d}"/>`).join('')}
    </svg>
    <span class="chip-inti">RDKS</span>
    ${DATA.skill.map((s, i) => `<button type="button" class="modul m${i}" data-i="${i}" aria-pressed="false">${s.nama}</button>`).join('')}
  </div>
  <ul class="isi-modul" id="isiModul" aria-live="polite"></ul>

  <div class="marquee" aria-label="Tools: ${DATA.tools.join(', ')}">
    <div aria-hidden="true">${[...DATA.tools, ...DATA.tools].map((x) => `<span>${x}</span>`).join('')}</div>
  </div>

  <h3 class="sub muncul-scroll">Perjalanan</h3>
  <p class="muncul-scroll">Geser playhead atau pilih klipnya, seperti di editor video.</p>
  <div class="editor muncul-scroll">
    <div class="monitor"><div class="layar"><span class="buram"></span><img id="mFoto" alt=""></div>
      <div class="info-klip" aria-live="polite"><small id="mWaktu"></small><h4 id="mJudul"></h4><p id="mSub"></p><ul id="mPoin"></ul></div></div>
    <div class="kendali"><button type="button" id="putar">Putar</button><span id="posisi"></span></div>
    <div class="lintasan">
      <div class="penggaris" aria-hidden="true"></div>
      <div class="trek" id="trek"></div>
      <span class="kepala" id="kepala" aria-hidden="true"></span>
      <input type="range" id="geser" step="0.01" aria-label="Posisi waktu di timeline">
    </div>
  </div>`;

  // Viewfinder
  let detik = 0;
  if (!diam) setInterval(() => { detik++; $('#tc').textContent = [detik / 3600, detik / 60 % 60, detik % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':'); }, 1000);
  $('#jepret').addEventListener('click', () => { const k = $('#kilat'); k.classList.remove('nyala'); void k.offsetWidth; k.classList.add('nyala'); });

  // Angka naik
  const hitung = new IntersectionObserver((d) => d.forEach((x) => {
    if (!x.isIntersecting) return;
    hitung.unobserve(x.target);
    const el = x.target, ke = +el.dataset.ke, awal = performance.now();
    if (diam) return;
    const langkah = (w) => { const f = Math.min(1, (w - awal) / 900); el.textContent = Math.round(ke * f); if (f < 1) requestAnimationFrame(langkah); };
    requestAnimationFrame(langkah);
  }), { threshold: 1 });
  document.querySelectorAll('.angka b').forEach((b) => hitung.observe(b));

  // Papan skill
  const modul = [...document.querySelectorAll('.modul')], jalur = [...document.querySelectorAll('.jalur')];
  function nyala(i) {
    modul.forEach((m, n) => m.setAttribute('aria-pressed', n === i));
    jalur.forEach((j, n) => j.classList.toggle('nyala', n === i));
    $('#isiModul').innerHTML = DATA.skill[i].isi.map(([n, l]) => `<li><span>${n}</span><em>${l}</em></li>`).join('');
  }
  modul.forEach((m) => m.addEventListener('click', () => nyala(+m.dataset.i)));
  nyala(0);

  // Timeline
  const data = DATA.perjalanan, geser = $('#geser');
  const awal = Math.floor(Math.min(...data.map((d) => d.mulai))), akhir = Math.ceil(Math.max(...data.map((d) => d.selesai)));
  const persen = (v) => (v - awal) / (akhir - awal) * 100;
  geser.min = awal; geser.max = akhir;
  document.querySelector('.penggaris').innerHTML = Array.from({ length: akhir - awal }, (_, i) => `<span>${awal + i}</span>`).join('');
  $('#trek').innerHTML = data.map((d, i) => `<div class="baris-trek"><button type="button" class="klip k${i}" data-i="${i}" style="left:${persen(d.mulai)}%;width:${persen(d.selesai) - persen(d.mulai)}%">${d.klip}</button></div>`).join('');
  const klip = [...document.querySelectorAll('.klip')];
  let aktif = -1;
  function tampil(i) {
    if (i === aktif) return;
    aktif = i;
    const d = data[i];
    klip.forEach((k, n) => k.classList.toggle('aktif', n === i));
    $('#mFoto').src = d.foto; $('#mFoto').alt = d.judul;
    document.querySelector('.buram').style.backgroundImage = `url(${d.foto})`;
    $('#mWaktu').textContent = d.waktu; $('#mJudul').textContent = d.judul; $('#mSub').textContent = d.sub;
    $('#mPoin').innerHTML = d.poin.map((x) => `<li>${x}</li>`).join('');
  }
  function ke(v) {
    geser.value = v;
    $('#kepala').style.left = persen(v) + '%';
    $('#posisi').textContent = Math.floor(Math.min(v, akhir - 0.01));
    // klip yang mulai paling akhir menang bila bertumpuk (PKL di dalam masa SMK)
    let i = -1;
    data.forEach((d, n) => { if (v >= d.mulai && v <= d.selesai) i = n; });
    if (i >= 0) tampil(i);
  }
  let jalan = 0, lalu = 0;
  function henti() { cancelAnimationFrame(jalan); jalan = 0; $('#putar').textContent = 'Putar'; }
  function main(w) {
    const v = +geser.value + (lalu ? (w - lalu) / 2200 : 0); lalu = w;
    ke(Math.min(v, akhir));
    if (v < akhir) jalan = requestAnimationFrame(main); else henti();
  }
  $('#putar').addEventListener('click', () => {
    if (jalan) return henti();
    if (+geser.value >= akhir - 0.05) ke(data[0].mulai);
    lalu = 0; $('#putar').textContent = 'Jeda'; jalan = requestAnimationFrame(main);
  });
  geser.addEventListener('input', () => { henti(); ke(+geser.value); });
  klip.forEach((k) => k.addEventListener('click', () => { henti(); const d = data[+k.dataset.i]; ke((d.mulai + d.selesai) / 2); tampil(+k.dataset.i); }));
  ke((data[0].mulai + data[1].mulai) / 2);
})();
