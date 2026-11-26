/* Raja Gagak: badan Meshy + satu model sayap dicerminkan untuk dua sisi (pangkal sayap di +x, ujung kuning di -x), berporos di pangkal atas.
   Cadangan kode bila model belum ada. Gerak dari kode: bernapas, mengepak, membentang, menunduk. Juga Kawanan gagak kecil (Meshy ani_gagak).
   Pola sayap dari docs/mockup/model-uji.html?p2=1 (docs/PROGRESS.md, Model Meshy P2). */
(function (root) {
  var B = Bentuk, M = B.M;
  function Raja(skala, jenis) {
    var s = skala || 1.6, g = new THREE.Group(), badan = new THREE.Group(), diri = this, mat = Benda.bahanModel(jenis || 'tetap');
    this.grup = g; this.badan = badan; this.s = s; this.t = Math.random() * 5; this.kepak = 0; this.bentang = 0.35; this.mode = 'diam';
    g.add(badan); badan.scale.setScalar(s);
    if (Aset3D.ada('ani_raja_gagak')) badan.add(new THREE.Mesh(Aset3D.ambil('ani_raja_gagak', 0), mat));
    else { var R = new B.Rakit(301); Benda.gagak(R, 0, 0, 0, 3.6, 0); R.tambah(B.Kerucut(0.12, 0.22, 5), new THREE.Color(0xE8A92A), M(0, 1.1, 0.5)); var m = R.jadi(mat.clone()); m.material.flatShading = true; badan.add(m); }
    this.sayap = [];
    var u = Aset3D.ada('ani_raja_gagak_sayap') ? (Aset3D.info('ani_raja_gagak_sayap').u || [1.2, 0.68, 0.2]) : [1.2, 0.68, 0.2];
    [1, -1].forEach(function (sisi) {
      var w;
      if (Aset3D.ada('ani_raja_gagak_sayap')) w = new THREE.Mesh(Aset3D.ambil('ani_raja_gagak_sayap', 0), Benda.bahanModel(jenis || 'tetap'));
      else { var R2 = new B.Rakit(310); R2.tambah(B.gumpal(0.5, 31, 1, 0.1), new THREE.Color(0x1E2230), M(0, 0.34, 0, 0, 0, 0, 1.2, 0.6, 0.18)); w = R2.jadi(mat.clone()); }
      w.material.side = THREE.DoubleSide;
      var p = new THREE.Group(); p.add(w); w.position.set(-u[0] / 2 + 0.06, -u[1] + 0.1, 0);
      p.scale.x = sisi; p.position.set(-sisi * 0.13, 0.86, 0.02); p.userData.sisi = sisi;
      badan.add(p); diri.sayap.push(p);
    });
    this.terapkan(0);
  }
  /* mode: 'diam' (bernapas, sayap setengah terbuka), 'marah' (mengepak cepat), 'terbang' (kepak lebar), 'lipat' (sayap rapat, lega) */
  Raja.prototype.atur = function (mode) { this.mode = mode; };
  Raja.prototype.terapkan = function (a) {
    var sk = this.mode === 'lipat' ? 0.1 : (this.mode === 'terbang' ? 0.25 : this.bentang);
    for (var i = 0; i < this.sayap.length; i++) {
      var p = this.sayap[i], sisi = p.userData.sisi;
      p.rotation.set(0, -sisi * 0.3, -sisi * (0.32 + a)); p.scale.set(sisi * (this.mode === 'lipat' ? 0.55 : 1), this.mode === 'lipat' ? 0.55 : 1, 1);
      p.visible = sk > 0.05 || this.mode !== 'lipat';
    }
  };
  Raja.prototype.update = function (dt) {
    this.t += dt;
    var t = this.t, a;
    if (this.mode === 'marah') a = Math.sin(t * 14) * 0.45;
    else if (this.mode === 'terbang') a = Math.sin(t * 9) * 0.7;
    else if (this.mode === 'lipat') a = -0.2;
    else a = Math.sin(t * 1.4) * 0.08;
    this.terapkan(a);
    this.badan.position.y = Math.sin(t * (this.mode === 'terbang' ? 9 : 1.6)) * (this.mode === 'terbang' ? 0.08 : 0.025) * this.s;
    this.badan.rotation.x = this.mode === 'marah' ? Math.sin(t * 7) * 0.06 : 0;
  };

  /* kawanan gagak kecil: hinggap, mematuk, lalu bisa terbang berputar (terbang(true)) */
  function Kawanan(scene, posisi, jenis) {
    var diri = this; this.burung = []; this.t = 0; this.terbangOn = false;
    posisi.forEach(function (p, i) {
      var m;
      if (Aset3D.ada('ani_gagak')) m = new THREE.Mesh(Aset3D.ambil('ani_gagak', 0), Benda.bahanModel(jenis || 'pulih'));
      else { var R = new B.Rakit(320 + i); Benda.gagak(R, 0, 0, 0, 1.2, 0); m = R.jadi(Benda.bahanModel(jenis || 'pulih')); m.material.flatShading = true; }
      m.scale.setScalar(p.s || 1.3); m.position.set(p.x, p.y, p.z); m.rotation.y = p.ry || 0;
      m.userData = { asal: new THREE.Vector3(p.x, p.y, p.z), f: i * 1.7, r: 2 + (i % 3) * 0.8 };
      scene.add(m); diri.burung.push(m);
    });
  }
  Kawanan.prototype.terbang = function (on, pusat) { this.terbangOn = on; this.pusat = pusat || new THREE.Vector3(0, 5, 0); };
  Kawanan.prototype.hinggap = function (posisi) { var b = this.burung; posisi.forEach(function (p, i) { if (b[i]) b[i].userData.asal.set(p.x, p.y, p.z); }); this.terbangOn = false; };
  Kawanan.prototype.update = function (dt) {
    this.t += dt;
    for (var i = 0; i < this.burung.length; i++) {
      var m = this.burung[i], u = m.userData, tuju = this._tuju || (this._tuju = new THREE.Vector3());   // dipakai ulang, tanpa alokasi per bingkai
      if (this.terbangOn) {
        var a = this.t * 1.6 + u.f;
        tuju.set(this.pusat.x + Math.cos(a) * u.r, this.pusat.y + Math.sin(a * 2) * 0.4 + i * 0.15, this.pusat.z + Math.sin(a) * u.r);
        m.rotation.y = -a; m.rotation.z = Math.sin(this.t * 18 + i) * 0.25;
      } else {
        tuju.copy(u.asal); tuju.y += Math.max(0, Math.sin(this.t * 2.2 + u.f)) * 0.06;
        m.rotation.z = 0; m.rotation.x = Math.max(0, Math.sin(this.t * 1.3 + u.f * 2)) * 0.35;   // mematuk
      }
      m.position.lerp(tuju, 1 - Math.exp(-dt * (this.terbangOn ? 3 : 4)));
    }
  };
  root.Raja = Raja; root.Kawanan = Kawanan;
})(window);
