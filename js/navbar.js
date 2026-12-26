// Pil geser, scroll-spy, dan maskot Piko (karakter buatan sendiri).
(function () {
  const pil = $('#pil'), piko = $('#piko'), nav = $('#navbar');
  const tautan = [...document.querySelectorAll('#menu a')];
  piko.innerHTML = `<svg viewBox="0 0 40 46">
    <path d="M20 12V5" stroke="#B8C4D8" stroke-width="2"/><circle class="lampu" cx="20" cy="4" r="3.500"/>
    <rect x="3" y="11" width="34" height="31" rx="15" fill="#E9F1FF" stroke="#C2561F" stroke-width="2"/>
    <g id="bolaMata"><g class="mata" fill="#15161A"><circle cx="14" cy="25" r="3"/><circle cx="26" cy="25" r="3"/></g></g>
    <ellipse cx="9.500" cy="31" rx="3.200" ry="2" fill="#F0A56B"/><ellipse cx="30.500" cy="31" rx="3.200" ry="2" fill="#F0A56B"/>
    <path d="M17 31q3 3 6 0" fill="none" stroke="#15161A" stroke-width="1.600" stroke-linecap="round"/></svg>`;
  let aktif = '';

  function pindah(a, paksa) {
    if (!a || (a.dataset.id === aktif && !paksa)) return;
    const baru = a.dataset.id !== aktif;
    aktif = a.dataset.id;
    tautan.forEach((x) => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    const k = $('#kapsul').getBoundingClientRect(), r = a.getBoundingClientRect();
    const x = r.left - k.left - $('#kapsul').clientLeft;
    pil.style.width = r.width + 'px';
    pil.style.transform = `translateX(${x}px)`;
    piko.style.transform = `translateX(${x + r.width / 2 - 19}px)`;
    if (baru) { piko.classList.remove('lompat'); void piko.offsetWidth; piko.classList.add('lompat'); }
  }

  function cek(paksa) {
    const batas = innerHeight * 0.4;
    let id = DATA.menu[0].id;
    DATA.menu.forEach((m) => { if (document.getElementById(m.id).getBoundingClientRect().top <= batas) id = m.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = DATA.menu.at(-1).id;
    nav.classList.toggle('kecil', scrollY > 60);
    pindah(tautan.find((a) => a.dataset.id === id), paksa);
  }

  addEventListener('scroll', () => cek(), { passive: true });
  addEventListener('resize', () => cek(true));
  $('#kapsul').addEventListener('transitionend', (e) => { if (e.propertyName.startsWith('padding')) cek(true); });
  document.fonts.ready.then(() => cek(true));
  cek(true);

  // Mata mengikuti kursor
  addEventListener('pointermove', (e) => {
    const r = piko.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    document.getElementById('bolaMata').setAttribute('transform', `translate(${(dx / d) * 2.5} ${(dy / d) * 2})`);
  }, { passive: true });
})();
