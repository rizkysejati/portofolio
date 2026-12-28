// Admin komentar. Hak akses dijaga RLS di Supabase, bukan oleh halaman ini.
(function () {
  const url = CONFIG.supabaseUrl, kunci = CONFIG.supabaseKey;
  const $ = (s) => document.querySelector(s);
  const form = $('#fMasuk'), panel = $('#panel'), daftar = $('#daftar'), pesan = $('#pesan');
  let token = '';
  try { token = sessionStorage.getItem('adminToken') || ''; } catch (e) {}

  const simpan = (t) => { token = t; try { t ? sessionStorage.setItem('adminToken', t) : sessionStorage.removeItem('adminToken'); } catch (e) {} };
  function keluar(teks) { simpan(''); panel.hidden = true; form.hidden = false; daftar.replaceChildren(); pesan.textContent = teks || ''; }

  async function api(jalur, opsi = {}) {
    const r = await fetch(`${url}/rest/v1/${jalur}`, { ...opsi, headers: { apikey: kunci, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'return=representation' } });
    if (r.status === 401) { keluar('Sesi habis, silakan masuk lagi.'); throw new Error(401); }
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }
  async function ubah(id, data, opsi) {
    try {
      const hasil = await api(`porto_komentar?id=eq.${id}`, opsi || { method: 'PATCH', body: JSON.stringify(data) });
      if (!hasil.length) throw new Error('ditolak');
      await muat();
      pesan.textContent = 'Tersimpan.';
    } catch (e) { if (token) pesan.textContent = 'Gagal menyimpan. Coba lagi.'; }
  }
  const el = (tag, teks, kelas) => Object.assign(document.createElement(tag), { textContent: teks || '', className: kelas || '' });
  const tombol = (teks, aksi) => { const b = el('button', teks, 'tombol'); b.type = 'button'; b.onclick = aksi; return b; };

  function butir(k) {
    const li = el('li', '', k.tampil ? '' : 'tersembunyi');
    const label = el('label', 'Balasan kamu'), area = el('textarea');
    area.rows = 2; area.maxLength = 300; area.value = k.balasan || ''; label.append(area);
    const baris = el('div', '', 'baris');
    baris.append(
      tombol('Simpan balasan', () => { const t = area.value.trim(); ubah(k.id, { balasan: t || null, dibalas: t ? new Date().toISOString() : null }); }),
      tombol(k.tampil ? 'Sembunyikan' : 'Tampilkan', () => ubah(k.id, { tampil: !k.tampil })),
      tombol('Hapus', () => {
        const d = $('#yakin'); d.returnValue = '';
        d.onclose = () => { if (d.returnValue === 'ya') ubah(k.id, null, { method: 'DELETE' }); };
        d.showModal();
      })
    );
    li.append(el('strong', k.nama), el('small', ` · ${new Date(k.dibuat).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}${k.tampil ? '' : ' · disembunyikan'}`), el('p', k.isi), label, baris);
    return li;
  }
  async function muat() {
    const data = await api('porto_komentar?select=*&order=dibuat.desc&limit=200');
    daftar.replaceChildren(...data.map(butir));
    $('#jumlah').textContent = data.length ? `${data.length} komentar` : 'Belum ada komentar.';
  }
  async function buka() {
    try {
      const saya = await api('porto_admin?select=user_id');
      if (!saya.length) return keluar('Akun ini belum didaftarkan sebagai admin. Lihat docs/PANDUAN-ADMIN.md.');
      form.hidden = true; panel.hidden = false; pesan.textContent = '';
      await muat();
    } catch (e) { if (token) keluar('Data belum bisa dimuat. Coba masuk lagi.'); }
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.email.value.trim(), password = form.sandi.value;
    if (!email || !password) { pesan.textContent = 'Email dan kata sandi diisi dulu ya.'; return; }
    $('#bMasuk').disabled = true; pesan.textContent = 'Memeriksa...';
    try {
      const r = await fetch(`${url}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: kunci, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (!r.ok) throw new Error(r.status);
      simpan((await r.json()).access_token); form.sandi.value = '';
      await buka();
    } catch (x) { pesan.textContent = 'Email atau kata sandi salah, atau koneksi bermasalah.'; }
    $('#bMasuk').disabled = false;
  });
  $('#bKeluar').onclick = () => keluar('Kamu sudah keluar.');
  $('#bMuat').onclick = () => muat().catch(() => {});
  if (token) buka();
})();
