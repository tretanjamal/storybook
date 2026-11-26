/* Buat hero, pilih level, atur kenyamanan (GDD §12; RPP: "Click Play, create a hero, choose a level, set accessibility").
   Level dipilih SEKALI di awal seperti tingkat kesulitan dan terkunci selama permainan (keputusan kreator 26 Nov 2026).
   Tanpa label "mudah"/"sulit": meteran tiga daun padi dan satu kalimat deskripsi. Nama hanya nama depan untuk dialog, tidak dikirim ke mana pun. */
(function (root) {
  var Buat = {
    enter: function (akar) {
      Aud.musik('judul');
      Buat.akar = akar; Buat.pilihan = { hero: null, nama: '', level: null };
      Buat.latar();
      Buat.langkahHero();
    },
    latar: function () {
      var a = Buat.akar; a.innerHTML = '';
      var l = U.h('div', 'layar-buat');
      if (ASET.img && ASET.img.muat_buku) { l.style.background = 'linear-gradient(rgba(251,243,225,.35), rgba(34,49,79,.35)), url(assets/img/' + ASET.img.muat_buku + ') center/cover'; }
      a.appendChild(l);
      UI.iconBar(a);
      return l;
    },
    judul: function (en, id) { Buat.akar.appendChild(U.h('div', 'lapis judul-layar', en + '<small>' + id + '</small>')); },

    /* ===== 1. Hero: Putri atau Putra, nama sendiri ===== */
    langkahHero: function () {
      var a = Buat.akar, T = STR.hero, p = Buat.pilihan;
      Buat.latar(); Buat.judul(T.judul, T.judulId);
      var kartu = {};
      [['putri', 70], ['putra', 400]].forEach(function (h) {
        var b = Input.button('<img alt="" draggable="false" src="' + UI.potret('hero_' + h[0], 'senang') + '"><span>' + T[h[0]] + '</span>', 'kartu-hero', function () {
          p.hero = h[0];
          Object.keys(kartu).forEach(function (k) { kartu[k].classList.toggle('on', k === h[0]); kartu[k].setAttribute('aria-pressed', k === h[0] ? 'true' : 'false'); });
          Aud.sfx('pilih');
          periksa();
        }, { id: 'hero-' + h[0], aria: T[h[0]] });
        b.style.left = h[1] + 'px';
        kartu[h[0]] = b; a.appendChild(b);
      });
      var w = U.h('div', 'lapis nama-wadah kena', '<label for="input-nama">' + T.nama + '<small>' + T.namaId + '</small></label>');
      var inp = U.h('input', 'input-nama'); inp.id = 'input-nama'; inp.type = 'text'; inp.maxLength = 16; inp.autocomplete = 'off'; inp.placeholder = T.namaContoh; inp.setAttribute('spellcheck', 'false');
      inp.value = p.nama;
      var salah = U.h('div', 'nama-salah'); salah.setAttribute('role', 'status');
      w.appendChild(inp); w.appendChild(salah); a.appendChild(w);
      inp.addEventListener('input', function () { p.nama = inp.value.replace(/[<>&"]/g, '').trim(); periksa(); });
      inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter' && !lanjut.disabled) lanjut.click(); });
      var lanjut = Input.button(T.lanjut, 'emas lanjut-buat', function () {
        if (!p.nama) { salah.textContent = T.namaKosong; inp.focus(); return; }
        Buat.langkahLevel();
      }, { id: 'buat-lanjut' });
      a.appendChild(lanjut);
      a.appendChild(Input.button(STR.level.kembali, 'kertas kembali-buat', function () { Scenes.go('judul'); }, { id: 'buat-kembali' }));
      function periksa() { lanjut.disabled = !(p.hero && p.nama); if (p.nama) salah.textContent = ''; }
      if (p.hero) kartu[p.hero].classList.add('on');
      periksa();
      Voice.say(T.judul, { tokoh: 'bulir', info: true });
    },

    /* ===== 2. Level: Explorer, Tracker, Guardian ===== */
    langkahLevel: function () {
      var a = Buat.akar, T = STR.level, p = Buat.pilihan;
      Buat.latar(); Buat.judul(T.judul, T.judulId);
      [1, 2, 3].forEach(function (lv, i) {
        var daun = ''; for (var k = 1; k <= 3; k++) daun += UI.icon(k <= lv ? 'daun' : 'daunKosong', 54);
        var b = Input.button('<span class="nama-lv">' + T.nama[lv] + '</span><span class="daun-meter">' + daun + '</span><span class="des" lang="en">' + UI.dwi(T.des[lv]) + '</span>', 'kartu-level', function () {
          p.level = lv; Aud.sfx('pilih');
          a.querySelectorAll('.kartu-level').forEach(function (x, j) { x.classList.toggle('on', j === i); });
          Buat.yakinLevel(lv);
        }, { id: 'level-' + lv, aria: T.nama[lv] });
        b.style.left = (40 + i * 410) + 'px';
        a.appendChild(b);
      });
      a.appendChild(U.h('div', 'lapis saran-guru', '<span>' + T.guru + '</span>'));
      a.appendChild(Input.button(T.kembali, 'kertas kembali-buat', function () { Buat.langkahHero(); }, { id: 'level-kembali' }));
      Voice.say(T.judul, { tokoh: 'bulir', info: true });
    },
    yakinLevel: function (lv) {
      var T = STR.level, o = UI.overlay(T.nama[lv], 'yakin');
      o.body.innerHTML = '<p lang="en">' + T.yakin + '<span class="id" lang="id">' + T.yakinId + '</span></p>';
      var bar = U.h('div', 'baris-tombol');
      bar.appendChild(Input.button(T.kembali, 'kertas', function () { o.close(); }, { id: 'yakin-kembali' }));
      var ya = Input.button(T.ya, 'emas', function () { o.close(); Buat.langkahNyaman(); }, { id: 'yakin-ya' });
      bar.appendChild(ya); o.body.appendChild(bar);
      setTimeout(function () { ya.focus(); }, 30);
    },

    /* ===== 3. Kenyamanan, dengan pratinjau langsung. Bantuan Indonesia dan baca otomatis bawaan aktif untuk Explorer. ===== */
    langkahNyaman: function () {
      var a = Buat.akar, T = STR.nyaman, p = Buat.pilihan, s = Save.data.settings;
      if (p.level === 1) { s.bantuId = true; s.bacaOtomatis = true; } else if (p.level === 3) { s.bacaOtomatis = false; }
      Save.save(); UI.applySettings();
      Buat.latar(); Buat.judul(T.judul, T.judulId);
      var panel = U.h('div', 'lapis nyaman-panel kena');
      UI.barisNyaman(panel, perbarui);
      a.appendChild(panel);
      var pr = U.h('div', 'lapis pratinjau');
      a.appendChild(pr);
      function perbarui() { pr.innerHTML = '<b>' + STR.lain.pratinjau + '</b><span lang="en">' + T.contoh + '</span><span class="id" lang="id">' + STR.lain.contohId + '</span>'; }
      perbarui();
      a.appendChild(Input.button(T.mulai, 'emas lanjut-buat', function () {
        Save.data.profil = { hero: p.hero, nama: p.nama, level: p.level, mulai: new Date().toISOString().slice(0, 10) };
        Save.data.sesi++;
        Save.save();
        Scenes.go('prolog');
      }, { id: 'nyaman-mulai' })).style.width = '330px';
      a.appendChild(Input.button(STR.level.kembali, 'kertas kembali-buat', function () { Buat.langkahLevel(); }, { id: 'nyaman-kembali' }));
    },
    exit: function () { Voice.stop(); }
  };
  Scenes.add('buat', Buat);
})(window);
