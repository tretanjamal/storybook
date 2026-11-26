/* Zona Desa Tanean Lanjhang (Bab 1, kaki Gunung Cerita): panggung pop-up di atas halaman buku. Masih sketsa pensil sampai halaman B1-01
   dibaca, lalu gelombang tinta mewarnainya. Rumah, lumbung, kios dari Meshy (cadangan kode bila belum ada), pemandangan dari potongan kertas,
   halaman belakang dengan pohon asam di puncak bukit sebagai penanda arah "puncak cerita". Dari mockup Fase 0 (docs/mockup/panggung.js). */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M, Kotak = B.Kotak;
  function n2(x, z) { return (Math.sin(x * 1.7 + z * 2.3) + Math.sin(x * 3.1 - z * 1.3) + Math.sin(x * 0.7 + z * 0.4)) / 6 + 0.5; }

  /* letak penting (dipakai bab1.js) */
  var TITIK = {
    awal: { x: -0.8, z: 2.0 }, halaman1: { x: 0.6, z: 0.2 }, lumbung: { x: 6.2, z: -3.7 },
    nadia: { x: 4.3, z: -1.4 }, bayu: { x: 5.0, z: 1.5 }, tetua: { x: -4.6, z: -1.2 }, penjual: { x: -7.6, z: 1.6 },
    kios: { x: -8.6, z: 0.0 }, sawah: { x: 2.0, z: 4.6 }, rumah: { x: -1.9, z: -4.9 }
  };
  var BANGUNAN = [
    { k: 'bld_rumah_tanean', x: -5.7, z: -4.9, ry: 0.05, r: 1.9 }, { k: 'bld_rumah_tanean', x: -1.9, z: -5.1, ry: 0, r: 1.9 }, { k: 'bld_rumah_tanean', x: 1.95, z: -4.9, ry: -0.05, r: 1.9 },
    { k: 'bld_lumbung', x: 6.2, z: -3.9, ry: -0.3, r: 1.5 }, { k: 'prop_kios_pasar', x: -8.6, z: -0.2, ry: 0.45, r: 1.4 }
  ];

  /* opsi.pesta: Epilog, desa sesudah panen (sawah hijau, bendera hias, panggung, Raja Gagak di sudut sawah) */
  function buat(opsi) {
    opsi = opsi || {};
    var pesta = !!opsi.pesta;
    var scene = new THREE.Scene(), i, j, akar = new THREE.Group();
    scene.add(akar);
    scene.background = new THREE.Color(0xF7E9CF);
    scene.fog = new THREE.Fog(0xF5E6C8, 34, 84);
    var cahaya = Dunia.pasangCahaya(scene, 1.55, 2.5);
    var hb = Kertas.halamanBelakang(36, 5.6); hb.position.set(0, 0, -12.9); akar.add(hb);
    var kilau = Kertas.cahaya(2.4, 0xFFD27A); kilau.position.copy(hb.userData.puncak).add(hb.position); kilau.visible = false; akar.add(kilau);

    /* tanah halaman buku: halaman rumah berdebu di tengah, tanah kering di sekeliling */
    var G = new B.Rakit(5), bidang = new THREE.PlaneGeometry(70, 50, 70, 50); bidang.rotateX(-Math.PI / 2);
    G.tambah(bidang, function (x, y, z) {
      var hal = Math.abs(z + 0.3) < 3.6 && Math.abs(x) < 12.5, t = n2(x, z);
      return hal ? Warna.campur(W(0xE8D2A4), W(0xD8BE8C), t) : Warna.campur(W(0xC9A46A), W(0xB98D55), t);
    }, null, 0.02);
    akar.add(G.jadi(Bahan.pulih({ flatShading: true })));

    /* petak sawah kering dan pematang */
    var lumpur = Bahan.tempel(new THREE.MeshLambertMaterial({ map: Kertas.tex(pesta ? 'sawahHijau' : 'lumpur') }), 'sketsa');
    var P = new B.Rakit(6), petak = [];
    [4.6, 7.8, -8.4, -11.6].forEach(function (z, rr) {
      for (i = -3; i <= 3; i++) {
        var x = i * 4.3 + (rr % 2) * 1.2;
        petak.push({ geo: new THREE.PlaneGeometry(3.95, 2.95), m: Kertas.matriks(x, 0.03, z, -Math.PI / 2, 0, (n2(x, z) - 0.5) * 0.08) });
        P.tambah(Kotak(0.3, 0.16, 3.1), W(0xD9C08A), M(x + 2.15, 0.08, z));
      }
      P.tambah(Kotak(31, 0.16, 0.3), W(0xD9C08A), M(0, 0.08, z - 1.6));
    });
    akar.add(new THREE.Mesh(Kertas.gabungGeo(petak), lumpur));   // 28 petak dalam satu draw call
    akar.add(P.jadi(Bahan.pulih({ flatShading: true })));

    /* bangunan: Meshy bila ada, kode bila tidak */
    var R = new B.Rakit(7);
    BANGUNAN.forEach(function (b, n) {
      if (Aset3D.ada(b.k)) { var m = new THREE.Mesh(Aset3D.ambil(b.k, 0), Bahan.pulih()); m.position.set(b.x, 0, b.z); m.rotation.y = b.ry; akar.add(m); }
      else if (b.k === 'bld_lumbung') Benda.lumbung(R, b.x, b.z, 1.05, b.ry);
      else if (b.k === 'prop_kios_pasar') Benda.kios(R, b.x, b.z, 0.95, b.ry);
      else Benda.rumah(R, b.x, b.z, 0.93, b.ry, [0xA8432F, 0xB8352A, 0x9C3A2C][n % 3], [0xB98552, 0xC1915D, 0xB07A4A][n % 3]);
    });
    Dunia.bayanganDeret(1.5, BANGUNAN.map(function (b) { return { x: b.x, y: 0.04, z: b.z + 0.3 }; }), scene);   // bayangan bangunan: satu draw call
    Benda.langgar(R, -10.4, -3.6, 0.95, 0.4);
    if (!Aset3D.ada('ani_gagak')) { Benda.gagak(R, 6.0, 3.35, -3.6, 1.3, 0.6); Benda.gagak(R, 6.6, 3.05, -3.1, 1.2, -0.8); }
    if (!R.kosong()) akar.add(R.jadi(Bahan.pulih({ flatShading: true })));

    /* gagak di atap lumbung dan orang-orangan di sawah (Meshy) */
    var gagak = [];
    if (Aset3D.ada('ani_gagak')) [[5.7, 3.25, -3.7, 0.6], [6.7, 3.0, -3.2, -0.8], [-2.0, 0.03, 5.0, 2.4]].forEach(function (p, n) {
      var g = new THREE.Mesh(Aset3D.ambil('ani_gagak', 0), Bahan.pulih()); g.position.set(p[0], p[1], p[2]); g.rotation.y = p[3]; g.scale.setScalar(1.3); g.userData.y0 = p[1]; g.userData.f = n * 2.1; akar.add(g); gagak.push(g);
    });
    if (Aset3D.ada('prop_orang_orangan')) { var oo = new THREE.Mesh(Aset3D.ambil('prop_orang_orangan', 0), Bahan.pulih()); oo.position.set(-5.0, 0.03, 5.2); oo.rotation.y = 0.3; oo.scale.setScalar(0.9); akar.add(oo); }

    /* potongan kertas: pohon, kelapa, semak kering, pagar, padi */
    var potong = [['pohon', 3.0, 3.75, -7.8, -7.4, 0.1], ['pohon', 3.4, 4.25, -3.6, -7.9, 0], ['pohon', 3.0, 3.75, 0.2, -7.6, -0.05], ['pohon', 3.2, 4.0, 7.6, -8.6, -0.2], ['pohon', 3.0, 3.75, -5.4, -2.4, 0.35],
      ['kelapa', 2.4, 3.6, -11.6, -1.0, 0.4], ['kelapa', 2.6, 3.9, 9.6, -5.8, -0.4], ['kelapa', 2.2, 3.3, 10.6, 1.2, -0.5],
      [pesta ? 'semak' : 'semakKering', 2.2, 1.4, -3.4, 3.6, 0.1], [pesta ? 'semak' : 'semakKering', 1.9, 1.2, 3.5, 3.5, -0.1], [pesta ? 'semak' : 'semakKering', 2.0, 1.25, 9.0, -1.2, -0.4],
      ['pagar', 3.6, 1.1, -0.6, 3.75, 0], ['pagar', 3.6, 1.1, -4.3, 3.75, 0]];
    for (i = -3; i <= 3; i++) potong.push([pesta ? 'padiHijau' : 'padi', 3.6, 1.05, i * 4.3 + 0.2, 6.15, 0]);
    akar.add(Kertas.potonganDeret(potong));   // satu draw call per tekstur, bukan dua per potongan
    var awan = [];
    for (j = 0; j < 3; j++) { var aw = Kertas.potongan('awan', 6.4, 3.2, 'nyata'); aw.position.set(-16 + j * 15, 10 + (j % 2) * 2.4, -36); aw.children[1].visible = false; akar.add(aw); awan.push(aw); }

    /* halaman B1-01 dan B1-05 melayang */
    var hal1 = Benda.halaman(1.1); hal1.position.set(TITIK.halaman1.x, 1.8, TITIK.halaman1.z); akar.add(hal1);
    var hal2 = Benda.halaman(1.1); hal2.visible = false; akar.add(hal2);
    var panggung = null, raja = null, kawananPesta = null, kupu = null;
    if (pesta) {
      hal1.visible = false;
      /* panggung desa dan bendera hias segitiga */
      var RP = new B.Rakit(85);
      RP.tambah(Kotak(3.4, 0.4, 2.2), W(0x9A6A3E), M(0.6, 0.2, -1.2), 0.03);
      RP.tambah(Kotak(3.5, 0.06, 2.3), W(PAL.batik), M(0.6, 0.43, -1.2), 0.02);
      RP.tambah(Kotak(1.0, 0.2, 0.5), W(0x8C5A33), M(0.6, 0.1, 0.15));
      [[-5.0, -2.6], [6.4, -2.6], [-5.0, 2.6], [6.4, 2.6]].forEach(function (q) { RP.tambah(Benda.Tabung(0.06, 0.08, 3.0, 6), W(0x8C5A33), M(q[0], 1.5, q[1])); });
      /* tanpa deret depan (z = 2.6): deret itu paling dekat kamera dan menutupi wajah tokoh */
      [[-5.0, -2.6, 6.4, -2.6], [-5.0, -2.6, -5.0, 2.6], [6.4, -2.6, 6.4, 2.6]].forEach(function (l) {
        for (var k = 0; k < 9; k++) { var t = (k + 0.5) / 9, bx = l[0] + (l[2] - l[0]) * t, bz = l[1] + (l[3] - l[1]) * t, by = 2.85 - Math.sin(t * Math.PI) * 0.45, rot = Math.atan2(l[2] - l[0], l[3] - l[1]) + Math.PI / 2;
          RP.tambah(B.Kerucut(0.2, 0.42, 3), W([PAL.batik, PAL.emas, PAL.padi, 0x3A6E8F][k % 4]), M(bx, by, bz, Math.PI, rot, 0), 0); }
      });
      panggung = RP.jadi(Bahan.pulih({ flatShading: true })); akar.add(panggung);
      raja = new Raja(1.3, 'tetap'); raja.grup.position.set(-8.6, 0.03, 4.6); raja.grup.rotation.y = 0.6; raja.atur('lipat'); akar.add(raja.grup);
      kawananPesta = new Kawanan(akar, [{ x: -9.4, y: 0.03, z: 5.0, ry: 0.4 }, { x: -7.6, y: 0.03, z: 5.4, ry: -0.6 }, { x: -9.0, y: 0.03, z: 3.8, ry: 1.2 }], 'pulih');
      kupu = new Kupu(akar, 9, { x0: -6.5, x1: 7.5, z0: -2.0, z1: 4.6, y: 0.9 }); kupu.muncul(true);
    }

    var jalur = new Medan.Jalur({ x0: -11.4, x1: 11.4, z0: -3.4, z1: 3.3, sel: 0.4, boleh: function (x, z) {
      for (var k = 0; k < BANGUNAN.length; k++) { var b = BANGUNAN[k]; if (Math.abs(x - b.x) < b.r * 0.85 && Math.abs(z - b.z) < b.r * 0.75 + 0.6) return false; }
      if (Math.abs(x + 10.4) < 1.3 && z < -2.3) return false;
      if (Math.abs(x + 5.4) < 0.5 && Math.abs(z + 2.4) < 0.4) return false;
      return true;
    } });
    jalur.rintangan(TITIK.tetua.x, TITIK.tetua.z, 0.5);
    jalur.rintangan(TITIK.penjual.x, TITIK.penjual.z, 0.5);

    var T = 0;
    return {
      scene: scene, akar: akar, jalur: jalur, titik: TITIK, hal1: hal1, hal2: hal2, kilau: kilau, cahaya: cahaya, latar: hb, panggung: panggung, raja: raja, pesta: pesta,
      awal: pesta ? { x: -1.6, z: 1.6, arah: 0.3 } : undefined,
      kamera: { dasar: [0, 1.5, -1.0], offset: [0, 9.0, 14.8], fov: 33, ikutK: 0.55, batas: { x0: -5.5, x1: 5.5, z0: -1.5, z1: 1.2 } },
      tinggi: function (x, z) { return pesta && Math.abs(x - 0.6) < 1.7 && Math.abs(z + 1.2) < 1.1 ? 0.43 : 0; },   // panggung pesta
      /* awalnya sketsa: hanya lingkaran kecil di sekitar halaman pertama yang sudah berwarna samar */
      warna: function () { if (pesta) Warna.penuh(); else Warna.kosongkan(); },
      update: function (dt) {
        T += dt;
        if (raja) raja.update(dt);
        if (kawananPesta) kawananPesta.update(dt);
        if (kupu) kupu.update(dt);
        [hal1, hal2].forEach(function (h, n) {
          if (!h.visible) return;
          h.position.y = (h.userData.y0 || 1.8) + Math.sin(T * 1.6 + n) * 0.12;
          h.rotation.y = Math.sin(T * 0.8 + n) * 0.35;
          h.userData.cahaya.material.opacity = 0.75 + Math.sin(T * 3) * 0.25;
        });
        for (var k = 0; k < gagak.length; k++) { var g = gagak[k]; g.position.y = g.userData.y0 + Math.max(0, Math.sin(T * 2.2 + g.userData.f)) * 0.06; g.rotation.y += Math.sin(T * 0.7 + g.userData.f) * 0.002; }
        awan.forEach(function (a, n) { a.position.x += dt * (0.25 + n * 0.08); if (a.position.x > 24) a.position.x = -24; });
        if (kilau.visible) { var s = 2.4 + Math.sin(T * 4) * 0.5; kilau.scale.set(s, s, 1); }
      },
      lensa: function (on) {
        scene.background.set(on ? 0xD9DEEB : 0xF7E9CF); scene.fog.color.set(on ? 0xD5DAE8 : 0xF5E6C8);
        cahaya.hemi.color.set(on ? 0xF4F6FF : 0xFFF1D6); cahaya.hemi.groundColor.set(on ? 0x8A90AA : 0xB08A5C); cahaya.matahari.color.set(on ? 0xF4F6FF : 0xFFE2B0);
      }
    };
  }
  root.ZonaDesa = { buat: buat, TITIK: TITIK };
})(window);
