/* Bantuan bersama Bab 2 sampai Epilog (pola Bab 1 dijadikan satu tempat): alur berurutan yang berhenti bila bab ditinggalkan, kalimat lalu
   tunggu, warga muncul pop-up, halaman cerita melayang yang dibaca lalu "Kata Menjadi Dunia", keputusan dengan berjalan ke tempat atau tokoh
   (L1/L2 gelembung pikiran lalu konfirmasi, L3 langsung), petunjuk ke Buku Petunjuk, dan penutup bab. */
(function (root) {
  var A = Arena, ls = {};
  function pilihLevel(o) { return o ? (o[Save.level()] || o[2] || o[1]) : o; }
  function baris(b) { return Array.isArray(b) ? { en: b[1], id: b[2], tokoh: b[0], eks: b[3] } : b; }

  function Konteks(zona) {
    var sesi = A.sesi, K = this, gel = null;
    this.zona = zona; this.lv = Save.level();
    this.hidup = function () { return sesi === A.sesi && !A.mati; };
    this.urut = function (daftar) { return daftar.reduce(function (p, f) { return p.then(function (v) { return K.hidup() ? f(v) : new Promise(function () { }); }); }, Promise.resolve()); };
    this.bicara = function (l, tokoh, eks, min) { l = baris(l); A.kata(l, tokoh || l.tokoh, eks || l.eks); return A.tungguBicara(min || 300); };
    this.dialog = function (daftar) { return A.dialog(daftar.map(function (b) { var l = baris(b); return [l.tokoh, l.en, l.id, l.eks]; })); };
    this.munculkan = function (obj, tunda, x, z) {
      return Tween.wait(tunda || 0).then(function () {
        obj.visible = true; obj.scale.setScalar(0.01);
        A.semprotEmas(x !== undefined ? x : obj.position.x, 1.0, z !== undefined ? z : obj.position.z, 10); Aud.sfx('popup');
        return Tween.run(UI.kurangi ? 1 : 520, function (e) { obj.scale.setScalar(Math.max(0.01, e)); }, Ease.easeOutBack);
      });
    };
    /* gelembung pikiran di atas sesuatu (posisi dunia dari fungsi) */
    var ubahLama = zona.update;
    zona.update = function (dt) {
      if (ubahLama) ubahLama(dt);
      if (gel) { var p = gel.pos(); Dunia.keLayar(p.x, p.y, p.z, ls); gel.el.style.left = U.clamp(ls.x, 200, 1080) + 'px'; gel.el.style.top = U.clamp(ls.y, ls.x < 560 ? 330 : 200, 560) + 'px'; }
      for (var i = 0; i < K.tiap.length; i++) K.tiap[i](dt);
    };
    this.tiap = [];
    this.tutupGelembung = function () { if (gel) { gel.el.remove(); gel = null; } };
    this.gelembung = function (l, pos, tombol, onYa) {
      K.tutupGelembung();
      l = baris(l);
      var el = U.h('div', 'gelembung kena', (l.tokoh && l.tokoh !== 'bulir' ? '<b>' + (NASKAH.tokoh[l.tokoh] || '') + ':</b> ' : '') + UI.dwi(l));
      if (tombol) el.appendChild(Input.button(tombol, 'emas', onYa, { id: 'yakin' }));
      A.hud.appendChild(el);
      gel = { el: el, pos: pos };
      Voice.say(l.en, { tokoh: l.tokoh && l.tokoh !== 'narasi' ? l.tokoh : 'bulir', info: true });
    };
  }
  Konteks.prototype.pilihLevel = pilihLevel;

  /* halaman melayang: muncul, ditunggu diketuk, dibaca, lalu terlipat menjadi burung kertas ke tujuan.
     o: { idHal, x, z, y, tujuan:{x,z}, warnai: {i, r, dur} , jumlah, nomor } */
  Konteks.prototype.halaman = function (o) {
    var K = this, h = Benda.halaman(1.1), y = o.y || 1.9;
    h.position.set(o.x, y, o.z); h.userData.y0 = y; K.zona.scene.add(h);
    var t = 0;
    function goyang(dt) { var k = UI.kurangi ? 0.25 : 1; t += dt * k; if (!h.visible) return; h.position.y = y + Math.sin(t * 1.6) * 0.12 * k; h.rotation.y = Math.sin(t * 0.8) * 0.35 * k; h.userData.cahaya.material.opacity = 0.75 + Math.sin(t * 3) * 0.25; }
    K.tiap.push(goyang);
    A.semprotEmas(o.x, y, o.z, 14); Aud.sfx('halaman');
    var id = 'hal-' + o.idHal;
    A.tambahSasaran({ id: id, x: o.x, z: o.z, yTombol: y, kelas: 'halaman', jari: 0.85, jarak: 1.1, label: STR.sasaran.halaman, tepi: true });
    A.utama = { x: o.x, y: y - 0.4, z: o.z };
    return A.tungguSasaran(id).then(function () {
      A.hapusSasaran(id); A.utama = null;
      if (o.jumlah) A.hitungHalaman(o.nomor || 1, o.jumlah);
      return A.baca(o.idHal, { jumlah: o.jumlah });
    }).then(function () {
      var tujuan = o.tujuan || { x: o.x, z: o.z }, burung = Benda.burungKertas(1.2), p0 = h.position.clone(), p1 = new THREE.Vector3(tujuan.x, 3.0, tujuan.z);
      h.visible = false; burung.position.copy(p0); K.zona.scene.add(burung);
      Aud.sfx('burung');
      return Tween.run(UI.kurangi ? 300 : 1200, function (e, raw) {
        burung.position.lerpVectors(p0, p1, e); burung.position.y += Math.sin(raw * Math.PI) * 2;
        burung.rotation.set(Math.sin(raw * 20) * 0.3, Math.atan2(p1.x - p0.x, p1.z - p0.z), Math.sin(raw * 26) * 0.5);
      }).then(function () {
        K.zona.scene.remove(burung); K.zona.scene.remove(h);
        A.semprotEmas(p1.x, 2.4, p1.z, 22);
        if (!o.warnai) return;
        Aud.sfx('gelombang');
        return Warna.tumbuh(o.warnai.i || 1, p1.x, p1.z, 0.5, o.warnai.r || 40, UI.kurangi ? 400 : (o.warnai.dur || 2600));
      });
    });
  };

  /* keputusan dengan berjalan: calon [{ k, x, z, nama, pikir: {en,id}|[tokoh,en,id], kelas, jarak, yTombol, pos() }]. Hasil: Promise(k) */
  Konteks.prototype.keputusan = function (calon, tanya) {
    var K = this, lv = K.lv;
    if (tanya) A.kata(tanya, 'bulir', 'pikir');
    return new Promise(function (selesai) {
      var dipilih = null;
      calon.forEach(function (c) {
        A.tambahSasaran({ id: 'pilih-' + c.k, x: c.x, z: c.z, yTombol: c.yTombol === undefined ? 0.2 : c.yTombol, kelas: c.kelas || '', jari: c.jari || 0.85, jarak: c.jarak === undefined ? 1.2 : c.jarak, nama: c.nama, label: c.nama, tepi: true,
          kerja: function () {
            if (habis) return;
            if (lv === 3 || dipilih === c.k) { pilih(c.k); return; }
            dipilih = c.k;
            K.gelembung(c.pikir, c.pos || function () { return { x: c.x, y: (c.yPikir || 2.6), z: c.z }; }, (c.yakin || (A.bab === 1 ? NASKAH.bab1.yakin : STR.hud.yakin)).en, function () { pilih(c.k); });   // Bab 1: "Ask" (bertanya kepada warga); bab lain: "Choose this"
          } });
      });
      A.utama = { x: calon[0].x, y: 0, z: calon[0].z };
      var habis = false;
      /* sekali saja: gelembung lama atau ketukan yang antre tidak boleh menghapus sasaran keputusan berikutnya */
      function pilih(k) {
        if (habis) return;
        habis = true;
        A.antrean = null;
        K.tutupGelembung();
        calon.forEach(function (c) { A.hapusSasaran('pilih-' + c.k); });
        A.utama = null;
        selesai(k);
      }
    });
  };

  Konteks.prototype.simpanPetunjuk = function (id, isi, x, z) {
    if (Save.simpanPetunjuk(id, isi, A.bab)) { Aud.sfx('petunjuk'); A.tambahBulir(1, x, 2, z); A.tombolBuku.classList.add('ada'); UI.toast(STR.bukuPetunjuk.judul + ' +1'); }
  };
  /* tantangan dengan bulir: +2 tiap soal benar, +3 di akhir tantangan */
  Konteks.prototype.tantangan = function (daftar, judul, onUrut) {
    var K = this;
    A.kunci = true; Voice.stop();
    return Tanya.mainkan(daftar, { bab: A.bab, judul: judul, onUrut: onUrut,
      onBenar: function () { A.tambahBulir(2, A.hero.x, 2.2, A.hero.z); A.bulir.loncat(); A.bulir.ekspresi('sorak'); }
    }).then(function () { A.kunci = false; A.tambahBulir(3, A.hero.x, 2, A.hero.z); A.hero.main('sorak', 1000); Aud.sfx('cerah'); });
  };
  Konteks.prototype.storyLens = function (bab, papan) { A.misi(papan); A.langkah(3); A.kunci = true; return StoryLens.tampil(bab); };
  Konteks.prototype.selesai = function (bab, info) {
    A.tambahBulir(5, A.hero.x, 2, A.hero.z);
    Save.catatBab(bab, Object.assign({ selesai: true, lencana: bab, detik: A.detik(), petunjuk: Save.data.kuota[bab] || 0 }, info || {}));
    return Tween.wait(500).then(function () { Scenes.go('hasil', { bab: bab }); });
  };
  /* Nadia dan Bayu berjalan mengikuti hero */
  Konteks.prototype.pengikut = function (daftar) {
    this.tiap.push(function () {
      daftar.forEach(function (w, i) {
        if (!w || !w.ikutHero || w.rute || A.dialogAktif) return;
        var dx = A.hero.x - w.x, dz = A.hero.z - w.z, d = Math.sqrt(dx * dx + dz * dz);
        if (d > 2.6 + i * 0.8) w.pergi(A.hero.x - dx / d * (1.5 + i * 0.9) + (i ? 0.8 : -0.4), A.hero.z - dz / d * (1.5 + i * 0.9));
      });
    });
  };
  /* mulai bab: muat model zona, Arena, hero di titik awal */
  function mulai(akar, zonaNama, buatZona, bab, nama, musik, ambien) {
    return Aset3D.muatZona(zonaNama).then(function () {
      var zona = buatZona();
      A.mulai(akar, zona, { bab: bab, judul: U.fmt(STR.hud.bab, { n: bab, nama: nama }) });
      if (zona.awal) A.hero.taruh(zona.awal.x, zona.awal.z, zona.awal.arah || Math.PI);
      A.bulir.taruh(A.hero.x + 1, 2.4, A.hero.z);
      Kamera.lompatKe();
      Aud.musik(musik); Aud.ambien(ambien || 'kemarau');
      A.langkah(0);
      return new Konteks(zona);
    });
  }
  root.BabUmum = { Konteks: Konteks, mulai: mulai, pilihLevel: pilihLevel, baris: baris };
})(window);
