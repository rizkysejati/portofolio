// Komentar pengunjung, disimpan di Supabase lewat REST (tanpa pustaka tambahan).
(function () {
  const url = CONFIG.supabaseUrl, kunci = CONFIG.supabaseKey, wadah = document.querySelector('#kontak');
  if (!url || !kunci || !wadah) return;
  const alamat = `${url}/rest/v1/porto_komentar`;
  const kepala = { apikey: kunci, 'Content-Type': 'application/json' };
  if (kunci.startsWith('eyJ')) kepala.Authorization = `Bearer ${kunci}`; // kunci anon lama

  wadah.insertAdjacentHTML('beforeend', `<div class="komentar">
    <form class="surat" id="fKomentar" novalidate>
      <h3>Tulis komentar</h3>
      <label>Nama kamu<input name="nama" maxlength="40" autocomplete="nickname"></label>
      <label>Komentar kamu<textarea name="isi" rows="3" maxlength="300"></textarea></label>
      <input class="jebakan" name="situs" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="galat" id="kStatus" role="status"></p>
      <button class="tombol utama" id="kKirim">Kirim komentar</button>
      <p class="catatan">Komentar tampil untuk semua pengunjung.</p>
    </form>
    <div class="daftar-komentar"><h3><span>Komentar</span> <b id="kJumlah" translate="no"></b></h3>
      <p class="kosong" id="kKosong" hidden></p><ul id="kDaftar" tabindex="0"></ul></div>
  </div>`);

  const $k = (s) => wadah.querySelector(s);

  // Tata dua kolom: kiri pesan + media sosial, kanan komentar
  const blok = $k('.komentar'), kanan = document.createElement('div'), kiri = document.createElement('div');
  kiri.className = kanan.className = 'kolom-kontak';
  kanan.append($k('#fKomentar'), $k('.daftar-komentar'));
  const NAMA = { linkedin: 'LinkedIn', instagram: 'Instagram', github: 'GitHub', tiktok: 'TikTok' };
  const akun = (u) => u.replace(/\/+$/, '').split('/').pop().replace(/^@?/, '@');
  const ikon = [...document.querySelectorAll('#kaki .sosial a')];
  const sosmed = document.createElement('div');
  sosmed.className = 'temukan';
  sosmed.innerHTML = '<h3>Temukan saya</h3><ul></ul>';
  Object.entries(NAMA).forEach(([k, nama]) => {
    const u = DATA.sosial[k];
    if (!u) return;
    const a = document.createElement('a'), li = document.createElement('li');
    a.href = u; a.target = '_blank'; a.rel = 'noopener';
    const svg = ikon.find((x) => x.getAttribute('href') === u)?.querySelector('svg');
    const teks = document.createElement('span');
    teks.innerHTML = `<b>${nama}</b><small></small>`;
    teks.querySelector('small').textContent = k === 'linkedin' ? 'Rizky Dwi Karunia Sejati' : akun(u);
    if (svg) a.append(svg.cloneNode(true));
    a.append(teks, Object.assign(document.createElement('i'), { textContent: '↗' }));
    li.append(a); sosmed.lastElementChild.append(li);
  });
  kiri.append(...[$k('#surat'), $k('.surel'), sosmed].filter(Boolean));
  blok.append(kiri, kanan);
  const form = $k('#fKomentar'), daftar = $k('#kDaftar'), status = $k('#kStatus'), kosong = $k('#kKosong'), tombol = $k('#kKirim');
  const en = () => document.documentElement.lang === 'en';
  const info = (teks) => { kosong.textContent = teks; kosong.hidden = !teks; };

  // Isi dari pengunjung selalu dipasang sebagai teks biasa, bukan HTML
  function butir(k, u) {
    const li = document.createElement('li'), a = document.createElement('i'), kotak = document.createElement('div');
    const nama = document.createElement('strong'), tgl = document.createElement('time'), isi = document.createElement('p');
    li.setAttribute('translate', 'no'); li.style.setProperty('--u', Math.min(u, 8));
    a.textContent = k.nama.trim().charAt(0).toUpperCase(); a.setAttribute('aria-hidden', 'true'); a.className = `w${k.id % 4}`;
    nama.textContent = k.nama; isi.textContent = k.isi;
    tgl.dateTime = k.dibuat; tgl.textContent = new Date(k.dibuat).toLocaleDateString(en() ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    kotak.append(nama, tgl, isi);
    if (k.balasan) {
      const b = document.createElement('div'), n = document.createElement('strong'), t = document.createElement('em'), p = document.createElement('p');
      b.className = 'balasan'; n.textContent = 'Rizky'; t.textContent = en() ? 'Owner' : 'Pemilik'; p.textContent = k.balasan;
      b.append(n, t, p); kotak.append(b);
    }
    li.append(a, kotak);
    return li;
  }
  async function muat() {
    try {
      const r = await fetch(`${alamat}?select=id,nama,isi,dibuat,balasan&order=dibuat.desc&limit=50`, { headers: { ...kepala, Prefer: 'count=exact' } });
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      daftar.replaceChildren(...data.map(butir));
      $k('#kJumlah').textContent = `(${(r.headers.get('content-range') || '').split('/')[1] || data.length})`;
      info(data.length ? '' : 'Belum ada komentar. Jadi yang pertama!');
    } catch (e) { info('Komentar belum bisa dimuat.'); }
  }
  let sibuk = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sibuk) return;
    const nama = form.nama.value.trim(), isi = form.isi.value.trim();
    if (nama.length < 2) { status.textContent = 'Nama minimal 2 huruf ya.'; return form.nama.focus(); }
    if (isi.length < 2) { status.textContent = 'Komentarnya masih kosong.'; return form.isi.focus(); }
    if (form.situs.value) return; // diisi robot
    let terakhir = 0;
    try { terakhir = +localStorage.getItem('komentarTerakhir') || 0; } catch (x) {}
    if (Date.now() - terakhir < 30000) { status.textContent = 'Tunggu sebentar sebelum kirim lagi.'; return; }
    sibuk = true; tombol.disabled = true; status.textContent = 'Mengirim...';
    try {
      const r = await fetch(alamat, { method: 'POST', headers: { ...kepala, Prefer: 'return=minimal' }, body: JSON.stringify({ nama, isi }) });
      if (!r.ok) throw new Error(r.status);
      try { localStorage.setItem('komentarTerakhir', Date.now()); } catch (x) {}
      form.isi.value = ''; status.textContent = 'Komentar terkirim, makasih!';
      await muat();
    } catch (x) { status.textContent = 'Gagal mengirim. Coba lagi nanti.'; }
    sibuk = false; tombol.disabled = false;
  });
  muat();
})();
