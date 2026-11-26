/* Zona Lereng (Bab 2, komplikasi): lereng kering Gunung Cerita dengan dua jalan. Kiri: sawah retak, orang-orangan, tumpukan batu.
   Kanan: sungai kering, pohon mati dengan sarang kosong dan gagak kurus. Ujung atas: pohon asam tertinggi di atas bukit kecil.
   Sketsa pensil di luar lingkaran awal sampai halaman B2-05 dibaca; jalan setapak ke puncak tergambar sesudahnya. */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M, Kotak = B.Kotak;
  function n2(x, z) { return (Math.sin(x * 1.7 + z * 2.3) + Math.sin(x * 3.1 - z * 1.3) + Math.sin(x * 0.7 + z * 0.4)) / 6 + 0.5; }
  /* sungai kering: garis tengah berkelok dari depan kanan ke belakang */
  var SUNGAI = [[3.6, 6], [5.2, 3], [6.4, 0.5], [6.0, -2.5], [7.4, -5.5], [9, -9]];
  var TITIK = {
    awal: { x: 0, z: 3.8 }, cabangSawah: { x: -3.0, z: 1.8 }, cabangSungai: { x: 3.0, z: 1.8 },
    sawah: { matahari: { x: -3.8, z: -0.4 }, sawah: { x: -7.6, z: 0.6 }, batu: { x: -5.6, z: -2.4 } },
    sungai: { matahari: { x: 3.6, z: -0.4 }, sungai: { x: 6.2, z: 0.8 }, sarang: { x: 8.0, z: -2.8 } },
    pohon: { x: 0, z: -9.6 }, halaman: { x: 0, z: -5.6 }
  };
  function buat() {
    var scene = new THREE.Scene(), i, j, akar = new THREE.Group();
    scene.add(akar);
    scene.background = new THREE.Color(0xF7E3C2);
    scene.fog = new THREE.Fog(0xF3DDB6, 30, 80);
    var cahaya = Dunia.pasangCahaya(scene, 1.5, 2.6);
    var hb = Kertas.halamanBelakang(40, 6.2); hb.position.set(0, 0, -16); akar.add(hb);

    /* tanah lereng: makin ke belakang makin tinggi sedikit (bukit pohon asam) */
    function tinggi(x, z) { var d = Math.sqrt(x * x + (z + 9.6) * (z + 9.6)); return Math.max(0, 1.4 - d * 0.32) + Math.max(0, -z - 4) * 0.06; }
    var G = new B.Rakit(15), bidang = new THREE.PlaneGeometry(60, 40, 60, 40); bidang.rotateX(-Math.PI / 2);
    var a = bidang.attributes.position;
    for (i = 0; i < a.count; i++) a.setY(i, tinggi(a.getX(i), a.getZ(i)));
    G.tambah(bidang, function (x, y, z) {
      var dSungai = B.jarakGaris(SUNGAI, x, z);
      if (dSungai < 1.1) return Warna.campur(W(0x8E6B48), W(0xA07A50), n2(x, z));       // dasar sungai kering
      if (y > 0.25) return Warna.campur(W(0xA8A866), W(0xB79A5C), n2(x, z));            // bukit kering
      return Warna.campur(W(0xD2AE72), W(0xC09A62), n2(x * 1.3, z));
    }, null, 0.03);
    akar.add(G.jadi(Bahan.pulih({ flatShading: true })));

    /* sawah retak (kiri) dalam satu draw call */
    var lumpur = Bahan.tempel(new THREE.MeshLambertMaterial({ map: Kertas.tex('lumpur') }), 'sketsa'), petak = [], P = new B.Rakit(16);
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      var x = -10.2 + i * 2.6, z = -4.4 + j * 2.4;
      petak.push({ geo: new THREE.PlaneGeometry(2.4, 2.2), m: Kertas.matriks(x, tinggi(x, z) + 0.03, z, -Math.PI / 2, 0, (n2(x, z) - 0.5) * 0.1) });
      P.tambah(Kotak(0.22, 0.14, 2.3), W(0xD9C08A), M(x + 1.3, tinggi(x, z) + 0.07, z));
    }
    akar.add(new THREE.Mesh(Kertas.gabungGeo(petak), lumpur));
    /* batu di tepi sungai dan tumpukan batu dekat orang-orangan */
    var r = B.acak(44);
    for (i = 0; i < 26; i++) { var t = i / 25, k = Math.min(SUNGAI.length - 2, Math.floor(t * (SUNGAI.length - 1))), f = t * (SUNGAI.length - 1) - k, sx = SUNGAI[k][0] + (SUNGAI[k + 1][0] - SUNGAI[k][0]) * f, sz = SUNGAI[k][1] + (SUNGAI[k + 1][1] - SUNGAI[k][1]) * f, sisi = i % 2 ? 1 : -1;
      P.tambah(B.gumpal(0.18 + r() * 0.16, 50 + i, 0, 0.25), W(0x9A9284), M(sx + sisi * (0.9 + r() * 0.4), 0.08, sz + (r() - 0.5) * 0.6, 0, r() * 3, 0, 1, 0.6, 1)); }
    var bt = TITIK.sawah.batu;
    for (i = 0; i < 9; i++) P.tambah(B.gumpal(0.16 + r() * 0.08, 70 + i, 0, 0.2), W(0x8E877A), M(bt.x + 0.8 + (r() - 0.5) * 0.7, 0.12 + (i > 5 ? 0.22 : 0), bt.z + 0.4 + (r() - 0.5) * 0.6, 0, r() * 3, 0, 1, 0.7, 1));
    /* pohon mati dengan sarang kosong (kanan) */
    var ps = TITIK.sungai.sarang, kayu = W(0x6E5238);
    P.tambah(Benda.Tabung(0.22, 0.34, 3.4, 7), kayu, M(ps.x, 1.7, ps.z, 0, 0, 0.05));
    [[-0.7, 2.6, 0.9, 0.7], [0.8, 2.9, -0.9, 0.6], [0.1, 3.3, 0.2, 0.2], [-0.4, 2.0, -1.1, 0.5]].forEach(function (c) { P.tambah(Benda.Tabung(0.06, 0.12, 1.6, 5), kayu, M(ps.x + c[0] * 0.6, c[1], ps.z, 0, 0, c[2])); });
    var sarangPos = [[ps.x - 0.75, 3.15, ps.z + 0.1], [ps.x + 0.7, 3.4, ps.z - 0.1], [ps.x + 0.1, 3.95, ps.z]];
    sarangPos.forEach(function (s2) { P.tambah(new THREE.TorusGeometry(0.22, 0.09, 5, 9), W(0x8C6A3C), M(s2[0], s2[1], s2[2], Math.PI / 2, 0, 0)); });
    akar.add(P.jadi(Bahan.pulih({ flatShading: true })));

    /* model: orang-orangan, pohon asam di atas bukit */
    var oo = TITIK.sawah.batu;
    if (Aset3D.ada('prop_orang_orangan')) { var m = new THREE.Mesh(Aset3D.ambil('prop_orang_orangan', 0), Bahan.pulih()); m.position.set(oo.x - 0.4, 0.02, oo.z - 0.6); m.rotation.y = 0.4; akar.add(m); }
    var pa = TITIK.pohon;
    if (Aset3D.ada('tree_asam')) { var tm = new THREE.Mesh(Aset3D.ambil('tree_asam', 0), Bahan.pulih()); tm.position.set(pa.x, tinggi(pa.x, pa.z) - 0.1, pa.z); tm.scale.setScalar(1.1); akar.add(tm); }
    else { var RA = new B.Rakit(17); Benda.pohonAsam(RA, pa.x, pa.z, 1.1); var mm = RA.jadi(Bahan.pulih({ flatShading: true })); mm.position.y = tinggi(pa.x, pa.z); akar.add(mm); }
    var kawanan = new Kawanan(akar, [{ x: ps.x + 0.65, y: 3.55, z: ps.z - 0.1, ry: -0.8 }, { x: 5.2, y: 0.05, z: 1.6, ry: 2.2 }], 'pulih');

    /* potongan kertas pinggir: pohon kering, kelapa, semak, padi kering */
    var potong = [['kelapa', 2.4, 3.6, -11.5, 2.0, 0.4], ['kelapa', 2.6, 3.9, 11.2, 2.6, -0.4], ['pohon', 3.0, 3.75, -8.6, -7.6, 0.1], ['pohon', 3.0, 3.75, 8.4, -8.6, -0.2],
      ['semakKering', 2.0, 1.25, -2.0, 4.6, 0.1], ['semakKering', 2.2, 1.4, 2.4, 4.8, -0.1], ['semakKering', 2.0, 1.25, -9.6, -1.4, 0.3], ['semakKering', 1.9, 1.2, 10.4, -3.0, -0.3]];
    for (i = 0; i < 3; i++) potong.push(['padi', 2.6, 0.9, -10.2 + i * 2.6, -5.9, 0]);
    akar.add(Kertas.potonganDeret(potong));
    var awan = [];
    for (j = 0; j < 3; j++) { var aw = Kertas.potongan('awan', 6.4, 3.2, 'nyata'); aw.position.set(-18 + j * 16, 11 + (j % 2) * 2, -38); aw.children[1].visible = false; akar.add(aw); awan.push(aw); }
    /* matahari putih kemarau di langit */
    var surya = Kertas.cahaya(9, 0xFFF4D0); surya.position.set(-6, 14, -30); akar.add(surya);

    /* jalan setapak ke puncak: lempeng kertas yang tergambar satu per satu setelah B2-05 dibaca */
    var jalan = [], bahanJalan = Bahan.tempel(new THREE.MeshLambertMaterial({ color: 0xF4E6C4 }), 'nyata');
    for (i = 0; i < 16; i++) {
      var tt = i / 15, jx = Math.sin(tt * 3.2) * 1.2, jz = 3.2 - tt * 12.4, lem = new THREE.Mesh(new THREE.CircleGeometry(0.42, 7), bahanJalan);
      lem.rotation.x = -Math.PI / 2; lem.position.set(jx, tinggi(jx, jz) + 0.06, jz); lem.scale.setScalar(0.01); lem.visible = false; akar.add(lem); jalan.push(lem);
    }

    var jalur = new Medan.Jalur({ x0: -11.5, x1: 11.5, z0: -7.4, z1: 4.6, sel: 0.4, boleh: function (x, z) {
      if (Math.abs(x - ps.x) < 0.7 && Math.abs(z - ps.z) < 0.7) return false;
      if (Math.abs(x - (oo.x - 0.4)) < 0.6 && Math.abs(z - (oo.z - 0.6)) < 0.6) return false;
      return true;
    } });
    var T = 0;
    return {
      scene: scene, akar: akar, jalur: jalur, titik: TITIK, kawanan: kawanan, sarangPos: sarangPos, jalan: jalan, cahaya: cahaya,
      awal: { x: TITIK.awal.x, z: TITIK.awal.z, arah: 0.3 },
      kamera: { dasar: [0, 1.6, -1.6], offset: [0, 9.2, 14.6], fov: 34, ikutK: 0.6, batas: { x0: -6, x1: 6, z0: -5.5, z1: 1.8 } },
      tinggi: tinggi,
      warna: function () { Warna.kosongkan(); Warna.atur(0, TITIK.awal.x, TITIK.awal.z + 1, 7); },
      gambarJalan: function () {
        return jalan.reduce(function (p, lem, n) { return p.then(function () { lem.visible = true; Aud.sfx('pop'); return Tween.run(UI.kurangi ? 1 : 110, function (e) { lem.scale.setScalar(Math.max(0.01, e)); }, Ease.easeOutBack); }); }, Promise.resolve());
      },
      update: function (dt) {
        T += dt;
        kawanan.update(dt);
        awan.forEach(function (aw, n) { aw.position.x += dt * (0.22 + n * 0.07); if (aw.position.x > 26) aw.position.x = -26; });
        surya.material.opacity = 0.85 + Math.sin(T * 0.8) * 0.1;
      },
      lensa: function (on) {
        scene.background.set(on ? 0xD9DEEB : 0xF7E3C2); scene.fog.color.set(on ? 0xD5DAE8 : 0xF3DDB6);
        cahaya.hemi.color.set(on ? 0xF4F6FF : 0xFFF1D6); cahaya.matahari.color.set(on ? 0xF4F6FF : 0xFFE2B0);
      }
    };
  }
  root.ZonaLereng = { buat: buat, TITIK: TITIK };
})(window);
