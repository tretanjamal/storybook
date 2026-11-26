/* Aktor (dari Lompat Waktu): tokoh berkerangka dari Meshy (enam tulang dari A-pose) atau tokoh rakitan kode sebagai cadangan, dianimasikan kode
   (berjalan, bersorak, berpikir, sedih, melambai, bicara, angkat Lensa), wajah dari mesh terpisah (berkedip, berganti ekspresi), dan Bulir si pemandu. */
(function (root) {
  var B = Bentuk, W = Warna.W, gelap = Warna.gelap, PAL = Warna.PAL, Rakit = B.Rakit, M = B.M, gumpal = B.gumpal, Kotak = B.Kotak, Tabung = B.Tabung, Bola = B.Bola, Kerucut = B.Kerucut;
  var KULIT = 0xB27A52, KULIT2 = 0x8E5B3A, KULIT3 = 0xA06A45, KULIT4 = 0x7A4B30;
  var PUTIH = 0xFDFBF6, DONGKER = 0x26345A;

  /* Desain cadangan kode, mengikuti docs/GDD.md §5 (tinggi tokoh 1,8 seperti model Meshy). */
  var DESAIN = {
    hero_putri: { s: 1.75, kulit: KULIT, celana: DONGKER, sepatu: PAL.nila, baju: PUTIH, tas: PAL.emas, kepala: 'jilbab', jilbab: PUTIH },
    hero_putra: { s: 1.75, kulit: KULIT3, celana: DONGKER, sepatu: PAL.nila, baju: PUTIH, tas: PAL.emas, kepala: 'rambut', rambut: 0x1E1A17 },
    nadia: { s: 1.75, kulit: KULIT3, celana: DONGKER, sepatu: PAL.nila, baju: PAL.batik, tas: 0xC9A35A, kepala: 'jilbab', jilbab: PUTIH },
    bayu: { s: 1.7, kulit: KULIT2, celana: 0x8C5A33, sepatu: KULIT2, baju: 0x7FA36A, kepala: 'rambut', rambut: 0x1E1A17, pendek: true },
    tetua: { s: 1.8, kulit: KULIT4, celana: 0x23252B, sepatu: 0x5A4632, baju: 0x23252B, kepala: 'rambut', rambut: 0x6B4426, kumis: true, dewasa: true },
    penjual: { s: 1.78, kulit: KULIT, celana: 0x3A4A78, sepatu: 0x5A4632, baju: PAL.emas, kepala: 'jilbab', jilbab: 0xEFE3C8, dewasa: true }
  };
  /* ekspresi naskah -> ekspresi wajah kode */
  var PETA_EKS = { khawatir: 'sedih', berpikir: 'pikir', kaget: 'sorak', berbisik: 'pikir', tenang: 'senang', lega: 'senang', lambai: 'senang', tunjuk: 'senang' };

  function mesh(R, tetap) { var m = R.jadi(tetap || Tokoh.bahan()); return m; }

  function Tokoh(kunci, zona) {
    var d = DESAIN[kunci];
    this.kunci = kunci; this.d = d; this.zona = zona; this.s = d.s;
    this.grup = new THREE.Group();
    this.x = 0; this.z = 0; this.arah = 0; this.arahTuju = 0;
    this.rute = null; this.laju = 4.4; this.anim = 'diam'; this.t = Math.random() * 5; this.fase = 0; this.dasarY = 0; this.miring = -0.42;
    this.sendi = { kKi: 0, kKa: 0, lKiX: 0, lKaX: 0, lKiZ: 0.32, lKaZ: 0.32, kepX: 0, kepZ: 0, atasX: 0, naik: 0 };
    /* kulit tokoh di Three r160 butuh WebGL2. Di WebGL1 tokoh rakitan kode yang dipakai. */
    if (Aset3D.ada('chr_' + kunci) && Dunia.r && Dunia.r.capabilities.isWebGL2) this._bangunAI('chr_' + kunci);
    else this._bangunKode(d);
    this.ekspresi('senang');
    this.kedip = 2 + Math.random() * 3;
    this._terapkan();
  }

  /* tokoh dari Meshy: satu mesh berkulit. Tulangnya memakai nama yang sama dengan tokoh kode, jadi semua gerak di bawah tetap berlaku. */
  Tokoh.prototype._bangunAI = function (kunci) {
    var T = Aset3D.info(kunci).t, geo = Aset3D.ambil(kunci), h = T.pinggul;
    var atas = new THREE.Bone(), kep = new THREE.Bone(), lKi = new THREE.Bone(), lKa = new THREE.Bone(), kKi = new THREE.Bone(), kKa = new THREE.Bone();
    atas.position.set(0, h, 0);
    kep.position.set(0, T.leher.y - h, T.leher.z);
    lKi.position.set(-T.bahu[0].x, T.bahu[0].y - h, T.bahu[0].z); lKa.position.set(T.bahu[1].x, T.bahu[1].y - h, T.bahu[1].z);
    kKi.position.set(-T.kakiX, h, 0); kKa.position.set(T.kakiX, h, 0);
    /* lengan model menjauh dari badan (A-pose), jadi itulah sudut nolnya */
    lKi.rotation.z = -T.bahu[0].a; lKa.rotation.z = T.bahu[1].a;
    atas.add(kep); atas.add(lKi); atas.add(lKa);
    this.grup.add(atas); this.grup.add(kKi); this.grup.add(kKa);
    var m = new THREE.SkinnedMesh(geo, Tokoh.bahan());
    m.frustumCulled = false;
    this.grup.add(m);
    this.grup.updateMatrixWorld(true);
    m.bind(new THREE.Skeleton([atas, kep, lKi, lKa, kKi, kKa]));
    this.atas = atas; this.kepala = kep; this.lengan = [lKi, lKa]; this.kaki = [kKi, kKa];
    this.miring = -0.2;   // kepala besar: cukup sedikit menengadah ke kamera
    /* wajah kode ditempel pada wajah polos model */
    var wr = T.wajah.rx / 0.205, fy = T.wajah.y - T.leher.y, zm = T.wajah.zm - T.leher.z;
    var warna = new THREE.Color(0xE8836B);
    this._wajah(wr, fy, zm, T.wajah.zt - T.leher.z + 0.02 * wr, 0.68, function (R) {
      [-1, 1].forEach(function (sx) { R.tambah(Bola(0.036 * wr, 6, 4), warna, M(sx * 0.142 * wr, fy - 0.04 * wr, zm - 0.012 * wr, 0, 0, 0, 1.2, 0.8, 0.35), 0); });
    });
    this._alat(T.bahu[1].p);
  };

  /* mata, mulut, dan alis. s: skala wajah, fy: tinggi wajah dari leher, zm: permukaan di letak mata, zMulut: permukaan di tengah wajah.
     Hemat draw call: tiap ekspresi satu mesh (mulut + pipi, ditambah alis untuk sedih dan pikir), jadi wajah cukup 2 draw call. */
  Tokoh.prototype._wajah = function (s, fy, zm, zMulut, besarMata, tambahPipi) {
    var diri = this, hitam = new THREE.Color(0x14201C), putih = new THREE.Color(0xFFFFFF), i, sisi, bm = besarMata || 1;
    var RM = new Rakit(90);
    for (i = 0; i < 2; i++) {
      sisi = i ? 1 : -1;
      RM.tambah(Bola(0.05 * s * bm, 10, 8), hitam, M(sisi * 0.092 * s, 0, 0, 0, 0, 0, 1, 1.22, 0.48), 0);
      RM.tambah(Bola(0.017 * s * bm, 6, 4), putih, M(sisi * 0.092 * s + 0.016 * s * bm, 0.023 * s * bm, 0.021 * s * bm), 0);
    }
    this.mata = mesh(RM); this.mata.position.set(0, fy + 0.022 * s, zm); this.kepala.add(this.mata);
    function alis(R) { [-1, 1].forEach(function (sx) { R.tambah(Kotak(0.095 * s, 0.018 * s, 0.012 * s), hitam, M(sx * 0.092 * s, fy + 0.098 * s, zm + 0.004 * s, 0, 0, -sx * 0.45), 0); }); }
    function mulut(geo, m, pakaiAlis) {
      var R = new Rakit(92); R.tambah(geo, hitam, m, 0);
      if (pakaiAlis) alis(R);
      if (tambahPipi) tambahPipi(R);
      var me = mesh(R); me.visible = false; diri.kepala.add(me); return me;
    }
    this.mulut = {
      senang: mulut(new THREE.TorusGeometry(0.045 * s, 0.012 * s, 4, 10, Math.PI), M(0, fy - 0.042 * s, zMulut - 0.004 * s, 0, 0, Math.PI)),
      sedih: mulut(new THREE.TorusGeometry(0.045 * s, 0.012 * s, 4, 10, Math.PI), M(0, fy - 0.092 * s, zMulut - 0.006 * s), true),
      sorak: mulut(Bola(0.05 * s, 8, 6), M(0, fy - 0.066 * s, zMulut - 0.012 * s, 0, 0, 0, 1.05, 0.92, 0.4)),
      pikir: mulut(Bola(0.024 * s, 8, 6), M(0.02 * s, fy - 0.07 * s, zMulut - 0.006 * s, 0, 0, 0, 1.3, 1, 0.5), true)
    };
  };

  /* Lensa Cerita di tangan kanan, tampil saat Lensa diangkat (hanya hero). panjang: jarak bahu ke tangan */
  Tokoh.prototype._alat = function (panjang) {
    var s = this.s;
    this.alat = Benda.lensa(s * 0.62);
    this.alat.position.set(0, -panjang, 0.06 * s); this.alat.rotation.x = Math.PI / 2; this.alat.visible = false;
    this.lengan[1].add(this.alat);
  };

  /* tokoh rakitan dari kode: cadangan bila model AI tidak ada */
  Tokoh.prototype._bangunKode = function (d) {
    var s = d.s, hip = (d.dewasa ? 0.46 : 0.38) * s, panjangKaki = hip - 0.12 * s;
    var warnaKulit = new THREE.Color(d.kulit), warnaCelana = new THREE.Color(d.celana), warnaSepatu = new THREE.Color(d.sepatu), warnaBaju = new THREE.Color(d.baju);

    /* kaki: poros di pinggul */
    this.kaki = [-1, 1].map(function (sisi, i) {
      var R = new Rakit(50 + i), pendek = d.pendek ? 0.55 : 1;
      R.tambah(Tabung(0.075 * s, 0.085 * s, panjangKaki, 7), d.pendek ? warnaCelana : warnaCelana, M(0, -panjangKaki / 2, 0), 0.03);
      if (d.pendek) R.tambah(Tabung(0.062 * s, 0.068 * s, panjangKaki * 0.5, 7), warnaKulit, M(0, -panjangKaki * 0.8, 0), 0.02);
      R.tambah(gumpal(0.1 * s, 5 + i, 1, 0.05), warnaSepatu, M(0, -hip + 0.08 * s, 0.03 * s, 0, 0, 0, 1, 0.8, 1.35));
      var m = mesh(R); m.position.set(sisi * 0.1 * s, hip, 0);
      return m;
    });
    this.grup.add(this.kaki[0]); this.grup.add(this.kaki[1]);

    /* tubuh atas: poros di pinggul, membawa kepala dan lengan */
    this.atas = new THREE.Group(); this.atas.position.y = hip; this.grup.add(this.atas);
    var RB = new Rakit(60), y0 = 0.15 * s;
    RB.tambah(Tabung(0.17 * s, 0.2 * s, 0.34 * s, 8), warnaBaju, M(0, y0, 0));
    if (d.rompi) {
      var rompi = new THREE.Color(d.rompi);
      RB.tambah(Tabung(0.182 * s, 0.212 * s, 0.32 * s, 8), rompi, M(0, y0, -0.012 * s));
      RB.tambah(Kotak(0.1 * s, 0.32 * s, 0.03 * s), warnaBaju, M(0, y0, 0.2 * s), 0);
      RB.tambah(Kotak(0.09 * s, 0.09 * s, 0.03 * s), gelap(rompi, 0.8), M(-0.115 * s, y0 - 0.07 * s, 0.175 * s, 0, -0.5, 0), 0);
      RB.tambah(Kotak(0.09 * s, 0.09 * s, 0.03 * s), gelap(rompi, 0.8), M(0.115 * s, y0 - 0.07 * s, 0.175 * s, 0, 0.5, 0), 0);
    }
    if (d.celemek) {
      var cel = new THREE.Color(d.celemek);
      RB.tambah(Tabung(0.19 * s, 0.218 * s, 0.25 * s, 8), cel, M(0, y0 - 0.06 * s, 0.006 * s), 0.02);
      RB.tambah(Kotak(0.22 * s, 0.1 * s, 0.03 * s), cel, M(0, y0 + 0.1 * s, 0.17 * s), 0.02);
    }
    if (d.tas) RB.tambah(gumpal(0.17 * s, 41, 1, 0.05), new THREE.Color(d.tas), M(0, y0 + 0.05 * s, -0.2 * s, 0, 0, 0, 0.95, 1.1, 0.72));
    if (d.kepala === 'jilbab') RB.tambah(Tabung(0.13 * s, 0.205 * s, 0.13 * s, 8), new THREE.Color(d.jilbab), M(0, 0.37 * s, 0));
    else RB.tambah(Tabung(0.09 * s, 0.1 * s, 0.08 * s, 7), warnaKulit, M(0, 0.36 * s, 0));
    this.atas.add(mesh(RB));

    /* lengan: poros di bahu */
    var diri = this;
    this.lengan = [-1, 1].map(function (sisi, i) {
      var R = new Rakit(70 + i);
      R.tambah(Tabung(0.052 * s, 0.062 * s, 0.26 * s, 6), warnaBaju, M(0, -0.13 * s, 0), 0.03);
      R.tambah(gumpal(0.068 * s, 8 + i, 0, 0.04), warnaKulit, M(0, -0.28 * s, 0));
      var m = mesh(R); m.position.set(sisi * 0.205 * s, 0.28 * s, 0);
      diri.atas.add(m);
      return m;
    });

    /* kepala: poros di leher */
    this.kepala = new THREE.Group(); this.kepala.position.y = 0.38 * s; this.atas.add(this.kepala);
    var RK = new Rakit(80), hy = 0.2 * s, zm;
    if (d.kepala === 'jilbab') {
      RK.tambah(Bola(0.27 * s, 12, 8), new THREE.Color(d.jilbab), M(0, hy, 0), 0.03);
      RK.tambah(Bola(0.205 * s, 12, 8), warnaKulit, M(0, hy - 0.01 * s, 0.11 * s, 0, 0, 0, 1, 0.98, 0.82), 0);
      zm = 0.27 * s;
      if (d.caping) {
        /* caping lebar: kerucut anyaman di atas jilbab */
        var cp = new THREE.Color(d.caping);
        RK.tambah(Kerucut(0.46 * s, 0.26 * s, 12), cp, M(0, hy + 0.33 * s, -0.01 * s, -0.14, 0, 0), 0.05);
        RK.tambah(Tabung(0.1 * s, 0.11 * s, 0.02 * s, 8), gelap(cp, 0.8), M(0, hy + 0.455 * s, -0.026 * s, -0.14, 0, 0), 0.02);
      }
    } else {
      RK.tambah(Bola(0.215 * s, 12, 8), warnaKulit, M(0, hy, 0.01 * s), 0);
      zm = 0.205 * s;
      if (d.kepala === 'topi') {
        RK.tambah(new THREE.SphereGeometry(0.228 * s, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.Color(d.rambut), M(0, hy + 0.012 * s, -0.012 * s, -0.2, 0, 0), 0.03);
        var topi = new THREE.Color(d.topi);
        RK.tambah(Tabung(0.16 * s, 0.2 * s, 0.15 * s, 10), topi, M(0, hy + 0.2 * s, -0.01 * s, -0.12, 0, 0), 0.03);
        RK.tambah(Tabung(0.3 * s, 0.31 * s, 0.03 * s, 12), gelap(topi, 0.85), M(0, hy + 0.13 * s, 0, -0.12, 0, 0), 0.03);
        /* rambut bob: di sisi dan belakang kepala, wajah tetap terbuka */
        if (d.bob) RK.tambah(Bola(0.2 * s, 10, 6), new THREE.Color(d.rambut), M(0, hy - 0.04 * s, -0.05 * s, 0, 0, 0, 1.16, 1, 0.95), 0.03);
      } else if (d.kepala === 'helm') {
        /* helm kerja dengan pinggiran depan */
        var hm = new THREE.Color(d.helm);
        RK.tambah(new THREE.SphereGeometry(0.228 * s, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.Color(d.rambut), M(0, hy + 0.012 * s, -0.012 * s, -0.2, 0, 0), 0.03);
        RK.tambah(new THREE.SphereGeometry(0.245 * s, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), hm, M(0, hy + 0.06 * s, -0.012 * s, -0.16, 0, 0), 0.03);
        RK.tambah(Tabung(0.27 * s, 0.28 * s, 0.024 * s, 12), gelap(hm, 0.85), M(0, hy + 0.055 * s, 0.014 * s, -0.16, 0, 0), 0.02);
        RK.tambah(Kotak(0.05 * s, 0.05 * s, 0.26 * s), gelap(hm, 0.9), M(0, hy + 0.3 * s, 0, -0.16, 0, 0), 0.02);
      } else {
        RK.tambah(new THREE.SphereGeometry(0.228 * s, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.Color(d.rambut), M(0, hy + 0.024 * s, -0.016 * s, -0.25, 0, 0), 0.04);
      }
    }
    if (d.kumis) RK.tambah(Kotak(0.17 * s, 0.03 * s, 0.03 * s), new THREE.Color(d.rambut), M(0, hy - 0.058 * s, zm + 0.002 * s), 0);
    /* pipi ikut mesh kepala: satu draw call lebih hemat per tokoh */
    var fy = d.kepala === 'jilbab' ? hy - 0.012 * s : hy, pipi = new THREE.Color(0xE8836B);
    [-1, 1].forEach(function (sx) { RK.tambah(Bola(0.036 * s, 6, 4), pipi, M(sx * 0.142 * s, fy - 0.04 * s, zm - 0.03 * s, 0, 0, 0, 1.2, 0.8, 0.35), 0); });
    if (d.kacamata) {
      var bingkai = new THREE.Color(0x3A2A1E);
      [-1, 1].forEach(function (sx) { RK.tambah(new THREE.TorusGeometry(0.072 * s, 0.011 * s, 4, 12), bingkai, M(sx * 0.092 * s, fy + 0.022 * s, zm + 0.004 * s), 0); });
      RK.tambah(Kotak(0.04 * s, 0.012 * s, 0.012 * s), bingkai, M(0, fy + 0.028 * s, zm + 0.006 * s), 0);
    }
    this.kepala.add(mesh(RK));

    this._wajah(s, fy, zm, zm);
    this._alat(0.28 * s);
  };
  Tokoh.bahan = function () { if (!Tokoh._b) { Tokoh._b = Bahan.tetap({ flatShading: false }); Tokoh._b.userData.bersama = true; } return Tokoh._b; };
  Tokoh.DESAIN = DESAIN;

  Tokoh.prototype.ekspresi = function (nama) {
    nama = PETA_EKS[nama] || nama;
    this.eks = nama;
    var mu = this.mulut;
    Object.keys(mu).forEach(function (k) { mu[k].visible = false; });
    (mu[nama] || mu.senang).visible = true;
  };
  Tokoh.prototype.taruh = function (x, z, arah) {
    this.x = x; this.z = z; this.rute = null;
    /* perjalanan yang terpotong harus tetap selesai, kalau tidak yang menunggunya macet selamanya */
    var ok = this._selesaiRute; this._selesaiRute = null; if (ok) ok();
    if (arah !== undefined) { this.arah = this.arahTuju = arah; }
    this.grup.position.set(x, this._tinggi(x, z), z);
    this.grup.rotation.y = this.arah;
  };
  /* yTetap: tokoh berdiri di benda yang bukan tanah (perahu) */
  Tokoh.prototype._tinggi = function (x, z) { return this.yTetap !== undefined && this.yTetap !== null ? this.yTetap : (this.zona ? this.zona.tinggi(x, z) : 0); };
  Tokoh.prototype.hadap = function (x, z) { this.arahTuju = Math.atan2(x - this.x, z - this.z); };
  /* berjalan ke titik, berhenti sejauh jarak. Promise selesai saat tiba. */
  Tokoh.prototype.pergi = function (x, z, jarak) {
    var diri = this, jalur = this.zona && this.zona.jalur, tx = x, tz = z;
    jarak = jarak || 0;
    if (jarak) {
      var dx = this.x - x, dz = this.z - z, d = Math.sqrt(dx * dx + dz * dz) || 1;
      if (d <= jarak + 0.05) { this.hadap(x, z); return Promise.resolve(); }
      tx = x + dx / d * jarak; tz = z + dz / d * jarak;
    }
    var rute = jalur ? jalur.cari(this.x, this.z, tx, tz) : [{ x: tx, z: tz }];
    if (this._selesaiRute) this._selesaiRute();
    this.rute = rute.length ? rute : null;
    this.titikHadap = jarak ? { x: x, z: z } : null;
    if (!this.rute) { this.hadap(x, z); return Promise.resolve(); }
    this.anim = 'jalan';
    return new Promise(function (ok) { diri._selesaiRute = ok; });
  };
  Tokoh.prototype.berhenti = function () {
    this.rute = null; if (this.anim === 'jalan') this.anim = 'diam';
    var ok = this._selesaiRute; this._selesaiRute = null; if (ok) ok();
  };
  /* gerak langsung dari keyboard: dx, dz arah dunia (panjang 1) */
  Tokoh.prototype.gerakArah = function (dx, dz, dt) {
    var jalur = this.zona && this.zona.jalur, langkah = this.laju * dt, nx = this.x + dx * langkah, nz = this.z + dz * langkah;
    if (this.rute) this.berhenti();
    this.arahTuju = Math.atan2(dx, dz);
    this.anim = 'jalan';
    if (!jalur || jalur.bisa(nx, nz)) { this.x = nx; this.z = nz; }
    else if (jalur.bisa(nx, this.z)) { this.x = nx; }
    else if (jalur.bisa(this.x, nz)) { this.z = nz; }
  };
  /* mainkan gerakan selama dur ms, lalu kembali diam */
  Tokoh.prototype.main = function (anim, dur) {
    var diri = this;
    this.anim = anim; this.tAnim = 0;
    return Tween.wait(dur).then(function () { if (diri.anim === anim) diri.anim = 'diam'; });
  };

  Tokoh.prototype.update = function (dt) {
    this.t += dt;
    this.tAnim = (this.tAnim || 0) + dt;
    /* rute */
    if (this.rute) {
      var sisa = this.laju * dt;
      while (this.rute && sisa > 0) {
        var p = this.rute[0], dx = p.x - this.x, dz = p.z - this.z, d = Math.sqrt(dx * dx + dz * dz);
        if (d <= sisa) {
          this.x = p.x; this.z = p.z; sisa -= d; this.rute.shift();
          if (!this.rute.length) {
            this.rute = null; this.anim = 'diam';
            if (this.titikHadap) this.hadap(this.titikHadap.x, this.titikHadap.z);
            var ok = this._selesaiRute; this._selesaiRute = null; if (ok) ok();
          }
        } else {
          this.x += dx / d * sisa; this.z += dz / d * sisa; this.arahTuju = Math.atan2(dx, dz); sisa = 0;
        }
      }
    }
    /* kedip */
    this.kedip -= dt;
    var skalaMata = 1;
    if (this.kedip < 0) { skalaMata = 0.12; if (this.kedip < -0.12) this.kedip = 2 + Math.random() * 3.5; }
    this.mata.scale.y = skalaMata;
    if (this.alat) this.alat.visible = this.anim === 'lensa';
    /* sendi sasaran */
    var tg = { kKi: 0, kKa: 0, lKiX: 0, lKaX: 0, lKiZ: 0.32, lKaZ: 0.32, kepX: 0, kepZ: Math.sin(this.t * 0.7) * 0.03, atasX: 0, naik: 0 };
    var a = this.t, ta = this.tAnim, sin = Math.sin;
    switch (this.anim) {
      case 'jalan':
        this.fase += dt * 11;
        var f = sin(this.fase);
        tg.kKi = f * 0.72; tg.kKa = -f * 0.72; tg.lKiX = -f * 0.6; tg.lKaX = f * 0.6; tg.naik = Math.abs(f) * 0.06; tg.atasX = 0.06;
        if (this.langkah !== undefined) { var lk = f > 0; if (lk !== this.langkah) { this.langkah = lk; if (this.bunyiLangkah) Aud.sfx('langkah'); } } else this.langkah = f > 0;
        break;
      case 'lensa':
        tg.lKaX = -1.45 + sin(a * 1.6) * 0.04; tg.lKaZ = 0.18; tg.kepX = -0.05; tg.lKiX = sin(a * 1.2) * 0.05;
        break;
      case 'baca':
        tg.lKiX = -1.0; tg.lKaX = -1.0; tg.lKiZ = 0.05; tg.lKaZ = 0.05; tg.kepX = 0.22;
        break;
      case 'sorak':
        tg.lKiZ = 2.5 + sin(a * 12) * 0.15; tg.lKaZ = 2.5 - sin(a * 12) * 0.15; tg.naik = Math.abs(sin(a * 6.5)) * 0.42; tg.kKi = -0.25; tg.kKa = 0.25;
        break;
      case 'pikir':
        tg.lKaX = -2.2; tg.lKaZ = 0.5; tg.kepZ = 0.16; tg.lKiX = -0.1;
        break;
      case 'sedih':
        tg.kepX = 0.28; tg.atasX = 0.12; tg.lKiZ = 0.14; tg.lKaZ = 0.14;
        break;
      case 'lambai':
        tg.lKaZ = 2.65 + sin(a * 9) * 0.34; tg.kepZ = sin(a * 4.5) * 0.05;
        break;
      case 'bicara':
        tg.lKaX = -0.7 + sin(a * 5) * 0.2; tg.kepX = sin(a * 7) * 0.05; tg.lKaZ = 0.4;
        break;
      default:   // diam: bernapas dan sedikit bergoyang
        tg.lKiX = sin(a * 1.2) * 0.05; tg.lKaX = -sin(a * 1.2) * 0.05; tg.naik = 0.01 + sin(a * 1.7) * 0.008;
    }
    var k = 1 - Math.exp(-dt * 14), s = this.sendi, n;
    for (n in s) s[n] += (tg[n] - s[n]) * k;
    this._terapkan();
    /* arah */
    var beda = this.arahTuju - this.arah;
    while (beda > Math.PI) beda -= Math.PI * 2;
    while (beda < -Math.PI) beda += Math.PI * 2;
    this.arah += beda * (1 - Math.exp(-dt * 12));
    this.grup.rotation.y = this.arah;
    this.dasarY = this._tinggi(this.x, this.z);
    this.grup.position.set(this.x, this.dasarY + s.naik, this.z);
    this.atas.scale.y = this.anim === 'diam' ? 1 + sin(a * 1.7) * 0.012 : 1;
  };
  Tokoh.prototype._terapkan = function () {
    var s = this.sendi;
    this.kaki[0].rotation.x = s.kKi; this.kaki[1].rotation.x = s.kKa;
    this.lengan[0].rotation.set(s.lKiX, 0, -s.lKiZ); this.lengan[1].rotation.set(s.lKaX, 0, s.lKaZ);
    this.kepala.rotation.set(this.miring + s.kepX - s.atasX * 0.6, 0, s.kepZ);
    this.atas.rotation.x = s.atasX;
  };
  /* posisi kepala di dunia, untuk kamera potret dan balon */
  Tokoh.prototype.posKepala = function (v) {
    v = v || new THREE.Vector3();
    this.kepala.getWorldPosition(v);
    return v;
  };
  /* geometri model AI dipakai bersama, jadi hanya kerangkanya yang dibuang */
  Tokoh.prototype.buang = function () { this.grup.traverse(function (o) { if (o.isSkinnedMesh) o.skeleton.dispose(); else if (o.isMesh) o.geometry.dispose(); }); };

  /* ===== Bulir: sebutir padi emas bercahaya, pemandu (dibuat kode, GDD §5) ===== */
  function Bulir(skala) {
    var s = skala || 1.6, luar = new THREE.Group(), g = new THREE.Group(), diri = this;
    this.s = s; this.grup = luar; this.badan = g;
    /* badan, garis bulir, pipi, dan daun digabung (warna per titik): sedikit draw call */
    var RB = new Rakit(56), wEmas = new THREE.Color(0xF2B93B);
    RB.tambah(gumpal(0.22 * s, 4, 1, 0.04), wEmas, M(0, 0, 0, 0, 0, 0, 0.78, 1.15, 0.78), 0.03);
    RB.tambah(new THREE.TorusGeometry(0.17 * s, 0.012 * s, 4, 16, Math.PI * 0.9), new THREE.Color(0xC98A1A), M(0.02 * s, 0.02 * s, 0, 0, Math.PI / 2, 1.4), 0);
    [-1, 1].forEach(function (sx) { RB.tambah(Bola(0.025 * s, 6, 4), new THREE.Color(0xF0A07C), M(sx * 0.11 * s, -0.02 * s, 0.15 * s, 0, 0, 0, 1.3, 0.8, 0.3), 0); });
    g.add(RB.jadi(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x6A4406, flatShading: true })));
    var RD = new Rakit(57); RD.tambah(Kerucut(0.06 * s, 0.22 * s, 4), W(PAL.padi), M(0, 0, 0, 0, 0, 0, 1, 1, 0.35), 0);
    var daun = RD.jadi(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    daun.position.set(0.05 * s, 0.3 * s, 0); daun.rotation.z = -0.5; g.add(daun); this.daun = daun;
    var hitam = new THREE.MeshBasicMaterial({ color: 0x1B1F2B });
    var RM = new Rakit(58);
    [-1, 1].forEach(function (sx) {
      RM.tambah(Bola(0.036 * s, 10, 8), new THREE.Color(0x1B1F2B), M(sx * 0.066 * s, 0, 0, 0, 0, 0, 1, 1.3, 0.55), 0);
      RM.tambah(Bola(0.012 * s, 6, 4), new THREE.Color(0xFFFFFF), M(sx * 0.066 * s + 0.01 * s, 0.02 * s, 0.018 * s), 0);
    });
    var mata = RM.jadi(new THREE.MeshBasicMaterial({ vertexColors: true }));
    mata.position.set(0, 0.05 * s, 0.165 * s); g.add(mata); this.mata = mata;
    function mulut(geo, x, y, rz, sk) { var m = new THREE.Mesh(geo, hitam); m.position.set(x, y, 0.172 * s); m.rotation.z = rz || 0; if (sk) m.scale.set(sk[0], sk[1], sk[2]); m.visible = false; g.add(m); return m; }
    this.mulut = {
      senang: mulut(new THREE.TorusGeometry(0.04 * s, 0.01 * s, 4, 10, Math.PI), 0, -0.02 * s, Math.PI),
      pikir: mulut(new THREE.SphereGeometry(0.018 * s, 8, 6), 0.015 * s, -0.04 * s, 0, [1.3, 1, 0.5]),
      sorak: mulut(new THREE.SphereGeometry(0.04 * s, 8, 6), 0, -0.04 * s, 0, [1.05, 0.95, 0.4]),
      sedih: mulut(new THREE.TorusGeometry(0.036 * s, 0.01 * s, 4, 10, Math.PI), 0, -0.065 * s, 0)
    };
    var c = Kertas.cahaya(1.3 * s, 0xFFD27A); g.add(c); this.cahaya = c;
    g.rotation.x = -0.3;
    luar.add(g);
    this.pos = new THREE.Vector3(); this.tuju = new THREE.Vector3(); this.t = Math.random() * 6; this.ikut = null; this.mode = 'ikut'; this.arah = 0; this.lompat = 0;
    this.kedip = 2.5;
    this.ekspresi('senang');
  }
  Bulir.prototype.ekspresi = function (nama) {
    nama = PETA_EKS[nama] || nama;
    var mu = this.mulut; Object.keys(mu).forEach(function (k) { mu[k].visible = false; });
    (mu[nama] || mu.senang).visible = true; this.eks = nama;
  };
  /* lompatan kecil (gembira saat bicara atau saat jawaban benar) */
  Bulir.prototype.loncat = function () { this.lompat = 1; };
  Bulir.prototype.taruh = function (x, y, z) { this.pos.set(x, y, z); this.tuju.copy(this.pos); this.grup.position.copy(this.pos); };
  Bulir.prototype.ikuti = function (tokoh) { this.ikut = tokoh; this.mode = 'ikut'; };
  Bulir.prototype.tunjuk = function (x, y, z) { this.mode = 'tunjuk'; this.tuju.set(x, y, z); };
  Bulir.prototype.diam = function (x, y, z) { this.mode = 'diam'; this.tuju.set(x, y, z); };
  Bulir.prototype.update = function (dt) {
    this.t += dt;
    if (this.mode === 'ikut' && this.ikut) {
      var o = this.ikut, sway = Math.sin(this.t * 0.8) * 0.25;
      this.tuju.set(o.x + 1.2 + sway, o.dasarY + 2.4 + Math.sin(this.t * 1.3) * 0.1, o.z - 0.6);
    }
    var kx = 1 - Math.exp(-dt * 3), dx = this.tuju.x - this.pos.x;
    this.pos.lerp(this.tuju, kx);
    this.lompat = Math.max(0, this.lompat - dt * 2.6);
    var naik = Math.sin(this.lompat * Math.PI) * 0.35;
    this.grup.position.set(this.pos.x, this.pos.y + Math.sin(this.t * 3.1) * 0.07 + naik, this.pos.z);
    var arahT = Math.abs(dx) > 0.3 ? (dx > 0 ? 0.6 : -0.6) : 0;
    this.arah += (arahT - this.arah) * (1 - Math.exp(-dt * 4));
    this.grup.rotation.y = this.arah;
    this.badan.rotation.z = Math.sin(this.t * 2.2) * 0.08;
    this.daun.rotation.z = -0.5 + Math.sin(this.t * 5) * 0.12;
    this.kedip -= dt;
    this.mata.scale.y = this.kedip < 0 ? 0.15 : 1;
    if (this.kedip < -0.12) this.kedip = 2 + Math.random() * 3;
    var k = 1.3 * this.s * (1 + Math.sin(this.t * 2.4) * 0.08);
    this.cahaya.scale.set(k, k, 1);
  };
  Bulir.prototype.buang = function () { this.grup.traverse(function (o) { if (o.isMesh) o.geometry.dispose(); }); };

  root.Tokoh = Tokoh; root.Bulir = Bulir;
})(window);
