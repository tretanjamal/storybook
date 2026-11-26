/* Kupu-kupu kertas: tanda tanah hidup kembali (sesudah Gelombang Panen, pesta di Epilog).
   Semua kupu-kupu satu InstancedMesh (satu draw call); kepak sayap lewat skala-x per instans, warna lewat instanceColor.
   area: { x0, x1, z0, z1, y } ; Kurangi animasi: gerak dan kepak diperlambat. */
(function (root) {
  var B = Bentuk, WARNA = [0xF6CB5E, 0xF2E6C2, 0xE8836B, 0xFFFFFF, 0xC9DC8A, 0xF6CB5E];
  var geoSatu = null;
  function geometri() {
    if (geoSatu) return geoSatu;
    var R = new B.Rakit(410), putih = new THREE.Color(0xFFFFFF), badan = new THREE.Color(0x3A3326);
    [-1, 1].forEach(function (sx) {
      R.tambah(new THREE.CircleGeometry(0.165, 7), putih, B.M(sx * 0.15, 0, -0.045, -Math.PI / 2, 0, 0, 1, 1.25, 1), 0.04);   // sayap depan
      R.tambah(new THREE.CircleGeometry(0.11, 6), putih, B.M(sx * 0.11, 0, 0.12, -Math.PI / 2, 0, 0, 1, 1.1, 1), 0.04);   // sayap belakang
    });
    R.tambah(B.Kotak(0.045, 0.045, 0.3), badan, B.M(0, 0.015, 0.015), 0);
    geoSatu = R.geometri();
    return geoSatu;
  }
  function Kupu(induk, n, area) {
    this.n = n; this.area = area; this.t = 0; this.kuat = 0; this.tuju = 0;
    var m = this.mesh = new THREE.InstancedMesh(geometri(), Bahan.tetap({ side: THREE.DoubleSide }), n);
    m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.visible = false;
    var r = B.acak(77 + n), c = new THREE.Color();
    this.data = [];
    for (var i = 0; i < n; i++) {
      this.data.push({ cx: area.x0 + r() * (area.x1 - area.x0), cz: area.z0 + r() * (area.z1 - area.z0), rx: 0.8 + r() * 1.6, rz: 0.6 + r() * 1.2,
        a: 0.25 + r() * 0.3, b: 0.3 + r() * 0.35, f: r() * 6.28, kepak: 8 + r() * 4, y: (area.y || 0.7) + r() * 0.5 });
      m.setColorAt(i, c.setHex(WARNA[i % WARNA.length]));
    }
    m.instanceColor.needsUpdate = true;
    this._m = new THREE.Matrix4(); this._p = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._s = new THREE.Vector3();
    induk.add(m);
  }
  /* on: muncul berangsur (beterbangan dari tanah) atau menghilang */
  Kupu.prototype.muncul = function (on) { this.tuju = on ? 1 : 0; if (on) this.mesh.visible = true; };
  Kupu.prototype.update = function (dt) {
    if (!this.mesh.visible) return;
    var lambat = (root.UI && UI.kurangi) ? 0.3 : 1;
    this.t += dt * lambat;
    this.kuat += (this.tuju - this.kuat) * (1 - Math.exp(-dt * 1.5));
    if (this.tuju === 0 && this.kuat < 0.01) { this.mesh.visible = false; return; }
    var t = this.t, k = this.kuat, m = this.mesh;
    for (var i = 0; i < this.n; i++) {
      var d = this.data[i];
      var x = d.cx + Math.sin(t * d.a + d.f) * d.rx, z = d.cz + Math.sin(t * d.b + d.f * 1.3) * d.rz;
      var vx = Math.cos(t * d.a + d.f) * d.a * d.rx, vz = Math.cos(t * d.b + d.f * 1.3) * d.b * d.rz * 1.3;
      var kp = Math.abs(Math.sin(t * d.kepak + d.f));
      var y = d.y * k + Math.sin(t * 1.7 + d.f) * 0.18 + kp * 0.04;
      this._e.set(0.25, Math.atan2(vx, vz), Math.sin(t * 1.1 + d.f) * 0.2);
      this._q.setFromEuler(this._e);
      this._s.set((0.2 + 0.8 * kp) * k, k, k);
      m.setMatrixAt(i, this._m.compose(this._p.set(x, y, z), this._q, this._s));
    }
    m.instanceMatrix.needsUpdate = true;
  };
  root.Kupu = Kupu;
})(window);
