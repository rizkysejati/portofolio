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

## Tentang, skill, dan perjalanan (js/data.js)
- `tentang`: cerita, angka statistik, proyek unggulan, dan `foto`.
- `skill`: empat modul papan sirkuit (jumlahnya tetap 4). Level ditulis dengan kata.
- `tools`: tulisan berjalan.
- `perjalanan`: klip timeline. `mulai`/`selesai` memakai tahun desimal (2024.5 = pertengahan 2024).

## Proyek
Edit `proyek` di js/data.js. Gambar: assets/img/proyek/<id>.webp (nama sama dengan id). Tambah proyek = salin satu blok, ganti id. Peran tim bisa diisi lewat `peran`.
