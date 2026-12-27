# Panduan edit
Cukup ubah dua berkas ini.

## js/data.js
Nama, judul hero, tagline, tautan sosial (kosongkan `''` untuk menyembunyikan), dan isi Tentang.
Jaga tanda kutip dan koma.

## js/config.js
- `fotoHero`: taruh foto baru di `assets/img/`, lalu ganti namanya di sini.
- `fileCV`: taruh PDF di `assets/cv/`, lalu isi, misalnya `'assets/cv/CV-Rizky.pdf'`.

## Membuat cutout yang bagus
- PNG atau WebP transparan, tinggi 1700-2500 px, ukuran di bawah 500 KB.
- Pose menghadap depan, kepala/bahu/siku tidak terpotong.
- Cahaya merata dan latar kontras. Hapus latar (Canva atau remove.bg), cek tepi rambut di atas warna gelap.

## Tentang, meja kerja, dan perjalanan (js/data.js)
- `tentang`: cerita, angka statistik, `foto`. Apit kata dengan `**` supaya berwarna.
- `peran`: tulisan yang berganti di bawah nama.
- `skill`: empat buku di Meja kerja (foto sampul diatur di FOTO pada js/tentang.js) (jumlahnya tetap 4). Level ditulis dengan kata.
- `tools`: tulisan berjalan.
- `pendidikan` dan `pengalaman`: dua kolom, urut dari yang terbaru. `foto` boleh dikosongkan.

## Stiker meja kerja dan detail proyek
- `skill`: isi `stiker` dengan `kamera`, `tablet`, `laptop`, atau `papan`. Gambarnya ada di `js/tentang.js`.
- Detail proyek: `peran`, `tujuan`, dan `latih` di `js/data.js`. Kalau `tujuan` atau `latih` dikosongkan, bagiannya tidak tampil.
- Ikon tab: `assets/img/ikon-wajah.png`.

## Proyek
Edit `proyek` di js/data.js. Gambar: assets/img/proyek/<id>.webp (nama sama dengan id). Tambah proyek = salin satu blok, ganti id. Peran tim bisa diisi lewat `peran`.

## Galeri, sertifikat, organisasi (js/data.js)
- `galeri`: satu baris per foto (`album`, `foto`, `w`, `h`, `teks`). Album baru otomatis jadi tombol filter.
- Simpan foto di `assets/img/galeri/` (WebP/JPG, sisi terpanjang sekitar 1400 px).
- `sertifikat`: gambar di `assets/img/sertifikat/`. Tutup dulu nomor pribadi (NIS/NISN/NIK, tanggal lahir).
- Formulir kontak membuka WhatsApp; tidak ada pesan yang disimpan di server.

## Logo dan bahasa
- Logo: taruh di `assets/img/logo/nama.webp`, lalu isi `logo: 'nama'` di `js/data.js`.
- Bahasa Inggris: setiap tulisan baru atau yang diubah, tambahkan atau sesuaikan barisnya di `js/bahasa.js` (kunci = tulisan Indonesia persis).
