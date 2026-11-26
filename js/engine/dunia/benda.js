/* Benda dunia buku dari kode: bangunan Madura (cadangan bila model Meshy belum ada), pohon asam, gagak, Lensa Cerita,
   halaman cerita melayang, burung kertas, dan bantuan pemasang model Meshy. Dari mockup Fase 0 (docs/mockup/adegan.js). */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, gelap = Warna.gelap, campur = Warna.campur, M = B.M, Rakit = B.Rakit, gumpal = B.gumpal, Kotak = B.Kotak, Kerucut = B.Kerucut;
  function Tabung(a, b, h, n) { return new THREE.CylinderGeometry(a, b, h, n || 7); }
  /* matriks lokal untuk benda yang diputar: lok(x, z, ry, y)(lx, ly, lz, rx, ry, rz, sx, sy, sz) */
  function lok(x, z, ry, y) { var b = M(x, y || 0, z, 0, ry || 0, 0); return function () { return b.clone().multiply(M.apply(null, arguments)); }; }
  function prisma(lebar, tinggi, panjang) {
    var s = new THREE.Shape(); s.moveTo(-lebar / 2, 0); s.lineTo(lebar / 2, 0); s.lineTo(0, tinggi); s.lineTo(-lebar / 2, 0);
    var g = new THREE.ExtrudeGeometry(s, { depth: panjang, bevelEnabled: false });
    g.translate(0, 0, -panjang / 2); g.rotateY(Math.PI / 2);
    return g;
  }

  /* ===== Bangunan (cadangan kode) ===== */
  function rumah(R, x, z, s, ry, atap, dinding) {
    var L = lok(x, z, ry), dd = W(dinding || 0xB98552), gl = gelap(dd, 0.62), batu = W(0xEFE8DA), merah = W(atap || PAL.batik);
    R.tambah(Kotak(3.1 * s, 0.32 * s, 2.3 * s), batu, L(0, 0.16 * s, 0));
    R.tambah(Kotak(2.6 * s, 1.25 * s, 1.55 * s), dd, L(0, 0.95 * s, -0.12 * s), 0.05);
    R.tambah(prisma(1.55 * s, 0.7 * s, 2.6 * s), dd, L(0, 1.57 * s, -0.12 * s), 0.04);
    R.tambah(Kotak(3.2 * s, 0.1 * s, 1.36 * s), merah, L(0, 2.05 * s, 0.4 * s, 0.68, 0, 0), 0.07);
    R.tambah(Kotak(3.2 * s, 0.1 * s, 1.36 * s), merah, L(0, 2.05 * s, -0.64 * s, -0.68, 0, 0), 0.07);
    R.tambah(Kotak(3.25 * s, 0.12 * s, 0.14 * s), gelap(merah, 0.75), L(0, 2.36 * s, -0.12 * s), 0);
    R.tambah(Kotak(2.9 * s, 0.08 * s, 0.75 * s), merah, L(0, 1.56 * s, 0.98 * s, 0.32, 0, 0), 0.06);
    R.tambah(Kotak(0.14 * s, 1.25 * s, 0.14 * s), gl, L(-1.2 * s, 0.95 * s, 1.15 * s));
    R.tambah(Kotak(0.14 * s, 1.25 * s, 0.14 * s), gl, L(1.2 * s, 0.95 * s, 1.15 * s));
    R.tambah(Kotak(0.5 * s, 0.85 * s, 0.06 * s), gelap(dd, 0.45), L(0, 0.75 * s, 0.67 * s), 0);
  }
  function lumbung(R, x, z, s, ry) {
    var L = lok(x, z, ry), kayu = W(0x8C5A33), i, j;
    for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) R.tambah(Tabung(0.08 * s, 0.09 * s, 0.75 * s, 6), kayu, L(i * 0.62 * s, 0.37 * s, j * 0.5 * s));
    R.tambah(Kotak(1.6 * s, 0.1 * s, 1.3 * s), kayu, L(0, 0.8 * s, 0));
    R.tambah(new THREE.BoxGeometry(1.4 * s, 1.0 * s, 1.1 * s, 1, 8, 1), function (vx, vy) { return Math.floor(vy / (0.125 * s)) % 2 ? W(0xE6D2A6) : W(0xBF9A5E); }, L(0, 1.35 * s, 0.002 * s), 0.02);
    R.tambah(Kerucut(1.25 * s, 1.35 * s, 4), W(PAL.emas), L(0, 2.5 * s, 0, 0, Math.PI / 4, 0, 1, 1, 0.9), 0.1);
    R.tambah(Kotak(0.42 * s, 0.5 * s, 0.05 * s), W(0x2A1D12), L(0, 1.32 * s, 0.56 * s), 0);
  }
  function kios(R, x, z, s, ry) {
    var L = lok(x, z, ry), kayu = W(0x8C5A33), i, j;
    for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) R.tambah(Kotak(0.1 * s, 1.5 * s, 0.1 * s), kayu, L(i * 1.0 * s, 0.75 * s, j * 0.55 * s));
    R.tambah(Kotak(2.1 * s, 0.1 * s, 1.0 * s), kayu, L(0, 0.75 * s, 0));
    R.tambah(Kotak(2.4 * s, 0.1 * s, 1.5 * s), W(0x8E9B4F), L(0, 1.6 * s, 0, 0.18, 0, 0), 0.12);
    R.tambah(Kotak(2.0 * s, 0.32 * s, 0.04 * s), W(PAL.batik), L(0, 1.42 * s, 0.76 * s), 0.05);
    for (i = -1; i <= 1; i++) R.tambah(Tabung(0.26 * s, 0.18 * s, 0.2 * s, 9), W(0xC9A35A), L(i * 0.62 * s, 0.9 * s, 0));
  }
  function langgar(R, x, z, s, ry) {
    var L = lok(x, z, ry), kayu = W(0x9A6A3E), i, j;
    for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) { R.tambah(Kotak(0.14 * s, 0.5 * s, 0.14 * s), kayu, L(i * 0.9 * s, 0.25 * s, j * 0.8 * s)); R.tambah(Kotak(0.1 * s, 1.1 * s, 0.1 * s), kayu, L(i * 0.9 * s, 1.05 * s, j * 0.8 * s)); }
    R.tambah(Kotak(2.1 * s, 0.14 * s, 1.9 * s), W(0xC9A46A), L(0, 0.55 * s, 0));
    R.tambah(Kotak(2.0 * s, 0.28 * s, 0.05 * s), kayu, L(0, 0.8 * s, 0.9 * s), 0);
    R.tambah(Kerucut(1.75 * s, 1.1 * s, 4), W(PAL.batik), L(0, 2.15 * s, 0, 0, Math.PI / 4, 0), 0.06);
  }
  function pohonAsam(R, x, z, s) {
    var batang = W(0x7A5230), i, a;
    R.tambah(Tabung(0.32 * s, 0.5 * s, 2.6 * s, 7), batang, M(x, 1.3 * s, z, 0, 0, 0.06));
    [[-0.9, 0.5], [0.8, -0.4], [0.1, 0.9]].forEach(function (d) { R.tambah(Tabung(0.14 * s, 0.24 * s, 1.7 * s, 6), batang, M(x + d[0] * 0.55 * s, 3.1 * s, z + d[1] * 0.3 * s, d[1] * 0.4, 0, -d[0] * 0.55)); });
    for (i = 0; i < 9; i++) {
      a = i / 9 * Math.PI * 2;
      R.tambah(gumpal(1.0 * s, 70 + i, 1, 0.2), function (vx, vy) { return campur(W(PAL.sawah), W(0x4E9A4C), B.jepit((vy - 3.6 * s) / (1.6 * s), 0, 1)); }, M(x + Math.cos(a) * 1.55 * s, 4.1 * s + Math.sin(i * 2.3) * 0.3 * s, z + Math.sin(a) * 1.0 * s, 0, a, 0, 1.25, 0.62, 1.1));
    }
  }
  function gagak(R, x, y, z, s, ry) {
    var L = lok(x, z, ry, y), hitam = W(0x1E2230);
    R.tambah(gumpal(0.16 * s, 41, 1, 0.08), hitam, L(0, 0.14 * s, 0, 0, 0, 0, 0.9, 0.85, 1.3));
    R.tambah(gumpal(0.1 * s, 42, 0, 0.06), hitam, L(0, 0.27 * s, 0.17 * s));
    R.tambah(Kerucut(0.035 * s, 0.13 * s, 4), W(0x5B5560), L(0, 0.26 * s, 0.3 * s, Math.PI / 2, 0, 0));
  }

  /* ===== Benda kecil cerita ===== */
  /* Lensa Cerita: cincin kuningan, kaca, gagang jerami */
  function lensa(s) {
    var g = new THREE.Group();
    var kuningan = new THREE.MeshLambertMaterial({ color: 0xD9A23A, emissive: 0x3A2604, flatShading: true });
    g.add(new THREE.Mesh(new THREE.TorusGeometry(0.16 * s, 0.035 * s, 6, 18), kuningan));
    g.add(new THREE.Mesh(new THREE.CircleGeometry(0.15 * s, 18), new THREE.MeshBasicMaterial({ color: 0xDDEFF5, transparent: true, opacity: 0.55, side: THREE.DoubleSide })));
    var gagang = new THREE.Mesh(Tabung(0.03 * s, 0.035 * s, 0.26 * s, 6), new THREE.MeshLambertMaterial({ color: 0xC9A35A, flatShading: true })); gagang.position.y = -0.28 * s; g.add(gagang);
    g.add(Kertas.cahaya(0.8 * s, 0xFFE09A));
    return g;
  }
  /* halaman cerita melayang: kertas bertepi emas dengan cahaya, bergoyang pelan (dianimasikan pemakainya) */
  function halaman(s) {
    var g = new THREE.Group(), geo = new THREE.PlaneGeometry(0.8 * s, 1.0 * s, 4, 1), a = geo.attributes.position, i;
    for (i = 0; i < a.count; i++) a.setZ(i, Math.sin(a.getX(i) / (0.8 * s) * Math.PI) * 0.06 * s);
    geo.computeVertexNormals();
    var m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: Kertas.tex('halaman'), side: THREE.DoubleSide, emissive: 0x3A2A08 }));
    g.add(m); g.userData.kertas = m;
    var c = Kertas.cahaya(1.9 * s, 0xFFD27A); c.position.z = -0.05; g.add(c); g.userData.cahaya = c;
    return g;
  }
  /* burung kertas: halaman yang sudah dibaca terlipat lalu terbang */
  function burungKertas(s) {
    var g = new THREE.BufferGeometry(), p = [0, 0, 0.3, -0.42, 0.08, -0.05, 0, 0, -0.32, 0, 0, 0.3, 0.42, 0.12, -0.08, 0, 0, -0.32, 0, 0, 0.3, 0, -0.1, -0.1, 0, 0, -0.32];
    g.setAttribute('position', new THREE.Float32BufferAttribute(p.map(function (v) { return v * s; }), 3)); g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xFFF6E2, emissive: 0x4A3A10, side: THREE.DoubleSide, flatShading: true }));
  }

  /* ===== Model Meshy dengan cadangan kode =====
     model(kunci, jenis, cadangan): mesh model bila ada (warna per titik, normal halus), atau hasil cadangan(Rakit). jenis: 'sketsa'|'nyata'|'tetap' */
  function bahanModel(jenis) { return jenis === 'tetap' ? Bahan.tetap() : (jenis === 'nyata' ? Bahan.nyata() : Bahan.pulih()); }
  function model(kunci, jenis, cadangan, rincian) {
    if (Aset3D.ada(kunci)) {
      var m = new THREE.Mesh(Aset3D.ambil(kunci, rincian || 0), bahanModel(jenis));
      m.userData.ai = true;
      return m;
    }
    var R = new Rakit(kunci.length * 31);
    cadangan(R);
    var mat = bahanModel(jenis); mat.flatShading = true;   // bentuk kode tetap berfaset
    return R.jadi(mat);
  }

  root.Benda = { lok: lok, prisma: prisma, Tabung: Tabung, rumah: rumah, lumbung: lumbung, kios: kios, langgar: langgar, pohonAsam: pohonAsam, gagak: gagak,
    lensa: lensa, halaman: halaman, burungKertas: burungKertas, model: model, bahanModel: bahanModel };
})(window);
