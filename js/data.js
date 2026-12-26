// Semua teks website ada di sini. Yang bertanda CONTOH silakan diganti.
const DATA = {
  nama: 'Rizky Dwi Karunia Sejati',
  inisial: 'RDKS',
  judulHero: ['Welcome to my', 'Portfolio'],
  tagline: 'Foto, video, dan desain. Sedang belajar web dan IoT.', // CONTOH
  sosial: { // kosongkan ('') untuk menyembunyikan
    instagram: 'https://instagram.com/iky.ikyy_',
    github: 'https://github.com/rizkysejati',
    linkedin: 'https://www.linkedin.com/in/rizky-dwi-karunia-sejati-67a888393/',
    email: 'mailto:rizkydwisejati21@gmail.com',
    whatsapp: 'https://wa.me/6281242393442'
  },
  menu: [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'proyek', label: 'Proyek' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' }
  ],
  tentang: {
    judul: 'Tentang saya',
    foto: 'assets/img/profil.webp',
    cerita: [
      'Saya mahasiswa Rekayasa Sistem Komputer di FMIPA Universitas Tanjungpura, tinggal di Pontianak. Saat ini sedang belajar menjadi web developer, dari HTML, CSS, dan JavaScript sampai proyek kecil yang terhubung dengan perangkat keras.',
      'Di luar kuliah saya memotret. Latar belakang DKV dan pengalaman di televisi berita membuat saya terbiasa melihat detail, bekerja cepat, dan bercerita lewat gambar.'
    ],
    statistik: [[5, 'bulan PKL di Kompas TV'], [6, 'website sudah online'], [4, 'bidang yang digeluti']],
    proyekUnggulan: { nama: 'KOPIAH', teks: 'Landing page startup kopi mahasiswa', demo: 'https://kopiahptk.vercel.app/', kode: 'https://github.com/rizkysejati/website-kopiah' }
  },
  // Level memakai kata, bukan persen. Sesuaikan dengan kemampuanmu.
  skill: [
    { nama: 'Foto & video', isi: [['Fotografi', 'Terbiasa'], ['Videografi', 'Terbiasa'], ['Kamera siaran langsung', 'Pengalaman PKL'], ['Editing berita', 'Pengalaman PKL']] },
    { nama: 'Desain', isi: [['Desain grafis', 'Latar DKV'], ['Tipografi dan ilustrasi', 'Latar DKV']] },
    { nama: 'Web', isi: [['HTML, CSS, JavaScript', 'Sedang belajar'], ['Git dan GitHub', 'Sedang belajar']] },
    { nama: 'IoT & kode', isi: [['Arduino / IoT', 'Lumayan'], ['Python', 'Dasar']] }
  ],
  tools: ['Figma', 'Photoshop', 'Lightroom', 'Premiere Pro', 'Canva', 'VS Code', 'Arduino IDE', 'GitHub'], // cek lagi, hapus yang tidak kamu pakai
  // mulai/selesai = posisi klip di timeline (tahun desimal)
  perjalanan: [
    { klip: 'DKV', mulai: 2022.5, selesai: 2025.4, waktu: 'Lulus 2025', judul: 'SMK Negeri 1 Sintang', sub: 'Desain Komunikasi Visual', foto: 'assets/img/smk.webp',
      poin: ['Belajar desain grafis, tipografi, ilustrasi, fotografi, videografi, dan editing.', 'Praktik membuat poster, logo, kemasan, konten media sosial, dan video pendek.'] },
    { klip: 'PKL', mulai: 2024.5, selesai: 2024.92, waktu: 'Juli - November 2024', judul: 'PKL di Kompas TV Pontianak', sub: '5 bulan', foto: 'assets/img/pkl.webp',
      poin: ['Kameramen siaran langsung.', 'Liputan lapangan dan berita dadakan.', 'Mengedit dan mengunggah berita.'] },
    { klip: 'UNTAN', mulai: 2025.6, selesai: 2027, waktu: '2025 - sekarang', judul: 'Universitas Tanjungpura', sub: 'Rekayasa Sistem Komputer, FMIPA', foto: 'assets/img/kampus.webp',
      poin: ['Belajar pemrograman dan sistem tertanam.', 'Mendalami web development secara mandiri.'] }
  ],
  // Proyek. Kosongkan demo/kode/unduh ('') untuk menyembunyikan tombolnya.
  proyek: [
    { id: 'osis', nama: 'Website OSIS SMKN 1 Sintang', kategori: 'Web', ringkas: 'Website organisasi siswa: pengurus, program kerja, agenda, dan berita.',
      detail: 'Website untuk OSIS SMK Negeri 1 Sintang, kabinet Cakrawala Akselerasi 2026/2027. Berisi profil, pengurus, program kerja, agenda, galeri, ekskul, dan berita, dengan hitung mundur event terdekat.',
      fitur: ['Banyak halaman dengan data terpusat', 'Mode gelap dan terang', 'Galeri dengan lightbox'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://osis-smkn1sintang.vercel.app/', kode: 'https://github.com/rizkysejati/osis-smkn1sintang' },
    { id: 'kopiah', nama: 'KOPIAH', kategori: 'Web', ringkas: 'Landing page startup kopi mahasiswa di Pontianak.',
      detail: 'Landing page KOPIAH (Kopi Pilihan Anak Kuliah). Pengunjung bisa melihat promo Instagram, menu, ulasan, dan melakukan pre-order.',
      fitur: ['Menu dan keranjang pre-order', 'Postingan promo', 'Mode gelap'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://kopiahptk.vercel.app/', kode: 'https://github.com/rizkysejati/website-kopiah' },
    { id: 'nexframe', nama: 'NEXFRAME Inventaris', kategori: 'Sistem', ringkas: 'Inventaris alat produksi visual: pinjam, sewa, dan label QR.',
      detail: 'Aplikasi inventaris peralatan NEXFRAME Visual. Status setiap barang terpantau, dari tersedia, dipinjam, disewa, sampai perlu perawatan.',
      fitur: ['Peminjaman dan sewa', 'Scan dan label QR', 'Paket alat dan cek bulanan'], teknologi: ['Web app', 'QR code', 'Vercel'],
      demo: 'https://nexframe-inventaris.vercel.app/', kode: '' },
    { id: 'presensi', nama: 'Presensi Sekolah', kategori: 'Sistem', ringkas: 'Presensi siswa dengan QR code, rekap, dan dashboard.',
      detail: 'Sistem presensi siswa berbasis web dengan QR code sebagai metode utama. Admin memantau kehadiran per kelas lewat dashboard.',
      fitur: ['Scan QR dan presensi manual', 'Rekap dan ekspor Excel', 'Login dengan peran pengguna'], teknologi: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
      demo: '', kode: 'https://github.com/rizkysejati/presensi-sekolah' },
    { id: 'kalkulator', nama: 'Kalkulator Nilai UAS', kategori: 'Web', ringkas: 'Hitung nilai UAS minimal untuk mencapai target, lalu prediksi IPS.',
      detail: 'Alat untuk mahasiswa: isi bobot dan nilai, pilih target huruf, lalu lihat nilai UAS minimal yang dibutuhkan. Akun dan sinkronisasi cloud bersifat opsional.',
      fitur: ['Template bobot nilai', 'Prediksi IPS semua mata kuliah', 'Sinkronisasi opsional'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
      demo: 'https://kalkulator-nilai-uas.vercel.app/', kode: 'https://github.com/rizkysejati/kalkulator-nilai-uas' },
    { id: 'memory', nama: 'Memory Card', kategori: 'Game', ringkas: 'Game tebak pasangan kartu dengan gambar pilihanmu sendiri.',
      detail: 'Unggah gambar sendiri, pilih level, lalu cari semua pasangannya sendirian, berdua, lawan waktu, atau lawan komputer.',
      fitur: ['4 level dan 4 tema warna', 'Peringkat online', 'Efek suara Web Audio'], teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      demo: 'https://memory-card-rizky.vercel.app/', kode: 'https://github.com/rizkysejati/memory-card' },
    { id: 'timekeeper', nama: 'Timekeeper', kategori: 'Desktop', ringkas: 'Aplikasi timer countdown untuk debat, acara, dan panggung.',
      detail: 'Operator mengatur timer di jendela kontrol, sementara penonton hanya melihat tampilan bersih lewat HDMI, proyektor, atau OBS.',
      fitur: ['Dua timer sekaligus', 'Output layar penuh di monitor pilihan', 'Peringatan warna'], teknologi: ['Electron', 'HTML', 'CSS', 'JavaScript'],
      demo: '', unduh: 'https://github.com/rizkysejati/timekeeper/releases/latest', kode: 'https://github.com/rizkysejati/timekeeper' }
  ],
  // Isi sementara, diganti bagian asli pada versi berikutnya.
  segera: {
    galeri: { judul: 'Galeri', teks: 'Galeri foto, video, dan desain.', versi: 'v4' },
    kontak: { judul: 'Kontak', teks: 'Untuk sementara, hubungi saya lewat tautan berikut.', versi: 'v5' }
  }
};
