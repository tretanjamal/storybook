/* Zona Perpustakaan UPTD SMPN 2 Robatal (Prolog): diorama ruang baca sore hari, dunia nyata (bahan 'nyata', tanpa sketsa).
   Rak kayu, meja baca, jendela dengan sinar sore, papan nama, debu berkilau. Buku teka-teki "Find the Old Book" per level (NASKAH P-01). */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M, Kotak = B.Kotak;
  var RAK = [-6.6, -2.6, 1.4], BARIS = [0.3, 1.25, 2.2, 3.15], RAK_Z = -4.9;
  var MEJA = { x: 4.2, z: 0.6, w: 4.0, d: 2.2, h: 1.05 };

  /* buku teka-teki: warna sampul, pudar atau cerah, dan letaknya */
  var BUKU = {
    bukuTua: { warna: 0x8E5A4A, pudar: true, meja: 3.6 }, bukuBaru: { warna: 0x1E9AA8, pudar: false, meja: 4.8 },
    bukuEmas: { warna: 0xB8352A, rak: 1, baris: 1, dx: -0.8, besar: true, emas: true }, bukuAngka: { warna: 0x2F5FA8, rak: 1, baris: 1, dx: 0, besar: true }, bukuBola: { warna: 0x2E8A4E, rak: 1, baris: 1, dx: 0.8, besar: true },
    bukuAtas: { warna: 0x9C7B6A, pudar: true, rak: 0, baris: 3, dx: 0.4 }, bukuTengah: { warna: 0x8C8A6E, pudar: true, rak: 2, baris: 2, dx: -0.6 },
    bukuPudar: { warna: 0x9A6E5E, pudar: true, rak: 1, baris: 0, dx: 0.5 }, bukuCerah: { warna: 0xE0452B, pudar: false, rak: 2, baris: 0, dx: 0.3 }
  };
  function posBuku(k) {
    var b = BUKU[k];
    if (b.meja !== undefined) return { x: b.meja, y: MEJA.h + 0.4, z: MEJA.z - 0.2, berdiri: { x: b.meja, z: MEJA.z + MEJA.d / 2 + 0.75 } };
    var tinggi = b.besar ? 0.8 : 0.68;
    return { x: RAK[b.rak] + b.dx, y: BARIS[b.baris] + tinggi / 2 + 0.06, z: RAK_Z + (b.besar ? 0.55 : 0.4), berdiri: { x: RAK[b.rak] + b.dx, z: -3.0 } };
  }
  function bukuMesh(k) {
    var b = BUKU[k], R = new B.Rakit(k.length * 17), tinggi = b.besar ? 0.8 : 0.68, tebal = b.besar ? 0.3 : 0.18, w = W(b.warna);
    if (b.pudar) w = Warna.campur(w, W(0xD9CBB0), 0.45);
    R.tambah(Kotak(tebal, tinggi, 0.62), w, M(0, 0, 0), 0.03);
    R.tambah(Kotak(tebal * 0.86, tinggi * 0.94, 0.6), W(0xF4EAD2), M(0, 0, 0.02), 0);
    R.tambah(Kotak(tebal + 0.01, 0.05, 0.63), b.emas ? W(PAL.emas) : Warna.gelap(w, b.pudar ? 0.92 : 0.7), M(0, tinggi * 0.3, 0), 0);
    R.tambah(Kotak(tebal + 0.01, 0.05, 0.63), b.emas ? W(PAL.emas) : Warna.gelap(w, b.pudar ? 0.92 : 0.7), M(0, -tinggi * 0.3, 0), 0);
    if (b.emas) R.tambah(Kotak(tebal + 0.02, 0.16, 0.12), W(0xF6CB5E), M(0, 0.05, 0.25), 0);
    if (!b.pudar && !b.besar) R.tambah(Kotak(tebal + 0.02, 0.14, 0.14), W(0xFFE15C), M(0, 0.12, 0.22, 0, 0, 0.78), 0);
    var m = R.jadi(Bahan.nyata({ flatShading: true }));
    if (b.meja !== undefined) m.rotation.y = Math.PI / 2;
    return m;
  }

  /* opsi.akhir: Epilog, hanya buku tua terbuka di meja (tanpa buku teka-teki) */
  function buat(opsi) {
    opsi = opsi || {};
    var scene = new THREE.Scene(), lv = Save.level(), i, r = B.acak(77);
    scene.background = new THREE.Color(0xE4C796);
    scene.fog = new THREE.Fog(0xE4C796, 30, 70);
    Dunia.pasangCahaya(scene, 1.45, 2.3);
    var lampu = new THREE.PointLight(0xFFD58A, 26, 16, 2); lampu.position.set(6.0, 5.6, 0.4); scene.add(lampu);
    var R = new B.Rakit(3), kayu = [0x9A6A3E, 0xA87545, 0x8F6038];
    /* lantai papan dan dinding */
    R.tambah(Kotak(23, 0.05, 13), W(0x5E3D20), M(0, -0.13, 0.6), 0);   // alas di bawah celah papan
    for (i = -11; i <= 11; i++) R.tambah(Kotak(0.98, 0.12, 13), W(kayu[(i + 30) % 3]), M(i * 1.0, -0.06, 0.6), 0.02);
    R.tambah(Kotak(24, 10, 0.3), W(0xE7CFA2), M(0, 5, -5.75), 0.01);
    R.tambah(Kotak(24, 1.4, 0.36), W(0xB98552), M(0, 0.7, -5.6), 0.02);
    R.tambah(Kotak(0.3, 10, 13), W(0xDFC293), M(-11.2, 5, 0.6), 0.01);
    /* karpet batik */
    R.tambah(Kotak(6.0, 0.03, 3.2), W(PAL.batik), M(-1.5, 0.015, 2.0), 0.02);
    R.tambah(Kotak(5.4, 0.035, 2.6), W(0xD9A44A), M(-1.5, 0.02, 2.0), 0.02);
    R.tambah(Kotak(4.8, 0.04, 2.0), W(PAL.batik), M(-1.5, 0.025, 2.0), 0.02);
    /* rak buku */
    var warnaBuku = [PAL.nila, PAL.batik, PAL.sawah, PAL.emas, 0x6B8BA4, 0x8E5B3A, 0xC98F52, 0x4F6B3E];
    var kosong = {};
    Object.keys(BUKU).forEach(function (k) { var b = BUKU[k]; if (b.rak !== undefined) kosong[b.rak + '_' + b.baris] = (kosong[b.rak + '_' + b.baris] || []).concat([b.dx]); });
    RAK.forEach(function (rx, ri) {
      R.tambah(Kotak(3.8, 4.15, 1.0), W(0x6B4423), M(rx, 2.075, RAK_Z - 0.1));
      R.tambah(Kotak(3.9, 0.18, 1.1), W(0x5A391D), M(rx, 4.2, RAK_Z));
      for (var lv2 = 0; lv2 < 4; lv2++) {
        var y0 = BARIS[lv2], cx = rx - 1.7, celah = kosong[ri + '_' + lv2] || [];
        R.tambah(Kotak(3.6, 0.12, 1.02), W(0x4A2D15), M(rx, y0, RAK_Z + 0.02));
        while (cx < rx + 1.62) {
          var bw = 0.14 + r() * 0.12, bh = 0.62 + r() * 0.22, pusat = cx + bw / 2;
          var dekat = celah.some(function (dx) { return Math.abs(pusat - (rx + dx)) < 0.36; });
          if (!dekat) R.tambah(Kotak(bw, bh, 0.7), W(warnaBuku[Math.floor(r() * warnaBuku.length)]), M(pusat, y0 + 0.06 + bh / 2, RAK_Z + 0.08, 0, 0, (r() < 0.07 ? 0.2 : 0)), 0.04);
          cx += bw + 0.03;
        }
      }
    });
    /* jendela */
    [[6.0, 6.6, 4.6, 0.3], [6.0, 2.4, 4.6, 0.3]].forEach(function (p) { R.tambah(Kotak(p[2], p[3], 0.3), W(0x7A4B25), M(p[0], p[1], -5.55)); });
    R.tambah(Kotak(0.3, 4.5, 0.3), W(0x7A4B25), M(3.85, 4.5, -5.55)); R.tambah(Kotak(0.3, 4.5, 0.3), W(0x7A4B25), M(8.15, 4.5, -5.55)); R.tambah(Kotak(0.16, 4.2, 0.2), W(0x7A4B25), M(6.0, 4.5, -5.52));
    /* meja baca dan kursi */
    R.tambah(Kotak(MEJA.w, 0.16, MEJA.d), W(0x8C5A33), M(MEJA.x, MEJA.h, MEJA.z), 0.03);
    [[-1.8, -0.9], [1.8, -0.9], [-1.8, 0.9], [1.8, 0.9]].forEach(function (p) { R.tambah(Kotak(0.16, MEJA.h, 0.16), W(0x6B4423), M(MEJA.x + p[0], MEJA.h / 2, MEJA.z + p[1])); });
    [3.0, 5.4].forEach(function (cx) {
      R.tambah(Kotak(0.9, 0.1, 0.8), W(0x9A6A3E), M(cx, 0.6, MEJA.z - 1.6)); R.tambah(Kotak(0.9, 0.9, 0.1), W(0x9A6A3E), M(cx, 1.1, MEJA.z - 2.0));
      [[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].forEach(function (p) { R.tambah(Kotak(0.08, 0.6, 0.08), W(0x6B4423), M(cx + p[0], 0.3, MEJA.z - 1.6 + p[1])); });
    });
    /* tumpukan buku dan pot tanaman di meja, globe di rak */
    R.tambah(Kotak(0.7, 0.12, 0.5), W(PAL.sawah), M(MEJA.x + 1.45, MEJA.h + 0.14, MEJA.z + 0.5, 0, 0.2, 0)); R.tambah(Kotak(0.62, 0.12, 0.46), W(PAL.emas), M(MEJA.x + 1.45, MEJA.h + 0.26, MEJA.z + 0.5, 0, -0.1, 0));
    R.tambah(B.Tabung(0.22, 0.17, 0.32, 8), W(0xB8653A), M(-9.4, 0.16, -3.8)); R.tambah(B.gumpal(0.55, 9, 1, 0.2), W(0x3E9455), M(-9.4, 0.85, -3.8, 0, 0, 0, 1, 1.3, 1));
    R.tambah(B.Tabung(0.22, 0.17, 0.32, 8), W(0xB8653A), M(9.6, 0.16, -3.6)); R.tambah(B.gumpal(0.55, 10, 1, 0.2), W(0x4FA35C), M(9.6, 0.85, -3.6, 0, 0, 0, 1, 1.3, 1));
    scene.add(R.jadi(Bahan.nyata({ flatShading: true })));
    var kaca = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 4.0), new THREE.MeshBasicMaterial({ color: 0xFFF3D2 })); kaca.position.set(6.0, 4.5, -5.58); scene.add(kaca);
    [[5.0, 0.5], [6.2, 0.45], [7.3, 0.4]].forEach(function (p) {
      var s = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 9), new THREE.MeshBasicMaterial({ map: Kertas.tex('sinar'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: p[1] }));
      s.position.set(p[0] - 1.2, 3.4, -2.6); s.rotation.set(-0.55, 0, 0.36); scene.add(s);
    });
    /* papan nama perpustakaan */
    var papan = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.68), new THREE.MeshBasicMaterial({ map: Kertas.kanvas(1024, 144, function (x) {
      x.fillStyle = Warna.HEX.sawah; x.fillRect(0, 0, 1024, 144); x.strokeStyle = Warna.HEX.emas; x.lineWidth = 8; x.strokeRect(10, 10, 1004, 124);
      x.fillStyle = '#FBF3E1'; x.font = '800 44px "Plus Jakarta Sans", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PERPUSTAKAAN UPTD SMPN 2 ROBATAL', 512, 76, 960);
    }, 90) }));
    papan.position.set(1.15, 4.75, -5.58); scene.add(papan);

    /* buku teka-teki untuk level ini */
    var buku = {}, daftar = opsi.akhir ? [] : SOAL.prolog[lv].buku;
    if (opsi.akhir) {
      var RO = new B.Rakit(88), mz = MEJA;
      RO.tambah(Kotak(1.0, 0.06, 1.3), W(0x8E5A4A), M(mz.x - 0.5, mz.h + 0.11, mz.z, 0, 0, 0.06)); RO.tambah(Kotak(1.0, 0.06, 1.3), W(0x8E5A4A), M(mz.x + 0.5, mz.h + 0.11, mz.z, 0, 0, -0.06));
      RO.tambah(Kotak(0.92, 0.1, 1.2), W(0xF4EAD2), M(mz.x - 0.48, mz.h + 0.18, mz.z, 0, 0, 0.09)); RO.tambah(Kotak(0.92, 0.1, 1.2), W(0xF4EAD2), M(mz.x + 0.48, mz.h + 0.18, mz.z, 0, 0, -0.09));
      scene.add(RO.jadi(Bahan.nyata({ flatShading: true })));
    }
    daftar.forEach(function (k) { var m = bukuMesh(k), p = posBuku(k); m.position.set(p.x, p.y, p.z); scene.add(m); buku[k] = { mesh: m, pos: p }; });

    /* debu berkilau di sinar jendela */
    var debu = [];
    for (i = 0; i < 14; i++) { var d = Kertas.cahaya(0.18 + r() * 0.12, 0xFFF0C0); d.position.set(3.5 + r() * 4, 0.8 + r() * 4, -3.8 + r() * 4); d.userData.f = r() * 6; scene.add(d); debu.push(d); }

    var jalur = new Medan.Jalur({ x0: -10.4, x1: 10.4, z0: -3.6, z1: 5.6, sel: 0.4, boleh: function (x, z) {
      if (x > MEJA.x - MEJA.w / 2 - 0.5 && x < MEJA.x + MEJA.w / 2 + 0.5 && z > MEJA.z - MEJA.d / 2 - 1.9 && z < MEJA.z + MEJA.d / 2 + 0.4) return false;
      if (Math.abs(x + 9.4) < 0.9 && z < -2.9) return false;
      if (Math.abs(x - 9.6) < 0.9 && z < -2.7) return false;
      return true;
    } });
    var T = 0;
    return {
      scene: scene, jalur: jalur, buku: buku, meja: MEJA,
      kamera: { dasar: [0, 1.9, -1.0], offset: [0, 6.6, 12.8], fov: 36, ikutK: 0.35, batas: { x0: -3.2, x1: 3.2, z0: -1.2, z1: 1.0 } },
      tinggi: function () { return 0; },
      awal: opsi.akhir ? { x: 3.2, z: 2.6, arah: 0.3 } : { x: -1.5, z: 2.6 },
      update: function (dt) {
        T += dt;
        for (var k = 0; k < debu.length; k++) { var d = debu[k]; d.position.y += Math.sin(T * 0.6 + d.userData.f) * 0.002; d.position.x += Math.cos(T * 0.4 + d.userData.f) * 0.0015; d.material.opacity = 0.5 + Math.sin(T * 1.7 + d.userData.f) * 0.4; }
      },
      lensa: function (on) { scene.background.set(on ? 0xD9DEEB : 0xE4C796); scene.fog.color.copy(scene.background); },
      posBuku: posBuku
    };
  }
  root.ZonaPerpus = { buat: buat, BUKU: BUKU, RAK: RAK, BARIS: BARIS, RAK_Z: RAK_Z };
})(window);
