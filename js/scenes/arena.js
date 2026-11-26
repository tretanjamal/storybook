/* Arena (dari Lompat Waktu): kerangka bersama Prolog dan semua bab. Hero + Bulir di dunia, HUD "Pita Pembatas Buku", sasaran yang bisa
   diketuk (tombol DOM di atas posisi 3D, jadi sentuh, mouse, Tab, Enter, dan bot memakai jalur yang sama), balon dialog dwibahasa,
   tombol Lensa Cerita, kartu misi, tangan penunjuk setelah 8 detik diam, Buku Petunjuk, dan jeda. */
(function (root) {
  var ls = {}, ka = {}, am = {};
  var TITIK_LANJUT = { lx: 840, ly: 640 }, TITIK_LENSA = { lx: 1126, ly: 610 };

  function tersembunyi(p) {
    return p.x < 40 || p.x > 1240 || p.y < 40 || p.y > 680 || (p.x < 550 && p.y < 200) || (p.x < 250 && p.y > 280 && p.y < 510) || (p.x > 890 && p.y < 95) || (p.x < 1000 && p.y > 570) || (p.x > 1050 && p.y > 470);
  }
  function amankan(p, q) {
    var x = Math.max(70, Math.min(1210, p.x)), y = Math.max(70, Math.min(530, p.y));
    if (x < 560 && y < 250) y = 250; if (x > 880 && y < 140) y = 140; if (x > 1020 && y > 430) y = 430; if (x < 250 && y > 280 && y < 510) x = 250;
    q.x = x; q.y = y;
  }
  function namaTokoh(t) { return t === 'hero' ? Save.nama() : (NASKAH.tokoh[t] || ''); }
  function suaraTokoh(t) { return t === 'hero' ? Save.hero() : (t === 'narasi' ? undefined : t); }

  var A = {
    mati: true, fase: '', kunci: false, sibuk: false,

    /* o: { bab, judul, chips } */
    mulai: function (akar, zona, o) {
      o = o || {};
      A.sesi = (A.sesi || 0) + 1; A.akar = akar; A.zona = zona; A.mati = false; A.kunci = false; A.sibuk = false; A.tanpaGerak = false; A.antrean = null; A.sasaran = {}; A.utama = null;
      A.diamT = 0; A.tombol = {}; A.warga = []; A._langkahSelesai = {}; A._langkahKini = null; A._gerakBisa = null; A.fase = ''; A.tanganPos = null; A.tanganLayar = false; A.tanganKekal = false; A.bab = o.bab || 0; A.dialogAktif = false;
      A._lanjutOk = null; A._luang = null; A._lensaOk = null; A.teksSekarang = null; A.tokohBicara = 'bulir'; A.halaman = []; A._ulangDiberi = {}; A.kameraBebas = false; A.t0 = performance.now();
      var sc = zona.scene;
      Dunia.pakai(sc);
      Kamera.atur(zona.kamera);
      Warna.kosongkan();
      if (zona.warna) zona.warna();
      A.hero = new Tokoh(Save.hero(), zona); A.hero.bunyiLangkah = true;
      sc.add(A.hero.grup);
      /* bayangan hero dan semua warga: satu InstancedMesh, satu draw call */
      A.bayangTokoh = A._bayangTokoh(Dunia.bayangan(0.6), sc, 12);
      A.bulir = new Bulir(1.5); A.bulir.ikuti(A.hero); sc.add(A.bulir.grup);
      if (o.tanpaBulir) A.bulir.grup.visible = false;
      A.partikel = new Partikel(sc, 170);
      A._bangunHud(o);
      Lensa.siapkan(A);
      Dunia.onKetuk = A._ketukTanah;
      A._kd = function (e) {
        if (e.key === 'l' || e.key === 'L') { if (!document.querySelector('.overlay') && !A.kunci) A._ketukLensa(); return; }
        var k = KUNCI[e.key]; if (!k) return; if (document.querySelector('.overlay') || A.kunci) return; A.tombol[k] = true; A.sentuh(); e.preventDefault();
      };
      A._ku = function (e) { var k = KUNCI[e.key]; if (k) A.tombol[k] = false; };
      document.addEventListener('keydown', A._kd); document.addEventListener('keyup', A._ku);
      Input.panahDunia = true;
      document.body.classList.add('main-dunia');   // kursor tangan di tanah (ketuk untuk berjalan)
    },
    tutup: function () {
      A.mati = true;
      Dunia.onKetuk = null;
      Input.panahDunia = false;
      document.body.classList.remove('main-dunia');
      document.removeEventListener('keydown', A._kd); document.removeEventListener('keyup', A._ku);
      Tween.paused = false;
      Warna.U.uLensa.value = 0;
      if (A.zona) { Dunia.buangAdegan(A.zona.scene); A.zona = null; }
      Dunia.scene = null; Dunia.hiasan = null;
    },
    /* waktu bermain bab ini (detik), hanya untuk Catatan Guru */
    detik: function () { return Math.round((performance.now() - A.t0) / 1000); },

    /* ===== HUD ===== */
    _bangunHud: function (o) {
      var h = A.hud = U.h('div', 'hud');
      A.lapisSasaran = U.h('div', 'sasaran-lapis');
      A.akar.appendChild(A.lapisSasaran);
      A.akar.appendChild(h);
      var misi = A.elMisi = U.h('div', 'lapis misi kena');
      misi.innerHTML = '<div class="pita"><span class="pita-teks"></span></div><div class="isi"><div class="kalimat" lang="en"></div><div class="chips"></div></div>';
      misi.querySelector('.pita-teks').textContent = o.judul || '';
      A.elHal = Input.button(UI.icon('halaman', 24) + '<span>0/0</span>', 'kertas polos pita-hal', function () { A.bacaUlang(); }, { id: 'hal', aria: STR.hud.halaman });
      A.elHal.style.display = 'none';
      misi.querySelector('.pita').appendChild(A.elHal);
      /* tombol lipat: hanya pita nama bab (pilihan murid, disimpan di perangkat) */
      A.elLipat = UI.iconButton('lipat', 'kertas polos pita-lipat', function () {
        Save.data.settings.misiRingkas = !Save.data.settings.misiRingkas; Save.save(); A.aturRingkas(); A.sentuh();
      }, { id: 'misi-lipat', size: 26 });
      misi.querySelector('.pita').appendChild(A.elLipat);
      h.appendChild(misi);
      A.aturRingkas();

      var pj = U.h('div', 'iconbar');
      A.elBulir = U.h('div', 'bulir-hitung kena', UI.icon('bulir') + '<span>' + Save.data.bulir + '</span>');
      A.elBulir.setAttribute('aria-label', STR.hud.bulir); A.elBulir.setAttribute('role', 'status');
      pj.appendChild(A.elBulir);
      A.tombolBuku = UI.iconButton('buku', 'kertas', function () { A.bukuPetunjuk(); }, { id: 'buku', aria: STR.hud.buku });
      pj.appendChild(A.tombolBuku);
      pj.appendChild(UI.iconButton('peta', 'kertas', function () { A.peta(); }, { id: 'peta', aria: STR.hud.peta }));
      pj.appendChild(UI.iconButton('pause', 'kertas', function () { A.jeda(); }, { id: 'pause', aria: STR.hud.jeda }));
      h.appendChild(pj);

      A.elPotret = U.h('div', 'lapis potret kena kosong', '<img alt="" draggable="false">');
      h.appendChild(A.elPotret);
      A.elNama = U.h('div', 'nama-bicara');
      var balon = A.elBalon = U.h('div', 'lapis balon kena kosong');
      balon.appendChild(A.elNama);
      A.elTeks = U.h('div', 'btxt');
      A.elTeks.setAttribute('role', 'status'); A.elTeks.setAttribute('aria-live', 'polite'); A.elTeks.setAttribute('lang', 'en');
      balon.appendChild(A.elTeks);
      balon.appendChild(UI.iconButton('dengar', 'kertas dengar', function () { Voice.stop(); if (A.teksSekarang) A._baca(A.teksSekarang); A.sentuh(); }, { id: 'dengar', aria: STR.hud.dengar, size: 36 }));
      A.elLanjut = Input.button(STR.hud.lanjut, 'emas lanjut', function () { if (A._lanjutOk) { var f = A._lanjutOk; A._lanjutOk = null; Voice.stop(); f(); } A.sentuh(); }, { id: 'lanjut' });
      A.elLanjut.style.display = 'none';
      balon.appendChild(A.elLanjut);
      h.appendChild(balon);

      var lw = A.elLensa = U.h('div', 'lapis lensa-wadah');
      A.tombolLensa = Input.button(UI.icon('lensa', 86), 'emas lensa-bulat padam', function () { A.sentuh(); A._ketukLensa(); }, { id: 'lensa', aria: STR.hud.lensa });
      A.labelLensa = U.h('div', 'lensa-label', STR.hud.lensa);
      lw.appendChild(A.tombolLensa); lw.appendChild(A.labelLensa);
      h.appendChild(lw);
      A.lensaBoleh(false);

      /* tombol gerak di layar: tahan untuk berjalan (sama dengan panah keyboard), untuk sentuh dan tetikus */
      var gp = A.elGerak = U.h('div', 'lapis gerak-pad');
      gp.setAttribute('role', 'group'); gp.setAttribute('aria-label', STR.hud.gerak.judul);
      ['atas', 'kiri', 'kanan', 'bawah'].forEach(function (arah) {
        var bt = U.h('button', 'btn ibtn kertas gerak-' + arah, UI.icon('panah', 34));
        bt.type = 'button'; bt.dataset.id = 'gerak-' + arah; bt.setAttribute('aria-label', STR.hud.gerak[arah]);
        function lepas() { A.tombol[arah] = false; bt.classList.remove('tekan'); }
        bt.addEventListener('pointerdown', function (e) {
          e.preventDefault(); e.stopPropagation(); Aud.init(); A.sentuh();
          if (A.kunci || A.tanpaGerak) return;
          try { bt.setPointerCapture(e.pointerId); } catch (x) { }
          A.tombol[arah] = true; bt.classList.add('tekan');
        });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { bt.addEventListener(n, lepas); });
        /* keyboard: Enter/Spasi pada tombol menggeser sebentar */
        bt.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !A.kunci) { e.preventDefault(); A.tombol[arah] = true; } });
        bt.addEventListener('keyup', function (e) { if (e.key === 'Enter' || e.key === ' ') lepas(); });
        gp.appendChild(bt);
      });
      gp.appendChild(U.h('span', 'gerak-tengah', UI.icon('bulir', 30)));
      h.appendChild(gp);

      A.elTangan = U.h('div', 'tangan', UI.TANGAN);
      h.appendChild(A.elTangan);
    },
    misi: function (kalimat, chips) {
      var el = A.elMisi.querySelector('.kalimat'), lama = el.innerHTML;
      el.innerHTML = kalimat ? UI.dwi(kalimat) : '';
      if (chips) A.aturChips(chips);
      /* pita ringkas: titik merah di tombol lipat menandai arahan baru */
      if (Save.data.settings.misiRingkas && kalimat && el.innerHTML !== lama) A.elLipat.classList.add('ada');
    },
    /* pita bab penuh (nama bab, arahan, langkah) atau ringkas (hanya nama bab) */
    aturRingkas: function () {
      if (!A.elMisi) return;
      var r = !!Save.data.settings.misiRingkas;
      A.elMisi.classList.toggle('ringkas', r);
      A.elLipat.setAttribute('aria-label', r ? STR.hud.lipatBuka : STR.hud.lipatTutup);
      A.elLipat.setAttribute('aria-expanded', r ? 'false' : 'true');
      if (!r) A.elLipat.classList.remove('ada');
    },
    /* chips: [{t, kelas: 'selesai'|'kini'|''}] */
    aturChips: function (chips) {
      A.elMisi.querySelector('.chips').innerHTML = chips.map(function (c) {
        return '<span class="chip ' + (c.kelas || '') + '">' + (c.kelas === 'selesai' ? UI.icon('cek', 20) : '') + c.t + '</span>';
      }).join('');
    },
    /* langkah bab: indeks langkah aktif (0 Read, 1 Choose, 2 Challenge, 3 Story Lens) */
    langkah: function (k) {
      var L = STR.hud.langkah, t = [L.baca, L.pilih, L.tantangan, L.lensa];
      /* langkah yang sudah selesai tetap tercentang walau murid kembali membaca (chip tidak mundur) */
      var S = A._langkahSelesai || (A._langkahSelesai = {}); for (var i = 0; i < k; i++) S[i] = true;
      if (A._langkahKini != null && A._langkahKini > k) S[A._langkahKini] = true;   // kembali ke langkah lebih awal: langkah yang ditinggalkan sudah selesai
      A._langkahKini = k;
      A.aturChips(t.map(function (x, i) { return { t: x, kelas: i === k ? 'kini' : (S[i] ? 'selesai' : '') }; }));
    },
    hitungHalaman: function (a, b) {
      A.elHal.style.display = b ? '' : 'none';
      A.elHal.querySelector('span:last-child').textContent = a + '/' + b;
    },
    _baca: function (l) { return Voice.say(l.en, { tokoh: suaraTokoh(A.tokohBicara), eks: A.eksBicara, onWord: A._sorotKata() }); },
    _sorotKata: function () {
      var ws = null;
      return function (i) { ws = ws || A.elTeks.querySelectorAll('.en .w'); for (var k = 0; k < ws.length; k++) ws[k].classList.toggle('on', k === i); };
    },
    /* satu kalimat di balon. l: {en, id}. tokoh: bulir (bawaan), narasi, hero, nadia, bayu, tetua, penjual. Hasil: Promise saat kalimat selesai. */
    kata: function (l, tokoh, eks, o) {
      tokoh = tokoh || 'bulir'; o = o || {};
      var en = U.fmt(l.en, { name: Save.nama() }), id = l.id ? U.fmt(l.id, { name: Save.nama() }) : '';
      return Voice.say(en, { tokoh: suaraTokoh(tokoh), eks: eks, info: o.info, onWord: A._sorotKata(), mulai: function () {
        if (A.mati) return;
        A.teksSekarang = { en: en, id: id }; A.tokohBicara = tokoh; A.eksBicara = eks;
        A.elTeks.innerHTML = '<span class="en">' + en.split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ') + '</span>' + (id ? '<span class="id" lang="id">' + id + '</span>' : '');
        A.elBalon.classList.remove('kosong', 'muncul'); void A.elBalon.offsetWidth; A.elBalon.classList.add('muncul');
        A.elPotret.querySelector('img').src = UI.potret(tokoh, eks || 'senang'); A.elPotret.classList.remove('kosong');
        A.elNama.textContent = namaTokoh(tokoh);
        A.elPotret.classList.remove('nyala'); void A.elPotret.offsetWidth; A.elPotret.classList.add('nyala');
        if (tokoh === 'bulir') { A.bulir.loncat(); A.bulir.ekspresi(eks || 'senang'); }
        var w = tokoh === 'hero' ? A.hero : A.wargaKunci(tokoh);
        if (w) { w.ekspresi(eks || 'senang'); if (w.anim === 'diam') w.main('bicara', 1400); }
        if (o.mulai) o.mulai();
      } });
    },
    wargaKunci: function (k) { for (var i = 0; i < A.warga.length; i++) if (A.warga[i].kunciNaskah === k) return A.warga[i]; return null; },
    tungguBicara: function (min) {
      var sesi = A.sesi;
      return Promise.all([Tween.wait(min || 1), Voice.selesai()]).then(function () { return Tween.wait(1); }).then(function () {
        if (sesi !== A.sesi || A.mati) return new Promise(function () { });
      });
    },
    /* kalimat yang dilanjutkan dengan tombol. baris: [{en,id}] dengan tokoh sama, atau [[tokoh, en, id], ...] */
    dialog: function (baris, tokoh, eks) {
      var daftar = [].concat(baris), i = 0, sesi = A.sesi;
      return new Promise(function (selesai) {
        A.dialogAktif = true;
        function berikut() {
          if (sesi !== A.sesi || A.mati) return;
          if (i >= daftar.length) { A.dialogAktif = false; A.elBalon.classList.remove('ada-lanjut'); A.elLanjut.style.display = 'none'; selesai(); return; }
          var b = daftar[i++], l = Array.isArray(b) ? { en: b[1], id: b[2] } : b, t = Array.isArray(b) ? b[0] : (b.tokoh || tokoh), e = Array.isArray(b) ? b[3] : (b.eks || eks);
          A.kata(l, t, e, { mulai: function () { A.elBalon.classList.add('ada-lanjut'); A.elLanjut.style.display = ''; A._lanjutOk = berikut; if (document.body.classList.contains('kibor')) A.elLanjut.focus(); } });
        }
        berikut();
      });
    },
    /* kartu misi besar di tengah, selesai saat tombol ditekan */
    kartuMisi: function (kecil, l, tombol) {
      return new Promise(function (ok) {
        var k = U.h('div', 'lapis kartu-misi kena', '<div class="kecil">' + kecil + '</div><div class="besar" lang="en">' + UI.dwi(l) + '</div>');
        var b = Input.button(tombol || STR.hud.lanjut, 'emas', function () { k.remove(); A.kunci = kunciLama; ok(); }, { id: 'kartu-misi' });
        var kunciLama = A.kunci; A.kunci = true;
        k.appendChild(b); A.hud.appendChild(k);
        Aud.sfx('popup');
        Voice.say(l.en, { tokoh: 'bulir' });
        setTimeout(function () { b.focus({ preventScroll: true }); }, 40);
      });
    },

    /* ===== Lensa ===== */
    lensaBoleh: function (on) {
      A._lensaBoleh = on;
      A.tombolLensa.classList.toggle('padam', !on);
      A.tombolLensa.setAttribute('aria-disabled', on ? 'false' : 'true');
      if (!on && Lensa.aktif) Lensa.turun();
    },
    lensaSiap: function (on) { A.tombolLensa.classList.toggle('siap', on); },
    tungguLensa: function () { return new Promise(function (ok) { A._lensaOk = ok; }); },
    _ketukLensa: function () {
      if (!A._lensaBoleh) {
        Aud.sfx('gembok');
        A.tombolLensa.classList.remove('goyang'); void A.tombolLensa.offsetWidth; A.tombolLensa.classList.add('goyang');
        return;
      }
      if (Lensa.aktif) Lensa.turun(); else Lensa.naik();
      A.lensaSiap(false);
      if (Lensa.aktif && A._lensaOk) { var f = A._lensaOk; A._lensaOk = null; f(); }
    },

    /* ===== Warga dan efek ===== */
    _bayangTokoh: function (satu, sc, n) {
      var m = new THREE.InstancedMesh(satu.geometry, satu.material, n);
      m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      sc.add(m);
      return m;
    },
    _taruhBayang: function (n, t, skala) {
      var bt = A.bayangTokoh;
      if (!t.grup.visible || n >= bt.instanceMatrix.count) return n;
      var B = A._bayangTmp || (A._bayangTmp = { m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), s: new THREE.Vector3() });
      bt.setMatrixAt(n, B.m.compose(B.p.set(t.x, t.dasarY + 0.05, t.z), B.q, B.s.set(skala, skala, skala)));
      return n + 1;
    },
    tambahWarga: function (kunci, x, z, arah, kunciNaskah) {
      var t = new Tokoh(kunci, A.zona);
      t.kunciNaskah = kunciNaskah || kunci;
      t.taruh(x, z, arah);
      A.zona.scene.add(t.grup);
      A.warga.push(t);
      return t;
    },
    tambahBulir: function (n, x, y, z) {
      Save.data.bulir += n; Save.save();
      var el = A.elBulir.querySelector('span'), awal = +el.textContent, akhir = Save.data.bulir;
      Tween.value(awal, akhir, 420, Ease.easeOutCubic, function (v) { el.textContent = Math.round(v); });
      A.elBulir.classList.remove('denyut'); void A.elBulir.offsetWidth; A.elBulir.classList.add('denyut');
      Aud.sfx('bulir');
      if (x !== undefined) A.partikel.semprot({ x: x, y: y + 0.3, z: z, n: 8 + n * 2, warna: [Warna.PAL.emas, 0xF6CB5E, Warna.PAL.kertas], laju: 1.8, naik: 3.2, ukuran: 0.09 });
    },
    semprotEmas: function (x, y, z, n) { A.partikel.semprot({ x: x, y: y, z: z, n: n || 18, warna: [Warna.PAL.emas, 0xF6CB5E, Warna.PAL.kertas, Warna.PAL.padi], laju: 2.4, naik: 3.6, ukuran: 0.1 }); },

    /* ===== Halaman cerita ===== */
    /* baca satu halaman: panel buku, bulir +1 untuk membaca dan +1 bila memakai dukungan (dengar atau glosarium) */
    baca: function (idHal, o) {
      o = o || {};
      A.sembunyikanTangan();
      var kunciLama = A.kunci; A.kunci = true;
      if (A.halaman.indexOf(idHal) < 0) A.halaman.push(idHal);
      return Baca.buka(idHal, Object.assign({ nomor: A.halaman.indexOf(idHal) + 1, jumlah: o.jumlah }, o)).then(function (r) {
        A.kunci = kunciLama;
        if (r.kosong) return r;
        /* membaca +1, dukungan +1; membaca ulang +1 sekali per halaman (GDD §6, Hadiah) */
        A._ulangDiberi = A._ulangDiberi || {};
        if (!o.ulang) A.tambahBulir(1 + (r.dukungan ? 1 : 0), A.hero.x, A.hero.dasarY + 1.6, A.hero.z);
        else if (!A._ulangDiberi[idHal]) { A._ulangDiberi[idHal] = true; A.tambahBulir(1, A.hero.x, A.hero.dasarY + 1.6, A.hero.z); }
        return r;
      });
    },
    bacaUlang: function () {
      if (!A.halaman.length || A.kunci || document.querySelector('.overlay')) return;
      A.baca(A.halaman[A.halaman.length - 1], { ulang: true, jumlah: A.jumlahHalaman });
    },

    /* ===== Sasaran ===== */
    tambahSasaran: function (o) {
      var s = Object.assign({ jari: 0.9, jarak: 0 }, o);
      s.y = o.y !== undefined ? o.y : A.zona.tinggi(o.x, o.z);
      s.yTombol = o.yTombol === undefined ? 0.25 : o.yTombol;
      if (o.cincin !== false) { s.ring = Dunia.cincin(s.jari); s.ring.position.set(s.x, s.y + 0.06, s.z); A.zona.scene.add(s.ring); }
      var el = s.el = U.h('button', 'sasaran' + (o.kelas ? ' ' + o.kelas : ''));
      el.type = 'button'; el.dataset.id = 'sas-' + s.id;
      el.setAttribute('aria-label', s.label || s.nama || s.id);
      if (s.nama) el.appendChild(U.h('span', 'papan-nama', s.nama));
      if (s.tepi) { s.elPanah = U.h('span', 'panah-tepi', UI.icon('panah', 40)); el.appendChild(s.elPanah); }
      el.appendChild(U.h('span', 'gembok-sasaran', UI.icon('gembok', 34)));
      el.addEventListener('pointerdown', function (e) { e.stopPropagation(); Aud.init(); Aud.sfx('pilih'); A.sentuh(); A._terkena = true; });
      el.addEventListener('click', function () { if (!A._terkena) Aud.sfx('pilih'); A._terkena = false; A.ketukSasaran(s); });
      Dunia.keLayar(s.x, s.y + s.yTombol, s.z, ls);
      el.style.transform = 'translate(' + ls.x.toFixed(1) + 'px,' + ls.y.toFixed(1) + 'px)';
      A.lapisSasaran.appendChild(el);
      A.sasaran[s.id] = s;
      return s;
    },
    hapusSasaran: function (id) {
      var s = A.sasaran[id];
      if (!s) return;
      if (s.ring) { A.zona.scene.remove(s.ring); s.ring.traverse(function (o) { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); }
      if (s.el.parentNode) s.el.parentNode.removeChild(s.el);
      delete A.sasaran[id];
    },
    bersihSasaran: function () { Object.keys(A.sasaran).forEach(A.hapusSasaran); },
    tungguSasaran: function (id) { var s = A.sasaran[id]; return new Promise(function (ok) { s.janji = ok; }); },
    ketukSasaran: function (s) {
      if (A.kunci || !A.sasaran[s.id]) return;
      A.sentuh();
      if (s.cegah && s.cegah(s)) return;
      if (A.sibuk) { A.antrean = s; return; }
      A._kerjakan(s);
    },
    _kerjakan: function (s) {
      A.sibuk = true;
      A.sembunyikanTangan();
      var b = s.berdiri;
      (s.tanpaJalan ? Promise.resolve() : A.hero.pergi(b ? b.x : s.x, b ? b.z : s.z, b ? 0 : s.jarak)).then(function () {
        if (A.mati) return;
        if (b || s.jarak || s.tanpaJalan) A.hero.hadap(s.x, s.z);
        return s.kerja ? s.kerja(s) : null;
      }).catch(function (e) { console.error(e); }).then(function () {   // galat di kerja tidak boleh membuat A.sibuk macet
        if (A.mati) return;
        A.sibuk = false;
        if (s.janji) { var j = s.janji; s.janji = null; j(s); }
        var n = A.antrean; A.antrean = null;
        if (n && n !== s && A.sasaran[n.id] === n) A._kerjakan(n);
        else if (A._luang) { var l = A._luang; A._luang = null; l(); }
      });
    },
    _ketukTanah: function (lx, ly) {
      if (A.mati || A.kunci || A.sibuk || A.tanpaGerak || Tween.paused || document.querySelector('.overlay')) return;
      A.sentuh();
      var p = Dunia.dariLayar(lx, ly, A.zona.tinggi);
      if (!p) return;
      var q = A.zona.jalur.terdekat(p.x, p.z);
      Aud.sfx('tap');
      A.partikel.semprot({ x: q.x, y: A.zona.tinggi(q.x, q.z) + 0.1, z: q.z, n: 5, warna: [Warna.PAL.kertas, Warna.PAL.emas], laju: 1.2, naik: 1.2, ukuran: 0.06, umur: 0.45 });
      if (A.hero.anim === 'lensa') A.hero.anim = 'diam';
      A.hero.pergi(q.x, q.z).then(function () { if (Lensa.aktif) A.hero.anim = 'lensa'; });
    },

    /* ===== Penunjuk ===== */
    sentuh: function () {
      A.diamT = 0;
      if ((A.tanganPos || A.tanganLayar) && !A.tanganKekal) A.sembunyikanTangan();
    },
    tunjuk: function (x, y, z, kekal) {
      A.tanganPos = { x: x, y: y, z: z }; A.tanganKekal = !!kekal;
      A.elTangan.style.display = 'block';
      if (A.bulir.grup.visible) A.bulir.tunjuk(x, y + 2.2, z);
    },
    tunjukLayar: function (lx, ly, kekal) {
      A.tanganPos = null; A.tanganLayar = true; A.tanganKekal = !!kekal;
      A.elTangan.style.display = 'block';
      A.elTangan.style.transform = 'translate(' + lx + 'px,' + ly + 'px)';
    },
    sembunyikanTangan: function () {
      A.tanganPos = null; A.tanganLayar = false; A.tanganKekal = false;
      A.elTangan.style.display = 'none';
      if (A.bulir && A.bulir.mode === 'tunjuk') A.bulir.ikuti(A.hero);
    },

    /* ===== Panel ===== */
    bukuPetunjuk: function () {
      A.tombolBuku.classList.remove('ada');
      var T = STR.bukuPetunjuk, o = UI.overlay(T.judul, 'buku-petunjuk');
      o.body.appendChild(U.h('p', 'buku-intro', UI.dwi(T.intro)));
      /* Prolog menunggu murid membuka lalu menutup Buku Petunjuk */
      o.onClose = function () { if (A._bukuOk) { var f = A._bukuOk; A._bukuOk = null; f(); } };
      var d = Save.data, ids = Object.keys(d.petunjuk), kartu = Object.keys(d.kartu);
      var nKata = Object.keys(d.kata).length, jml = function (n) { return n ? ' (' + n + ')' : ''; };
      /* semua petunjuk dan kata ditampilkan; daftar bisa digulir */
      var page = [{ id: 'petunjuk', label: T.petunjuk + jml(ids.length), html: function () {
        if (!ids.length) return '<div class="kosong-petunjuk">' + T.kosong + '</div>';
        return '<div class="daftar-petunjuk">' + ids.map(function (k) { var p = d.petunjuk[k]; return '<div class="item-petunjuk">' + UI.icon('petunjuk', 32) + '<div lang="en">' + UI.dwi(p) + '</div></div>'; }).join('') + '</div>';
      } }, { id: 'kartu', label: T.kartu + jml(kartu.length), html: function () {
        if (!kartu.length) return '<div class="kosong-petunjuk">' + T.kosongKartu + '</div>';
        return '<div class="daftar-petunjuk">' + kartu.map(function (k) { var c = d.kartu[k]; return '<div class="kartu-tokoh-mini"><img alt="" src="' + UI.potret(k, 'senang') + '"><div><b>' + (NASKAH.tokoh[k] || k) + '</b><span lang="en">' + c.sifat.join(', ') + '</span></div></div>'; }).join('') + '</div>';
      } }, { id: 'kata', label: T.kata + jml(nKata), html: function () {
        var w = Object.keys(d.kata);
        if (!w.length) return '<div class="kosong-petunjuk">' + T.kosongKata + '</div>';
        return '<div class="daftar-petunjuk">' + w.map(function (k) { var g = GLOSARIUM.filter(function (x) { return x.k === k; })[0] || {}; return '<div class="item-petunjuk"><div><b lang="en">' + k + '</b> = ' + (g.id || '') + '</div></div>'; }).join('') + '</div>';
      } }];
      UI.tabs(o.body, page);
      o.body.appendChild(Input.button(STR.baca.tutup, 'sawah lebar', function () { o.close(); }, { id: 'buku-tutup' }));
    },
    /* Peta Gunung Cerita: bagian yang sudah dibaca menyala, bab yang selesai bisa dimainkan ulang */
    peta: function () {
      var T = STR.peta, o = UI.overlay(T.judul, 'peta-panel'), adegan = ['prolog', 'bab1', 'bab2', 'bab3', 'bab4', 'epilog'];
      var tahap = 0; for (var i = 1; i <= 4; i++) if (Save.selesaiBab(i)) tahap = i;
      var w = U.h('div', 'peta-isi');
      w.innerHTML = StoryLens.gunungMini(Math.min(5, Math.max(1, A.bab || 1)) + (Save.selesaiBab(A.bab) ? 1 : 0)).replace('class="gunung-mini"', 'class="gunung-peta"');
      var daftar = U.h('div', 'peta-daftar');
      T.bab.forEach(function (b, i) {
        var selesai = Save.selesaiBab(i), kini = i === A.bab;
        var row = U.h('div', 'peta-baris' + (kini ? ' kini' : ''), '<span class="peta-nama">' + (selesai ? UI.icon('centang', 30) : (kini ? UI.icon('bulir', 30) : UI.icon('gembok', 30))) + '<b>' + b + '</b>' + (T.tahap[i] ? '<small>' + T.tahap[i] + '</small>' : '') + '</span>');
        if (selesai && !kini) row.appendChild(A.tombolYakin(T.ulang, 'kertas', function () { o.close(); Scenes.go(adegan[i]); }, 'peta-' + i));
        daftar.appendChild(row);
      });
      w.appendChild(daftar); o.body.appendChild(w);
      o.body.appendChild(Input.button(STR.baca.tutup, 'sawah lebar', function () { o.close(); }, { id: 'peta-tutup' }));
    },
    /* tombol yang membuang progres bab berjalan: ketuk pertama meminta konfirmasi, ketuk kedua menjalankan */
    tombolYakin: function (label, kelas, aksi, id) {
      var siap = false, b = Input.button(label, kelas, function () {
        if (!siap) { siap = true; b.querySelector('.lbl').textContent = STR.jeda.yakin; Aud.sfx('pilih'); return; }
        aksi();
      }, { id: id });
      return b;
    },
    jeda: function () {
      if (Tween.paused) return;
      Tween.paused = true; Voice.stop();
      var T = STR.jeda, o = UI.overlay(T.judul, 'settings', false);
      o.panel.style.width = '560px';
      function tutup() { o.close(); Tween.paused = false; }
      o.body.appendChild(Input.button(T.lanjut, 'emas lebar', tutup, { id: 'jeda-lanjut' }));
      o.body.appendChild(Input.button(T.atur, 'kertas lebar', function () { UI.settings(); }, { id: 'jeda-atur' }));
      o.body.appendChild(A.tombolYakin(T.ulang, 'sawah lebar', function () { Tween.paused = false; Scenes.go(Scenes.name, { ulang: Date.now() }); }, 'jeda-ulang'));
      o.body.appendChild(A.tombolYakin(T.beranda, 'batik lebar', function () { Tween.paused = false; Scenes.go('judul'); }, 'jeda-beranda'));
      setTimeout(function () { var f = o.body.querySelector('button'); if (f) f.focus(); }, 30);
    },

    /* ===== Loop ===== */
    update: function (dt) {
      if (A.mati || Tween.paused) return;
      var bisaGerak = !A.kunci && !A.tanpaGerak && !A.sibuk;
      if (A.elGerak && A._gerakBisa !== bisaGerak) { A._gerakBisa = bisaGerak; A.elGerak.classList.toggle('padam', !bisaGerak); if (!bisaGerak) { A.tombol.atas = A.tombol.bawah = A.tombol.kiri = A.tombol.kanan = false; } }
      var h = A.hero, b = A.tombol, dx = (b.kanan ? 1 : 0) - (b.kiri ? 1 : 0), dz = (b.bawah ? 1 : 0) - (b.atas ? 1 : 0);
      if ((dx || dz) && !A.kunci && !A.sibuk && !A.tanpaGerak && !document.querySelector('.overlay')) {
        var pj = Math.sqrt(dx * dx + dz * dz);
        h.gerakArah(dx / pj, dz / pj, dt);
        A._kbJalan = true;
      } else if (A._kbJalan) { A._kbJalan = false; if (h.anim === 'jalan' && !h.rute) h.anim = Lensa.aktif ? 'lensa' : 'diam'; }
      if (h.anim === 'diam' && !h.rute && !A.dialogAktif && !A.sibuk) { A.diamTokoh = (A.diamTokoh || 0) + dt; if (A.diamTokoh > 2) h.arahTuju = 0.3; }
      else A.diamTokoh = 0;
      h.update(dt);
      var nb = A._taruhBayang(0, h, 1.03);
      for (var i = 0; i < A.warga.length; i++) {
        var w = A.warga[i];
        w.update(dt);
        nb = A._taruhBayang(nb, w, 1);
      }
      A.bayangTokoh.count = nb; A.bayangTokoh.instanceMatrix.needsUpdate = true;
      A.bulir.update(dt);
      A.partikel.update(dt);
      Lensa.update(dt);
      if (A.zona.update) A.zona.update(dt);
      if (!A.kameraBebas) { Kamera.ikut(h.x, h.z); Kamera.update(dt); }
      var ids = Object.keys(A.sasaran), T = Warna.U.uWaktu.value;
      for (i = 0; i < ids.length; i++) {
        var s = A.sasaran[ids[i]], luar = false;
        var sy = typeof s.yLacak === 'function' ? s.yLacak() : s.y;
        if (s.lacak) { s.x = s.lacak.x; s.z = s.lacak.z; if (s.ring) s.ring.position.set(s.x, s.lacak.dasarY + 0.06, s.z); sy = s.lacak.dasarY; }
        Dunia.keLayar(s.x, sy + s.yTombol, s.z, ls);
        if (s.tepi) {
          Dunia.keLayar(s.x, sy + 0.3, s.z, ka);
          luar = tersembunyi(ka);
          s.el.classList.toggle('tepi', luar);
          if (luar) { amankan(ka, am); s.elPanah.style.transform = 'rotate(' + Math.atan2(ka.y - am.y, ka.x - am.x).toFixed(2) + 'rad)'; s.el.style.transform = 'translate(' + am.x.toFixed(1) + 'px,' + am.y.toFixed(1) + 'px)'; }
        }
        /* label nama di dekat tepi layar ditempel ke dalam supaya tidak terpotong */
        var lx = luar ? am.x : ls.x;
        s.el.classList.toggle('tepi-kiri', lx < 230); s.el.classList.toggle('tepi-kanan', lx > 1050);
        if (!luar) {
          if (ls.x < -40 || ls.x > 1320 || ls.y < -130 || ls.y > 760) s.el.style.display = 'none';
          else { s.el.style.display = ''; s.el.style.transform = 'translate(' + ls.x.toFixed(1) + 'px,' + ls.y.toFixed(1) + 'px)'; }
        }
        if (s.ring) { var k = s.sorot ? (UI.kurangi ? 1.25 : 1.2 + Math.sin(T * 6 + i) * 0.16) : (UI.kurangi ? 1 : 1 + Math.sin(T * 4.2 + i) * 0.07); s.ring.scale.set(k, 1, k); }
      }
      /* isyarat bila 8 detik tidak ada aksi */
      A.diamT += dt;
      if (A.diamT >= 8 && !A.tanganPos && !A.tanganLayar && !document.querySelector('.overlay') && !A.kunci) {
        var u = A.dialogAktif ? TITIK_LANJUT : (A._lensaOk ? TITIK_LENSA : (A.utama ? (typeof A.utama === 'function' ? A.utama() : A.utama) : null));
        if (u && u.lx !== undefined) A.tunjukLayar(u.lx, u.ly);
        else if (u) A.tunjuk(u.x, u.y !== undefined ? u.y : A.zona.tinggi(u.x, u.z), u.z);
      }
      if (A.tanganPos) {
        Dunia.keLayar(A.tanganPos.x, A.tanganPos.y + 0.1, A.tanganPos.z, ls);
        A.elTangan.style.transform = 'translate(' + ls.x.toFixed(1) + 'px,' + ls.y.toFixed(1) + 'px)';
      }
      Dunia.render(dt);
    }
  };
  var KUNCI = { ArrowUp: 'atas', ArrowDown: 'bawah', ArrowLeft: 'kiri', ArrowRight: 'kanan', w: 'atas', s: 'bawah', a: 'kiri', d: 'kanan', W: 'atas', S: 'bawah', A: 'kiri', D: 'kanan' };
  root.Arena = A;
})(window);
