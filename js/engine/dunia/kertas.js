/* Kertas: tekstur kanvas untuk potongan kertas berdiri (pohon, semak, awan, padi, pagar), sawah retak, halaman cerita melayang,
   cahaya, dan halaman belakang yang berdiri seperti buku pop-up dibuka 90 derajat. Semua dari kode, tanpa berkas gambar.
   Dari mockup Fase 0 (docs/mockup/dunia.js dan adegan.js). */
(function (root) {
  var HEX = Warna.HEX, acak = Bentuk.acak;

  function kanvas(w, h, gambar, seed) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'); x.lineJoin = 'round'; x.lineCap = 'round';
    gambar(x, w, h);
    x.globalCompositeOperation = 'source-atop';
    var r = acak(seed || (w * 7 + h)), i;
    for (i = 0; i < w * h / 70; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(70,45,20,0.08)'; x.fillRect(r() * w, r() * h, 2, 2); }
    x.globalCompositeOperation = 'source-over';
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  /* beberapa lingkaran dengan satu garis luar tinta */
  function gumpalKanvas(x, bulat, warna, tebal) {
    x.fillStyle = HEX.nila;
    bulat.forEach(function (b) { x.beginPath(); x.arc(b[0], b[1], b[2] + (tebal || 6), 0, Math.PI * 2); x.fill(); });
    bulat.forEach(function (b, i) { x.beginPath(); x.arc(b[0], b[1], b[2], 0, Math.PI * 2); x.fillStyle = typeof warna === 'function' ? warna(i, b) : warna; x.fill(); });
  }
  function jalurIsi(x, jalur, isi, tebal) { x.beginPath(); jalur(x); x.lineWidth = tebal || 12; x.strokeStyle = HEX.nila; x.stroke(); x.fillStyle = isi; x.fill(); }
  var DAUN = ['#2F7D4F', '#3E9455', '#2A6E47', '#4FA35C', '#38894F', '#2F7D4F'];

  var TEX = {};
  var GAMBAR = {
    pohon: [256, 320, function (x) {
      jalurIsi(x, function (x) { x.moveTo(112, 318); x.lineTo(118, 170); x.lineTo(96, 132); x.lineTo(110, 126); x.lineTo(128, 150); x.lineTo(150, 118); x.lineTo(160, 126); x.lineTo(140, 172); x.lineTo(146, 318); x.closePath(); }, '#9A6A3E', 12);
      gumpalKanvas(x, [[128, 92, 62], [74, 120, 46], [184, 118, 48], [100, 58, 42], [160, 56, 44], [128, 140, 40]], function (i) { return DAUN[i]; }, 7);
      x.fillStyle = 'rgba(255,255,255,0.18)'; [[110, 70, 16], [160, 46, 12], [72, 108, 12]].forEach(function (b) { x.beginPath(); x.arc(b[0], b[1], b[2], 0, 7); x.fill(); });
    }],
    kelapa: [256, 384, function (x) {
      x.lineWidth = 30; x.strokeStyle = HEX.nila; x.beginPath(); x.moveTo(140, 380); x.quadraticCurveTo(110, 220, 132, 96); x.stroke();
      x.lineWidth = 18; x.strokeStyle = '#A9784A'; x.beginPath(); x.moveTo(140, 380); x.quadraticCurveTo(110, 220, 132, 96); x.stroke();
      [[-1.0, 0.9], [-0.55, 1.05], [-0.1, 1.1], [0.35, 1.05], [0.8, 0.95], [1.2, 0.8], [-1.4, 0.7]].forEach(function (d, i) {
        var a = d[0] * 1.1 - Math.PI / 2, L = 110 * d[1], ex = 132 + Math.cos(a) * L, ey = 96 + Math.sin(a) * L + 40;
        jalurIsi(x, function (x) { x.moveTo(132, 96); x.quadraticCurveTo((132 + ex) / 2 + 12, (96 + ey) / 2 - 34, ex, ey); x.quadraticCurveTo((132 + ex) / 2 - 10, (96 + ey) / 2 - 4, 132, 96); }, i % 2 ? '#3E9455' : '#2F7D4F', 9);
      });
    }],
    semak: [256, 160, function (x) { gumpalKanvas(x, [[70, 112, 44], [128, 92, 56], [190, 110, 46], [100, 124, 38], [160, 126, 38]], function (i) { return ['#3E9455', '#2F7D4F', '#4FA35C', '#38894F', '#2A6E47'][i]; }, 6); }],
    semakKering: [256, 160, function (x) { gumpalKanvas(x, [[70, 112, 44], [128, 92, 56], [190, 110, 46], [100, 124, 38], [160, 126, 38]], function (i) { return ['#A89A55', '#8E8A4C', '#B3A15C', '#998F50', '#857E45'][i]; }, 6); }],
    awan: [320, 160, function (x) { gumpalKanvas(x, [[90, 104, 46], [160, 82, 62], [230, 100, 48], [124, 116, 40], [200, 118, 40]], '#FFF8E8', 5); }],
    padi: [320, 96, function (x) {
      var r = acak(3), i, bx;
      for (i = 0; i < 14; i++) { bx = 14 + i * 22 + r() * 6; [-9, -3, 3, 9].forEach(function (d) { x.lineWidth = 7; x.strokeStyle = HEX.nila; x.beginPath(); x.moveTo(bx, 94); x.quadraticCurveTo(bx + d * 0.6, 60, bx + d * 1.6, 22 + r() * 18); x.stroke(); x.lineWidth = 3.5; x.strokeStyle = r() < 0.5 ? '#C9A35A' : '#B38A48'; x.stroke(); }); }
    }],
    pagar: [320, 96, function (x) {
      var i; for (i = 0; i < 9; i++) jalurIsi(x, function (x) { x.rect(12 + i * 36, 18 + (i % 2) * 6, 16, 76); }, '#C9A35A', 6);
      jalurIsi(x, function (x) { x.rect(4, 40, 312, 10); }, '#B38A48', 5);
    }],
    lumpur: [256, 256, function (x) {
      x.fillStyle = '#C49158'; x.fillRect(0, 0, 256, 256);
      var r = acak(21), i, j, px, py;
      x.strokeStyle = 'rgba(80,48,24,0.55)'; x.lineWidth = 2.4;
      for (i = 0; i < 26; i++) { px = r() * 256; py = r() * 256; x.beginPath(); x.moveTo(px, py); for (j = 0; j < 4; j++) { px += (r() - 0.5) * 70; py += (r() - 0.5) * 70; x.lineTo(px, py); } x.stroke(); }
      for (i = 0; i < 40; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,240,200,0.14)' : 'rgba(90,60,30,0.10)'; x.beginPath(); x.arc(r() * 256, r() * 256, 4 + r() * 10, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(150,120,60,0.9)'; x.lineWidth = 3;
      for (i = 0; i < 30; i++) { px = r() * 256; py = r() * 256; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4, py - 12); x.moveTo(px, py); x.lineTo(px + 4, py - 11); x.stroke(); }
    }],
    sawahHijau: [256, 256, function (x) {
      var g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#6FAE45'); g.addColorStop(1, '#5C9A3A'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      var r = acak(31), i, j;
      x.lineWidth = 3;
      for (j = 0; j < 9; j++) for (i = 0; i < 12; i++) { var bx = 10 + i * 21 + (j % 2) * 8, by = 18 + j * 28; x.strokeStyle = r() < 0.3 ? '#E3C04A' : (r() < 0.5 ? '#3E7D2F' : '#8CCB55'); x.beginPath(); x.moveTo(bx, by + 10); x.lineTo(bx - 4, by - 6); x.moveTo(bx, by + 10); x.lineTo(bx + 4, by - 6); x.moveTo(bx, by + 10); x.lineTo(bx, by - 8); x.stroke(); }
    }],
    padiHijau: [320, 96, function (x) {
      var r = acak(5), i, bx;
      for (i = 0; i < 14; i++) { bx = 14 + i * 22 + r() * 6; [-9, -3, 3, 9].forEach(function (d) { x.lineWidth = 7; x.strokeStyle = HEX.nila; x.beginPath(); x.moveTo(bx, 94); x.quadraticCurveTo(bx + d * 0.6, 60, bx + d * 1.6, 22 + r() * 18); x.stroke(); x.lineWidth = 3.5; x.strokeStyle = r() < 0.35 ? '#E8B23A' : (r() < 0.6 ? '#7CC14A' : '#5CA03A'); x.stroke(); }); }
    }],
    halaman: [256, 320, function (x) {
      x.fillStyle = HEX.nila; x.fillRect(0, 0, 256, 320);
      x.fillStyle = '#FFF9EC'; x.fillRect(8, 8, 240, 304);
      x.strokeStyle = HEX.emas; x.lineWidth = 6; x.strokeRect(20, 20, 216, 280);
      var i, r = acak(9);
      for (i = 0; i < 10; i++) { x.fillStyle = 'rgba(34,49,79,0.42)'; x.fillRect(40, 58 + i * 22, 140 + r() * 36, 7); }
      x.fillStyle = HEX.emas; x.beginPath(); x.arc(128, 280, 9, 0, 7); x.fill();
    }],
    cahaya: [128, 128, function (x) {
      var g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(0.35, 'rgba(255,206,90,0.45)'); g.addColorStop(1, 'rgba(255,190,60,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    }],
    sinar: [64, 256, function (x) { var g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,236,180,0.55)'); g.addColorStop(1, 'rgba(255,236,180,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); }]
  };
  function tex(nama) {
    if (!TEX[nama]) { var d = GAMBAR[nama]; TEX[nama] = kanvas(d[0], d[1], d[2], nama.length * 13 + d[0]); TEX[nama].userData.bersama = true; }
    return TEX[nama];
  }

  /* potongan kertas berdiri dengan tab lipat di kakinya */
  function potongan(nama, lebar, tinggi, jenis) {
    var g = new THREE.Group(), geo = new THREE.PlaneGeometry(lebar, tinggi); geo.translate(0, tinggi / 2, 0);
    g.add(new THREE.Mesh(geo, Bahan.peta(tex(nama), jenis)));
    var tab = new THREE.Mesh(new THREE.PlaneGeometry(lebar * 0.42, tinggi * 0.16), Bahan.tempel(new THREE.MeshLambertMaterial({ color: 0xEADFC6, side: THREE.DoubleSide }), jenis || 'sketsa'));
    tab.geometry.translate(0, tinggi * 0.08, 0); tab.rotation.x = -1.05; tab.position.z = -0.02;
    g.add(tab);
    g.userData.tinggi = tinggi;
    return g;
  }
  /* gabungkan beberapa geometri (posisi, normal, uv) menjadi satu, supaya satu draw call. geos: [{geo, m: Matrix4}] */
  function gabungGeo(geos) {
    var P = [], No = [], Uv = [], v = new THREE.Vector3(), nm = new THREE.Matrix3();
    geos.forEach(function (d) {
      var g = d.geo.index ? d.geo.toNonIndexed() : d.geo, a = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i;
      nm.getNormalMatrix(d.m);
      for (i = 0; i < a.count; i++) {
        v.fromBufferAttribute(a, i).applyMatrix4(d.m); P.push(v.x, v.y, v.z);
        v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); No.push(v.x, v.y, v.z);
        Uv.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0);
      }
    });
    var hasil = new THREE.BufferGeometry();
    hasil.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    hasil.setAttribute('normal', new THREE.Float32BufferAttribute(No, 3));
    hasil.setAttribute('uv', new THREE.Float32BufferAttribute(Uv, 2));
    return hasil;
  }
  var o3 = new THREE.Object3D();
  function matriks(x, y, z, rx, ry, rz) { o3.position.set(x, y, z); o3.rotation.set(rx || 0, ry || 0, rz || 0); o3.updateMatrix(); return o3.matrix.clone(); }
  /* banyak potongan kertas diam sekaligus: satu mesh per tekstur ditambah satu mesh untuk semua tab lipat (pengganti potongan() satu per satu).
     daftar: [[nama, lebar, tinggi, x, z, ry]]. Hasil: Group. */
  function potonganDeret(daftar, jenis) {
    var g = new THREE.Group(), perTex = {}, tab = [];
    daftar.forEach(function (d) {
      var nama = d[0], w = d[1], h = d[2], m = matriks(d[3], 0, d[4], 0, d[5] || 0, 0);
      var geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0);
      (perTex[nama] = perTex[nama] || []).push({ geo: geo, m: m });
      var tg = new THREE.PlaneGeometry(w * 0.42, h * 0.16); tg.translate(0, h * 0.08, 0);
      tab.push({ geo: tg, m: m.clone().multiply(matriks(0, 0, -0.02, -1.05, 0, 0)) });
    });
    Object.keys(perTex).forEach(function (nama) { g.add(new THREE.Mesh(gabungGeo(perTex[nama]), Bahan.peta(tex(nama), jenis))); });
    if (tab.length) g.add(new THREE.Mesh(gabungGeo(tab), Bahan.tempel(new THREE.MeshLambertMaterial({ color: 0xEADFC6, side: THREE.DoubleSide }), jenis || 'sketsa')));
    return g;
  }
  function cahaya(ukuran, warna) {
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex('cahaya'), color: warna || 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.scale.set(ukuran, ukuran, 1);
    return s;
  }

  /* halaman belakang yang berdiri: langit, bukit jauh, dan puncak pohon asam (penanda arah "puncak cerita") */
  function halamanBelakang(lebar, tinggi, jenis) {
    var t = kanvas(2048, 320, function (x) {
      var g = x.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, '#FFF7E6'); g.addColorStop(0.7, '#F7DDB0'); g.addColorStop(1, '#EFCB92');
      x.fillStyle = g; x.fillRect(0, 0, 2048, 320);
      gumpalKanvas(x, [[260, 70, 26], [300, 58, 34], [344, 72, 24]], '#FFF8E8', 4); gumpalKanvas(x, [[1700, 60, 22], [1736, 50, 30], [1776, 62, 22]], '#FFF8E8', 4);
      jalurIsi(x, function (x) { x.moveTo(0, 250); x.bezierCurveTo(260, 200, 520, 236, 760, 214); x.bezierCurveTo(1000, 196, 1500, 240, 2048, 206); x.lineTo(2048, 320); x.lineTo(0, 320); x.closePath(); }, '#C9AE7A', 6);
      jalurIsi(x, function (x) { x.moveTo(930, 320); x.bezierCurveTo(1030, 284, 1100, 238, 1168, 226); x.bezierCurveTo(1230, 216, 1290, 236, 1350, 276); x.bezierCurveTo(1390, 300, 1430, 316, 1470, 320); x.closePath(); }, '#A8B26C', 8);
      x.strokeStyle = '#F4E6C4'; x.lineWidth = 7; x.beginPath(); x.moveTo(1010, 318); x.bezierCurveTo(1100, 296, 1060, 262, 1140, 246); x.bezierCurveTo(1166, 240, 1170, 232, 1176, 226); x.stroke();
      jalurIsi(x, function (x) { x.moveTo(1166, 228); x.lineTo(1170, 150); x.lineTo(1186, 150); x.lineTo(1190, 228); x.closePath(); }, '#7A5230', 7);
      jalurIsi(x, function (x) { x.moveTo(1172, 176); x.lineTo(1144, 150); x.lineTo(1150, 144); x.lineTo(1176, 166); x.closePath(); }, '#7A5230', 6);
      gumpalKanvas(x, [[1178, 126, 46], [1132, 140, 32], [1224, 138, 34], [1156, 98, 30], [1202, 96, 30], [1178, 150, 30]], function (i) { return DAUN[i]; }, 6);
      x.fillStyle = '#1E2230'; x.beginPath(); x.ellipse(1214, 74, 12, 8, 0, 0, 7); x.fill(); x.beginPath(); x.arc(1225, 66, 6, 0, 7); x.fill(); x.beginPath(); x.moveTo(1230, 66); x.lineTo(1240, 68); x.lineTo(1230, 70); x.fill();
    }, 41);
    var geo = new THREE.PlaneGeometry(lebar, tinggi, 30, 1), a = geo.attributes.position, i;
    geo.translate(0, tinggi / 2, 0);
    for (i = 0; i < a.count; i++) a.setZ(i, Math.pow(a.getX(i) / (lebar / 2), 2) * 3.5);
    geo.computeVertexNormals();
    var g = new THREE.Group();
    g.add(new THREE.Mesh(geo, Bahan.tempel(new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, fog: false }), jenis || 'sketsa')));
    var lipat = new THREE.Mesh(new THREE.PlaneGeometry(lebar, 0.5), new THREE.MeshBasicMaterial({ color: 0x8C6A44, transparent: true, opacity: 0.35, depthWrite: false }));
    lipat.rotation.x = -Math.PI / 2; lipat.position.set(0, 0.04, 0.3); g.add(lipat);
    /* titik puncak pohon asam di halaman, untuk kilau benih (koordinat lokal) */
    g.userData.puncak = new THREE.Vector3((1178 / 2048 - 0.5) * lebar, (1 - 110 / 320) * tinggi, Math.pow((1178 / 2048 - 0.5) * 2, 2) * 3.5 + 0.1);
    return g;
  }

  root.Kertas = { kanvas: kanvas, gumpalKanvas: gumpalKanvas, jalurIsi: jalurIsi, tex: tex, potongan: potongan, potonganDeret: potonganDeret, gabungGeo: gabungGeo, matriks: matriks, cahaya: cahaya, halamanBelakang: halamanBelakang };
})(window);
