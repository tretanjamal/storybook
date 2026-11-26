/* UI: ikon kode (garis Tinta Nila 4 px, tanpa emoji), deret ikon pojok, panel halaman buku (overlay), Pengaturan, toast, tab, potret.
   Kerangka dari Lompat Waktu; tampilan "Pita Pembatas Buku" dari mockup Fase 0 (GDD §11). */
(function (root) {
  var N = '#22314F', E = '#E8A92A', K = '#FBF3E1', H = '#1F6B4A', P = '#7CC14A', B = '#B8352A', L = '#DDEFF5';
  var G = 'fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  function isi(w) { return 'fill="' + w + '" stroke="' + N + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'; }
  var ICON = {
    soundOn: '<path d="M8 19h8l10-8v26l-10-8H8z" ' + isi(E) + '/><path d="M32 18a8 8 0 0 1 0 12M36 13a14 14 0 0 1 0 22" ' + G + '/>',
    soundOff: '<path d="M8 19h8l10-8v26l-10-8H8z" ' + isi(K) + '/><path d="M32 18l10 12M42 18l-10 12" ' + G + '/>',
    full: '<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30" ' + G + '/>',
    fullExit: '<path d="M18 8v10H8M30 8v10h10M18 40V30H8M30 40V30h10" ' + G + '/>',
    /* gerigi 8 gigi dengan lubang tengah */
    gear: '<path d="M38.3 19.6L43.6 20L43.6 28L38.3 28.4L37.3 31L40.7 35.1L35.1 40.7L31 37.3L28.4 38.3L28 43.6L20 43.6L19.6 38.3L17 37.3L12.9 40.7L7.3 35.1L10.7 31L9.7 28.4L4.4 28L4.4 20L9.7 19.6L10.7 17L7.3 12.9L12.9 7.3L17 10.7L19.6 9.7L20 4.4L28 4.4L28.4 9.7L31 10.7L35.1 7.3L40.7 12.9L37.3 17Z" ' + isi(K) + '/><circle cx="24" cy="24" r="6.5" ' + isi(E) + '/>',
    kamus: '<path d="M11 7h23a4 4 0 0 1 4 4v30H15a4 4 0 0 1-4-4z" ' + isi(E) + '/><path d="M11 37a4 4 0 0 1 4-4h23" ' + G + ' stroke-width="3"/><path d="M18 27l6-15 6 15M20.5 22h7" ' + G + ' stroke-width="3.5"/>',
    lipat: '<path d="M11 30l13-13 13 13" ' + G + ' stroke-width="6"/>',
    buku: '<path d="M24 12C19 8 12 7 6 8v28c6-1 13 0 18 4 5-4 12-5 18-4V8c-6-1-13 0-18 4z" ' + isi(K) + '/><path d="M24 12v28" ' + G + '/><path d="M11 16h7M11 22h7M30 16h7M30 22h7" ' + G + ' stroke-width="3"/>',
    peta: '<path d="M4 40L18 14l8 12 5-7 13 21z" ' + isi(P) + '/><circle cx="18" cy="14" r="4" fill="' + E + '" stroke="' + N + '" stroke-width="3"/>',
    pause: '<rect x="13" y="10" width="7" height="28" rx="2" ' + isi(K) + '/><rect x="28" y="10" width="7" height="28" rx="2" ' + isi(K) + '/>',
    bulir: '<ellipse cx="24" cy="25" rx="11" ry="17" transform="rotate(22 24 25)" fill="' + E + '" stroke="' + N + '" stroke-width="4"/><path d="M19 13q6 10 8 24" ' + G + ' stroke-width="3"/>',
    dengar: '<path d="M8 19h8l10-8v26l-10-8H8z" ' + isi(E) + '/><path d="M32 18a8 8 0 0 1 0 12M36 13a14 14 0 0 1 0 22" ' + G + '/>',
    lensa: '<circle cx="20" cy="20" r="13" fill="' + L + '" stroke="' + N + '" stroke-width="4"/><circle cx="20" cy="20" r="9" fill="none" stroke="' + E + '" stroke-width="3"/><path d="M29.5 29.5L42 42" fill="none" stroke="' + N + '" stroke-width="8" stroke-linecap="round"/><path d="M29.5 29.5L42 42" fill="none" stroke="#C9A35A" stroke-width="4" stroke-linecap="round"/><path d="M14 15q3-4 8-4" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>',
    halaman: '<path d="M12 6h18l8 8v28H12z" ' + isi(K) + '/><path d="M30 6v8h8M18 22h12M18 28h12M18 34h8" ' + G + ' stroke-width="3"/>',
    cek: '<path d="M10 25l9 9 19-20" ' + G + ' stroke-width="6"/>',
    centang: '<circle cx="24" cy="24" r="19" ' + isi(P) + '/><path d="M15 25l7 7 12-14" ' + G + '/>',
    panah: '<path d="M6 24h32M28 13l11 11-11 11" fill="none" stroke="' + N + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    gembok: '<rect x="11" y="21" width="26" height="20" rx="4" ' + isi(K) + '/><path d="M16 21v-6a8 8 0 0 1 16 0v6" ' + G + '/>',
    rumah: '<path d="M7 24L24 9l17 15M12 21v18h24V21" ' + isi(K) + '/><rect x="20" y="28" width="8" height="11" fill="' + N + '"/>',
    daun: '<path d="M10 40C10 20 22 8 40 8c0 20-12 32-30 32z" ' + isi(P) + '/><path d="M12 38L30 20" ' + G + ' stroke-width="3"/>',
    daunKosong: '<path d="M10 40C10 20 22 8 40 8c0 20-12 32-30 32z" ' + isi(K) + '/>',
    petunjuk: '<path d="M24 6c-8 0-13 6-13 13 0 5 3 8 5 10 1 1 2 3 2 5h12c0-2 1-4 2-5 2-2 5-5 5-10 0-7-5-13-13-13z" ' + isi(E) + '/><path d="M18 40h12M20 44h8" ' + G + '/>',
    ulang: '<path d="M38 24a14 14 0 1 1-4-10" ' + G + '/><path d="M36 6v9h-9" ' + G + '/>',
    tutup: '<path d="M13 13l22 22M35 13L13 35" ' + G + ' stroke-width="6"/>',
    bintang: '<path d="M24 5l5.8 12.2 13.2 1.8-9.7 9.3 2.5 13.4L24 35.2l-11.8 6.5 2.5-13.4L5 19l13.2-1.8z" ' + isi(E) + '/>',
    kartu: '<rect x="9" y="6" width="30" height="36" rx="4" ' + isi(K) + '/><circle cx="24" cy="19" r="6" ' + isi(E) + '/><path d="M15 34c2-5 5-7 9-7s7 2 9 7" ' + G + '/>',
    /* wajah perasaan untuk soal bergambar (Explorer) */
    wajah_baik: '<circle cx="24" cy="24" r="19" ' + isi('#FFD98A') + '/><circle cx="17" cy="21" r="2.6" fill="' + N + '"/><circle cx="31" cy="21" r="2.6" fill="' + N + '"/><path d="M15 29q9 8 18 0" ' + G + '/><path d="M33 33l5 3-3 4" fill="' + B + '" stroke="' + N + '" stroke-width="2.5"/>',
    wajah_marah: '<circle cx="24" cy="24" r="19" ' + isi('#F2A07B') + '/><path d="M13 16l8 4M35 16l-8 4" ' + G + '/><circle cx="17" cy="23" r="2.6" fill="' + N + '"/><circle cx="31" cy="23" r="2.6" fill="' + N + '"/><path d="M16 35q8-6 16 0" ' + G + '/>',
    wajah_sedih: '<circle cx="24" cy="24" r="19" ' + isi('#BFD3E6') + '/><path d="M14 18l7-3M34 18l-7-3" ' + G + ' stroke-width="3"/><circle cx="17" cy="23" r="2.6" fill="' + N + '"/><circle cx="31" cy="23" r="2.6" fill="' + N + '"/><path d="M16 34q8-6 16 0" ' + G + '/><path d="M32 27q2 4 0 6-2-2 0-6z" fill="#5AA9E6" stroke="' + N + '" stroke-width="2"/>',
    matahari: '<circle cx="24" cy="24" r="10" ' + isi(E) + '/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4" ' + G + '/>',
    wajah_matahari: '<circle cx="24" cy="24" r="11" ' + isi(E) + '/><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M9 39l4-4M35 13l4-4" ' + G + '/><path d="M6 44q18-8 36 0" fill="none" stroke="#C98F52" stroke-width="5" stroke-linecap="round"/>',
    wajah_hujan: '<path d="M12 28a8 8 0 0 1 2-15 11 11 0 0 1 21 2 7 7 0 0 1 1 13z" ' + isi('#DDE6F0') + '/><path d="M15 34l-3 7M24 34l-3 7M33 34l-3 7" stroke="#3A7BC8" stroke-width="4" stroke-linecap="round"/>',
    bendera: '<path d="M14 44V6" ' + G + '/><path d="M14 8h22l-6 7 6 7H14z" ' + isi(B) + '/>',
    wajah_gembira: '<circle cx="24" cy="24" r="19" ' + isi('#FFD98A') + '/><path d="M14 21q3-4 6 0M28 21q3-4 6 0" ' + G + '/><path d="M14 27h20q-2 10-10 10t-10-10z" fill="#fff" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>'
  };
  /* potret Bulir dan pencerita dari kode (tanpa berkas) */
  var POTRET_KODE = {
    bulir: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="#F7DDB0"/><circle cx="60" cy="64" r="44" fill="#FFE9A8" opacity=".55"/><ellipse cx="60" cy="66" rx="27" ry="38" fill="' + E + '" stroke="' + N + '" stroke-width="5"/><path d="M47 44q8-8 18-4" fill="none" stroke="#FFF3C4" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="66" rx="5" ry="7" fill="' + N + '"/><ellipse cx="70" cy="66" rx="5" ry="7" fill="' + N + '"/><circle cx="52" cy="63" r="2" fill="#fff"/><circle cx="72" cy="63" r="2" fill="#fff"/>{MULUT}<ellipse cx="43" cy="76" rx="5" ry="3" fill="' + B + '" opacity=".35"/><ellipse cx="77" cy="76" rx="5" ry="3" fill="' + B + '" opacity=".35"/><path d="M64 29q8-16 22-14q-6 14-22 14z" fill="' + P + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/></svg>',
    narasi: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="#F7DDB0"/><path d="M60 40C50 32 34 30 20 32v52c14-2 30 0 40 8 10-8 26-10 40-8V32c-14-2-30 0-40 8z" fill="' + B + '" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><path d="M60 44C52 38 38 37 27 38v40c11-1 24 1 33 7 9-6 22-8 33-7V38c-11-1-25 0-33 6z" fill="' + K + '" stroke="' + N + '" stroke-width="3"/><path d="M60 44v41M34 50h16M34 58h16M70 50h16M70 58h16" fill="none" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="28" r="7" fill="' + E + '" stroke="' + N + '" stroke-width="3"/></svg>'
  };
  var MULUT = { senang: '<path d="M50 80q10 9 20 0" fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>', pikir: '<ellipse cx="62" cy="82" rx="4" ry="3" fill="' + N + '"/>', sorak: '<ellipse cx="60" cy="82" rx="7" ry="6" fill="' + N + '"/>', sedih: '<path d="M51 86q9-7 18 0" fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>' };
  var PETA_EKS = { khawatir: 'sedih', berpikir: 'pikir', kaget: 'sorak' };

  function gambar(kunci, kelas, size) {
    var g = root.ASET && ASET.img && ASET.img[kunci];
    return g ? '<img class="' + kelas + '" alt="" draggable="false"' + (size ? ' width="' + size + '" height="' + size + '"' : '') + ' src="assets/img/' + g + '">' : '';
  }
  function icon(name, size) { return '<svg class="ico" viewBox="0 0 48 48" width="' + (size || 42) + '" height="' + (size || 42) + '" aria-hidden="true" focusable="false">' + ICON[name] + '</svg>'; }
  /* tangan penunjuk: gambar kertas kreator (assets/masuk/2d/hand_cursor.png), cadangan SVG bila belum ada */
  var TANGAN = root.ASET && ASET.img && ASET.img.tangan_penunjuk ? '<img alt="" draggable="false" src="assets/img/' + ASET.img.tangan_penunjuk + '">' : '<svg viewBox="0 0 96 110" aria-hidden="true"><path d="M30 70V36c0-4 6-4 6 0v18-24c0-4 6-4 6 0v24-20c0-4 6-4 6 0v22-14c0-4 6-4 6 0v26c0 12-6 20-18 20h-4c-8 0-12-4-16-10L6 54c-3-4 2-8 6-5l8 8V40c0-4 6-4 6 0z" transform="rotate(-24 40 60)" fill="#FFFFFF" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><path d="M58 86l10 10" stroke="' + E + '" stroke-width="10" stroke-linecap="round"/></svg>';

  var UI = {
    icon: icon, gambar: gambar, ICON: ICON, TANGAN: TANGAN,
    /* url potret tokoh: gambar kreator (assets/img/por_<tokoh>_<eks>.webp) atau potret kode */
    potret: function (tokoh, eks) {
      var img = root.ASET && ASET.img || {};
      if (tokoh === 'hero') tokoh = Save.hero();
      if (tokoh === 'raja') tokoh = 'raja_gagak';
      if (POTRET_KODE[tokoh]) {
        var e = PETA_EKS[eks] || eks || 'senang';
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(POTRET_KODE[tokoh].replace('{MULUT}', MULUT[e] || MULUT.senang));
      }
      var k = 'por_' + tokoh + '_' + (eks || 'senang');
      if (img[k]) return 'assets/img/' + img[k];
      var lain = Object.keys(img).filter(function (n) { return n.indexOf('por_' + tokoh + '_') === 0; })[0];
      return lain ? 'assets/img/' + img[lain] : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(POTRET_KODE.narasi);
    },
    iconButton: function (name, cls, onTap, o) { o = o || {}; return Input.button(icon(name, o.size), 'ibtn ' + (cls || 'kertas'), onTap, o); },
    prefersReduced: !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches),
    kurangi: false,
    applySettings: function () {
      var s = Save.data.settings, b = document.body;
      Aud.setMuted(s.mute);
      UI.kurangi = s.reduce || s.tenang || UI.prefersReduced;
      b.classList.toggle('reduce', UI.kurangi);
      b.classList.toggle('teks-besar', s.teks === 'besar');
      b.classList.toggle('font-mudah', s.fontMudah);
      b.classList.toggle('kontras', s.kontras);
      b.classList.toggle('tanpa-id', !s.bantuId);
      if (Aud.tenang) Aud.tenang(s.tenang);
    },
    /* baris bahasa: kalimat Inggris + bantuan Indonesia (disembunyikan lewat body.tanpa-id) */
    dwi: function (l, nama) {
      var en = U.fmt(l.en, { name: nama || Save.nama() }), id = l.id ? U.fmt(l.id, { name: nama || Save.nama() }) : '';
      return '<span class="en">' + en + '</span>' + (id ? '<span class="id" lang="id">' + id + '</span>' : '');
    },

    iconBar: function (parent) {
      var bar = U.h('div', 'iconbar');
      var snd = UI.iconButton(Save.data.settings.mute ? 'soundOff' : 'soundOn', 'kertas', function () {
        Save.data.settings.mute = !Save.data.settings.mute; Save.save(); UI.applySettings(); refresh();
      }, { id: 'sound' });
      bar.appendChild(snd);
      var fs = null;
      if (FS.supported()) {
        fs = UI.iconButton(FS.isFull() ? 'fullExit' : 'full', 'kertas', function () { FS.toggle(function () { UI.toast(STR.icons.fsDenied); }); }, { id: 'fullscreen' });
        bar.appendChild(fs);
      }
      var lb = UI.iconButton('gear', 'kertas', function () { UI.settings(); }, { id: 'settings' });
      bar.appendChild(lb);
      function refresh() {
        var m = Save.data.settings.mute;
        snd.innerHTML = '<span class="lbl">' + icon(m ? 'soundOff' : 'soundOn') + '</span>';
        snd.setAttribute('aria-label', m ? STR.icons.soundOff : STR.icons.soundOn);
        if (fs) { var f = FS.isFull(); fs.innerHTML = '<span class="lbl">' + icon(f ? 'fullExit' : 'full') + '</span>'; fs.setAttribute('aria-label', f ? STR.icons.fullExit : STR.icons.full); }
        lb.setAttribute('aria-label', STR.icons.settings);
      }
      refresh();
      /* satu pendengar layar penuh untuk seluruh sesi (sebelumnya menumpuk tiap kali layar judul dibuka) */
      if (!UI._fsDaftar) { UI._fsDaftar = true; FS.onChange(function () { if (UI.refreshIcons) UI.refreshIcons(); }); }
      UI.refreshIcons = refresh;
      parent.appendChild(bar);
      return bar;
    },

    /* panel halaman buku. Mengembalikan {el, body, panel, close} */
    overlay: function (title, cls, ringan) {
      var ov = U.h('div', 'overlay' + (ringan ? ' ringan' : '')), panel = U.h('div', 'panel ' + (cls || '')), opener = document.activeElement;
      panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', title.replace(/<[^>]+>/g, ''));
      document.getElementById('scene-root').inert = true;
      document.querySelectorAll('.overlay').forEach(function (x) { x.inert = true; });
      panel.innerHTML = '<div class="phead">' + title + '</div>';
      var body = U.h('div', 'pbody'); panel.appendChild(body); ov.appendChild(panel);
      document.getElementById('stage').appendChild(ov);
      var api = {
        el: ov, body: body, panel: panel,
        close: function () {
          if (ov.parentNode) ov.parentNode.removeChild(ov);
          var rest = document.querySelectorAll('.overlay');
          if (rest.length) rest[rest.length - 1].inert = false; else document.getElementById('scene-root').inert = false;
          if (opener && opener.isConnected && !opener.disabled) opener.focus({ preventScroll: true });
          if (api.onClose) api.onClose();
        }
      };
      return api;
    },
    closeOverlays: function () {
      document.querySelectorAll('.overlay').forEach(function (x) { x.parentNode.removeChild(x); });
      document.getElementById('scene-root').inert = false;
    },
    switchRow: function (label, get, set, id, note) {
      var row = U.h('div', 'swrow');
      row.innerHTML = '<span class="swlbl">' + label + (note ? '<small>' + note + '</small>' : '') + '</span>';
      var b = Input.button('', 'switch', function () { set(!get()); paint(); }, { id: id, aria: label });
      function paint() {
        var on = get();
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.innerHTML = '<span class="knob"></span><span class="swtxt">' + (on ? STR.settings.on : STR.settings.off) + '</span>';
      }
      paint(); row.appendChild(b);
      return row;
    },
    /* sakelar kenyamanan yang dipakai di Pengaturan dan layar Atur Kenyamanan */
    barisNyaman: function (wadah, onUbah) {
      var s = Save.data.settings, T = STR.nyaman;
      function ubah() { Save.save(); UI.applySettings(); if (onUbah) onUbah(); }
      var tr = U.h('div', 'swrow');
      tr.innerHTML = '<span class="swlbl">' + T.teks + '</span>';
      var tb = Input.button(T.teksPilih[s.teks], 'kertas pilihan', function () { s.teks = s.teks === 'normal' ? 'besar' : 'normal'; tb.querySelector('.lbl').textContent = T.teksPilih[s.teks]; ubah(); }, { id: 'teks', aria: T.teks });
      tr.appendChild(tb); wadah.appendChild(tr);
      wadah.appendChild(UI.switchRow(T.font, function () { return s.fontMudah; }, function (v) { s.fontMudah = v; ubah(); }, 'sw-font'));
      wadah.appendChild(UI.switchRow(T.kontras, function () { return s.kontras; }, function (v) { s.kontras = v; ubah(); }, 'sw-kontras'));
      wadah.appendChild(UI.switchRow(T.tenang, function () { return s.tenang; }, function (v) { s.tenang = v; ubah(); }, 'sw-tenang', T.tenangNote));
      wadah.appendChild(UI.switchRow(T.bantuId, function () { return s.bantuId; }, function (v) { s.bantuId = v; ubah(); }, 'sw-id', T.bantuIdNote));
      wadah.appendChild(UI.switchRow(T.baca, function () { return s.bacaOtomatis; }, function (v) { s.bacaOtomatis = v; ubah(); }, 'sw-baca', T.bacaNote));
    },
    settings: function (onClose) {
      var o = UI.overlay(STR.settings.title, 'settings');
      var s = Save.data.settings, T2 = STR.settings;
      var kol = U.h('div', 'atur-kolom'), kiri = U.h('div', ''), kanan = U.h('div', '');
      kiri.appendChild(UI.switchRow(T2.sound, function () { return !s.mute; }, function (v) { s.mute = !v; Save.save(); UI.applySettings(); if (UI.refreshIcons) UI.refreshIcons(); }, 'sw-sound'));
      kiri.appendChild(UI.switchRow(T2.voice, function () { return s.voice !== false; }, function (v) { s.voice = v; Save.save(); if (!v) Voice.stop(); }, 'sw-voice', T2.voiceNote));
      var rd = UI.switchRow(T2.reduce, function () { return s.reduce || UI.prefersReduced; }, function (v) { s.reduce = v; Save.save(); UI.applySettings(); }, 'sw-reduce');
      if (UI.prefersReduced) rd.querySelector('button').disabled = true;
      kiri.appendChild(rd);
      var kr = U.h('div', 'swrow'), urut = ['auto', 'hemat', 'sedang', 'tinggi'];
      kr.innerHTML = '<span class="swlbl">' + T2.kualitas + '<small>' + T2.kualitasNote + '</small></span>';
      var kb = Input.button(T2.kualitasPilih[s.kualitas] || T2.kualitasPilih.auto, 'kertas pilihan', function () {
        var nama = urut[(urut.indexOf(s.kualitas) + 1) % urut.length];
        Dunia.aturTingkat(nama);
        kb.querySelector('.lbl').textContent = T2.kualitasPilih[nama];
      }, { id: 'kualitas', aria: T2.kualitas });
      kr.appendChild(kb); kiri.appendChild(kr);
      var row = U.h('div', 'swrow'), sure = false;
      row.innerHTML = '<span class="swlbl">' + T2.fresh + '<small>' + T2.freshNote + '</small></span>';
      var del = Input.button(T2.freshBtn, 'batik hapus', function () {
        if (!sure) { sure = true; del.querySelector('.lbl').textContent = T2.freshSure; return; }
        Save.newStudent(); UI.applySettings(); Scenes.go('judul');
      }, { id: 'new-student' });
      row.appendChild(del); kiri.appendChild(row);
      UI.barisNyaman(kanan);
      kol.appendChild(kiri); kol.appendChild(kanan); o.body.appendChild(kol);
      var close = Input.button(T2.close, 'sawah lebar', function () { o.close(); }, { id: 'close' });
      o.body.appendChild(close);
      o.onClose = onClose;
      setTimeout(function () { close.focus(); }, 30);
      return o;
    },
    toast: function (text) {
      var t = U.h('div', 'toast', text);
      document.getElementById('stage').appendChild(t);
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
    },
    tabs: function (parent, pages, kelasIsi) {
      var tabs = U.h('div', 'ttabs'), isiEl = U.h('div', kelasIsi || 'tab-isi');
      tabs.setAttribute('role', 'tablist');
      function pick(p) {
        isiEl.innerHTML = p.html();
        tabs.querySelectorAll('.btn').forEach(function (b) { var on = b.dataset.id === 'tab-' + p.id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      }
      pages.forEach(function (p) {
        var b = Input.button(p.label, 'kertas', function () { pick(p); }, { id: 'tab-' + p.id });
        b.setAttribute('role', 'tab');
        tabs.appendChild(b);
      });
      parent.appendChild(tabs); parent.appendChild(isiEl);
      pick(pages[0]);
      return isiEl;
    }
  };
  root.UI = UI;
})(window);
