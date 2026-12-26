// Galeri (album + lightbox geser), sertifikat, organisasi, dan kontak.
(function () {
  const album = ['Semua', ...new Set(DATA.galeri.map((g) => g.album))];
  const AWAL = 12;
  $('#galeri').innerHTML = `<h2 class="muncul-scroll"><em class="sorot">Galeri</em></h2>
    <p class="muncul-scroll">Dokumentasi, foto, dan desain. Klik untuk memperbesar, geser untuk pindah.</p>
    <div class="filter saring muncul-scroll" role="group" aria-label="Album">${album.map((a, i) => `<button type="button" aria-pressed="${!i}">${a}</button>`).join('')}</div>
    <ul class="dinding" id="dinding"></ul>
    <button type="button" class="tombol utama" id="lagi">Tampilkan semua</button>`;

  let pilih = 'Semua', semua = false, tampil = [];
  function isi() {
    const cocok = DATA.galeri.filter((g) => pilih === 'Semua' || g.album === pilih);
    // Tampilan "Semua": selang-seling antar album supaya tidak satu jenis terus di awal
    if (pilih === 'Semua') {
      const urut = new Map();
      cocok.forEach((g) => urut.set(g, DATA.galeri.filter((x) => x.album === g.album).indexOf(g)));
      cocok.sort((a, b) => urut.get(a) - urut.get(b));
    }
    tampil = cocok;
    $('#dinding').innerHTML = (semua ? cocok : cocok.slice(0, AWAL)).map((g, i) => `<li><button type="button" data-i="${i}">
      <img src="${g.foto}" width="${g.w}" height="${g.h}" alt="${g.teks}" loading="lazy"><span>${g.teks}</span></button></li>`).join('');
    $('#lagi').hidden = semua || cocok.length <= AWAL;
    $('#lagi').textContent = `Tampilkan semua (${cocok.length})`;
  }
  document.querySelectorAll('.saring button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.saring button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    pilih = b.textContent; semua = false; isi();
  }));
  $('#lagi').addEventListener('click', () => { semua = true; isi(); });
  isi();

  // Sertifikat
  const s = document.createElement('section');
  s.className = 'bagian'; s.id = 'sertifikat';
  s.innerHTML = `<h2 class="muncul-scroll">Sertifikat <em class="sorot">saya</em></h2>
    <ul class="piagam">${DATA.sertifikat.map((c, i) => `<li class="muncul-scroll"><button type="button" data-i="${i}">
      <span class="pigura"><img src="${c.foto}" width="${c.w}" height="${c.h}" alt="${c.judul}" loading="lazy"></span>
      <strong>${c.judul}</strong><small>${c.oleh}</small><span>${c.teks}</span></button></li>`).join('')}</ul>
    <h3 class="sub muncul-scroll">Organisasi & <em class="sorot">kepanitiaan</em></h3>
    <ul class="org">${DATA.organisasi.map(([j, t, w]) => `<li class="muncul-scroll"><small>${w}</small><strong>${j}</strong><span>${t}</span></li>`).join('')}</ul>`;
  $('#kontak').before(s);

  // Lightbox
  const L = document.createElement('dialog');
  L.className = 'kaca'; L.setAttribute('aria-label', 'Pratinjau gambar');
  L.innerHTML = `<button type="button" class="tutup" aria-label="Tutup">✕</button><button type="button" class="kiri" aria-label="Sebelumnya">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure><button type="button" class="kanan" aria-label="Berikutnya">›</button>`;
  document.body.append(L);
  let daftar = [], no = 0, x0 = null;
  function buka(i) {
    no = (i + daftar.length) % daftar.length;
    const d = daftar[no], g = L.querySelector('img');
    g.src = d.foto; g.alt = d.judul || d.teks;
    L.querySelector('figcaption').textContent = `${d.judul || d.teks}  ·  ${no + 1}/${daftar.length}`;
    if (!L.open) L.showModal();
  }
  $('#dinding').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { daftar = tampil; buka(+b.dataset.i); } });
  s.querySelector('.piagam').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { daftar = DATA.sertifikat; buka(+b.dataset.i); } });
  L.querySelector('.tutup').onclick = () => L.close();
  L.querySelector('.kiri').onclick = () => buka(no - 1);
  L.querySelector('.kanan').onclick = () => buka(no + 1);
  L.addEventListener('click', (e) => { if (e.target === L) L.close(); });
  L.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') buka(no - 1); if (e.key === 'ArrowRight') buka(no + 1); });
  L.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  L.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) buka(no + (e.clientX < x0 ? 1 : -1)); x0 = null; });

  // Kontak: pesan dikirim lewat WhatsApp (tanpa server)
  const surel = DATA.sosial.email.replace('mailto:', '');
  $('#kontak').innerHTML = `<h2 class="muncul-scroll">Mari <em class="sorot">ngobrol</em></h2>
    <p class="muncul-scroll">Ada acara yang perlu didokumentasikan, desain, atau mau kolaborasi? Tulis di sini.</p>
    <form class="surat muncul-scroll" id="surat" novalidate>
      <label>Nama<input name="nama" autocomplete="name"></label>
      <label>Pesan<textarea name="pesan" rows="4"></textarea></label>
      <p class="galat" id="galat" role="alert"></p>
      <button class="tombol utama">Kirim lewat WhatsApp</button>
    </form>
    <div class="surel muncul-scroll"><span>${surel}</span><button type="button" id="salin">Salin email</button></div>
    ${sosialHTML()}`;
  $('#surat').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = e.target.nama.value.trim(), pesan = e.target.pesan.value.trim();
    $('#galat').textContent = !nama ? 'Isi namamu dulu ya.' : !pesan ? 'Pesannya masih kosong.' : '';
    if (!nama) return e.target.nama.focus();
    if (!pesan) return e.target.pesan.focus();
    window.open(`${DATA.sosial.whatsapp}?text=${encodeURIComponent(`Halo Rizky, saya ${nama}.\n${pesan}`)}`, '_blank', 'noopener');
  });
  $('#salin').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(surel); $('#salin').textContent = 'Tersalin ✓'; }
    catch (e) { popup('Belum bisa menyalin', `Salin manual: ${surel}`); }
  });
})();
