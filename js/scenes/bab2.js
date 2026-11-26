/* Bab 2: The Dry Fields (Complication). NASKAH B2-01 sampai B2-08, GDD §7.
   (Tracker: halaman B2-01) -> Bayu menawarkan jalan -> keputusan jalur (sawah atau sungai kering) -> 3 petunjuk latar per jalur (waktu, tempat,
   rahasia untuk Bab 3; Guardian harus menemukannya dengan Lensa) -> halaman B2-05 di bawah pohon asam, jalan ke puncak tergambar ->
   Setting Explorer (Peta Latar) -> Story Lens 2 -> hasil dan lencana Tunas. */
(function (root) {
  var A = Arena, N = NASKAH.bab2;
  var LABEL = STR.labelBab2;
  var Bab2 = {
    enter: function (akar) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      BabUmum.mulai(akar, 'lereng', ZonaLereng.buat, 2, N.nama, 'lereng', 'angin').then(function (K) { if (Scenes.cur === Bab2) Bab2.alur(K); });
    },
    alur: function (K) {
      var zona = K.zona, T = zona.titik, lv = K.lv, jalur = null, ditemukan = {}, warga = {};
      A.jumlahHalaman = lv === 2 ? 2 : 1;
      warga.nadia = A.tambahWarga('nadia', T.awal.x - 1.4, T.awal.z + 0.4, 0.4, 'nadia');
      warga.bayu = A.tambahWarga('bayu', T.awal.x + 1.5, T.awal.z - 0.6, -0.4, 'bayu');
      warga.nadia.ikutHero = true; warga.bayu.ikutHero = true;
      K.pengikut([warga.nadia, warga.bayu]);

      function pembuka() {
        A.misi(N.papan.jalur); A.langkah(0);
        return K.bicara(N.buka, 'bulir');
      }
      function halamanAwal() {
        if (lv !== 2) return;
        return K.halaman({ idHal: 'B2-01', x: T.awal.x + 0.4, z: T.awal.z - 1.6, tujuan: { x: warga.nadia.x, z: warga.nadia.z }, jumlah: 2, nomor: 1 }).then(function () { warga.nadia.ekspresi('khawatir'); warga.nadia.main('sorak', 700); });
      }
      function bayuMenawarkan() { warga.bayu.hadap(A.hero.x, A.hero.z); return K.dialog([K.pilihLevel(N.bayu)]); }
      function pilihJalur() {
        A.misi(N.papan.jalur); A.langkah(1);
        return K.keputusan([
          { k: 'sawah', x: T.cabangSawah.x, z: T.cabangSawah.z, nama: N.jalur.sawah.nama, pikir: N.jalur.sawah.pikir, jarak: 0.4 },
          { k: 'sungai', x: T.cabangSungai.x, z: T.cabangSungai.z, nama: N.jalur.sungai.nama, pikir: N.jalur.sungai.pikir, jarak: 0.4 }
        ], N.tanya).then(function (k) { jalur = k; Save.catatBab(2, { jalur: k }); });
      }
      /* tiga petunjuk di jalur yang dipilih */
      function cariPetunjuk() {
        A.misi(N.papan.cari); A.langkah(0);
        A.lensaBoleh(true);
        if (lv === 3) { A.lensaSiap(true); A.kata(N.cariL3); } else A.kata(N.cari);
        var titik = T[jalur], kunci = Object.keys(titik);
        return new Promise(function (habis) {
          kunci.forEach(function (k) {
            var p = titik[k], tinggi = zona.tinggi(p.x, p.z);
            var s = A.tambahSasaran({ id: 'titik-' + k, x: p.x, z: p.z, yTombol: 0.3, jari: 0.7, jarak: 0.9, label: LABEL[k].en,
              /* Guardian: petunjuk hanya terbaca lewat Lensa. Titik tetap bisa diketuk; tanpa Lensa murid diarahkan ke tombol Lensa */
              cegah: lv === 3 ? function () {
                if (Lensa.aktif) return false;
                A.kata(N.lensaDulu, 'bulir', 'pikir'); A.lensaSiap(true); A.tunjukLayar(1126, 610);
                return true;
              } : null,
              kerja: function () {
                A.hapusSasaran('titik-' + k); Lensa.hapus('b2-label-' + k);
                ditemukan[k] = true;
                var l = N.titik[k][lv];
                K.simpanPetunjuk('b2-' + k, l, p.x, p.z);
                A.semprotEmas(p.x, tinggi + 0.8, p.z, 12);
                if (k === 'batu' || k === 'sarang') Save.catatBab(2, { rahasia: k });
                if (k === 'sarang') Aud.sfxBerkas('sfx_gagak', 0.6);
                return K.bicara({ en: l.en, id: l.id }, 'narasi', null, 400).then(function () {
                  if (Object.keys(ditemukan).length >= 3) habis();
                });
              } });
            s.sorot = lv === 1;
            Lensa.tambah({ id: 'b2-label-' + k, x: p.x, y: tinggi + (k === 'sarang' ? 4.4 : (k === 'matahari' ? 2.6 : 1.4)), z: p.z, teks: LABEL[k], simpan: false, kilau: lv === 3 ? 0 : undefined });
          });
          A.utama = function () {
            if (lv === 3 && !Lensa.aktif) return { lx: 1126, ly: 610 };
            var sisa = kunci.filter(function (k) { return !ditemukan[k]; })[0];
            return sisa ? { x: titik[sisa].x, y: 0, z: titik[sisa].z } : null;
          };
        }).then(function () { Lensa.onUbah = null; A.utama = null; if (Lensa.aktif) Lensa.turun(); });
      }
      function halamanPohon() {
        A.misi(N.papan.baca);
        return K.bicara(N.sudah3, 'bulir', 'sorak').then(function () {
          return K.halaman({ idHal: 'B2-05', x: T.halaman.x, z: T.halaman.z, y: zona.tinggi(T.halaman.x, T.halaman.z) + 1.9, tujuan: T.pohon, warnai: { i: 1, r: 46, dur: 2800 }, jumlah: lv === 2 ? 2 : 1, nomor: lv === 2 ? 2 : 1 });
        }).then(function () { return zona.gambarJalan(); }).then(function () { return K.bicara(N.jalan, 'bulir', 'sorak', 400); });
      }
      function petaLatar() {
        A.misi(N.papan.peta); A.langkah(2);
        return K.bicara(N.peta, 'bulir').then(function () { return K.tantangan(SOAL.bab2[lv], STR.judulTantangan.latar); });
      }
      K.urut([pembuka, halamanAwal, bayuMenawarkan, pilihJalur, cariPetunjuk, halamanPohon, petaLatar,
        function () { return K.storyLens(2, N.papan.lensa); },
        function () { return K.selesai(2, { jalur: jalur }); }]);
    },
    exit: function () { Voice.stop(); Arena.tutup(); Aud.ambien(null); Lensa.onUbah = null; },
    update: function (dt) { if (!Arena.mati) Arena.update(dt); }
  };
  Scenes.add('bab2', Bab2);
})(window);
