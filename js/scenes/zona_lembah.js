/* Zona Lembah (Bab 4, resolusi): lembah sawah kering di kaki Gunung Cerita sisi seberang. Gelombang Panen bergulir dari benih emas:
   lapisan sawah hijau terbuka melingkar dan rumpun padi tumbuh (shader dengan pusat dan jari-jari gelombang, satu draw call masing-masing).
   Sudut sawah untuk bendera kertas, orang-orangan dan tumpukan batu, keranjang padi, lumbung dan rumah di belakang. */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M, Kotak = B.Kotak;
  function n2(x, z) { return (Math.sin(x * 1.7 + z * 2.3) + Math.sin(x * 3.1 - z * 1.3) + Math.sin(x * 0.7 + z * 0.4)) / 6 + 0.5; }
  var TITIK = {
    awal: { x: 0, z: -0.6 }, sudut: { x: -5.8, z: 4.0 }, orang: { x: 3.2, z: 4.2 }, keranjang: { x: 6.0, z: 1.4 },
    nadia: { x: -1.4, z: -0.2 }, raja: { x: -5.6, z: 3.4 }, halaman: { x: -5.4, z: 2.0 }
  };
  var UP = { uPanenC: { value: new THREE.Vector2(-7.2, 4.8) }, uPanenR: { value: 0 } };
  /* mode 'buka': fragmen di luar gelombang dibuang (sawah hijau terbuka); 'tumbuh': tinggi rumpun padi mengikuti gelombang */
  function bahanPanen(map, mode, opsi) {
    var m = new THREE.MeshLambertMaterial(Object.assign({ map: map, side: THREE.DoubleSide, alphaTest: mode === 'tumbuh' ? 0.5 : 0 }, opsi || {}));
    m.onBeforeCompile = function (s) {
      s.uniforms.uPanenC = UP.uPanenC; s.uniforms.uPanenR = UP.uPanenR;
      s.vertexShader = 'uniform vec2 uPanenC; uniform float uPanenR; varying float vPanen;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' +
        ' vec4 wpP = modelMatrix * vec4(transformed, 1.0);\n vPanen = 1.0 - smoothstep(uPanenR - 2.2, uPanenR, distance(wpP.xz, uPanenC));\n' +
        (mode === 'tumbuh' ? ' transformed.y *= max(vPanen, 0.001);\n' : ''));
      s.fragmentShader = 'varying float vPanen;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + (mode === 'buka' ? ' if (vPanen < 0.02) discard;\n diffuseColor.rgb *= 0.85 + 0.15 * vPanen;\n' : ''));
    };
    m.customProgramCacheKey = function () { return 'panen-' + mode; };
    return m;
  }
  function buat() {
    var scene = new THREE.Scene(), i, j, akar = new THREE.Group();
    scene.add(akar);
    scene.background = new THREE.Color(0xF7E3C2);
    scene.fog = new THREE.Fog(0xF3DDB6, 34, 86);
    var cahaya = Dunia.pasangCahaya(scene, 1.55, 2.5);
    var hb = Kertas.halamanBelakang(42, 6.4); hb.position.set(0, 0, -14); akar.add(hb);
    var G = new B.Rakit(35), bidang = new THREE.PlaneGeometry(60, 40, 60, 40); bidang.rotateX(-Math.PI / 2);
    G.tambah(bidang, function (x, y, z) { return Math.abs(z + 2.6) < 2.2 && Math.abs(x) < 12 ? Warna.campur(W(0xE2CA98), W(0xD5BA86), n2(x, z)) : Warna.campur(W(0xC9A46A), W(0xB98D55), n2(x, z)); }, null, 0.02);
    var tanah = G.jadi(Bahan.pulih({ flatShading: true })); akar.add(tanah);
    /* petak sawah: lapisan kering, lapisan hijau yang terbuka saat panen, rumpun padi yang tumbuh */
    var kering = [], hijau = [], P = new B.Rakit(36), lumpur = Bahan.tempel(new THREE.MeshLambertMaterial({ map: Kertas.tex('lumpur') }), 'sketsa'), petak = [];
    for (j = 0; j < 3; j++) for (i = 0; i < 6; i++) {
      var x = -7.6 + i * 3.1, z = 1.4 + j * 2.4;
      petak.push({ x: x, z: z });
      kering.push({ geo: new THREE.PlaneGeometry(2.9, 2.2), m: Kertas.matriks(x, 0.03, z, -Math.PI / 2, 0, (n2(x, z) - 0.5) * 0.06) });
      hijau.push({ geo: new THREE.PlaneGeometry(2.9, 2.2), m: Kertas.matriks(x, 0.05, z, -Math.PI / 2, 0, (n2(x, z) - 0.5) * 0.06) });
      P.tambah(Kotak(0.22, 0.14, 2.3), W(0xD9C08A), M(x + 1.55, 0.07, z));
    }
    akar.add(new THREE.Mesh(Kertas.gabungGeo(kering), lumpur));
    akar.add(new THREE.Mesh(Kertas.gabungGeo(hijau), bahanPanen(Kertas.tex('sawahHijau'), 'buka')));
    var rumpun = [];
    petak.forEach(function (pt, n) { [-0.55, 0.55].forEach(function (dz) { var gg = new THREE.PlaneGeometry(2.6, 0.8); gg.translate(0, 0.4, 0); rumpun.push({ geo: gg, m: Kertas.matriks(pt.x, 0.05, pt.z + dz, 0, (n % 2) * 0.08, 0) }); }); });
    akar.add(new THREE.Mesh(Kertas.gabungGeo(rumpun), bahanPanen(Kertas.tex('padiHijau'), 'tumbuh')));
    /* keranjang padi, tumpukan batu dekat orang-orangan */
    var kr = TITIK.keranjang, r = B.acak(91);
    for (i = 0; i < 3; i++) { P.tambah(Benda.Tabung(0.42, 0.3, 0.5, 9), W(0xC9A35A), M(kr.x + (i - 1) * 0.85, 0.25, kr.z + (i % 2) * 0.3)); P.tambah(B.gumpal(0.36, 92 + i, 1, 0.1), W(0xF2E6C2), M(kr.x + (i - 1) * 0.85, 0.52, kr.z + (i % 2) * 0.3, 0, 0, 0, 1, 0.45, 1)); }
    var oo = TITIK.orang;
    for (i = 0; i < 8; i++) P.tambah(B.gumpal(0.16 + r() * 0.08, 95 + i, 0, 0.2), W(0x8E877A), M(oo.x + 0.9 + (r() - 0.5) * 0.6, 0.12 + (i > 5 ? 0.2 : 0), oo.z + 0.3 + (r() - 0.5) * 0.5));
    akar.add(P.jadi(Bahan.pulih({ flatShading: true })));
    /* bangunan di belakang */
    [['bld_lumbung', 5.4, -5.4, -0.3], ['bld_rumah_tanean', -4.6, -6.0, 0.08], ['bld_rumah_tanean', -0.6, -6.4, 0]].forEach(function (b, n) {
      if (Aset3D.ada(b[0])) { var m = new THREE.Mesh(Aset3D.ambil(b[0], 0), Bahan.pulih()); m.position.set(b[1], 0, b[2]); m.rotation.y = b[3]; akar.add(m); }
      else { var R = new B.Rakit(40 + n); if (b[0] === 'bld_lumbung') Benda.lumbung(R, b[1], b[2], 1.05, b[3]); else Benda.rumah(R, b[1], b[2], 0.93, b[3]); akar.add(R.jadi(Bahan.pulih({ flatShading: true }))); }
    });
    if (Aset3D.ada('prop_orang_orangan')) { var om = new THREE.Mesh(Aset3D.ambil('prop_orang_orangan', 0), Bahan.pulih()); om.position.set(oo.x, 0.02, oo.z); om.rotation.y = -0.3; akar.add(om); }
    /* bendera kertas di sudut sawah (muncul saat ditancapkan) */
    var RB = new B.Rakit(45); RB.tambah(Benda.Tabung(0.04, 0.05, 1.8, 6), W(0x8C5A33), M(0, 0.9, 0)); RB.tambah(Kotak(0.9, 0.55, 0.02), W(PAL.batik), M(0.47, 1.5, 0), 0);
    var bendera = RB.jadi(Bahan.tetap({ flatShading: true })); bendera.position.set(TITIK.sudut.x + 1.1, 0, TITIK.sudut.z - 0.8); bendera.visible = false; akar.add(bendera);
    /* Raja Gagak (datang dari bukit) dan kawanan (hinggap di sudut sawah setelah panen) */
    var raja = new Raja(1.5, 'tetap'); raja.grup.visible = false; akar.add(raja.grup);
    var benih = Kertas.cahaya(1.1, 0xFFD25A); benih.visible = false; akar.add(benih);
    var kupu = new Kupu(akar, 10, { x0: -8.4, x1: 8.4, z0: 0.6, z1: 6.6, y: 0.8 });
    var kawanan = new Kawanan(akar, [{ x: 9, y: 6, z: -8 }, { x: 10, y: 6.4, z: -8.6 }, { x: 9.4, y: 6.8, z: -9 }, { x: 10.6, y: 6.2, z: -9.4 }], 'pulih');
    kawanan.terbang(true, new THREE.Vector3(8, 7, -9));
    var potong = [['kelapa', 2.4, 3.6, -11.4, -1.6, 0.4], ['kelapa', 2.6, 3.9, 11.2, -2.4, -0.4], ['pohon', 3.0, 3.75, -8.6, -7.2, 0.1], ['pohon', 3.2, 4.0, 2.4, -8.0, -0.1], ['pohon', 3.0, 3.75, 9.6, -7.4, -0.2], ['semak', 2.0, 1.25, -10.4, 2.4, 0.3], ['semak', 2.0, 1.25, 10.8, 3.4, -0.3]];
    akar.add(Kertas.potonganDeret(potong));
    var awan = [];
    for (j = 0; j < 3; j++) { var aw = Kertas.potongan('awan', 6.4, 3.2, 'nyata'); aw.position.set(-18 + j * 15, 11 + (j % 2) * 2, -36); aw.children[1].visible = false; akar.add(aw); awan.push(aw); }
    var jalur = new Medan.Jalur({ x0: -11, x1: 11, z0: -4.2, z1: 6.4, sel: 0.4, boleh: function (x, z) {
      if (Math.abs(x - 5.4) < 1.4 && z < -4) return false;
      if (Math.abs(x - kr.x) < 1.5 && Math.abs(z - kr.z) < 0.6) return false;
      if (Math.abs(x - oo.x) < 0.5 && Math.abs(z - oo.z) < 0.5) return false;
      return true;
    } });
    var T = 0;
    return {
      scene: scene, akar: akar, jalur: jalur, titik: TITIK, raja: raja, benih: benih, kawanan: kawanan, kupu: kupu, bendera: bendera, tanah: tanah, cahaya: cahaya, petak: petak,
      awal: { x: TITIK.awal.x, z: TITIK.awal.z, arah: 0.3 },
      kamera: { dasar: [0, 1.4, 0.6], offset: [0, 9.4, 14.6], fov: 34, ikutK: 0.55, batas: { x0: -5.5, x1: 5.5, z0: -1, z1: 2.4 } },
      tinggi: function () { return 0; },
      warna: function () { Warna.penuh(); UP.uPanenR.value = 0; },
      /* Gelombang Panen dari titik (x, z) */
      panen: function (x, z, dur) {
        UP.uPanenC.value.set(x, z);
        Aud.sfx('tumbuh'); Aud.sfx('gelombang');
        return Tween.run(UI.kurangi ? 300 : (dur || 4200), function (e) {
          UP.uPanenR.value = e * 26;
          tanah.material.color.setRGB(1 - e * 0.1, 1, 1 - e * 0.16);
          if (e > 0.55 && kupu.tuju === 0) kupu.muncul(true);   // kupu-kupu beterbangan dari sawah yang baru hijau
        }, Ease.easeInOutCubic);
      },
      update: function (dt) {
        T += dt; raja.update(dt); kawanan.update(dt); kupu.update(dt);
        if (benih.visible) { var k = 1.1 + Math.sin(T * 4) * 0.2; benih.scale.set(k, k, 1); }
        if (bendera.visible) bendera.rotation.y = Math.sin(T * 1.6) * 0.15;
        awan.forEach(function (aw, n) { aw.position.x += dt * (0.22 + n * 0.07); if (aw.position.x > 26) aw.position.x = -26; });
      },
      lensa: function (on) { scene.background.set(on ? 0xD9DEEB : 0xF7E3C2); }
    };
  }
  root.ZonaLembah = { buat: buat, TITIK: TITIK, UP: UP };
})(window);
