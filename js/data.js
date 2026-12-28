// Semua teks website ada di sini. Yang bertanda CONTOH silakan diganti.
const DATA = {
  nama: 'Rizky Dwi Karunia Sejati',
  inisial: 'RDKS',
  judulHero: ['Welcome to my', 'Portfolio'],
  tagline: 'Memotret, mendesain, dan membangun web, sambil terus belajar IoT.',
  sosial: { // kosongkan ('') untuk menyembunyikan
    instagram: 'https://instagram.com/iky.ikyy_',
    github: 'https://github.com/rizkysejati',
    linkedin: 'https://www.linkedin.com/in/rizky-dwi-karunia-sejati-67a888393/',
    tiktok: 'https://www.tiktok.com/@iky.ikyy_',
    email: 'mailto:rizkydwisejati21@gmail.com',
    whatsapp: 'https://wa.me/6281242393442'
  },
  menu: [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'proyek', label: 'Karya' },
    { id: 'kontak', label: 'Kontak' }
  ],
  // **kata** = diberi warna stabilo
  tentang: {
    judul: 'Tentang **saya**',
    foto: 'assets/img/profil.webp',
    cerita: [
      'Saya mahasiswa **Rekayasa Sistem Komputer** di FMIPA Universitas Tanjungpura, tinggal di Pontianak. Saat ini sedang belajar menjadi **web developer**, dari HTML, CSS, dan JavaScript sampai proyek kecil yang terhubung dengan perangkat keras.',
      'Di luar kuliah saya **memotret**. Latar belakang DKV dan pengalaman di televisi berita membuat saya terbiasa melihat detail, bekerja cepat, dan bercerita lewat gambar.'
    ],
    statistik: [[5, 'bulan PKL di Kompas TV'], [6, 'website sudah online'], [4, 'bidang yang digeluti']]
  },
  // Berganti-ganti di bawah namamu (hero)
  peran: ['Fotografer', 'Videografer', 'Belajar web', 'Belajar IoT'],
  // Meja kerja. "stiker": kamera, tablet, laptop, atau papan (gambarnya ada di js/tentang.js).
  // Level memakai kata, bukan persen. Sesuaikan dengan kemampuanmu.
  skill: [
    { nama: 'Foto & video', stiker: 'kamera', alat: 'Kamera',
      isi: [['Fotografi', 'Terbiasa'], ['Videografi', 'Terbiasa'], ['Kamera siaran langsung', 'Pengalaman PKL'], ['Editing berita', 'Pengalaman PKL']] },
    { nama: 'Desain', stiker: 'tablet', alat: 'Pen tablet',
      isi: [['Desain grafis', 'Latar DKV'], ['Tipografi dan ilustrasi', 'Latar DKV']] },
    { nama: 'Web', stiker: 'laptop', alat: 'Laptop',
      isi: [['HTML, CSS, JavaScript', 'Sedang belajar'], ['Git dan GitHub', 'Sedang belajar']] },
    { nama: 'IoT & kode', stiker: 'papan', alat: 'Arduino',
      isi: [['Arduino / IoT', 'Lumayan'], ['Python', 'Dasar']] }
  ],
  tools: ['Photoshop', 'CorelDraw', 'Canva', 'Premiere Pro', 'CapCut', 'VS Code', 'Arduino IDE', 'GitHub'],
  // Dua kolom di bagian Tentang. "foto" boleh dikosongkan.
  pendidikan: [
    { waktu: '2025 - sekarang', judul: 'Universitas Tanjungpura', logo: 'untan', sub: 'Rekayasa Sistem Komputer, FMIPA', ket: 'Belajar pemrograman dan sistem tertanam, serta web development secara mandiri.', foto: 'assets/img/kampus.webp' },
    { waktu: '2022 - 2025', judul: 'SMK Negeri 1 Sintang', logo: 'smk', sub: 'Desain Komunikasi Visual', ket: 'Desain grafis, tipografi, ilustrasi, fotografi, videografi, dan editing.', foto: 'assets/img/smk.webp' }
  ],
  pengalaman: [
    { waktu: '2 Juli - 15 November 2024', judul: 'Kompas TV Pontianak', logo: 'kompas', sub: 'Praktik Kerja Lapangan', ket: 'Operator kamera siaran langsung debat Pilkada Wali Kota Pontianak, liputan lapangan, dan penyuntingan berita.', foto: 'assets/img/pkl.webp' },
    { waktu: 'Sekarang', judul: 'Himpunan Mahasiswa Rekayasa Sistem Komputer', logo: 'himaster', sub: 'Staf Kaderisasi', ket: 'Membantu merancang pembinaan anggota baru dan mendampingi mahasiswa baru.' },
    { waktu: '2026', judul: 'PKKMB SAMUDRA FMIPA Untan', logo: 'pkkmb', sub: 'Staf Perlengkapan', ket: 'Menyiapkan, mendata, dan mendistribusikan perlengkapan.' },
    { waktu: '2026', judul: 'BIOS', logo: 'himaster', sub: 'Panitia Bidang Acara', ket: 'Menyusun rundown dan menjalankan rangkaian orientasi.' },
    { waktu: '2026', judul: 'SCREEN 16 Untan', logo: 'screen16', sub: 'Staf HPDD', ket: 'Membantu tugas bidang HPDD selama kegiatan.' },
    { waktu: '2025', judul: 'SCREEN 15 Untan', logo: 'screen15', sub: 'Staf Magang Acara', ket: 'Membantu persiapan dan kelancaran acara.' },
    { waktu: '2023 - 2024', judul: 'OSIS SMKN 1 Sintang', logo: 'osis', sub: 'Wakil Ketua', ket: 'Mengoordinasikan kegiatan 17 Agustus, MPLS, dan panitia sekolah.' },
    { waktu: '2022 - 2025', judul: 'Tim Dokumentasi SMKN 1 Sintang', logo: 'dkv', sub: 'Anggota', ket: 'Memotret, merekam, dan menyunting acara resmi sekolah.' }
  ],
  // Proyek. Kosongkan demo/kode/unduh ('') untuk menyembunyikan tombolnya.
  proyek: [
    { id: 'osis', nama: 'Website OSIS SMKN 1 Sintang', kategori: 'Web', ringkas: 'Website organisasi siswa: pengurus, program kerja, agenda, dan berita.',
      hasil: 'Website-nya sudah online dan informasi OSIS terkumpul di satu alamat.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Informasi OSIS seperti pengurus, agenda, dan dokumentasi kegiatan biasanya tercecer di media sosial. Website ini mengumpulkannya di satu alamat dan memberi siswa tempat mengirim aspirasi.',
      latih: ['Menyusun banyak halaman dengan data yang dikelola di satu tempat', 'Membuat hitung mundur event, pembesar foto, dan mode gelap', 'Mengatur tampilan agar nyaman di HP dan laptop'],
      detail: 'Website untuk OSIS SMK Negeri 1 Sintang, kabinet Cakrawala Akselerasi 2026/2027. Berisi profil, pengurus, program kerja, agenda, galeri, ekskul, dan berita, dengan hitung mundur event terdekat.',
      fitur: ['Struktur pengurus dan program kerja', 'Agenda dan hitung mundur event terdekat', 'Riwayat kegiatan, galeri, dan video', 'Formulir aspirasi siswa', 'Mode gelap dan terang'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://osis-smkn1sintang.vercel.app/', kode: 'https://github.com/rizkysejati/osis-smkn1sintang' },
    { id: 'kopiah', nama: 'KOPIAH', kategori: 'Web', ringkas: 'Landing page startup kopi mahasiswa di Pontianak.',
      hasil: 'Website-nya sudah online. Pembeli bisa memilih menu lalu mengirim pesanan lewat WhatsApp.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'KOPIAH membuka pre-order kopi untuk mahasiswa. Website ini dibuat supaya pembeli bisa melihat menu dan harga, memilih pesanan, lalu mengirimnya ke admin tanpa mengetik pesanan dari nol.',
      latih: ['Membuat keranjang yang menghitung total pesanan', 'Mengambil lokasi GPS untuk memudahkan pengantaran', 'Menyambungkan pesanan ke WhatsApp dengan pilihan COD atau QRIS'],
      detail: 'Landing page KOPIAH (Kopi Pilihan Anak Kuliah). Pengunjung bisa melihat promo Instagram, menu, ulasan, dan melakukan pre-order.',
      fitur: ['Menu kopi dan non-kopi dengan keranjang pre-order', 'Data pengiriman dengan deteksi lokasi', 'Pembayaran COD atau QRIS lewat WhatsApp', 'Postingan promo dan ulasan mahasiswa', 'Mode gelap'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://kopiahptk.vercel.app/', kode: 'https://github.com/rizkysejati/website-kopiah' },
    { id: 'nexframe', nama: 'NEXFRAME Inventaris', kategori: 'Sistem', ringkas: 'Inventaris alat produksi visual: pinjam, sewa, dan label QR.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Alat produksi visual sering berpindah tangan. Tanpa catatan, susah tahu barang mana yang tersedia, dipinjam, disewa, atau perlu dirawat.',
      latih: ['Merancang alur pinjam dan sewa dengan status barang', 'Membuat label QR dan memindainya', 'Menyusun paket alat dan cek bulanan'],
      hasil: 'Aplikasinya sudah online, dengan status setiap barang terpantau di satu tempat.',
      detail: 'Aplikasi inventaris peralatan NEXFRAME Visual. Status setiap barang terpantau, dari tersedia, dipinjam, disewa, sampai perlu perawatan.',
      fitur: ['Peminjaman dan sewa', 'Scan dan label QR', 'Paket alat dan cek bulanan'], teknologi: ['Web app', 'QR code', 'Vercel'],
      demo: 'https://nexframe-inventaris.vercel.app/', kode: '' },
    { id: 'presensi', nama: 'Presensi Sekolah', kategori: 'Sistem', ringkas: 'Presensi siswa dengan QR code, rekap, dan dashboard.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Presensi manual memakan waktu dan rekapnya harus dihitung ulang. Sistem ini dibuat supaya kehadiran cukup dicatat lewat pindai QR.',
      latih: ['Membuat server dan basis data dengan Node.js dan SQLite', 'Mengatur login berdasarkan peran pengguna', 'Mengekspor rekap kehadiran ke Excel'],
      hasil: 'Scan QR, presensi manual, dashboard per kelas, dan ekspor Excel sudah tersedia. Kodenya bisa dilihat di GitHub.',
      detail: 'Sistem presensi siswa berbasis web dengan QR code sebagai metode utama. Admin memantau kehadiran per kelas lewat dashboard.',
      fitur: ['Scan QR dan presensi manual', 'Rekap dan ekspor Excel', 'Login dengan peran pengguna'], teknologi: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
      demo: '', kode: 'https://github.com/rizkysejati/presensi-sekolah' },
    { id: 'kalkulator', nama: 'Kalkulator Nilai UAS', kategori: 'Web', ringkas: 'Hitung nilai UAS minimal untuk mencapai target, lalu prediksi IPS.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Menjelang UAS, mahasiswa sering bingung nilai berapa yang harus dikejar. Alat ini menghitungnya dari bobot dan nilai yang sudah ada.',
      latih: ['Menghitung nilai minimal dari bobot yang berbeda-beda', 'Membuat prediksi IPS dari semua mata kuliah', 'Menambahkan sinkronisasi opsional dengan Supabase'],
      hasil: 'Alatnya sudah online dan bisa dipakai tanpa harus membuat akun.',
      detail: 'Alat untuk mahasiswa: isi bobot dan nilai, pilih target huruf, lalu lihat nilai UAS minimal yang dibutuhkan. Akun dan sinkronisasi cloud bersifat opsional.',
      fitur: ['Template bobot nilai', 'Prediksi IPS semua mata kuliah', 'Sinkronisasi opsional'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
      demo: 'https://kalkulator-nilai-uas.vercel.app/', kode: 'https://github.com/rizkysejati/kalkulator-nilai-uas' },
    { id: 'memory', nama: 'Memory Card', kategori: 'Game', ringkas: 'Game tebak pasangan kartu dengan gambar pilihanmu sendiri.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Game kartu biasanya memakai gambar yang itu-itu saja. Di sini pemain bisa memakai gambarnya sendiri.',
      latih: ['Mengatur logika permainan untuk beberapa mode, termasuk lawan komputer', 'Membuat efek suara dengan Web Audio', 'Menampilkan peringkat online'],
      hasil: 'Gamenya sudah online dan bisa dimainkan sendirian, berdua, lawan waktu, atau lawan komputer.',
      detail: 'Unggah gambar sendiri, pilih level, lalu cari semua pasangannya sendirian, berdua, lawan waktu, atau lawan komputer.',
      fitur: ['4 level dan 4 tema warna', 'Peringkat online', 'Efek suara Web Audio'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://memory-card-rizky.vercel.app/', kode: 'https://github.com/rizkysejati/memory-card' },
    { id: 'timekeeper', nama: 'Timekeeper', kategori: 'Desktop', ringkas: 'Aplikasi timer countdown untuk debat, acara, dan panggung.',
      peran: 'Dikerjakan sendiri, dari desain, kode, sampai deploy.',
      tujuan: 'Di debat atau acara panggung, operator perlu mengatur waktu tanpa penonton melihat tombol-tombolnya.',
      latih: ['Membuat aplikasi desktop dengan Electron', 'Memisahkan jendela kontrol dan layar penonton', 'Mengirim tampilan ke monitor kedua'],
      hasil: 'Aplikasinya bisa diunduh dari halaman rilis di GitHub.',
      detail: 'Operator mengatur timer di jendela kontrol, sementara penonton hanya melihat tampilan bersih lewat HDMI, proyektor, atau OBS.',
      fitur: ['Dua timer sekaligus', 'Output layar penuh di monitor pilihan', 'Peringatan warna'], teknologi: ['Electron', 'HTML', 'CSS', 'JavaScript'],
      demo: '', unduh: 'https://github.com/rizkysejati/timekeeper/releases/latest', kode: 'https://github.com/rizkysejati/timekeeper' }
  ],
  // Galeri. Tambah foto = salin satu baris (w dan h = ukuran gambar).
  galeri: [
    {"album": "PKL Kompas TV", "foto": "assets/img/galeri/pkl-01.webp", "w": 1400, "h": 933, "teks": "Di balik kamera saat produksi acara"},
    {"album": "PKL Kompas TV", "foto": "assets/img/galeri/pkl-12.webp", "w": 1400, "h": 933, "teks": "Merekam dengan kamera di tripod"},
    {"album": "PKL Kompas TV", "foto": "assets/img/galeri/pkl-13.webp", "w": 1400, "h": 933, "teks": "Kru kamera di ruang acara"},
    {"album": "PKL Kompas TV", "foto": "assets/img/galeri/pkl-14.webp", "w": 1400, "h": 933, "teks": "Bersama tim pada acara luar ruang"},
    {"album": "PKL Kompas TV", "foto": "assets/img/galeri/pkl-15.webp", "w": 1400, "h": 788, "teks": "Penyerahan sertifikat di Kompas TV Pontianak"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-01.webp", "w": 1400, "h": 786, "teks": "Jejak lampu kendaraan di Sintang (long exposure)"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-02.webp", "w": 1400, "h": 787, "teks": "Lalu lintas malam di bundaran Sintang"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-03.webp", "w": 1400, "h": 934, "teks": "Garis cahaya malam kota Sintang"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-04.webp", "w": 1050, "h": 1400, "teks": "Senja di stadion"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-05.webp", "w": 1050, "h": 1400, "teks": "Lensa di tepi lapangan"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-06.webp", "w": 1400, "h": 1400, "teks": "Menatap sungai"},
    {"album": "Fotografi", "foto": "assets/img/galeri/foto-07.webp", "w": 933, "h": 1400, "teks": "Potret lewat kaca spion"},
    {"album": "Desain", "foto": "assets/img/galeri/desain-01.webp", "w": 1400, "h": 1400, "teks": "Jersey angkatan Rekayasa Sistem Komputer 2025"},
    {"album": "Desain", "foto": "assets/img/galeri/desain-02.webp", "w": 1400, "h": 990, "teks": "Makna desain jersey angkatan 2025"},
    {"album": "Desain", "foto": "assets/img/galeri/desain-03.webp", "w": 1400, "h": 854, "teks": "Celana jersey angkatan"},
    {"album": "Acara sekolah", "foto": "assets/img/galeri/acara-01.webp", "w": 1400, "h": 933, "teks": "SMEKSA Job Fair 2023, SMKN 1 Sintang"},
    {"album": "Acara sekolah", "foto": "assets/img/galeri/acara-03.webp", "w": 1400, "h": 933, "teks": "Wawancara media saat peluncuran"},
    {"album": "Acara sekolah", "foto": "assets/img/galeri/acara-07.webp", "w": 1400, "h": 933, "teks": "Warna-warni busana adat di lokakarya"},
    {"album": "Acara sekolah", "foto": "assets/img/galeri/acara-10.webp", "w": 1400, "h": 933, "teks": "Keceriaan peserta kegiatan Rohis"},
    {"album": "Acara sekolah", "foto": "assets/img/galeri/acara-13.webp", "w": 1400, "h": 788, "teks": "Sesi debat di aula"}
  ],
  sertifikat: [
    {"foto": "assets/img/sertifikat/pkl.webp", "w": 1500, "h": 1061, "judul": "Sertifikat PKL Kompas TV Pontianak", "oleh": "PT Media Khatulistiwa Televisi · 15 November 2024", "teks": "Melaksanakan PKL pada 2 Juli sampai 15 November 2024."},
    {"foto": "assets/img/sertifikat/fotografer.webp", "w": 1099, "h": 1500, "judul": "Sertifikat Kompetensi Fotografer Junior", "oleh": "SMKN 1 Sintang & CV Trimediatama · 10 Maret 2025", "teks": "Uji Kompetensi Keahlian DKV dengan predikat Kompeten. Berlaku 3 tahun."},
    {"foto": "assets/img/sertifikat/green.webp", "w": 1099, "h": 1500, "judul": "Green Ambassador", "oleh": "Kementerian Lingkungan Hidup dan Kehutanan · 16 November 2023", "teks": "Ditetapkan sebagai Green Ambassador mewakili SMK Negeri 1 Sintang."}
  ]
};
