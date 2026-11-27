/* Lensa Cerita (GDD §6): saat diangkat, dunia menjadi ilustrasi tinta nila (Warna.lensa), lingkar lensa menutupi layar, dan petunjuk muncul:
   tinta (frasa dari teks di benda), aura (pusaran perasaan di sekitar tokoh). Mengetuk petunjuk menyimpannya ke Buku Petunjuk (+1 bulir).
   Explorer: kilau terang menandai petunjuk walau lensa turun; Tracker: kilau samar; Guardian: tanpa kilau, harus dicari dengan lensa.
   Lensa hanya memperlihatkan petunjuk; kesimpulan tetap dipilih murid. */
(function (root) {
  var ls = {};
  var Lensa = {
    aktif: false, daftar: [], arena: null, lapis: null, cincin: null,
    /* dipanggil Arena saat bab mulai */
    siapkan: function (arena) {
      Lensa.arena = arena; Lensa.aktif = false; Lensa.daftar = []; Lensa.onUbah = null;
      Lensa.cincin = U.h('div', 'cincin-lensa');
      Lensa.lapis = U.h('div', 'tinta-lapis');
      arena.hud.insertBefore(Lensa.cincin, arena.hud.firstChild);
      arena.akar.insertBefore(Lensa.lapis, arena.hud);
      Warna.U.uLensa.value = 0;
    },
    /* p: { id, x, y, z, teks:{en,id}, jenis: 'tinta'|'aura', bab, simpan (bawaan true), onKetuk(p), kilau (bawaan sesuai level) } */
    tambah: function (p) {
      p = Object.assign({ jenis: 'tinta', simpan: true }, p);
      var lv = Save.level(), A = Lensa.arena;
      p.tersimpan = !!Save.data.petunjuk[p.id] && p.simpan;
      var el = p.el = U.h('button', 'tinta' + (p.jenis === 'aura' ? ' aura-label' : '') + (p.tersimpan ? ' tersimpan' : ''), UI.dwi(p.teks));
      el.type = 'button'; el.dataset.id = 'tinta-' + p.id; el.setAttribute('lang', 'en');
      el.style.display = 'none';
      el.addEventListener('pointerdown', function (e) { e.stopPropagation(); Aud.init(); A.sentuh(); });
      el.addEventListener('click', function () { Lensa.ketuk(p); });
      Lensa.lapis.appendChild(el);
      if (p.jenis === 'aura') { p.elAura = U.h('div', 'aura'); p.elAura.style.display = 'none'; Lensa.lapis.insertBefore(p.elAura, el); }
      var kilau = p.kilau === undefined ? (lv === 1 ? 1 : (lv === 2 ? 0.45 : 0)) : p.kilau;
      if (kilau && !p.tersimpan) { p.spr = Kertas.cahaya(1.1 * kilau + 0.4, 0xFFE7A0); p.spr.position.set(p.x, p.y, p.z); p.spr.material.opacity = kilau; A.zona.scene.add(p.spr); }
      Lensa.daftar.push(p);
      return p;
    },
    hapus: function (id) {
      Lensa.daftar = Lensa.daftar.filter(function (p) {
        if (p.id !== id) return true;
        if (p.el.parentNode) p.el.parentNode.removeChild(p.el);
        if (p.elAura && p.elAura.parentNode) p.elAura.parentNode.removeChild(p.elAura);
        if (p.spr) Lensa.arena.zona.scene.remove(p.spr);
        return false;
      });
    },
    ketuk: function (p) {
      var A = Lensa.arena;
      if (!Lensa.aktif || A.kunci) return;
      if (p.simpan && !p.tersimpan) {
        p.tersimpan = true;
        p.el.classList.add('tersimpan');
        if (p.spr) { A.zona.scene.remove(p.spr); p.spr = null; }
        if (Save.simpanPetunjuk(p.id, p.teks, A.bab)) {
          Aud.sfx('petunjuk');
          A.tambahBulir(1, p.x, p.y, p.z);
          A.tombolBuku.classList.add('ada');
        }
      } else Aud.sfx('pilih');
      if (p.onKetuk) p.onKetuk(p);
      if (Lensa.onUbah) Lensa.onUbah(p);
    },
    /* jumlah petunjuk (dengan filter) yang sudah disimpan */
    tersimpan: function (filter) { return Lensa.daftar.filter(function (p) { return p.tersimpan && (!filter || filter(p)); }).length; },
    naik: function () {
      var A = Lensa.arena;
      if (Lensa.aktif) return;
      Lensa.aktif = true;
      Aud.sfx('lensa');
      Warna.lensa(true, UI.kurangi ? 1 : 380);
      Lensa.cincin.classList.add('on');
      A.tombolLensa.classList.add('aktif');
      A.labelLensa.textContent = STR.hud.lensaTurun;
      A.hero.anim = 'lensa';
      if (A.zona.lensa) A.zona.lensa(true);
      if (Lensa.onUbah) Lensa.onUbah(null);
    },
    turun: function () {
      var A = Lensa.arena;
      if (!Lensa.aktif) return;
      Lensa.aktif = false;
      Aud.sfx('lensaTurun');
      Warna.lensa(false, UI.kurangi ? 1 : 300);
      Lensa.cincin.classList.remove('on');
      A.tombolLensa.classList.remove('aktif');
      A.labelLensa.textContent = STR.hud.lensa;
      if (A.hero.anim === 'lensa') A.hero.anim = 'diam';
      if (A.zona.lensa) A.zona.lensa(false);
      Lensa.daftar.forEach(function (p) { p.el.style.display = 'none'; if (p.elAura) p.elAura.style.display = 'none'; });
      if (Lensa.onUbah) Lensa.onUbah(null);
    },
    update: function (dt) {
      var T = Warna.U.uWaktu.value, kotak = [];
      /* papan misi kiri atas (tingginya ikut teks misi dan mode ringkas): label harus di bawahnya */
      var M = Lensa.arena && Lensa.arena.elMisi, mKanan = 0, mBawah = 0;
      if (Lensa.aktif && M && M.offsetParent !== null) { mKanan = M.offsetLeft + M.offsetWidth + 8; mBawah = M.offsetTop + M.offsetHeight + 8; }
      /* y = tepi bawah label; sah bila label tidak tertutup papan misi, ikon kanan atas, atau balon */
      function sah(y, kiri, kanan, h) { return y - h >= 60 && y <= 568 && !(kiri < mKanan && y - h < mBawah) && !(kanan > 880 && y - h < 100); }
      for (var i = 0; i < Lensa.daftar.length; i++) {
        var p = Lensa.daftar[i];
        if (p.spr) { var k = UI.kurangi ? 1 : 1 + Math.sin(T * 3 + i) * 0.15; p.spr.scale.set((1.1 * k + 0.4), (1.1 * k + 0.4), 1); p.spr.visible = !Lensa.aktif; }
        if (!Lensa.aktif) continue;
        var py = typeof p.y === 'function' ? p.y() : p.y, px = typeof p.x === 'function' ? p.x() : p.x, pz = typeof p.z === 'function' ? p.z() : p.z;
        Dunia.keLayar(px, py, pz, ls);
        var luar = ls.x < 30 || ls.x > 1250 || ls.z > 1;
        ls.y = Math.max(ls.y, 70);   // di atas layar: tetap tampil di tepi atas, jangan hilang
        /* label tidak boleh masuk di bawah papan misi, ikon kanan atas, atau balon */
        if (!p.w && !luar) { p.el.style.display = ''; p.w = p.el.offsetWidth; p.h = p.el.offsetHeight; }
        var kiri = ls.x - (p.w || 0) / 2, kanan = ls.x + (p.w || 0) / 2;
        if (kiri < mKanan && ls.y - (p.h || 0) < mBawah) ls.y = mBawah + (p.h || 0); if (kanan > 880 && ls.y - (p.h || 0) < 100) ls.y = 100 + (p.h || 0); if (ls.y > 568) ls.y = 568;
        p.el.style.display = luar ? 'none' : '';
        /* label yang bertabrakan dengan label sebelumnya dipindah ke posisi kosong terdekat (di atas atau di bawah label lain),
           supaya semua tetap terbaca dan bisa diketuk. Semua calon diperiksa terhadap semua label, jadi tidak bolak-balik di antara dua label. */
        if (!luar) {
          if (!p.w) { p.w = p.el.offsetWidth; p.h = p.el.offsetHeight; }
          var y0 = ls.y, calon = [y0], terbaik = null;
          for (var j = 0; j < kotak.length; j++) calon.push(kotak[j].y - kotak[j].h - 8, kotak[j].y + p.h + 8);
          for (var c = 0; c < calon.length; c++) {
            var y = calon[c];
            if (!sah(y, kiri, kanan, p.h)) continue;
            var bebas = true;
            for (var m = 0; m < kotak.length && bebas; m++) { var q = kotak[m]; if (Math.abs(q.x - ls.x) < (q.w + p.w) / 2 + 6 && y > q.y - q.h - 4 && y - p.h < q.y + 4) bebas = false; }
            if (bebas && (terbaik === null || Math.abs(y - y0) < Math.abs(terbaik - y0))) terbaik = y;
          }
          if (terbaik !== null) ls.y = terbaik;
          kotak.push({ x: ls.x, y: ls.y, w: p.w, h: p.h });
        }
        p.el.style.transform = 'translate(' + ls.x.toFixed(1) + 'px,' + ls.y.toFixed(1) + 'px) translate(-50%,-100%)';
        if (p.elAura) {
          Dunia.keLayar(px, py - 1.1, pz, ls);
          p.elAura.style.display = luar ? 'none' : '';
          p.elAura.style.left = ls.x.toFixed(1) + 'px'; p.elAura.style.top = ls.y.toFixed(1) + 'px';
        }
      }
    }
  };
  root.Lensa = Lensa;
})(window);
