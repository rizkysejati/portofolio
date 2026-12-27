# Panduan SEO dan pratinjau link (v15)

## A. Deploy
1. Ekstrak `portofolio-v15.zip` ke folder proyek, pilih "Timpa/Replace".
2. Jalankan:
       git add -A
       git commit -m "v15: pratinjau link, halaman 404, SEO"
       git tag v15
       git push origin main --tags
3. Tunggu status di Vercel "Ready".

## B. Cek hasil deploy (buka di browser)
- https://rizkysejati.vercel.app/sitemap.xml  -> daftar alamat
- https://rizkysejati.vercel.app/robots.txt   -> teks pendek
- https://rizkysejati.vercel.app/assets/img/og.jpg -> gambar pratinjau
- https://rizkysejati.vercel.app/asal-ketik   -> halaman 404

## C. Cek pratinjau saat dibagikan
1. Kirim link ke chat WhatsApp diri sendiri, tunggu kotak pratinjau muncul, baru kirim.
2. Kalau yang muncul tampilan lama, itu cache. Coba kirim `https://rizkysejati.vercel.app/?v=15`.
3. LinkedIn: buka https://www.linkedin.com/post-inspector/ lalu tempel link untuk memperbarui.

## D. Daftar ke Google Search Console
1. Buka https://search.google.com/search-console dan masuk dengan akun Google.
2. Tambah properti, pilih **Awalan URL (URL prefix)**, isi `https://rizkysejati.vercel.app/`.
   (Pilihan "Domain" tidak bisa karena butuh atur DNS, sedangkan vercel.app bukan domainmu.)
3. Pilih metode **Tag HTML**, salin baris `<meta name="google-site-verification" ...>`.
4. Buka `index.html`, cari komentar `VERIFIKASI GOOGLE`, tempel di baris bawahnya.
5. git add -A, git commit -m "verifikasi google", git push. Tunggu "Ready".
6. Kembali ke Search Console, klik **Verifikasi**. Tag jangan dihapus setelahnya.
7. Menu **Peta situs (Sitemaps)**: isi `sitemap.xml`, klik Kirim.
8. Menu **Inspeksi URL**: tempel `https://rizkysejati.vercel.app/`, klik **Minta pengindeksan**.

## E. Supaya lebih mudah ketemu
- Pasang link portofolio di bio Instagram, profil GitHub, dan bagian kontak LinkedIn.
- Pakai nama lengkap yang sama di semua akun.
- Indeks bisa butuh beberapa hari sampai beberapa minggu, dan peringkat tidak bisa dijamin.
- Cek dengan mengetik `site:rizkysejati.vercel.app` di Google.

## F. Kalau nanti ganti domain
Ganti `rizkysejati.vercel.app` di: index.html, pages/proyek.html, js/detail.js, sitemap.xml, robots.txt,
lalu daftarkan alamat baru di Search Console. Gambar og.jpg juga memuat alamat lama.

## Proyek baru
Setiap menambah proyek di js/data.js, tambahkan satu baris `<url>` di sitemap.xml.
