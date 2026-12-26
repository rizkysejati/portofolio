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
    statistik: [[5, 'bulan PKL di Kompas TV'], [2, 'website sudah online'], [4, 'bidang yang digeluti']],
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
  // Isi sementara, diganti bagian asli pada versi berikutnya.
  segera: {
    proyek: { judul: 'Proyek', teks: 'Daftar proyek dengan filter dan halaman detail.', versi: 'v3' },
    galeri: { judul: 'Galeri', teks: 'Galeri foto, video, dan desain.', versi: 'v4' },
    kontak: { judul: 'Kontak', teks: 'Untuk sementara, hubungi saya lewat tautan berikut.', versi: 'v5' }
  }
};
