/* Layar muat: ilustrasi buku pop-up, judul, batang kemajuan berbentuk batang padi, dan satu pengetahuan singkat tentang teks naratif.
   Tampil minimal MIN ms supaya sempat terbaca, bukan sekadar berkedip. Dari Lompat Waktu. */
(function (root) {
  var MIN = U.TEST && !/[?&]muat=1/.test(location.search) ? 0 : 2000, el = null, t0 = 0, nilai = 0;
  var Muat = {
    buka: function () {
      t0 = performance.now(); nilai = 0;
      var S = STR.judul, tips = STR.muatTips;
      el = U.h('div', '',
        '<div class="muat-judul"><span class="kecil">' + S.kecil + '</span><span class="besar">' + S.besar1 + ' ' + S.besar2 + '</span></div>' +
        '<div class="muat-tip"><b>' + STR.muatTahu + '</b>' + tips[Math.floor(Math.random() * tips.length)] + '</div>' +
        '<div class="muat-wadah"><div class="muat-isi"></div><span class="muat-bulir">' + UI.icon('bulir', 60) + '</span></div>' +
        '<div class="muat-teks"></div>');
      el.id = 'muat';
      if (ASET.img && ASET.img.muat_buku) el.style.backgroundImage = 'url(assets/img/' + ASET.img.muat_buku + ')';
      Stage.el.appendChild(el);
      Muat.atur(0);
    },
    atur: function (k) {
      if (!el) return;
      nilai = Math.max(nilai, k);
      el.style.setProperty('--k', nilai);
      el.querySelector('.muat-teks').textContent = STR.muat + '... ' + Math.round(nilai * 100) + '%';
    },
    tunggu: function () { return new Promise(function (ok) { setTimeout(ok, Math.max(0, MIN - (performance.now() - t0))); }); },
    tutup: function () {
      if (!el) return;
      var e = el; el = null;
      if (!MIN) { e.remove(); return; }
      e.classList.add('tutup');
      setTimeout(function () { e.remove(); }, 420);
    }
  };
  root.Muat = Muat;
})(window);
