/* Zona Puncak (Bab 3, puncak komplikasi): bukit dengan pohon asam tertinggi, Raja Gagak bertengger dengan benih emas, sarang kosong,
   kawanan gagak kurus, tumpukan batu, batu pijakan Jalur Kenangan di lereng depan, dan gema (bayangan kenangan petani mengusir burung)
   yang hanya tampak saat Lensa diangkat. */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M;
  function n2(x, z) { return (Math.sin(x * 1.7 + z * 2.3) + Math.sin(x * 3.1 - z * 1.3) + Math.sin(x * 0.7 + z * 0.4)) / 6 + 0.5; }
  var TITIK = {
    awal: { x: 0.2, z: 6.6 }, atas: { x: 0.4, z: 1.4 }, pohon: { x: 0, z: -2.8 }, halaman: { x: 1.4, z: 0.4 },
    bicara: { x: -0.9, z: 0.6 }, batu: { x: -3.6, z: 1.8 }, batang: { x: 1.9, z: -1.5 }, gema: { x: -5.2, z: -0.6 }
  };
  function tinggi(x, z) { return z < 1.5 ? 1.2 : Math.max(0, 1.2 - (z - 1.5) * 0.24); }
  function buat() {
    var scene = new THREE.Scene(), i, akar = new THREE.Group();
    scene.add(akar);
    scene.background = new THREE.Color(0xF5DDB4);
    scene.fog = new THREE.Fog(0xF2D7A8, 32, 90);
    var cahaya = Dunia.pasangCahaya(scene, 1.45, 2.5);
    var hb = Kertas.halamanBelakang(44, 6.6); hb.position.set(0, -1.5, -16); akar.add(hb);
    var G = new B.Rakit(25), bidang = new THREE.PlaneGeometry(50, 36, 50, 36); bidang.rotateX(-Math.PI / 2);
    var a = bidang.attributes.position;
    for (i = 0; i < a.count; i++) { var x = a.getX(i), z = a.getZ(i); a.setY(i, tinggi(x, z) - Math.max(0, Math.abs(x) - 9) * 0.25); }
    G.tambah(bidang, function (x, y, z) { return y > 1.0 ? Warna.campur(W(0xB0A262), W(0x9C9A5A), n2(x, z)) : Warna.campur(W(0xC9A46A), W(0xB99158), n2(x, z)); }, null, 0.03);
    akar.add(G.jadi(Bahan.pulih({ flatShading: true })));

    /* pohon asam besar, dahan tempat Raja Gagak bertengger, sarang kosong, tumpukan batu */
    var p = TITIK.pohon, h = tinggi(p.x, p.z), R = new B.Rakit(26);
    if (Aset3D.ada('tree_asam')) { var tm = new THREE.Mesh(Aset3D.ambil('tree_asam', 0), Bahan.pulih()); tm.position.set(p.x, h - 0.1, p.z); tm.scale.setScalar(1.45); akar.add(tm); }
    else Benda.pohonAsam(R, p.x, p.z, 1.45);
    var bertengger = new THREE.Vector3(p.x + 1.0, h + 4.7, p.z + 1.7);
    R.tambah(Benda.Tabung(0.1, 0.16, 2.6, 6), W(0x6E5238), M(bertengger.x - 0.6, bertengger.y - 0.12, bertengger.z - 0.6, 0.6, 0, 1.25));
    var sarang = [[p.x - 1.9, h + 4.3, p.z + 0.6], [p.x + 2.3, h + 5.1, p.z - 0.2], [p.x - 0.6, h + 5.9, p.z - 0.4]];
    sarang.forEach(function (s) { R.tambah(new THREE.TorusGeometry(0.3, 0.12, 5, 10), W(0x8C6A3C), M(s[0], s[1], s[2], Math.PI / 2, 0, 0)); R.tambah(Benda.Tabung(0.06, 0.1, 1.2, 5), W(0x6E5238), M(s[0], s[1] - 0.2, s[2] - 0.4, 0.9, 0, 0)); });
    var r = B.acak(61), bt = TITIK.batu;
    for (i = 0; i < 11; i++) R.tambah(B.gumpal(0.17 + r() * 0.09, 80 + i, 0, 0.2), W(0x8E877A), M(bt.x + (r() - 0.5) * 0.9, tinggi(bt.x, bt.z) + 0.1 + (i > 7 ? 0.24 : 0), bt.z + (r() - 0.5) * 0.7, 0, r() * 3, 0, 1, 0.7, 1));
    akar.add(R.jadi(Bahan.pulih({ flatShading: true })));

    /* Raja Gagak dan benih emas di bawah sayapnya */
    var raja = new Raja(1.65, 'tetap');
    raja.grup.position.copy(bertengger); raja.grup.rotation.y = -0.25; akar.add(raja.grup);
    var benih = Kertas.cahaya(0.9, 0xFFD25A); benih.position.set(0.18, 0.75, 0.35); raja.badan.add(benih);
    var kawanan = new Kawanan(akar, [{ x: p.x - 1.7, y: h + 4.55, z: p.z + 0.7, ry: 0.6 }, { x: p.x + 2.4, y: h + 5.35, z: p.z - 0.1, ry: -0.7 }, { x: 3.4, y: tinggi(3.4, 1.6) + 0.02, z: 1.6, ry: -2.4 }, { x: -2.4, y: tinggi(-2.4, -0.6) + 0.02, z: -0.6, ry: 2.0 }], 'pulih');

    /* gema: kenangan yang tidak diceritakan langsung, petani mengusir burung (tinta, hanya saat Lensa) */
    var tekGema = Kertas.kanvas(320, 256, function (x) {
      x.fillStyle = 'rgba(34,49,79,0.9)';
      x.beginPath(); x.arc(110, 70, 22, 0, 7); x.fill();
      x.beginPath(); x.moveTo(92, 92); x.lineTo(128, 92); x.lineTo(140, 190); x.lineTo(80, 190); x.closePath(); x.fill();
      x.lineWidth = 12; x.strokeStyle = 'rgba(34,49,79,0.9)'; x.lineCap = 'round';
      x.beginPath(); x.moveTo(124, 100); x.lineTo(170, 40); x.moveTo(96, 100); x.lineTo(60, 60); x.moveTo(98, 188); x.lineTo(90, 246); x.moveTo(124, 188); x.lineTo(136, 246); x.stroke();
      x.beginPath(); x.ellipse(110, 52, 46, 12, 0, 0, 7); x.fill();
      [[230, 60], [270, 100], [250, 30]].forEach(function (b) { x.beginPath(); x.moveTo(b[0] - 22, b[1]); x.quadraticCurveTo(b[0] - 8, b[1] - 16, b[0], b[1]); x.quadraticCurveTo(b[0] + 8, b[1] - 16, b[0] + 22, b[1]); x.stroke(); });
    }, 71);
    var gema = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.56), new THREE.MeshBasicMaterial({ map: tekGema, transparent: true, opacity: 0, depthWrite: false }));
    gema.position.set(TITIK.gema.x, tinggi(TITIK.gema.x, TITIK.gema.z) + 1.28, TITIK.gema.z); gema.rotation.y = 0.35; akar.add(gema);

    /* batu pijakan Jalur Kenangan: muncul satu per satu saat ingatan diurutkan */
    var pijak = [], matBatu = Bahan.tempel(new THREE.MeshLambertMaterial({ color: 0xE8DCC4, flatShading: true }), 'nyata');
    for (i = 0; i < 5; i++) {
      var tz = 5.6 - i * 1.0, tx = Math.sin(i * 1.3) * 0.6, st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.16, 8), matBatu);
      st.position.set(tx, tinggi(tx, tz) + 0.08, tz); st.scale.setScalar(0.01); st.visible = false; akar.add(st); pijak.push(st);
    }
    /* halaman Buku Petunjuk yang berhamburan karena kibasan sayap */
    var hamburan = [];
    for (i = 0; i < 7; i++) { var hh = Benda.halaman(0.45); hh.visible = false; hh.userData.cahaya.visible = false; akar.add(hh); hamburan.push(hh); }

    var potong = [['kelapa', 2.4, 3.6, -9.8, 2.0, 0.4], ['kelapa', 2.4, 3.6, 9.4, 3.0, -0.4], ['semakKering', 2.0, 1.25, -6.6, 4.2, 0.2], ['semakKering', 2.0, 1.25, 6.4, 4.6, -0.2], ['pohon', 3.0, 3.75, -7.8, -4.8, 0.2], ['pohon', 3.0, 3.75, 7.6, -5.0, -0.2]];
    var potongan = Kertas.potonganDeret(potong); potongan.position.y = 0.9; akar.add(potongan);
    var jalur = new Medan.Jalur({ x0: -9, x1: 9, z0: -1.6, z1: 7.2, sel: 0.4, boleh: function (x, z) {
      if (Math.abs(x - p.x) < 1.2 && Math.abs(z - p.z) < 1.4) return false;
      if (Math.abs(x - bt.x) < 0.6 && Math.abs(z - bt.z) < 0.5) return false;
      return true;
    } });
    var T = 0;
    return {
      scene: scene, akar: akar, jalur: jalur, titik: TITIK, raja: raja, benih: benih, kawanan: kawanan, sarang: sarang, gema: gema, pijak: pijak, hamburan: hamburan, bertengger: bertengger, cahaya: cahaya,
      awal: { x: TITIK.awal.x, z: TITIK.awal.z, arah: 0.3 },
      kamera: { dasar: [0, 3.7, -1.0], offset: [0, 8.2, 15.6], fov: 37, ikutK: 0.4, batas: { x0: -3, x1: 3, z0: -1.2, z1: 3.2 } },
      tinggi: tinggi,
      warna: function () { Warna.kosongkan(); Warna.atur(0, 0, 4, 9); },
      update: function (dt) {
        T += dt; raja.update(dt); kawanan.update(dt);
        benih.material.opacity = 0.75 + Math.sin(T * 3) * 0.25;
        gema.material.opacity += ((Lensa.aktif ? 0.7 : 0) - gema.material.opacity) * (1 - Math.exp(-dt * 5));
        hamburan.forEach(function (hh, n) { if (hh.visible && hh.userData.jatuh) { hh.rotation.z = Math.sin(T * 2 + n) * 0.2; } });
      },
      lensa: function (on) {
        scene.background.set(on ? 0xD9DEEB : 0xF5DDB4); scene.fog.color.set(on ? 0xD5DAE8 : 0xF2D7A8);
        cahaya.hemi.color.set(on ? 0xF4F6FF : 0xFFF1D6); cahaya.matahari.color.set(on ? 0xF4F6FF : 0xFFE2B0);
      }
    };
  }
  root.ZonaPuncak = { buat: buat, TITIK: TITIK };
})(window);
