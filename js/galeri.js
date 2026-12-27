// Galeri (album + lightbox geser), sertifikat, organisasi, dan kontak.
(function () {
  const album = ['Semua', ...new Set(DATA.galeri.map((g) => g.album))];
  $('#panelGaleri').innerHTML = `<div class="filter saring" role="group" aria-label="Album">${album.map((a, i) => `<button type="button" data-k="${a}" aria-pressed="${!i}">${a}</button>`).join('')}</div>
    <ul class="dinding rel" id="dinding"></ul>
    <button type="button" class="tombol utama" id="lagi"></button>`;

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
    $('#dinding').innerHTML = cocok.map((g, i) => `<li><button type="button" data-i="${i}">
      <img src="${g.foto.replace('/galeri/', '/galeri/kecil/')}" onerror="this.onerror=null;this.src='${g.foto}'" width="${g.w}" height="${g.h}" alt="${g.teks}" loading="lazy" decoding="async"><span>${g.teks}</span></button></li>`).join('');
    $('#dinding').classList.toggle('rel', !semua);
    $('#dinding').scrollLeft = 0;
    $('#lagi').textContent = semua ? 'Ringkas lagi' : `Lihat semua (${cocok.length})`;
  }
  document.querySelectorAll('.saring button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.saring button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    pilih = b.dataset.k; isi();
  }));
  $('#lagi').addEventListener('click', () => { semua = !semua; isi(); });
  isi();

  // Sertifikat
  $('#panelSertifikat').innerHTML = `<ul class="piagam rel">${DATA.sertifikat.map((c, i) => `<li><button type="button" data-i="${i}">
      <span class="pigura"><img src="${c.foto}" width="${c.w}" height="${c.h}" alt="${c.judul}" loading="lazy"></span>
      <strong>${c.judul}</strong><small>${c.oleh}</small><span>${c.teks}</span></button></li>`).join('')}</ul>`;

  // Tab + tombol geser
  const tab = [['Proyek', 'panelProyek', DATA.proyek.length], ['Sertifikat', 'panelSertifikat', DATA.sertifikat.length], ['Galeri', 'panelGaleri', DATA.galeri.length]];
  $('#tab').innerHTML = tab.map(([n, id, j], i) => `<button type="button" role="tab" aria-selected="${!i}" aria-controls="${id}">${n}<small>${j}</small></button>`).join('');
  const tombolTab = [...document.querySelectorAll('#tab button')];
  tombolTab.forEach((b) => b.addEventListener('click', () => tombolTab.forEach((x) => {
    x.setAttribute('aria-selected', x === b);
    document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b;
  })));
  document.querySelectorAll('.panel').forEach((p) => {
    p.insertAdjacentHTML('beforeend', '<div class="geser"><button type="button" aria-label="Geser ke kiri">‹</button><button type="button" aria-label="Geser ke kanan">›</button></div>');
    p.querySelectorAll('.geser button').forEach((b, i) => b.addEventListener('click', () => {
      const r = p.querySelector('.rel');
      if (!r) return;
      if (p.closest('.ditahan')) scrollBy({ top: (i ? 1 : -1) * r.clientWidth * 0.8, behavior: 'smooth' });
      else r.scrollBy({ left: (i ? 1 : -1) * r.clientWidth * 0.8, behavior: 'smooth' });
    }));
  });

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
  $('.piagam').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { daftar = DATA.sertifikat; buka(+b.dataset.i); } });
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
      <label>Email<input name="email" type="email" autocomplete="email" inputmode="email"></label>
      <label>Pesan<textarea name="pesan" rows="4"></textarea></label>
      <p class="galat" id="galat" role="alert"></p>
      <div class="kirim"><button class="tombol utama" value="wa">Kirim lewat WhatsApp</button><button class="tombol" value="email">Kirim lewat email</button></div>
    </form>
    <div class="surel muncul-scroll"><span>${surel}</span><button type="button" id="salin">Salin email</button></div>
    `;
  $('#surat').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = e.target.nama.value.trim(), pesan = e.target.pesan.value.trim(), email = e.target.email.value.trim();
    const emailBenar = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $('#galat').textContent = !nama ? 'Isi namamu dulu ya.' : !emailBenar ? 'Isi email yang benar ya, contoh: nama@gmail.com' : !pesan ? 'Pesannya masih kosong.' : '';
    if (!nama) return e.target.nama.focus();
    if (!emailBenar) return e.target.email.focus();
    if (!pesan) return e.target.pesan.focus();
    const teks = encodeURIComponent(`Halo Rizky, saya ${nama} (${email}).\n${pesan}`);
    const lewatEmail = e.submitter && e.submitter.value === 'email';
    const a = document.createElement('a');
    a.href = lewatEmail ? `${DATA.sosial.email}?subject=${encodeURIComponent(`Pesan dari ${nama}`)}&body=${teks}` : `${DATA.sosial.whatsapp}?text=${teks}`;
    if (!lewatEmail) { a.target = '_blank'; a.rel = 'noopener'; }
    a.click();
    $('#galat').textContent = lewatEmail ? 'Membuka aplikasi email...' : 'Membuka WhatsApp...';
  });
  $('#salin').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(surel); $('#salin').textContent = 'Tersalin ✓'; }
    catch (e) { popup('Belum bisa menyalin', `Salin manual: ${surel}`); }
  });
})();
