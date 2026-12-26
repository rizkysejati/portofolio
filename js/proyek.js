// Kartu proyek, filter kategori, dan efek tilt (desktop).
(function () {
  const kategori = ['Semua', ...new Set(DATA.proyek.map((p) => p.kategori))];
  $('#proyek').innerHTML = `<h2 class="muncul-scroll">Proyek <em class="sorot">saya</em></h2>
    <p class="muncul-scroll">Klik kartu untuk melihat detailnya.</p>
    <div class="filter muncul-scroll" role="group" aria-label="Filter kategori">${kategori.map((k, i) => `<button type="button" aria-pressed="${!i}">${k}</button>`).join('')}</div>
    <ul class="kisi">${DATA.proyek.map((p) => `<li class="muncul-scroll" data-k="${p.kategori}">
      <a class="kartu" href="pages/proyek.html?id=${p.id}">
        <span class="bingkai" style="--g:url('../assets/img/proyek/${p.id}.webp')"><img src="assets/img/proyek/${p.id}.webp" alt="Tampilan ${p.nama}" loading="lazy"><i class="intip">Lihat proyek →</i></span>
        <span class="badan"><small>${p.kategori}</small><strong>${p.nama}</strong><span>${p.ringkas}</span></span>
      </a></li>`).join('')}</ul>`;

  const tombol = [...document.querySelectorAll('#proyek .filter button')];
  tombol.forEach((b) => b.addEventListener('click', () => {
    tombol.forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.kisi li').forEach((li) => {
      li.hidden = b.textContent !== 'Semua' && li.dataset.k !== b.textContent;
      li.classList.add('tampil');
    });
  }));

  if (matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.kartu').forEach((k) => {
      k.addEventListener('pointermove', (e) => {
        const r = k.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        k.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) scale(1.02)`;
      });
      k.addEventListener('pointerleave', () => { k.style.transform = ''; });
    });
  }
})();
