/* Epilog: Back in the Library (Reorientation). NASKAH E-01 sampai E-07, GDD §7.
   Bagian A, desa berpesta: tetua meminta cerita -> naik panggung -> Tell the Village (teks disimpan untuk guru) -> hero mengucapkan kalimatnya
   di panggung, warga bersorak -> halaman E-03 -> angin.
   Bagian B, perpustakaan: hero mendarat di samping buku tua, Bulir meringkuk menjadi bulir emas di telapak tangan -> soal bulir emas (L2/L3)
   -> Story Lens 5 (gunung menyala penuh) -> sertifikat Penjelajah Cerita dan arahan ke kartu Mission Mirror. */
(function (root) {
  var A = Arena, N = NASKAH.epilog;
  var Epilog = {
    enter: function (akar) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      Epilog.akar = akar;
      BabUmum.mulai(akar, 'desa', function () { return ZonaDesa.buat({ pesta: true }); }, 5, N.nama, 'desa', 'pesta').then(function (K) { if (Scenes.cur === Epilog) Epilog.desa(K); });
    },
    desa: function (K) {
      var zona = K.zona, T = zona.titik, lv = K.lv, warga = {}, hasil = null;
      A.elMisi.querySelector('.pita-teks').textContent = 'Epilogue: ' + N.nama;
      A.jumlahHalaman = 1;
      warga.nadia = A.tambahWarga('nadia', -0.4, 2.0, 0.2, 'nadia');
      warga.bayu = A.tambahWarga('bayu', 2.4, 1.4, -0.3, 'bayu');
      warga.tetua = A.tambahWarga('tetua', -3.2, 1.4, 0.6, 'tetua');
      warga.penjual = A.tambahWarga('penjual', 3.9, 0.8, -0.5, 'penjual');
      Object.keys(warga).forEach(function (k) { warga[k].ekspresi('senang'); });
      function tetua() { A.misi(N.papan.cerita); A.langkah(2); warga.tetua.hadap(A.hero.x, A.hero.z); return K.dialog([K.pilihLevel(N.tetua)]); }
      function naikPanggung() {
        A.kata(N.panggung, 'bulir');
        A.tambahSasaran({ id: 'panggung', x: 0.6, z: -1.0, yTombol: 0.6, jari: 1.0, nama: STR.sasaran.panggung, label: STR.sasaran.panggungLabel, tepi: true });
        A.utama = { x: 0.6, y: 0.5, z: -1.0 };
        return A.tungguSasaran('panggung').then(function () {
          A.hapusSasaran('panggung'); A.utama = null;
          A.hero.taruh(0.6, -1.2, 0); A.hero.hadap(0.6, 6);
          Object.keys(warga).forEach(function (k) { warga[k].hadap(0.6, -1.2); });
        });
      }
      function bercerita() {
        A.kunci = true;
        return Cerita.mainkan().then(function (h) {
          hasil = h; A.kunci = false;
          A.tambahBulir(5 + (h.raja ? 2 : 0), A.hero.x, 2.2, A.hero.z);
          /* hero mengucapkan ceritanya di panggung, warga bereaksi tiap kalimat */
          return (h.kalimat.length ? A.dialog(h.kalimat.map(function (k) { return ['hero', k, '', 'senang']; })) : Promise.resolve());
        }).then(function () {
          Aud.sfx('fanfare', 3); Aud.sfxBerkas('sfx_burung_pipit', 0.5, 0.6);
          Object.keys(warga).forEach(function (k, i) { Tween.wait(i * 120).then(function () { warga[k].main('sorak', 1400); }); });
          A.semprotEmas(0.6, 2.2, -1.2, 30);
          return K.bicara(N.sorak, 'bulir', 'sorak', 1000);
        });
      }
      function halamanAkhir() {
        A.misi(N.papan.baca); A.langkah(0);
        return K.bicara(N.halaman, 'bulir').then(function () { return K.halaman({ idHal: 'E-03', x: 2.4, z: 0.2, jumlah: 1, nomor: 1 }); });
      }
      /* angin: kamera menyelam ke halaman, video "kembali" (Google Flow) bila ada, lalu bagian B disiapkan di belakang video */
      function angin() {
        A.kunci = true; Aud.sfx('angin');
        A.hero.ekspresi('kaget'); warga.nadia.ekspresi('kaget');
        var c = Kamera.cam, p0 = c.position.clone(), pusat = new THREE.Vector3(A.hero.x, 1.5, A.hero.z);
        A.kameraBebas = true;
        return Tween.run(UI.kurangi ? 1 : 2200, function (e, raw) {
          c.position.lerpVectors(p0, pusat, Ease.easeInOutCubic(raw) * 0.85); c.lookAt(pusat);
          A.partikel.semprot({ x: pusat.x, y: 1.2, z: pusat.z, n: 1, warna: [Warna.PAL.emas, 0xF6CB5E, Warna.PAL.kertas], laju: 2.4, naik: 2.6, ukuran: 0.08 });
        }, Ease.linear).then(function () {
          if (!Video.ada('kembali')) return Epilog.perpustakaan(hasil);
          Aud.musik(null); Aud.ambien(null);
          return Video.putar('kembali').then(function (tutup) {
            if (Scenes.cur !== Epilog) { tutup(); return; }
            Epilog.perpustakaan(hasil);
            setTimeout(tutup, 120);
          });
        });
      }
      K.urut([tetua, naikPanggung, bercerita, halamanAkhir, angin]);
    },
    perpustakaan: function (hasil) {
      var akar = Epilog.akar;
      A.tutup(); akar.innerHTML = '';
      var zona = ZonaPerpus.buat({ akhir: true });
      A.mulai(akar, zona, { bab: 5, judul: 'Epilogue: ' + N.nama });
      A.hero.taruh(zona.awal.x, zona.awal.z, 0.3);
      A.bulir.taruh(A.hero.x + 1, 2.2, A.hero.z);
      Kamera.lompatKe();
      Aud.musik('judul'); Aud.ambien('ruang');
      A.langkah(3);
      var K = new BabUmum.Konteks(zona), lv = K.lv;
      function mendarat() {
        A.hero.anim = 'baca';
        return Tween.wait(600).then(function () { return K.bicara(K.pilihLevel(N.bulir), 'narasi', 'kaget', 400); });
      }
      /* Bulir meringkuk menjadi butir emas di telapak tangan hero */
      function bulirKeTangan() {
        var bl = A.bulir; bl.mode = 'diam';
        return K.bicara(N.pamit, 'bulir', 'senang', 300).then(function () {
          var p0 = bl.pos.clone(), p1 = new THREE.Vector3(A.hero.x + 0.15, A.hero.dasarY + 1.15, A.hero.z + 0.45);
          return Tween.run(UI.kurangi ? 300 : 1400, function (e) { bl.pos.lerpVectors(p0, p1, e); bl.tuju.copy(bl.pos); var k = 1 - e * 0.65; bl.grup.scale.setScalar(k); }, Ease.easeInOutCubic);
        }).then(function () { Aud.sfx('cerah'); A.semprotEmas(A.hero.x, A.hero.dasarY + 1.2, A.hero.z + 0.4, 16); });
      }
      function soalBulir() {
        if (!SOAL.epilog[lv]) return;
        A.kunci = true;
        return Tanya.mainkan([SOAL.epilog[lv]], { bab: 5, judul: STR.judulTantangan.bulir, onBenar: function () { A.tambahBulir(2, A.hero.x, 2, A.hero.z); } }).then(function () { A.kunci = false; });
      }
      K.urut([mendarat, bulirKeTangan, soalBulir,
        function () { return K.storyLens(5, N.papan.lensa); },
        function () { return K.selesai(5, { cerita: hasil ? hasil.kalimat.length : 0 }); }]);
    },
    exit: function () { Voice.stop(); Arena.tutup(); Aud.ambien(null); },
    update: function (dt) { if (!Arena.mati) Arena.update(dt); }
  };
  Scenes.add('epilog', Epilog);
})(window);
