/* Bab 3: The Tallest Tree (puncak komplikasi). NASKAH B3-01 sampai B3-11, GDD §7.
   Raja Gagak terbang di atas kepala, halaman Buku Petunjuk berhamburan -> Lost Memories (tiap ingatan yang benar menjadi batu pijakan) ->
   halaman B3-03, Raja Gagak berbicara -> keputusan dengan berjalan (bicara, tumpukan batu, memanjat); pilihan keliru dimainkan lembut:
   Nadia menahan, baca ulang ucapan Raja Gagak (+1 bulir), soal kebutuhan gagak, Guardian memilih kalimat maaf -> (L2/L3) halaman B3-06 ->
   dialog mendengarkan -> Baca yang Tersirat dengan Lensa -> Story Lens 3 -> Checkpoint Guru -> hasil dan lencana Padi Muda.
   Kekerasan tidak pernah ditampilkan: batu tidak pernah dilempar. */
(function (root) {
  var A = Arena, N = NASKAH.bab3;
  var Bab3 = {
    /* params.cp: Continue saat murid sedang menunggu kode guru, langsung ke layar Teacher Time */
    enter: function (akar, params) {
      if (!Dunia.ok) { Scenes.go('judul'); return; }
      BabUmum.mulai(akar, 'puncak', ZonaPuncak.buat, 3, N.nama, 'puncak', 'angin').then(function (K) {
        if (Scenes.cur !== Bab3) return;
        if (params && params.cp) { Arena.tanpaGerak = true; K.urut([function () { return Checkpoint.tampil(); }, function () { return K.selesai(3); }]); }
        else Bab3.alur(K);
      });
    },
    alur: function (K) {
      var zona = K.zona, T = zona.titik, lv = K.lv, raja = zona.raja, warga = {}, dicoba = {};
      A.jumlahHalaman = lv === 1 ? 1 : 2;
      warga.nadia = A.tambahWarga('nadia', T.awal.x - 1.4, T.awal.z + 0.3, 0.3, 'nadia');
      warga.bayu = A.tambahWarga('bayu', T.awal.x + 1.4, T.awal.z + 0.2, -0.3, 'bayu');
      warga.nadia.ikutHero = true; warga.bayu.ikutHero = true;
      K.pengikut([warga.nadia, warga.bayu]);
      /* sebelum ingatan tersusun, lereng belum bisa didaki */
      A.tanpaGerak = true;
      var asal = zona.bertengger.clone();
      /* bingkai pembuka lebih rendah: tokoh di kaki pohon tidak tertutup kotak dialog. Saat mendaki, kamera meluncur ke bingkai zona. */
      Kamera.geser({ dasar: [0, 2.0, 3.2], batas: { x0: -3, x1: 3, z0: 3.2, z1: 5.5 }, ikutK: 0.4 }); Kamera.zoom = 1.2;
      Kamera.ikut(A.hero.x, A.hero.z); Kamera.lompatKe();

      /* B3-01: kibasan sayap dan halaman berhamburan */
      function kibasan() {
        A.misi(N.papan.urut); A.langkah(2);
        raja.atur('terbang');
        var g = raja.grup, p0 = new THREE.Vector3(14, 6.2, 3.4), p1 = new THREE.Vector3(-14, 5.6, 4.2);
        g.position.copy(p0);
        Aud.sfx('angin'); Aud.sfx('whoosh'); Aud.sfxBerkas('sfx_kawanan', 0.9); Aud.sfxBerkas('sfx_gagak', 0.8, 0.8);
        A.kata(K.pilihLevel(N.angin), 'narasi', 'kaget');
        warga.nadia.ekspresi('kaget'); A.hero.ekspresi('kaget');
        zona.hamburan.forEach(function (hh, n) { hh.visible = true; hh.position.set(A.hero.x + (n - 3) * 0.4, 2.2, A.hero.z - 0.5); hh.userData.tuju = new THREE.Vector3(-4 + n * 1.3, zona.tinggi(-4 + n * 1.3, 3.2 - (n % 3)) + 0.12, 3.2 - (n % 3)); });
        return Tween.run(UI.kurangi ? 400 : 2400, function (e, raw) {
          g.position.lerpVectors(p0, p1, raw); g.rotation.y = -Math.PI / 2;
          zona.hamburan.forEach(function (hh, n) {
            var a = raw * 8 + n; hh.position.lerp(hh.userData.tuju, 0.03);
            hh.position.y = hh.userData.tuju.y + Math.max(0, (1 - raw)) * (1.5 + Math.sin(a) * 0.6);
            hh.rotation.set(a, a * 0.6, 0);
          });
        }, Ease.linear).then(function () {
          zona.hamburan.forEach(function (hh) { hh.rotation.set(-Math.PI / 2, 0, 0); hh.position.copy(hh.userData.tuju); hh.userData.jatuh = true; });
          /* Raja Gagak kembali ke dahan */
          var q0 = new THREE.Vector3(-10, 7, 1.5);
          return Tween.run(UI.kurangi ? 300 : 1600, function (e) { g.position.lerpVectors(q0, asal, e); g.rotation.y = -0.25 + (1 - e) * 1.2; }, Ease.easeInOutCubic);
        }).then(function () { raja.atur('marah'); return A.tungguBicara(300); }).then(function () { raja.atur('diam'); });
      }
      /* B3-02 Lost Memories: tiap ingatan di tempat yang benar menjadi batu pijakan */
      function ingatan() {
        return K.bicara(N.urut, 'bulir').then(function () {
          var n = SOAL.bab3urut[lv].kartu.length;
          return K.tantangan([SOAL.bab3urut[lv]], STR.judulTantangan.ingatan, function (tepat) {
            for (var i = 0; i < n && i < zona.pijak.length; i++) {
              var st = zona.pijak[i];
              if (i < Math.round(tepat / n * zona.pijak.length) && !st.visible) { st.visible = true; (function (st) { Tween.run(UI.kurangi ? 1 : 380, function (e) { st.scale.setScalar(Math.max(0.01, e)); }, Ease.easeOutBack); })(st); }
            }
          });
        }).then(function () {
          zona.pijak.forEach(function (st) { st.visible = true; st.scale.setScalar(1); });
          zona.hamburan.forEach(function (hh) { hh.visible = false; });
          A.tanpaGerak = false;
          Kamera.geser(zona.kamera); Tween.run(UI.kurangi ? 1 : 1400, function (e) { Kamera.zoom = 1.2 - 0.2 * e; }, Ease.easeInOutCubic);
          return K.bicara(N.batuJadi, 'bulir', 'sorak');
        }).then(function () { return A.hero.pergi(T.atas.x, T.atas.z); });
      }
      /* B3-03: Raja Gagak berbicara (kalimat langsung diambil dari halaman) */
      function halamanRaja() {
        A.misi(N.papan.baca); A.langkah(0);
        return K.halaman({ idHal: 'B3-03', x: T.halaman.x, z: T.halaman.z, y: zona.tinggi(T.halaman.x, T.halaman.z) + 1.8, tujuan: { x: asal.x, z: asal.z }, jumlah: A.jumlahHalaman, nomor: 1 }).then(function () {
          var teks = HALAMAN['B3-03'][lv], kutip = [], m, re = /"([^"]+)"/g;
          while ((m = re.exec(teks))) kutip.push(m[1]);
          raja.atur('marah'); zona.kawanan.terbang(true, new THREE.Vector3(0, 7.5, -2));
          Aud.sfx('gelombang'); Aud.sfxBerkas('sfx_gagak', 0.9); Aud.sfxBerkas('sfx_kawanan', 0.6, 0.4);
          return A.dialog(kutip.map(function (k) { return ['raja', k, '', 'marah']; }));
        }).then(function () { raja.atur('diam'); zona.kawanan.hinggap([]); });
      }
      /* B3-04 keputusan + B3-05 akibat lembut */
      function keputusan() {
        A.misi(N.papan.pilih); A.langkah(1);
        var calon = [{ k: 'bicara', x: T.bicara.x, z: T.bicara.z, nama: N.pilih.bicara.nama, pikir: N.pilih.bicara.pikir, jarak: 0.3 },
          { k: 'batu', x: T.batu.x, z: T.batu.z, nama: N.pilih.batu.nama, pikir: N.pilih.batu.pikir, jarak: 0.9 }];
        if (lv >= 2) calon.push({ k: 'endap', x: T.batang.x, z: T.batang.z, nama: N.pilih.endap.nama, pikir: N.pilih.endap.pikir, jarak: 0.6 });
        calon = calon.filter(function (c) { return !dicoba[c.k]; });
        return K.keputusan(calon, Object.keys(dicoba).length ? null : N.keputusan).then(function (k) {
          Save.catatBab(3, { pilihan: (Save.data.bab[3] && Save.data.bab[3].pilihan ? Save.data.bab[3].pilihan + ',' : '') + k });
          if (k === 'bicara') { Save.catat('keputusan-damai', !Object.keys(dicoba).length); return K.bicara(N.benar, 'bulir', 'sorak'); }
          dicoba[k] = true; if (k === 'batu') Save.catatMis('kekerasan');   // mengendap bukan kekerasan; tetap tercatat di Keputusan
          return akibat(k).then(keputusan);
        });
      }
      function akibat(k) {
        /* hero mengulurkan tangan ke batu atau ke batang; gagak terbang; Nadia menahan */
        A.hero.main('baca', 900);
        zona.kawanan.terbang(true, new THREE.Vector3(0, 7.5, -2)); raja.atur('marah'); Aud.sfx('whoosh'); Aud.sfxBerkas('sfx_kawanan', 1); Aud.sfxBerkas('sfx_gagak', 0.8, 0.5);
        var d = (N.akibat[k][lv] || N.akibat[k][2]).map(function (b) { return [b[0], b[1], b[2], b[0] === 'nadia' ? 'khawatir' : 'kaget']; });
        return warga.nadia.pergi(A.hero.x + 1.0, A.hero.z + 0.5).then(function () {
          warga.nadia.hadap(A.hero.x, A.hero.z);
          return A.dialog(d);
        }).then(function () {
          /* baca ulang ucapan Raja Gagak (+1 bulir), lalu soal kebutuhan gagak */
          return A.baca('B3-03', { ulang: true, jumlah: A.jumlahHalaman });
        }).then(function () {
          A.kunci = true;
          return Tanya.mainkan([SOAL.bab3ulang[lv]], { bab: 3, judul: STR.judulTantangan.bacaLagi, onBenar: function () { A.tambahBulir(1, A.hero.x, 2, A.hero.z); } });
        }).then(function () {
          if (lv !== 3) return;
          return Tanya.mainkan([SOAL.bab3maaf], { bab: 3, judul: STR.judulTantangan.raja });
        }).then(function () { A.kunci = false; raja.atur('diam'); zona.kawanan.hinggap([]); });
      }
      /* B3-06 (L2/L3) dan B3-07 mendengarkan */
      function mendengar() {
        var lanjut = Promise.resolve();
        if (lv >= 2) lanjut = K.halaman({ idHal: 'B3-06', x: T.bicara.x + 1.2, z: T.bicara.z + 0.4, y: zona.tinggi(0, 0.4) + 1.8, tujuan: { x: asal.x, z: asal.z }, jumlah: 2, nomor: 2 });
        return lanjut.then(function () {
          warga.nadia.pergi(T.bicara.x - 0.6, T.bicara.z - 0.2);
          raja.atur('lipat');
          return K.dialog(K.pilihLevel(N.dengar));
        });
      }
      /* B3-08 Baca yang Tersirat: Lensa ke Raja Gagak, sarang, dan gema */
      function tersirat() {
        A.misi(N.papan.tersirat); A.langkah(2);
        A.lensaBoleh(true); A.lensaSiap(true);
        A.kata(N.lensa, 'bulir');
        A.utama = { lx: 1126, ly: 610 };
        var pos = { raja: function () { return { x: asal.x, y: asal.y + 1.6, z: asal.z }; }, sarang: function () { var s = zona.sarang[1]; return { x: s[0], y: s[1] + 0.6, z: s[2] }; }, gema: function () { return { x: T.gema.x, y: zona.tinggi(T.gema.x, T.gema.z) + 2.8, z: T.gema.z }; } };
        NASKAH.lensa.bab3.forEach(function (l) { var p = pos[l.pada](); Lensa.tambah({ id: 'b3-' + l.id, x: p.x, y: p.y + (l.pada === 'raja' ? -0.6 : 0), z: p.z, teks: { en: l.en, id: l.id2 } }); });
        return new Promise(function (habis) {
          Lensa.tambah({ id: 'b3-aura-raja', jenis: 'aura', teks: STR.lensaTeks.auraRaja, simpan: false,
            x: asal.x - 1.6, y: asal.y + 0.6, z: asal.z + 0.4,
            onKetuk: function () {
              if (A.kunci) return;
              Lensa.hapus('b3-aura-raja');
              if (Save.data.bab[2] && Save.data.bab[2].rahasia) UI.toast(STR.toast.petunjukBantu);
              K.tantangan(SOAL.bab3[lv], STR.judulTantangan.tersirat).then(habis);
            } });
          Lensa.onUbah = function (p) { if (p === null && Lensa.aktif && !Bab3._dikatakan) { Bab3._dikatakan = true; A.kata(N.lensaTokoh, 'bulir'); A.utama = { x: asal.x, y: asal.y, z: asal.z }; } };
        }).then(function () { Lensa.onUbah = null; A.utama = null; if (Lensa.aktif) Lensa.turun(); raja.atur('lipat'); });
      }
      Bab3._dikatakan = false;
      K.urut([kibasan, ingatan, halamanRaja, keputusan, mendengar, tersirat,
        function () { return K.storyLens(3, N.papan.lensa); },
        function () { Save.catatBab(3, { menungguCp: true }); return Checkpoint.tampil(); },
        function () { return K.selesai(3); }]);
    },
    exit: function () { Voice.stop(); Arena.tutup(); Aud.ambien(null); Lensa.onUbah = null; },
    update: function (dt) { if (!Arena.mati) Arena.update(dt); }
  };
  Scenes.add('bab3', Bab3);
})(window);
