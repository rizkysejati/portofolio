// Mengisi halaman detail dari ?id=... di alamat.
(function () {
  const $ = (s) => document.querySelector(s);
  const daftar = DATA.proyek;
  const i = daftar.findIndex((p) => p.id === new URLSearchParams(location.search).get('id'));
  const p = daftar[i];
  const tautan = (url, teks, utama) => url ? `<a class="tombol${utama ? ' utama' : ''}" href="${url}" target="_blank" rel="noopener">${teks}</a>` : '';
  const atas = '<div class="atas"><a class="tombol" href="../index.html#proyek">← Semua proyek</a></div>';

  if (!p) {
    $('#detail').innerHTML = atas + '<h1>Proyek tidak ditemukan</h1><p>Silakan pilih dari daftar proyek.</p>';
  } else {
    document.title = `${p.nama} | ${DATA.nama}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', p.ringkas);
    const kanon = document.createElement('link');
    kanon.rel = 'canonical';
    kanon.href = `https://rizkysejati.vercel.app/pages/proyek.html?id=${p.id}`;
    document.head.append(kanon);
    const sebelum = daftar[(i - 1 + daftar.length) % daftar.length], sesudah = daftar[(i + 1) % daftar.length];
    $('#detail').innerHTML = `${atas}<span class="label">${p.kategori}</span><h1>${p.nama}</h1><p>${p.detail}</p>
      <figure><img src="../assets/img/proyek/${p.id}.webp" alt="Tampilan ${p.nama}"></figure>
      ${p.tujuan ? `<h2>Kenapa dibuat</h2><p>${p.tujuan}</p>` : ''}
      <h2>Peran saya</h2><p>${p.peran || 'Pembuat (proyek pribadi)'}</p>
      <h2>Fitur</h2><ul class="daftar">${p.fitur.map((f) => `<li>${f}</li>`).join('')}</ul>
      ${p.latih ? `<h2>Yang saya latih di sini</h2><ul class="daftar">${p.latih.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}
      ${p.hasil ? `<h2>Hasilnya</h2><p>${p.hasil}</p>` : ''}
      <h2>Teknologi</h2><ul class="cip">${p.teknologi.map((t) => `<li>${t}</li>`).join('')}</ul>
      <div class="aksi-detail">${tautan(p.demo, 'Buka demo', true)}${tautan(p.unduh, 'Unduh aplikasi', true)}${tautan(p.kode, 'Lihat di GitHub')}</div>
      <nav class="pindah" aria-label="Proyek lain"><a href="?id=${sebelum.id}">← ${sebelum.nama}</a><a href="?id=${sesudah.id}">${sesudah.nama} →</a></nav>`;
  }
  $('#kaki').innerHTML = `<strong>${DATA.nama}</strong><div class="tautan"><a href="../index.html">Beranda</a><a href="../index.html#proyek">Proyek</a><a href="../index.html#kontak">Kontak</a></div><p>© ${new Date().getFullYear()} ${DATA.nama}</p>`;
})();
