/* Bab 1: A Strange Village (Orientation). NASKAH B1-01 sampai B1-08, GDD §7.
   Pop-up desa (sketsa) -> Bulir dan kartu misi -> halaman B1-01 (Kata Menjadi Dunia: gelombang tinta, Nadia muncul) -> sapa Nadia ->
   keputusan bertanya kepada siapa (berjalan ke tokoh; L1/L2 gelembung pikiran lalu konfirmasi) -> petunjuk NPC -> halaman B1-05 (Bayu
   mengucapkan kalimatnya, pohon asam berkilat) -> Kartu Tokoh dengan Lensa (Who's Who?) -> Story Lens 1 -> hasil dan lencana. */
(function (root) {
  var A = Arena, N = NASKAH.bab1, ls = {};
  function pilihLevel(o) { return o[Save.level()] || o[1]; }
  /* kata sifat di Kartu Tokoh (jawaban benar per level) */
  var SIFAT = { 1: { nadia: ['kind'], bayu: ['sad'] }, 2: { nadia: ['helpful', 'curious'], bayu: ['worried'] }, 3: { nadia: ['caring'], bayu: ['afraid'] } };

  var Bab1 = {
    enter: function (akar, params) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      Bab1.params = params || {};
      Aset3D.muatZona('desa').then(function () {
        if (Scenes.cur !== Bab1) return;
        Bab1.mulai(akar);
      });
    },
    mulai: function (akar) {
      var lv = Save.level(), zona = ZonaDesa.buat(), T = zona.titik;
      A.mulai(akar, zona, { bab: 1, judul: U.fmt(STR.hud.bab, { n: 1, nama: N.nama }) });
      A.hero.taruh(T.awal.x, T.awal.z, 0.3);
      A.bulir.taruh(T.halaman1.x, 0.6, T.halaman1.z); A.bulir.grup.visible = false;
      Kamera.lompatKe();
      Aud.musik('sketsa'); Aud.ambien('kemarau');
      A.langkah(0); A.jumlahHalaman = 2;
      Bab1.alur(zona, lv);
    },
    alur: function (zona, lv) {
      var sesi = A.sesi, T = zona.titik, warga = {}, pilihan = null, gelembung = null;
      function hidup() { return sesi === A.sesi && !A.mati; }
      /* jalankan langkah berurutan; berhenti bila bab ditinggalkan */
      function urut(daftar) { return daftar.reduce(function (p, f) { return p.then(function (v) { return hidup() ? f(v) : new Promise(function () { }); }); }, Promise.resolve()); }
      function bicaraTunggu(l, tokoh, eks, min) { A.kata(l, tokoh, eks); return A.tungguBicara(min || 300); }

      /* warga desa, disembunyikan sampai gelombang tinta */
      warga.nadia = A.tambahWarga('nadia', T.nadia.x, T.nadia.z, -0.6, 'nadia');
      warga.bayu = A.tambahWarga('bayu', T.bayu.x, T.bayu.z, -0.7, 'bayu');
      warga.tetua = A.tambahWarga('tetua', T.tetua.x, T.tetua.z, 0.5, 'tetua');
      if (lv >= 2) warga.penjual = A.tambahWarga('penjual', T.penjual.x, T.penjual.z, 0.8, 'penjual');
      Object.keys(warga).forEach(function (k) { warga[k].grup.visible = false; warga[k].ekspresi('khawatir'); });
      function munculkan(w, tunda) {
        return Tween.wait(tunda || 0).then(function () {
          w.grup.visible = true; w.grup.scale.setScalar(0.01);
          A.semprotEmas(w.x, 1.0, w.z, 10); Aud.sfx('popup');
          return Tween.run(UI.kurangi ? 1 : 520, function (e) { w.grup.scale.setScalar(Math.max(0.01, e)); }, Ease.easeOutBack);
        });
      }

      /* gelembung pikiran mengikuti kepala tokoh */
      var ubahLama = zona.update;
      zona.update = function (dt) {
        ubahLama(dt);
        if (gelembung && gelembung.w) { Dunia.keLayar(gelembung.w.x, gelembung.w.dasarY + 2.35, gelembung.w.z, ls); gelembung.el.style.left = U.clamp(ls.x, 200, 1080) + 'px'; gelembung.el.style.top = U.clamp(ls.y, ls.x < 560 ? 330 : 200, 560) + 'px'; }
      };
      function tutupGelembung() { if (gelembung) { gelembung.el.remove(); gelembung = null; } }

      /* ===== 1. Pop-up desa, Bulir, kartu misi ===== */
      function popup() {
        if (UI.kurangi) return Promise.resolve();
        var g = zona.akar; g.scale.y = 0.02; g.position.y = 0;
        Aud.sfx('popup');
        return Tween.run(900, function (e) { g.scale.y = Math.max(0.02, e); }, Ease.easeOutBack);
      }
      function bulirMuncul() {
        var bl = A.bulir; bl.grup.visible = true; bl.grup.scale.setScalar(0.01);
        bl.taruh(T.halaman1.x, 1.2, T.halaman1.z); bl.diam(T.halaman1.x - 0.6, 2.6, T.halaman1.z + 1.0);
        A.semprotEmas(T.halaman1.x, 1.6, T.halaman1.z, 16); Aud.sfx('bulir_sorak');
        return Tween.run(UI.kurangi ? 1 : 500, function (e) { bl.grup.scale.setScalar(Math.max(0.01, e)); }, Ease.easeOutBack).then(function () {
          return A.dialog([{ en: NASKAH.hook.bulir.en, id: NASKAH.hook.bulir.id, tokoh: 'bulir', eks: 'sorak' }, { en: N.halo.en, id: N.halo.id, tokoh: 'bulir' }]);
        });
      }
      function misiKartu() {
        var m = NASKAH.prolog.misi, l = { en: m.en.replace(/^YOUR MISSION:\s*/, ''), id: m.id.replace(/^MISIMU:\s*/, '') };
        return A.kartuMisi('YOUR MISSION', l, STR.hud.lanjut).then(function () { A.bulir.ikuti(A.hero); });
      }

      /* ===== 2. Halaman B1-01: Kata Menjadi Dunia ===== */
      function halamanPertama() {
        A.misi(N.papan.cari); A.langkah(0);
        A.kata(pilihLevel(N.cariHal));
        A.utama = { x: T.halaman1.x, y: 1.4, z: T.halaman1.z };
        A.tambahSasaran({ id: 'hal1', x: T.halaman1.x, z: T.halaman1.z, yTombol: 1.8, kelas: 'halaman', jari: 0.9, jarak: 1.1, label: STR.sasaran.halaman, tepi: true });
        return A.tungguSasaran('hal1').then(function () {
          A.hapusSasaran('hal1'); A.utama = null;
          A.hitungHalaman(1, 2);
          return A.baca('B1-01', { jumlah: 2 });
        }).then(function () { return kataMenjadiDunia(zona.hal1, T.lumbung, true); });
      }
      /* halaman terlipat menjadi burung kertas, terbang ke tempat kejadian, lalu gelombang tinta mewarnai dunia */
      function kataMenjadiDunia(hal, tujuan, warnai) {
        var burung = Benda.burungKertas(1.2), p0 = hal.position.clone(), p1 = new THREE.Vector3(tujuan.x, 3.2, tujuan.z);
        hal.visible = false; burung.position.copy(p0); zona.akar.add(burung);
        Aud.sfx('burung');
        return Tween.run(UI.kurangi ? 300 : 1300, function (e, raw) {
          burung.position.lerpVectors(p0, p1, e); burung.position.y += Math.sin(raw * Math.PI) * 2.2;
          burung.rotation.set(Math.sin(raw * 20) * 0.3, Math.atan2(p1.x - p0.x, p1.z - p0.z), Math.sin(raw * 26) * 0.5);
        }).then(function () {
          zona.akar.remove(burung);
          A.semprotEmas(p1.x, 2.6, p1.z, 22);
          if (!warnai) return;
          Aud.sfx('gelombang');
          Aud.musik('desa');
          return Warna.tumbuh(0, p1.x, p1.z, 0.5, 40, UI.kurangi ? 400 : 2800);
        });
      }
      function nadiaMuncul() {
        var mun = [munculkan(warga.nadia, 0), munculkan(warga.tetua, 350), munculkan(warga.bayu, 600)];
        if (warga.penjual) mun.push(munculkan(warga.penjual, 800));
        A.lensaBoleh(true);
        return Promise.all(mun).then(function () { return bicaraTunggu(N.jadiNyata, 'bulir', 'sorak'); });
      }

      /* ===== 3. B1-02 bertemu Nadia ===== */
      function sapaNadia() {
        var n = warga.nadia;
        return n.pergi(A.hero.x + 1.3, A.hero.z - 0.4).then(function () {
          n.hadap(A.hero.x, A.hero.z); A.hero.hadap(n.x, n.z);
          var d = pilihLevel(N.sapa).map(function (b) { return [b[0], b[1], b[2], b[0] === 'nadia' ? 'khawatir' : 'senang']; });
          return A.dialog(d);
        }).then(function () { n.ekspresi('senang'); n.ikutHero = true; });
      }

      /* ===== 4. B1-03 keputusan dan B1-04 petunjuk NPC ===== */
      function keputusan() {
        A.misi(N.papan.tanya); A.langkah(1);
        A.kata(N.tanya, 'bulir', 'pikir');
        var calon = ['bayu', 'tetua'].concat(lv >= 2 ? ['penjual'] : []);
        A.utama = { x: warga.bayu.x, y: 0, z: warga.bayu.z };
        return new Promise(function (selesai) {
          calon.forEach(function (k) {
            var w = warga[k];
            A.tambahSasaran({ id: 'npc-' + k, x: w.x, z: w.z, yTombol: 0, kelas: 'tokoh', jari: 0.75, jarak: 1.5, nama: NASKAH.tokoh[k], label: NASKAH.tokoh[k],
              kerja: function () {
                if (lv === 3 || (gelembung && gelembung.k === k)) { pilih(k); return; }
                tutupGelembung();
                var el = U.h('div', 'gelembung kena', UI.dwi(N.pikir[k]));
                el.appendChild(Input.button(N.yakin.en, 'emas', function () { pilih(k); }, { id: 'yakin-' + k }));
                A.hud.appendChild(el);
                gelembung = { el: el, w: w, k: k };
                Voice.say(N.pikir[k].en, { tokoh: 'bulir', info: true });
              } });
          });
          function pilih(k) {
            if (pilihan) return;   // gelembung lama tidak boleh memilih dua kali
            A.antrean = null;
            tutupGelembung();
            pilihan = k;
            calon.forEach(function (c) { A.hapusSasaran('npc-' + c); });
            A.utama = null;
            Save.catatBab(1, { pilih: k });
            selesai(k);
          }
        }).then(function (k) { return petunjukNpc(k); });
      }
      function simpanPetunjuk(id, isi, x, z) {
        if (Save.simpanPetunjuk('b1-' + id, isi, 1)) {
          Aud.sfx('petunjuk'); A.tambahBulir(1, x, 2, z); A.tombolBuku.classList.add('ada');
          UI.toast(STR.bukuPetunjuk.judul + ' +1');
        }
      }
      function petunjukNpc(k) {
        var w = warga[k];
        return A.hero.pergi(w.x + (w.x > A.hero.x ? -1.4 : 1.4), w.z + 0.6).then(function () {
          A.hero.hadap(w.x, w.z); w.hadap(A.hero.x, A.hero.z);
          if (k === 'bayu') return bayuMemperkenalkan();
          var l = pilihLevel(N.npc[k]);
          return A.dialog([{ en: l.en, id: l.id, tokoh: k, eks: k === 'tetua' ? 'tenang' : 'khawatir' }]).then(function () {
            var pj = k === 'tetua' ? N.petunjuk.tetua : pilihLevel(N.petunjuk.penjual);
            simpanPetunjuk(k, pj, w.x, w.z);
            /* Bayu datang */
            var b = warga.bayu, tx = A.hero.x + (A.hero.x > 0 ? -1.6 : 1.6), tz = A.hero.z + 0.9;
            b.laju = 3.4;
            return b.pergi(tx, tz);
          }).then(function () {
            warga.bayu.hadap(A.hero.x, A.hero.z); A.hero.hadap(warga.bayu.x, warga.bayu.z);
            var d = pilihLevel(N.npc.datang);
            return bicaraTunggu({ en: d.en, id: d.id }, d.tokoh, 'senang', 300);
          }).then(bayuMemperkenalkan);
        });
      }
      function bayuMemperkenalkan() {
        var b = warga.bayu, l = pilihLevel(N.npc.bayu);
        b.hadap(A.hero.x, A.hero.z);
        return A.dialog([{ en: l.en, id: l.id, tokoh: 'bayu', eks: 'khawatir' }]).then(function () { simpanPetunjuk('bayu', N.petunjuk.bayu, b.x, b.z); });
      }

      /* ===== 5. Halaman B1-05: Bayu mengucapkan kalimatnya, pohon asam berkilat ===== */
      function halamanKedua() {
        var b = warga.bayu, h = zona.hal2;
        h.position.set(b.x + 0.9, 2.2, b.z + 0.4); h.userData.y0 = 2.2; h.visible = true;
        A.semprotEmas(h.position.x, 2.2, h.position.z, 14); Aud.sfx('halaman');
        A.misi(N.papan.baca2); A.langkah(0);
        A.kata(N.halKedua);
        A.tambahSasaran({ id: 'hal2', x: h.position.x, z: h.position.z, yTombol: 2.2, kelas: 'halaman', jari: 0.8, jarak: 1.0, label: STR.sasaran.halaman, tepi: true });
        A.utama = { x: h.position.x, y: 1.6, z: h.position.z };
        return A.tungguSasaran('hal2').then(function () {
          A.hapusSasaran('hal2'); A.utama = null;
          A.hitungHalaman(2, 2);
          return A.baca('B1-05', { jumlah: 2 });
        }).then(function () { return kataMenjadiDunia(h, { x: b.x, z: b.z }, false); }).then(function () {
          /* kalimat langsung di halaman diucapkan Bayu di dunia */
          var teks = HALAMAN['B1-05'][lv], kutip = [], m, re = /"([^"]+)"/g;
          while ((m = re.exec(teks))) kutip.push(m[1].replace(/,$/, '.'));
          return A.dialog(kutip.map(function (k) { return ['bayu', k, '', lv === 3 ? 'berbisik' : 'khawatir']; }));
        }).then(function () {
          zona.kilau.visible = true; Aud.sfx('cerah');
          b.hadap(0, -12);
          return bicaraTunggu(N.pohon, 'bulir', 'kaget', 1200);
        });
      }

      /* ===== 6. Kartu Tokoh (Who's Who?) dengan Lensa ===== */
      function kartuTokoh() {
        A.misi(N.papan.kartu); A.langkah(2);
        var nadia = warga.nadia, bayu = warga.bayu, selesai = {}, soal = SOAL.bab1[lv];
        nadia.ikutHero = false;
        /* tokoh direnggangkan supaya label tinta mereka tidak bertumpuk */
        var cx = U.clamp(A.hero.x, -2.5, 2.5);
        A.hero.pergi(cx, 1.2);
        nadia.pergi(cx - 3.0, 0.6);
        bayu.pergi(cx + 3.0, 0.6);
        A.kata(pilihLevel(N.kartu), 'bulir');
        A.lensaBoleh(true); A.lensaSiap(true);
        A.utama = { lx: 1126, ly: 610 };
        return new Promise(function (habis) {
          ['nadia', 'bayu'].forEach(function (k) {
            var w = warga[k], t = pilihLevel(NASKAH.lensa.tokoh[k]);
            Lensa.tambah({ id: 'b1-aura-' + k, jenis: 'aura', teks: t, simpan: true,
              x: function () { return w.x; }, y: function () { return w.dasarY + 2.45; }, z: function () { return w.z; },
              onKetuk: function () { if (!selesai[k] && !A.kunci) mainkan(k); } });
          });
          Lensa.onUbah = function (p) { if (p === null && Lensa.aktif && !Bab1._ketukDikatakan) { Bab1._ketukDikatakan = true; A.kata(N.ketukTokoh, 'bulir'); A.utama = function () { var w = !selesai.nadia ? nadia : bayu; return { x: w.x, y: w.dasarY + 2, z: w.z }; }; } };
          function mainkan(k) {
            A.kunci = true; Voice.stop();
            var daftar = soal.filter(function (s) { return s.untuk === k; });
            Tanya.mainkan(daftar, { bab: 1, judul: STR.tanya.judul,   // tanpa nama tokoh: nama di judul membocorkan jawaban
              onBenar: function (s, langsung) { A.tambahBulir(2, warga[k].x, 2.2, warga[k].z); A.bulir.loncat(); A.bulir.ekspresi('sorak'); warga[k].ekspresi('senang'); }
            }).then(function () {
              A.kunci = false;
              selesai[k] = true;
              Save.data.kartu[k] = { sifat: SIFAT[lv][k] }; Save.save();
              A.semprotEmas(warga[k].x, 2.0, warga[k].z, 20); Aud.sfx('cerah');
              warga[k].main('sorak', 1000);
              Lensa.hapus('b1-aura-' + k);
              if (selesai.nadia && selesai.bayu) { Lensa.onUbah = null; habis(); }
              else A.kata(N.ketukTokoh, 'bulir');
            });
          }
        }).then(function () {
          if (Lensa.aktif) Lensa.turun();
          A.utama = null;
          A.tambahBulir(3, A.hero.x, 2, A.hero.z);
          A.hero.main('sorak', 1100);
          return bicaraTunggu(N.kartuSelesai, 'bulir', 'sorak', 600);
        });
      }
      /* petunjuk latar di dunia (bisa dikumpulkan kapan saja setelah halaman pertama dibaca) */
      function petunjukLatar() {
        var pos = { sawah: { x: T.sawah.x, y: 0.9, z: T.sawah.z }, rumah: { x: T.rumah.x, y: 3.4, z: T.rumah.z + 0.6 }, lumbung: { x: T.lumbung.x, y: 3.0, z: T.lumbung.z + 0.4 }, warga: { x: T.tetua.x, y: 2.9, z: T.tetua.z } };
        NASKAH.lensa.bab1[lv].forEach(function (l) { var p = pos[l.pada]; Lensa.tambah({ id: 'b1-' + l.id, x: p.x, y: p.y, z: p.z, teks: { en: l.en, id: l.id2 } }); });
      }

      /* ===== 7. Story Lens dan selesai ===== */
      function storyLens() {
        A.misi(N.papan.lensa); A.langkah(3);
        A.kunci = true;
        return StoryLens.tampil(1);
      }
      function selesaiBab() {
        A.tambahBulir(5, A.hero.x, 2, A.hero.z);
        Save.catatBab(1, { selesai: true, lencana: 1, detik: A.detik(), petunjuk: Save.data.kuota[1] || 0 });
        return Tween.wait(500).then(function () { Scenes.go('hasil', { bab: 1 }); });
      }

      /* Nadia mengikuti hero dengan jarak saat berjalan bersama */
      var ubah2 = zona.update;
      zona.update = function (dt) {
        ubah2(dt);
        var n = warga.nadia;
        if (n.ikutHero && !n.rute && !A.dialogAktif) {
          var dx = A.hero.x - n.x, dz = A.hero.z - n.z, d = Math.sqrt(dx * dx + dz * dz);
          if (d > 2.6) n.pergi(A.hero.x - dx / d * 1.6, A.hero.z - dz / d * 1.6);
        }
      };

      Bab1._ketukDikatakan = false;
      urut([popup, bulirMuncul, misiKartu, halamanPertama, nadiaMuncul, function () { petunjukLatar(); return sapaNadia(); }, keputusan, halamanKedua, kartuTokoh, storyLens, selesaiBab]);
    },
    exit: function () { Voice.stop(); Arena.tutup(); Aud.ambien(null); },
    update: function (dt) { if (!Arena.mati) Arena.update(dt); }
  };
  Scenes.add('bab1', Bab1);
})(window);
