// Mengisi halaman dari data.js, mode gelap, dan popup.
const $ = (s) => document.querySelector(s);
const IKON = {
  beranda: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  tentang: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  proyek: '<path d="M3 7h6l2 2h10v10H3z"/>',
  galeri: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',
  kontak: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
  github: '<path d="M9 19c-4 1.5-4-2-6-2m12 5v-4c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.600 1.300a12 12 0 0 0-6 0C6.500 3.300 5.400 3.600 5.400 3.600a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 10c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2v4"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7h.01M12 17v-6m0 2c1-3 5-3 5 1v3"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  whatsapp: '<path d="M3 21l1.700-5A9 9 0 1 1 8 19.300zM9 9c0 3 3 6 6 6"/>',
  matahari: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M5 19l1.500-1.500m11-11L19 5"/>',
  bulan: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>'
};
const ikon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[n]}</svg>`;
const sosialHTML = () => '<div class="sosial">' + Object.entries(DATA.sosial).filter(([, u]) => u)
  .map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}">${ikon(n)}</a>`).join('') + '</div>';

const warnai = (t) => t.replace(/\*\*(.+?)\*\*/g, '<em class="sorot">$1</em>');

function popup(judul, isi) {
  $('#popupJudul').textContent = judul;
  $('#popupIsi').textContent = isi;
  $('#popup').showModal();
}

(function render() {
  $('#menu').innerHTML = DATA.menu.map((m) => `<li><a href="#${m.id}" data-id="${m.id}">${ikon(m.id)}<span>${m.label}</span></a></li>`).join('');

  const judul = $('#judul');
  judul.setAttribute('aria-label', DATA.judulHero.join(' '));
  let i = 0;
  const huruf = (teks) => [...teks].map((h) => `<span class="huruf" style="--i:${i++}">${h === ' ' ? '&nbsp;' : h}</span>`).join('');
  const kata = DATA.judulHero[0].split(' ');
  const tengah = Math.ceil(kata.length / 2) - 1; // di HP baris pertama dipecah dua
  const atas = kata.slice(0, tengah).join(' ');
  const bawah = kata.slice(tengah).join(' ');
  judul.innerHTML = `<span class="baris kecil-baris" aria-hidden="true">${atas ? `<span class="pecah">${huruf(atas + ' ')}</span>` : ''}<span class="pecah">${huruf(bawah)}</span></span>` +
    `<span class="baris besar-baris" aria-hidden="true">${huruf(DATA.judulHero[1])}</span>`;

  const foto = $('#fotoHero');
  foto.src = CONFIG.fotoHero;
  foto.alt = CONFIG.altFotoHero;

  $('#info').innerHTML = `<div class="plakat"><p class="nama"><span>${DATA.nama.split(' ').slice(0, 2).join(' ')}</span> <span>${DATA.nama.split(' ').slice(2).join(' ')}</span></p><p class="peran"><b id="peran">${DATA.peran[0]}</b></p><p class="tagline">${DATA.tagline}</p></div>
    <div class="aksi"><div class="tombols"><a class="tombol utama" href="#proyek">Lihat karya</a><button class="tombol" type="button" id="unduhCV">Unduh CV</button></div>${sosialHTML()}</div>`;
  $('#unduhCV').addEventListener('click', () => {
    if (!CONFIG.fileCV) return popup('CV belum tersedia', 'CV sedang disiapkan. Silakan cek lagi nanti.');
    const a = Object.assign(document.createElement('a'), { href: CONFIG.fileCV, download: '' });
    a.click();
  });

  let noPeran = 0;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
    const b = $('#peran');
    b.textContent = DATA.peran[++noPeran % DATA.peran.length];
    b.classList.remove('ganti'); void b.offsetWidth; b.classList.add('ganti');
  }, 2200);

  $('#kaki').innerHTML = `<div class="kaki-atas"><div><strong>${DATA.nama}</strong><p>© ${new Date().getFullYear()} · Pontianak</p></div>
    <div class="tautan">${DATA.menu.map((m) => `<a href="#${m.id}">${m.label}</a>`).join('')}</div>${sosialHTML()}<a class="ke-atas" href="#beranda">Ke atas ↑</a>
    <details class="kredit-foto"><summary>Kredit foto</summary>${DATA.skill.filter((s) => s.kredit).map((s) => `<a href="${s.kredit[1]}" target="_blank" rel="noopener">${s.alat}: ${s.kredit[0]}</a>`).join(' · ')} (Wikimedia Commons)</details></div>
    <div class="panggung" aria-hidden="true"><div class="raksasa">rizky sejati</div></div>`;

  const tombol = $('#tombolTema');
  const akar = document.documentElement;
  const gambar = () => { tombol.innerHTML = ikon(akar.dataset.tema === 'gelap' ? 'matahari' : 'bulan'); };
  tombol.addEventListener('click', () => {
    akar.dataset.tema = akar.dataset.tema === 'gelap' ? 'terang' : 'gelap';
    try { localStorage.setItem('tema', akar.dataset.tema); } catch (e) {}
    gambar();
  });
  gambar();
  try { sessionStorage.setItem('sudahLoader', '1'); } catch (e) {}
})();
