/* Pojok Guru (GDD §14, dibuka dari "For teachers" dengan PIN di config/guru.js): laporan murid di perangkat ini, ganti level (bab yang belum
   selesai dimainkan dari awal di level baru; bulir dan lencana tetap), lanjut dari bab tertentu, hapus progres; Lumbung Padi Kelas untuk
   proyektor (bulir per kelompok, tanpa leaderboard individu); pengaturan checkpoint. Data guru tersimpan terpisah dari progres murid. */
(function (root) {
  var KEY = 'storybook.golden.guru';
  var GuruData = {
    d: null,
    muat: function () {
      if (GuruData.d) return GuruData.d;
      var d = null;
      try { d = JSON.parse(root.localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
      if (!d || typeof d !== 'object') d = {};
      if (!Array.isArray(d.lumbung)) d.lumbung = [];
      d.lumbung = d.lumbung.filter(function (x) { return x && typeof x.nama === 'string' && typeof x.bulir === 'number' && isFinite(x.bulir); });
      GuruData.d = d; return d;
    },
    simpan: function () { try { root.localStorage.setItem(KEY, JSON.stringify(GuruData.d)); } catch (e) { } },
    /* pengaturan aktif: config/guru.js ditimpa pilihan guru di perangkat ini */
    atur: function () {
      var d = GuruData.muat(), G = root.GURU || {};
      return { pin: String(G.pin || '2468'), kodeCheckpoint: d.kode || G.kodeCheckpoint || 'PANEN', checkpointAktif: typeof d.checkpoint === 'boolean' ? d.checkpoint : G.checkpointAktif !== false, targetLumbung: G.targetLumbung || 1500 };
    },
    totalLumbung: function () { return GuruData.muat().lumbung.reduce(function (a, x) { return a + x.bulir; }, 0); },
    /* salinan catatan murid sebelum progres perangkat dikosongkan (maks. 40, terbaru di depan; tanpa pengaturan) */
    arsipkan: function (data) {
      var d = GuruData.muat(), salin;
      try { salin = JSON.parse(JSON.stringify(data)); } catch (e) { return; }
      delete salin.settings;
      if (!Array.isArray(d.arsip)) d.arsip = [];
      d.arsip.unshift({ waktu: new Date().toISOString().slice(0, 16).replace('T', ' '), data: salin });
      d.arsip = d.arsip.slice(0, 40);
      GuruData.simpan();
    }
  };
  root.GuruData = GuruData;

  /* lumbung panggung bergaya Madura (tiang + piringan penahan tikus, dinding anyaman, atap jerami melengkung).
     Bagian depan dinding terbuka sehingga tumpukan bulir terlihat naik. isi: 0..1 */
  function lumbungSvg(isi) {
    var N = '#22314F', k = Math.max(0, Math.min(1, isi)), atas = 104, bawah = 180, h = Math.round((bawah - atas) * k), y = bawah - h, i, s = '';
    s += '<svg class="lumbung-svg" viewBox="0 0 240 260" aria-hidden="true">';
    s += '<defs><clipPath id="badanLumbung"><rect x="58" y="' + atas + '" width="124" height="' + (bawah - atas) + '"/></clipPath>' +
      '<pattern id="anyam" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#E6D2A6"/><rect width="6" height="12" fill="#D9C08A"/></pattern></defs>';
    s += '<ellipse cx="120" cy="248" rx="96" ry="9" fill="' + N + '" opacity=".16"/>';
    /* tiang dan piringan */
    [66, 100, 140, 174].forEach(function (x) { s += '<rect x="' + (x - 5) + '" y="190" width="10" height="56" rx="3" fill="#8C5A33" stroke="' + N + '" stroke-width="4"/><ellipse cx="' + x + '" cy="200" rx="15" ry="5" fill="#C9A35A" stroke="' + N + '" stroke-width="4"/>'; });
    s += '<rect x="44" y="180" width="152" height="14" rx="4" fill="#9A6A3E" stroke="' + N + '" stroke-width="5"/>';
    /* dinding anyaman, lalu isi bulir yang naik */
    s += '<rect x="58" y="' + atas + '" width="124" height="' + (bawah - atas) + '" fill="url(#anyam)" stroke="' + N + '" stroke-width="5"/>';
    s += '<g clip-path="url(#badanLumbung)">';
    if (h > 0) {
      s += '<rect x="58" y="' + (y + 5) + '" width="124" height="' + h + '" fill="#F2B93B"/>';
      for (i = 0; i < 9; i++) s += '<ellipse cx="' + (62 + i * 15) + '" cy="' + (y + 6) + '" rx="9" ry="6" fill="' + (i % 2 ? '#E8A92A' : '#F6CB5E') + '" stroke="#B57E14" stroke-width="1.5"/>';
    }
    s += '</g>';
    s += '<path d="M58 ' + atas + 'h124" stroke="' + N + '" stroke-width="5"/>';
    /* atap jerami melengkung, ujung melebar */
    s += '<path d="M16 118 C40 112 58 92 78 64 C94 40 108 26 120 20 C132 26 146 40 162 64 C182 92 200 112 224 118 C196 122 150 112 120 112 C90 112 44 122 16 118Z" fill="#E8A92A" stroke="' + N + '" stroke-width="6" stroke-linejoin="round"/>';
    for (i = 0; i < 9; i++) { var x0 = 40 + i * 20; s += '<path d="M' + (x0 + (120 - x0) * 0.55) + ' ' + (34 + Math.abs(i - 4) * 8) + ' L' + x0 + ' ' + (113 - Math.abs(i - 4) * 0.6) + '" stroke="#B57E14" stroke-width="3" stroke-linecap="round" opacity=".7"/>'; }
    s += '<path d="M104 30 Q120 16 136 30" fill="none" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/>';
    s += '</svg>';
    return s;
  }

  var Guru = {
    /* dari layar judul: minta PIN, lalu buka Pojok Guru */
    /* lanjut: dijalankan bila PIN benar (bawaan: buka Pojok Guru) */
    minta: function (lanjut) {
      var T = STR.pojok, o = UI.overlay(T.judul, 'yakin');
      o.body.innerHTML = '<p lang="en">' + UI.dwi(T.pin) + '</p>';
      var inp = U.h('input', 'input-nama'); inp.type = 'password'; inp.inputMode = 'numeric'; inp.maxLength = 8; inp.autocomplete = 'off'; inp.id = 'pin-guru'; inp.setAttribute('aria-label', 'PIN');
      inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') cek(); });
      var pesan = U.h('div', 'nama-salah'), bar = U.h('div', 'baris-tombol');
      bar.appendChild(Input.button(STR.level.kembali, 'kertas', function () { o.close(); }, { id: 'pin-batal' }));
      bar.appendChild(Input.button(T.buka, 'emas', cek, { id: 'pin-buka' }));
      o.body.appendChild(inp); o.body.appendChild(pesan); o.body.appendChild(bar);
      function cek() {
        if (inp.value === GuruData.atur().pin) { o.close(); if (lanjut) lanjut(); else Scenes.go('guru'); }
        else { Aud.sfx('bad'); pesan.innerHTML = UI.dwi(T.salah); inp.value = ''; inp.classList.remove('salah'); void inp.offsetWidth; inp.classList.add('salah'); }
      }
      setTimeout(function () { inp.focus(); }, 60);
    },
    enter: function (akar) {
      var T = STR.pojok;
      Aud.musik('judul');
      var l = U.h('div', 'layar-buat');
      if (ASET.img && ASET.img.muat_buku) l.style.background = 'linear-gradient(rgba(34,49,79,.55), rgba(34,49,79,.55)), url(assets/img/' + ASET.img.muat_buku + ') center/cover';
      akar.appendChild(l);
      var p = U.h('div', 'lapis pojok-panel kena');
      p.innerHTML = '<div class="phead">' + T.judul + ' (Pojok Guru)</div>';
      var badan = U.h('div', 'pbody'); p.appendChild(badan); akar.appendChild(p);
      UI.tabs(badan, [
        { id: 'murid', label: T.tabMurid, html: function () { return ''; } },
        { id: 'lumbung', label: T.tabLumbung, html: function () { return ''; } },
        { id: 'atur', label: T.tabAtur, html: function () { return ''; } }
      ], 'pojok-isi');
      var isi = badan.querySelector('.pojok-isi');
      badan.querySelectorAll('.ttabs .btn').forEach(function (b) {
        b.addEventListener('click', function () { Guru['tab_' + b.dataset.id.replace('tab-', '')](isi); });
      });
      Guru.tab_murid(isi);
      akar.appendChild(Input.button(UI.icon('rumah', 34) + STR.hasil.beranda, 'kertas pojok-keluar', function () { Scenes.go('judul'); }, { id: 'pojok-keluar' }));
    },
    /* ===== murid di perangkat ini ===== */
    tab_murid: function (isi) {
      var T = STR.pojok, d = Save.data, pr = d.profil;
      isi.innerHTML = '';
      if (!pr) { isi.appendChild(U.h('p', 'pojok-teks', T.kosong)); Guru._arsip(isi); return; }
      var selesai = [0, 1, 2, 3, 4, 5].filter(function (b) { return Save.selesaiBab(b); });
      var bab = selesai.length ? selesai[selesai.length - 1] : 0;
      isi.appendChild(U.h('div', 'pojok-ringkas', '<b>' + Save.nama() + '</b> · ' + T.level + ': <b>' + STR.level.nama[pr.level] + '</b> · ' + T.bab + ': <b>' + selesai.length + '/6</b> · ' + T.bulir + ': <b>' + d.bulir + '</b>'));
      var c = U.h('div', 'pojok-gulir'); c.innerHTML = Hasil.catatanGuru(Math.max(1, bab), pr.level, d.bab[bab] || {}); isi.appendChild(c);
      var aksi = U.h('div', 'pojok-aksi');
      /* ganti level: bab yang belum selesai dimainkan dari awal di level baru */
      [1, 2, 3].forEach(function (lv) {
        var b = Input.button(T.ganti + ' ' + STR.level.nama[lv], lv === pr.level ? 'padi' : 'kertas', function () {
          if (lv === pr.level) return;
          if (!pr.levelAwal) pr.levelAwal = pr.level;
          (pr.gantiLevel = pr.gantiLevel || []).push(lv);
          pr.level = lv; Save.data.kuota = {}; Save.save(); UI.toast(T.diganti + ' ' + STR.level.nama[lv]); Guru.tab_murid(isi);
        }, { id: 'ganti-' + lv });
        aksi.appendChild(b);
      });
      /* lanjut dari bab tertentu: bab sebelumnya ditandai selesai supaya Continue membuka bab itu */
      var pilih = U.h('div', 'pojok-aksi');
      pilih.appendChild(U.h('span', 'pojok-label', T.mulaiDari));
      ['Prologue', 'Ch. 1', 'Ch. 2', 'Ch. 3', 'Ch. 4', 'Epilogue'].forEach(function (n, i) {
        pilih.appendChild(Input.button(n, 'kertas', function () {
          for (var k = 0; k < 6; k++) { if (k < i) Save.catatBab(k, { selesai: true }); else if (Save.data.bab[k]) Save.data.bab[k].selesai = false; }
          Save.save(); UI.toast(T.siapLanjut + ' ' + n); Guru.tab_murid(isi);
        }, { id: 'dari-' + i }));
      });
      var hapus = U.h('div', 'pojok-aksi'), yakin = false;
      var bh = Input.button(T.hapus, 'batik', function () {
        if (!yakin) { yakin = true; bh.querySelector('.lbl').textContent = T.hapusYakin; return; }
        Save.newStudent(); UI.applySettings(); UI.toast(T.terhapus); Guru.tab_murid(isi);
      }, { id: 'hapus-profil' });
      hapus.appendChild(bh);
      isi.appendChild(aksi); isi.appendChild(pilih); isi.appendChild(hapus);
      Guru._arsip(isi);
    },
    /* catatan murid sebelumnya di perangkat ini (diarsipkan otomatis saat permainan baru dimulai) */
    _arsip: function (isi) {
      var T = STR.pojok, a = GuruData.muat().arsip || [];
      if (!a.length) return;
      var w = U.h('div', 'pojok-arsip', '<div class="pojok-label">' + T.arsip + ' <small>(' + T.arsipNote + ')</small></div>');
      a.forEach(function (x, i) {
        var pr = x.data.profil || {}, nama = String(pr.nama || '?').replace(/[<>&"]/g, '');
        w.appendChild(Input.button(nama + ' · ' + (STR.level.nama[pr.level] || '?') + ' · ' + x.waktu, 'kertas', function () {
          var o = UI.overlay(T.arsip + ': ' + nama, 'info-panel catatan-panel');
          o.body.innerHTML = Hasil.catatanGuru(5, pr.level || 1, {}, x.data);
          o.body.appendChild(Input.button(STR.baca.tutup, 'sawah lebar', function () { o.close(); }, { id: 'arsip-tutup' }));
        }, { id: 'arsip-' + i }));
      });
      isi.appendChild(w);
    },
    /* ===== Lumbung Padi Kelas ===== */
    tab_lumbung: function (isi) {
      var T = STR.pojok, d = GuruData.muat(), A2 = GuruData.atur(), total = GuruData.totalLumbung();
      isi.innerHTML = '';
      var kiri = U.h('div', 'lumbung-kiri', lumbungSvg(total / A2.targetLumbung) + '<div class="lumbung-total">' + total + ' / ' + A2.targetLumbung + '</div>');
      var kanan = U.h('div', 'lumbung-kanan');
      var daftar = U.h('div', 'lumbung-daftar pojok-gulir');
      daftar.innerHTML = d.lumbung.length ? d.lumbung.map(function (x, i) { return '<div class="lumbung-baris"><span>' + x.nama + '</span><b>' + x.bulir + '</b></div>'; }).join('') : '<p class="pojok-teks">' + T.lumbungKosong + '</p>';
      var form = U.h('div', 'lumbung-form');
      var nama = U.h('input', 'input-nama'); nama.placeholder = T.kelompok; nama.maxLength = 24; nama.setAttribute('aria-label', T.kelompok);
      var jumlah = U.h('input', 'input-nama'); jumlah.type = 'number'; jumlah.min = 0; jumlah.max = 999; jumlah.placeholder = '0'; jumlah.setAttribute('aria-label', T.bulir);
      [nama, jumlah].forEach(function (x) { x.addEventListener('keydown', function (e) { e.stopPropagation(); }); });
      form.appendChild(nama); form.appendChild(jumlah);
      form.appendChild(Input.button(T.tambah, 'emas', function () {
        var n = nama.value.replace(/[<>&"]/g, '').trim() || (T.kelompok + ' ' + (d.lumbung.length + 1)), b = Math.max(0, Math.min(999, Math.round(+jumlah.value || 0)));
        if (!b) { jumlah.focus(); return; }
        d.lumbung.push({ nama: n, bulir: b }); GuruData.simpan(); Aud.sfx('bulir'); Guru.tab_lumbung(isi);
      }, { id: 'lumbung-tambah' }));
      var bar = U.h('div', 'pojok-aksi');
      if (Save.data.profil) bar.appendChild(Input.button(T.tambahPerangkat + ' (' + Save.data.bulir + ')', 'sawah', function () { d.lumbung.push({ nama: T.perangkat + ' ' + (d.lumbung.length + 1), bulir: Save.data.bulir }); GuruData.simpan(); Aud.sfx('bulir'); Guru.tab_lumbung(isi); }, { id: 'lumbung-perangkat' }));
      bar.appendChild(Input.button(T.proyektor, 'emas', function () { Guru.proyektor(); }, { id: 'lumbung-proyektor' }));
      var yakin = false, bk = Input.button(T.kosongkan, 'batik', function () { if (!yakin) { yakin = true; bk.querySelector('.lbl').textContent = T.hapusYakin; return; } d.lumbung = []; GuruData.simpan(); Guru.tab_lumbung(isi); }, { id: 'lumbung-kosongkan' });
      bar.appendChild(bk);
      kanan.appendChild(daftar); kanan.appendChild(form); kanan.appendChild(bar);
      var w = U.h('div', 'lumbung-wadah'); w.appendChild(kiri); w.appendChild(kanan); isi.appendChild(w);
    },
    /* tampilan besar untuk proyektor: hanya total kelas dan lumbung, tanpa nama murid */
    proyektor: function () {
      var T = STR.pojok, A2 = GuruData.atur(), total = GuruData.totalLumbung();
      var o = UI.overlay(T.lumbungJudul, 'proyektor');
      o.body.innerHTML = '<div class="proyektor-isi">' + lumbungSvg(total / A2.targetLumbung) + '<div><div class="proyektor-angka">' + total + '</div><div class="proyektor-teks" lang="en">' + UI.dwi(T.lumbungKalimat) + '</div></div></div>';
      o.body.appendChild(Input.button(STR.baca.tutup, 'sawah lebar', function () { o.close(); }, { id: 'proyektor-tutup' }));
      Aud.sfx('fanfare', 3);
    },
    /* ===== pengaturan ===== */
    tab_atur: function (isi) {
      var T = STR.pojok, d = GuruData.muat(), A2 = GuruData.atur();
      isi.innerHTML = '';
      isi.appendChild(UI.switchRow(T.checkpoint, function () { return GuruData.atur().checkpointAktif; }, function (v) { d.checkpoint = v; GuruData.simpan(); }, 'sw-checkpoint', T.checkpointNote));
      var row = U.h('div', 'swrow'); row.innerHTML = '<span class="swlbl">' + T.kode + '<small>' + T.kodeNote + '</small></span>';
      var kode = U.h('input', 'input-nama cp-kode'); kode.value = A2.kodeCheckpoint; kode.maxLength = 12; kode.setAttribute('aria-label', T.kode);
      kode.addEventListener('keydown', function (e) { e.stopPropagation(); });
      kode.addEventListener('change', function () { var v = kode.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase(); if (v) { d.kode = v; GuruData.simpan(); kode.value = v; UI.toast(T.tersimpan); } });
      row.appendChild(kode); isi.appendChild(row);
      isi.appendChild(U.h('p', 'pojok-teks', T.catatanPin));
    },
    exit: function () { }
  };
  Scenes.add('guru', Guru);
  root.Guru = Guru;
})(window);
