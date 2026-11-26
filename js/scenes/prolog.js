/* Prolog: The Old Book (NASKAH P-01 sampai P-03, GDD §7). Perpustakaan sore; tantangan "Find the Old Book" sekaligus tutorial Lensa;
   buku terbang ke tangan hero lalu terbuka (P-02a dengan tooltip tutorial, P-02b); angin hangat menarik hero ke dalam buku. */
(function (root) {
  var A = Arena, N = NASKAH.prolog;
  function pilihLevel(o) { return o[Save.level()] || o[1]; }

  var Prolog = {
    enter: function (akar, params) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      var lv = Save.level(), zona = ZonaPerpus.buat();
      Prolog._lensaDipuji = false;
      A.mulai(akar, zona, { bab: 0, judul: STR.hud.prolog, tanpaBulir: true });
      A.hero.taruh(zona.awal.x, zona.awal.z, 0.3);
      Kamera.lompatKe();
      Aud.musik('judul'); Aud.ambien('ruang');
      A.aturChips([]);
      Prolog.alur(zona, lv);
    },
    alur: function (zona, lv) {
      var sesi = A.sesi, salah = 0, ketemu = false, kunciBenar = SOAL.prolog[lv].benar;
      function hidup() { return sesi === A.sesi && !A.mati; }
      A.misi(pilihLevel(N.cari));
      /* label Lensa di buku dan rak */
      NASKAH.lensa.prolog[lv].forEach(function (l) {
        var pos;
        if (zona.buku[l.pada]) { var p = zona.buku[l.pada].pos; pos = { x: p.x, y: p.y + 0.62, z: p.z + 0.2 }; }
        else if (l.pada === 'rakBawah1') pos = { x: ZonaPerpus.RAK[1] - 0.9, y: ZonaPerpus.BARIS[0] + 0.25, z: ZonaPerpus.RAK_Z + 0.7 };
        else pos = { x: ZonaPerpus.RAK[2] - 0.9, y: ZonaPerpus.BARIS[0] + 0.25, z: ZonaPerpus.RAK_Z + 0.7 };
        Lensa.tambah({ id: 'prolog-' + l.id, x: pos.x, y: pos.y, z: pos.z, teks: { en: l.en, id: l.id2 }, simpan: false, kilau: 0 });
      });
      Lensa.onUbah = function (p) { if (p === null && Lensa.aktif && !Prolog._lensaDipuji) { Prolog._lensaDipuji = true; A.kata(N.lensaLagi, 'narasi'); } };
      /* buku = sasaran */
      Object.keys(zona.buku).forEach(function (k) {
        var b = zona.buku[k];
        A.tambahSasaran({ id: k, x: b.pos.x, y: b.pos.y - 0.3, z: b.pos.z, yTombol: 0.3, kelas: 'buku', cincin: false, berdiri: b.pos.berdiri, label: STR.sasaran.buku,
          kerja: function (s) { return cobaBuku(k); } });
      });
      function cobaBuku(k) {
        if (ketemu) return;
        var b = zona.buku[k];
        if (k === kunciBenar) { ketemu = true; return temukan(b); }
        salah++;
        Aud.sfx('bad');
        var m = b.mesh, x0 = m.position.x;
        Tween.run(380, function (e, raw) { m.position.x = x0 + Math.sin(raw * Math.PI * 6) * 0.05 * (1 - raw); });
        A.hero.ekspresi('khawatir');
        if (salah === 1) A.kata(N.belum, 'narasi', 'berpikir');
        else if (salah === 2) { A.kata(N.bantu2, 'narasi'); A.lensaSiap(true); A.tunjukLayar(1126, 610); }
        else { A.kata(N.bantu3, 'narasi'); var bb = zona.buku[kunciBenar].pos; A.tunjuk(bb.x, bb.y + 0.2, bb.z, true); A.sasaran[kunciBenar].sorot = true; }
        return A.tungguBicara(300);
      }
      function temukan(b) {
        A.sembunyikanTangan();
        A.kunci = true;
        if (Lensa.aktif) Lensa.turun();
        A.lensaBoleh(false);
        Aud.sfx('good'); A.hero.ekspresi('senang'); A.hero.main('sorak', 900);
        A.bersihSasaran();
        A.semprotEmas(b.pos.x, b.pos.y, b.pos.z, 20);
        A.tambahBulir(2, b.pos.x, b.pos.y, b.pos.z);
        Save.catat('membaca-instruksi', salah === 0);
        Aset3D.muatZona('desa');   // model Bab 1 dimuat sambil murid membaca, agar tidak ada jeda sesudah video masuk
        var m = b.mesh, a = m.position.clone(), tuju = new THREE.Vector3(A.hero.x + 0.15, A.hero.dasarY + 1.25, A.hero.z + 0.5), r0 = m.rotation.y;
        A.kata(N.benar, 'narasi', 'senang');
        return Tween.run(900, function (e) {
          m.position.lerpVectors(a, tuju, e); m.position.y += Math.sin(e * Math.PI) * 1.2; m.rotation.y = r0 + e * Math.PI * 2;
        }, Ease.easeInOutCubic).then(function () {
          if (!hidup()) return;
          A.hero.anim = 'baca'; A.hero.hadap(A.hero.x, A.hero.z + 5);
          return A.tungguBicara(400);
        }).then(function () {
          if (!hidup()) return;
          return kenalBuku();
        }).then(function () {
          if (!hidup()) return;
          A.misi(N.papan.baca);
          A.kata(N.buka2, 'narasi');
          return A.tungguBicara(200);
        }).then(function () {
          if (!hidup()) return;
          A.jumlahHalaman = 2;
          A.hitungHalaman(1, 2);
          return A.baca('P-02a', { tutorial: true, jumlah: 2 });
        }).then(function () {
          if (!hidup()) return;
          A.kata(N.lanjutHal, 'narasi');
          return A.tungguBicara(300);
        }).then(function () {
          if (!hidup()) return;
          A.hitungHalaman(2, 2);
          return A.baca('P-02b', { jumlah: 2 });
        }).then(function () { if (hidup()) return angin(m); });
      }
      /* Buku Petunjuk: tangan menunjuk tombolnya, murid membuka dan menutupnya sendiri, lalu baru membaca */
      function kenalBuku() {
        Save.simpanPetunjuk('prolog-buku', pilihLevel(N.petunjukBuku), 0);
        A.tombolBuku.classList.add('ada', 'sorot');
        A.misi(N.papan.buku);
        A.kata(N.buku, 'narasi', 'senang');
        var r = A.tombolBuku.getBoundingClientRect(), p = Stage.toLocal(r.left + r.width * 0.55, r.bottom - 6);
        A.tunjukLayar(p.x, p.y, true);
        return new Promise(function (ok) { A._bukuOk = ok; }).then(function () {
          A.sembunyikanTangan(); A.tombolBuku.classList.remove('sorot');
          if (!hidup()) return;
          A.kata(N.bukuTutup, 'narasi', 'senang');
          return A.tungguBicara(300);
        });
      }
      /* P-03: angin hangat dari buku, halaman berputar, kamera menyelam ke buku, lalu video "masuk" (Google Flow) bila ada */
      function angin(m) {
        A.kunci = true;
        Aud.sfx('angin'); Aud.ambien('angin');
        A.hero.ekspresi('kaget');
        var pusat = m.position.clone(), halaman = [];
        for (var i = 0; i < 12; i++) { var h = Benda.halaman(0.5); h.userData.a = i / 12 * Math.PI * 2; h.userData.r = 0.6 + (i % 3) * 0.35; zona.scene.add(h); halaman.push(h); }
        A.kata(pilihLevel(N.transisi), 'narasi', 'kaget');
        var c = Kamera.cam, p0 = c.position.clone(), pakaiVideo = Video.ada('masuk');
        return Tween.run(UI.kurangi ? 1 : (pakaiVideo ? 1900 : 3200), function (e, raw) {
          halaman.forEach(function (h, i) {
            var a = h.userData.a + raw * 9, r = h.userData.r * (1 + raw * 1.5);
            h.position.set(pusat.x + Math.cos(a) * r, pusat.y + raw * 2.4 + Math.sin(a * 2) * 0.2, pusat.z + Math.sin(a) * r);
            h.rotation.set(a, a * 0.7, 0);
          });
          A.partikel.semprot({ x: pusat.x, y: pusat.y + 0.2, z: pusat.z, n: 1, warna: [Warna.PAL.emas, 0xF6CB5E], laju: 2, naik: 2.5, ukuran: 0.07 });
          if (raw > 0.45) { A.kameraBebas = true; var k = (raw - 0.45) / 0.55; c.position.lerpVectors(p0, pusat, Ease.easeInOutCubic(k) * 0.82); c.lookAt(pusat); }
        }, Ease.linear).then(function () {
          if (!hidup()) return;
          if (!pakaiVideo) return A.tungguBicara(200).then(function () { if (hidup()) keBab1(); });
          Aud.musik(null); Aud.ambien(null);
          return Video.putar('masuk', { teks: pilihLevel(N.transisi) }).then(function (tutup) {
            if (!hidup()) { tutup(); return; }
            /* narasi yang belum selesai ditunggu paling lama 1,2 detik, supaya layar nila tidak menggantung */
            return Promise.race([A.tungguBicara(0), Tween.wait(1200)]).then(function () { if (hidup()) keBab1(tutup); });
          });
        });
      }
      /* lapisan video (bila ada) baru dibuka sesudah Bab 1 siap di belakangnya */
      function keBab1(tutup) {
        Save.catatBab(0, { selesai: true, detik: A.detik() });
        Scenes.go('bab1', { dariProlog: true });
        if (!tutup) return;
        /* lapisan video dibuka saat dunia Bab 1 sudah tergambar (model sudah dimuat sejak Prolog), paling lambat 8 detik */
        var t0 = performance.now();
        (function cek() {
          var siap = Scenes.cur === Scenes.reg.bab1 && root.Arena && Arena.hero && !Arena.mati;
          if (siap || performance.now() - t0 > 8000) requestAnimationFrame(function () { requestAnimationFrame(tutup); });
          else setTimeout(cek, 50);
        })();
      }
      /* pembukaan: narasi, lalu tutorial Lensa */
      Tween.wait(500).then(function () {
        if (!hidup()) return;
        A.kata(pilihLevel(N.buka), 'narasi');
        return A.tungguBicara(400);
      }).then(function () {
        if (!hidup() || ketemu) return;
        A.kata(pilihLevel(N.cari), 'narasi');
        return A.tungguBicara(300);
      }).then(function () {
        if (!hidup() || ketemu) return;
        A.lensaBoleh(true); A.lensaSiap(true);
        A.misi(pilihLevel(N.cari));
        A.kata(N.lensa, 'narasi');
        A.utama = { lx: 1126, ly: 610 };
        return A.tungguLensa();
      }).then(function () {
        if (!hidup() || ketemu) return;
        var bb = zona.buku[kunciBenar].pos;
        A.utama = function () { return Lensa.aktif ? { x: bb.x, y: bb.y + 0.2, z: bb.z } : { lx: 1126, ly: 610 }; };
      });
    },
    exit: function () { Voice.stop(); A.tutup(); Aud.ambien(null); },
    update: function (dt) { A.update(dt); }
  };
  Scenes.add('prolog', Prolog);
})(window);
