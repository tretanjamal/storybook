/* Bab 4: The Golden Seed (Resolution). NASKAH B4-01 sampai B4-08, GDD §7.
   Nadia punya ide -> keputusan adil dengan berjalan (bendera di sudut sawah; orang-orangan; keranjang padi untuk L2/L3), pilihan tidak adil
   memperlihatkan "Bagaimana jika..." lalu memilih lagi; Guardian menjelaskan mengapa adil -> bendera ditancapkan -> halaman B4-04: Raja Gagak
   melayang turun dan menaruh benih emas -> Gelombang Panen, kawanan hinggap di sudut sawah -> Build Your Story Mountain + moral + perubahan
   tokoh -> Story Lens 4 -> hasil dan lencana Padi Menguning. */
(function (root) {
  var A = Arena, N = NASKAH.bab4;
  var Bab4 = {
    enter: function (akar) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      BabUmum.mulai(akar, 'lembah', ZonaLembah.buat, 4, N.nama, 'desa', 'kemarau').then(function (K) { if (Scenes.cur === Bab4) Bab4.alur(K); });
    },
    alur: function (K) {
      var zona = K.zona, T = zona.titik, lv = K.lv, warga = {}, dicoba = {};
      A.jumlahHalaman = 1;
      warga.nadia = A.tambahWarga('nadia', T.nadia.x, T.nadia.z, 0.4, 'nadia');
      warga.bayu = A.tambahWarga('bayu', T.awal.x + 1.6, T.awal.z - 0.4, -0.4, 'bayu');
      warga.nadia.ikutHero = true; warga.bayu.ikutHero = true;
      K.pengikut([warga.nadia, warga.bayu]);
      A.lensaBoleh(false);

      function ide() { A.misi(N.papan.ide); A.langkah(1); warga.nadia.hadap(A.hero.x, A.hero.z); return K.dialog([K.pilihLevel(N.ide)]); }
      function keputusan() {
        var calon = [{ k: 'bagi', x: T.sudut.x, z: T.sudut.z, nama: N.pilih.bagi.nama[lv], pikir: N.pilih.bagi.pikir, jarak: 0.5 },
          { k: 'usir', x: T.orang.x, z: T.orang.z, nama: N.pilih.usir.nama[lv], pikir: N.pilih.usir.pikir, jarak: 1.0 }];
        if (lv >= 2) calon.push({ k: 'semua', x: T.keranjang.x, z: T.keranjang.z, nama: N.pilih.semua.nama[lv], pikir: N.pilih.semua.pikir, jarak: 1.0 });
        calon = calon.filter(function (c) { return !dicoba[c.k]; });
        return K.keputusan(calon, Object.keys(dicoba).length ? null : K.pilihLevel(N.tanya)).then(function (k) {
          Save.catatBab(4, { pilihan: ((Save.data.bab[4] || {}).pilihan ? Save.data.bab[4].pilihan + ',' : '') + k });
          if (k === 'bagi') { Save.catat('solusi-adil', !Object.keys(dicoba).length); return benar(); }
          dicoba[k] = true; Save.catatMis('adil-menang');
          /* adegan "Bagaimana jika...": kawanan berputar lapar, Bayu cemberut */
          zona.kawanan.terbang(true, new THREE.Vector3(A.hero.x, 6, A.hero.z - 3)); Aud.sfxBerkas('sfx_gagak', 0.7);
          if (k === 'semua') warga.bayu.ekspresi('khawatir');
          return K.dialog((N.akibat[k][lv] || N.akibat[k][2])).then(function () { zona.kawanan.terbang(true, new THREE.Vector3(8, 7, -9)); return keputusan(); });
        });
      }
      function benar() {
        return K.bicara(N.benar, 'bulir', 'sorak').then(function () {
          if (lv !== 3) return;
          A.kunci = true;
          return Tanya.mainkan([SOAL.bab4adil], { bab: 4, judul: STR.judulTantangan.adil, onBenar: function () { A.tambahBulir(2, A.hero.x, 2, A.hero.z); } }).then(function () { A.kunci = false; });
        }).then(function () {
          /* bendera kertas ditancapkan di sudut sawah */
          var b = zona.bendera; A.misi(N.papan.bendera);
          A.hero.main('baca', 700);
          return K.munculkan(b, 300, b.position.x, b.position.z).then(function () { Aud.sfx('pilih'); A.tambahBulir(1, b.position.x, 1.6, b.position.z); });
        });
      }
      function halaman() {
        A.misi(N.papan.baca); A.langkah(0);
        return K.bicara(N.halaman, 'bulir').then(function () {
          return K.halaman({ idHal: 'B4-04', x: T.halaman.x, z: T.halaman.z, tujuan: { x: T.raja.x, z: T.raja.z }, jumlah: 1, nomor: 1 });
        });
      }
      /* Raja Gagak melayang turun, menaruh benih emas di telapak tangan Nadia */
      function rajaTurun() {
        var r = zona.raja, g = r.grup, n = warga.nadia;
        n.ikutHero = false;
        return n.pergi(T.raja.x + 1.3, T.raja.z + 0.6).then(function () {
          n.hadap(T.raja.x, T.raja.z);
          g.visible = true; r.atur('terbang');
          var p0 = new THREE.Vector3(2, 10, -12), p1 = new THREE.Vector3(T.raja.x, 0, T.raja.z);
          Aud.sfx('whoosh'); Aud.sfxBerkas('sfx_gagak', 0.7, 0.6);
          return Tween.run(UI.kurangi ? 300 : 2600, function (e, raw) {
            g.position.lerpVectors(p0, p1, e); g.position.y += Math.sin(raw * Math.PI) * 1.5;
            g.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z) * (1 - e) + 0.6 * e;
          }, Ease.easeInOutCubic);
        }).then(function () {
          r.atur('lipat');
          var bn = zona.benih, b0 = new THREE.Vector3(T.raja.x + 0.3, 1.1, T.raja.z + 0.3), b1 = new THREE.Vector3(n.x - 0.2, 1.15, n.z + 0.3);
          bn.visible = true; Aud.sfx('cerah');
          return Tween.run(UI.kurangi ? 200 : 1300, function (e, raw) { bn.position.lerpVectors(b0, b1, e); bn.position.y += Math.sin(raw * Math.PI) * 0.6; });
        }).then(function () { warga.nadia.ekspresi('senang'); warga.nadia.main('sorak', 900); return A.tungguBicara(200); });
      }
      function gelombangPanen() {
        var n = warga.nadia;
        A.semprotEmas(n.x, 1.4, n.z, 30);
        Aud.musik('desa');
        return Promise.all([zona.panen(n.x, n.z), K.bicara(N.panen, 'bulir', 'sorak', 600)]).then(function () {
          zona.benih.visible = false;
          /* burung hinggap di sudut sawah yang menjadi milik mereka */
          var s = T.sudut;
          zona.kawanan.hinggap([{ x: s.x - 0.6, y: 0.05, z: s.z }, { x: s.x + 0.4, y: 0.05, z: s.z + 0.5 }, { x: s.x - 0.2, y: 0.05, z: s.z - 0.6 }, { x: s.x + 0.8, y: 0.05, z: s.z - 0.2 }]);
          Aud.sfx('burung'); Aud.sfxBerkas('sfx_burung_pipit', 0.8); Aud.sfxBerkas('sfx_burung_pipit', 0.6, 1.4);
          [A.hero, warga.bayu].forEach(function (w) { w.ekspresi('senang'); w.main('sorak', 1200); });
          return Tween.wait(1200);
        });
      }
      function gunung() {
        A.misi(N.papan.gunung); A.langkah(2);
        return K.bicara(N.gunung, 'bulir').then(function () { return K.tantangan(SOAL.bab4[lv], STR.judulTantangan.gunung); });
      }
      K.urut([ide, keputusan, halaman, rajaTurun, gelombangPanen, gunung,
        function () { return K.storyLens(4, N.papan.lensa); },
        function () { return K.selesai(4); }]);
    },
    exit: function () { Voice.stop(); Arena.tutup(); Aud.ambien(null); },
    update: function (dt) { if (!Arena.mati) Arena.update(dt); }
  };
  Scenes.add('bab4', Bab4);
})(window);
