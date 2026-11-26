/* Layar judul (GDD §12) dan hook 10 detik (GDD §3): meja perpustakaan 3D dengan buku pop-up Gunung Cerita, butir emas berputar, burung kertas,
   dan Bulir. Play = permainan baru (buat hero, pilih level, atur kenyamanan); Continue = lanjut dari bab terakhir. Dari mockup Fase 0. */
(function (root) {
  var B = Bentuk, PAL = Warna.PAL, W = Warna.W, M = B.M, Kotak = B.Kotak, HEX = Warna.HEX;

  function layerGunung() {
    return Kertas.kanvas(768, 480, function (x) {
      Kertas.jalurIsi(x, function (x) { x.moveTo(8, 476); x.bezierCurveTo(150, 430, 250, 250, 400, 170); x.bezierCurveTo(470, 140, 520, 190, 600, 280); x.bezierCurveTo(660, 350, 720, 420, 760, 476); x.closePath(); }, '#8DAA5C', 12);
      x.fillStyle = 'rgba(176,137,79,0.85)'; x.beginPath(); x.moveTo(14, 470); x.bezierCurveTo(150, 430, 250, 260, 380, 182); x.lineTo(330, 470); x.fill();
      Kertas.jalurIsi(x, function (x) { x.moveTo(392, 176); x.lineTo(396, 96); x.lineTo(410, 96); x.lineTo(412, 176); x.closePath(); }, '#7A5230', 8);
      Kertas.gumpalKanvas(x, [[402, 74, 48], [356, 90, 34], [450, 88, 36], [380, 52, 30], [428, 50, 30]], function (i) { return ['#2F7D4F', '#3E9455', '#2A6E47', '#4FA35C', '#38894F'][i]; }, 7);
      x.fillStyle = '#1E2230'; x.beginPath(); x.ellipse(430, 34, 14, 10, 0, 0, 7); x.fill(); x.beginPath(); x.arc(442, 26, 7, 0, 7); x.fill();
      var g = x.createRadialGradient(402, 70, 2, 402, 70, 46); g.addColorStop(0, 'rgba(255,224,120,0.95)'); g.addColorStop(1, 'rgba(255,224,120,0)'); x.fillStyle = g; x.beginPath(); x.arc(402, 70, 46, 0, 7); x.fill();
    }, 51);
  }
  function layerLereng() {
    return Kertas.kanvas(768, 288, function (x) {
      Kertas.jalurIsi(x, function (x) { x.moveTo(6, 284); x.bezierCurveTo(120, 160, 260, 120, 400, 110); x.bezierCurveTo(540, 100, 660, 150, 762, 220); x.lineTo(762, 284); x.closePath(); }, '#C49158', 12);
      var i; x.strokeStyle = 'rgba(80,48,24,0.5)'; x.lineWidth = 3;
      for (i = 0; i < 9; i++) { x.beginPath(); x.moveTo(40 + i * 34, 270); x.lineTo(60 + i * 30, 200 - i * 6); x.stroke(); }
      x.fillStyle = '#9CC65A'; x.beginPath(); x.moveTo(420, 284); x.bezierCurveTo(520, 140, 640, 150, 762, 222); x.lineTo(762, 284); x.fill();
      x.strokeStyle = '#E8B23A'; x.lineWidth = 5; for (i = 0; i < 10; i++) { x.beginPath(); x.moveTo(470 + i * 30, 284); x.lineTo(480 + i * 30, 200 - Math.abs(5 - i) * 4); x.stroke(); }
      x.strokeStyle = HEX.nila; x.lineWidth = 16; x.beginPath(); x.moveTo(170, 286); x.bezierCurveTo(260, 230, 230, 170, 330, 150); x.bezierCurveTo(380, 140, 390, 120, 400, 112); x.stroke();
      x.strokeStyle = '#F4E6C4'; x.lineWidth = 9; x.stroke();
    }, 52);
  }
  function layerDesa() {
    return Kertas.kanvas(768, 192, function (x) {
      function rumah(cx, w, atap) {
        Kertas.jalurIsi(x, function (x) { x.rect(cx - w / 2, 110, w, 76); }, '#B98552', 8);
        Kertas.jalurIsi(x, function (x) { x.moveTo(cx - w / 2 - 14, 112); x.lineTo(cx, 52); x.lineTo(cx + w / 2 + 14, 112); x.closePath(); }, atap, 8);
        x.fillStyle = '#5A3A22'; x.fillRect(cx - 10, 140, 20, 46);
      }
      rumah(110, 120, '#A8432F'); rumah(250, 130, '#B8352A'); rumah(390, 120, '#9C3A2C');
      Kertas.jalurIsi(x, function (x) { x.rect(520, 112, 90, 62); }, '#E0C894', 8);
      Kertas.jalurIsi(x, function (x) { x.moveTo(500, 116); x.lineTo(565, 40); x.lineTo(630, 116); x.closePath(); }, '#E8A92A', 8);
      x.lineWidth = 14; x.strokeStyle = HEX.nila; x.beginPath(); x.moveTo(700, 190); x.quadraticCurveTo(684, 120, 698, 60); x.stroke(); x.lineWidth = 8; x.strokeStyle = '#A9784A'; x.stroke();
      Kertas.gumpalKanvas(x, [[698, 58, 22], [676, 66, 16], [720, 66, 16]], '#3E9455', 6);
    }, 53);
  }
  function layerPopup(g, tex, lebar, tinggi, x, z) {
    var geo = new THREE.PlaneGeometry(lebar, tinggi); geo.translate(0, tinggi / 2, 0);
    var m = new THREE.Mesh(geo, Bahan.peta(tex, 'nyata')); m.position.set(x, 2.52, z); g.add(m);
    var tab = new THREE.Mesh(new THREE.PlaneGeometry(lebar * 0.7, 0.32), Bahan.tempel(new THREE.MeshLambertMaterial({ color: 0xEADFC6, side: THREE.DoubleSide }), 'nyata'));
    tab.position.set(x, 2.6, z + 0.14); tab.rotation.set(-1.0, 0, 0); g.add(tab);
    return m;
  }

  function adegan() {
    var scene = new THREE.Scene(), i, r = B.acak(77);
    scene.background = new THREE.Color(0xE4C796);
    Dunia.pasangCahaya(scene, 1.35, 2.4);
    var ttk = new THREE.PointLight(0xFFD58A, 30, 14, 2); ttk.position.set(5.8, 6.5, 2.0); scene.add(ttk);
    var R = new B.Rakit(3), kayu = [0x9A6A3E, 0xA87545, 0x8F6038];
    for (i = -14; i <= 14; i++) R.tambah(Kotak(1.0, 0.1, 30), W(kayu[(i + 30) % 3]), M(i * 1.02, -0.05, 0), 0.02);
    R.tambah(Kotak(40, 16, 0.3), W(0xE7CFA2), M(0, 8, -6.2), 0.01);
    R.tambah(Kotak(40, 2.2, 0.36), W(0xB98552), M(0, 1.1, -6.0), 0.02);
    var warnaBuku = [PAL.nila, PAL.batik, PAL.sawah, PAL.emas, 0x6B8BA4, 0x8E5B3A, 0xC98F52, 0x4F6B3E];
    [-8.6, -4.6].forEach(function (rx) {
      R.tambah(Kotak(3.8, 8.6, 1.1), W(0x6B4423), M(rx, 4.3, -5.5));
      for (var lv = 0; lv < 4; lv++) {
        var y0 = 0.9 + lv * 2.0, cx = rx - 1.65;
        R.tambah(Kotak(3.6, 0.14, 1.12), W(0x4A2D15), M(rx, y0 - 0.07, -5.3));
        while (cx < rx + 1.6) { var bw = 0.16 + r() * 0.14, bh = 1.0 + r() * 0.55; R.tambah(Kotak(bw, bh, 0.8), W(warnaBuku[Math.floor(r() * warnaBuku.length)]), M(cx + bw / 2, y0 + bh / 2, -5.2, 0, 0, (r() < 0.08 ? 0.25 : 0)), 0.04); cx += bw + 0.03; }
      }
    });
    R.tambah(Kotak(4.6, 0.3, 0.3), W(0x7A4B25), M(6.6, 10.1, -5.95)); R.tambah(Kotak(4.6, 0.3, 0.3), W(0x7A4B25), M(6.6, 5.2, -5.95));
    R.tambah(Kotak(0.3, 5.2, 0.3), W(0x7A4B25), M(4.45, 7.65, -5.95)); R.tambah(Kotak(0.3, 5.2, 0.3), W(0x7A4B25), M(8.75, 7.65, -5.95)); R.tambah(Kotak(0.18, 5.0, 0.2), W(0x7A4B25), M(6.6, 7.65, -5.92));
    R.tambah(Kotak(7.8, 0.32, 4.4), W(0x8C5A33), M(3.4, 2.0, 0.5), 0.03);
    [[-3.6, -1.9], [3.6, -1.9], [-3.6, 1.9], [3.6, 1.9]].forEach(function (p) { R.tambah(Kotak(0.3, 2.0, 0.3), W(0x6B4423), M(3.4 + p[0], 0.95, 0.5 + p[1])); });
    R.tambah(Kotak(2.6, 0.12, 3.4), W(PAL.batik), M(2.08, 2.22, 0.5, 0, 0, 0.05)); R.tambah(Kotak(2.6, 0.12, 3.4), W(PAL.batik), M(4.72, 2.22, 0.5, 0, 0, -0.05));
    R.tambah(Kotak(2.45, 0.24, 3.2), W(0xFBF3E1), M(2.12, 2.38, 0.5, 0, 0, 0.09), 0.02); R.tambah(Kotak(2.45, 0.24, 3.2), W(0xF4E8CF), M(4.68, 2.38, 0.5, 0, 0, -0.09), 0.02);
    R.tambah(Kotak(0.3, 0.2, 3.42), W(0x7A2620), M(3.4, 2.2, 0.5));
    scene.add(R.jadi(Bahan.nyata({ flatShading: true })));
    var kaca = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 4.6), new THREE.MeshBasicMaterial({ color: 0xFFF3D2 })); kaca.position.set(6.6, 7.65, -6.0); scene.add(kaca);
    [[5.4, 0.55], [6.8, 0.5], [8.0, 0.45]].forEach(function (p) { var s = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 11), new THREE.MeshBasicMaterial({ map: Kertas.tex('sinar'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: p[1] })); s.position.set(p[0] - 1.0, 4.4, -2.6); s.rotation.set(-0.5, 0, 0.32); scene.add(s); });
    /* pop-up Gunung Cerita di atas buku, berdiri dari halaman */
    var popup = new THREE.Group(); scene.add(popup);
    layerPopup(popup, layerGunung(), 4.4, 2.75, 3.4, -0.55); layerPopup(popup, layerLereng(), 4.6, 1.72, 3.4, 0.35); layerPopup(popup, layerDesa(), 4.7, 1.17, 3.4, 1.2);
    /* butir emas berputar dan burung kertas */
    var butir = [], matButir = new THREE.MeshBasicMaterial({ color: 0xF6C24A });
    for (i = 0; i < 18; i++) {
      var b = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), matButir); b.scale.set(0.7, 1.2, 0.7);
      b.userData = { a: i * 0.72, r: 0.6 + i * 0.09, y: 4.2 + i * 0.11 }; scene.add(b);
      var c = Kertas.cahaya(0.32, 0xFFD27A); b.add(c); butir.push(b);
    }
    var bk = [Benda.burungKertas(0.9), Benda.burungKertas(0.7)];
    bk[0].position.set(5.6, 5.6, 0.4); bk[1].position.set(1.4, 5.0, 0.0); bk.forEach(function (x) { scene.add(x); });
    var bulir = new Bulir(1.2); bulir.taruh(5.15, 4.1, 1.4); bulir.mode = 'diam'; scene.add(bulir.grup);
    return { scene: scene, popup: popup, butir: butir, burung: bk, bulir: bulir };
  }

  var Judul = {
    enter: function (akar) {
      var S = STR.judul, d = Save.data, adaProfil = !!d.profil;
      Aud.musik('judul'); Aud.ambien(null);
      Judul.t = 0; Judul.hook = false;
      if (Dunia.ok) {
        Judul.a = adegan();
        Dunia.pakai(Judul.a.scene);
        Warna.penuh(); Warna.U.uLensa.value = 0;
        var c = Kamera.cam; c.fov = 30; c.updateProjectionMatrix();
        Judul.kamPos = new THREE.Vector3(3.2, 6.9, 12.4); Judul.kamLihat = new THREE.Vector3(0.6, 3.25, 0.2);
        c.position.copy(Judul.kamPos); c.lookAt(Judul.kamLihat);
        /* pop-up berdiri dari halaman (sebagian hook) */
        Judul.a.popup.scale.y = 0.02;
        Tween.run(UI.kurangi ? 1 : 900, function (e) { Judul.a.popup.scale.y = Math.max(0.02, e); }, Ease.easeOutBack).then(function () { Aud.sfx('popup'); });
      } else {
        akar.appendChild(U.h('div', 'pesan-webgl kena', '<h1>' + STR.webglTidak.judul + '</h1><ol>' + STR.webglTidak.langkah.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol><small>' + STR.webglTidak.catatan + '</small>'));
        return;
      }
      akar.appendChild(U.h('div', 'lapis logo', '<span class="kecil">' + S.kecil + '</span><span class="besar">' + S.besar1 + '</span><span class="besar">' + S.besar2 + '</span>'));
      akar.appendChild(U.h('div', 'lapis sub-judul', S.sub));
      var main = Input.button(STR.main, 'emas main', function () {
        if (!Save.data.profil) { Judul.mulaiHook(akar); return; }
        /* permainan baru menghapus progres di perangkat ini: minta konfirmasi */
        var o = UI.overlay(STR.main, 'yakin');
        o.body.innerHTML = '<p lang="en">' + UI.dwi(STR.baruYakin) + '</p>';
        var bar = U.h('div', 'baris-tombol');
        bar.appendChild(Input.button(STR.level.kembali, 'kertas', function () { o.close(); }, { id: 'baru-tidak' }));
        bar.appendChild(Input.button(STR.level.ya, 'emas', function () { o.close(); Judul.mulaiHook(akar); }, { id: 'baru-ya' }));
        o.body.appendChild(bar);
      }, { id: 'main' });
      akar.appendChild(main);
      if (adaProfil) akar.appendChild(Input.button(STR.lanjutkan, 'sawah lanjutkan', function () { Judul.lanjutkan(); }, { id: 'lanjutkan' }));
      /* Informasi, Referensi, Pengembang (seperti Lompat Waktu); Pojok Guru dibuka dari tab Untuk Guru di Informasi */
      var menu = U.h('div', 'lapis menu-bawah');
      [['info', S.info], ['ref', S.ref], ['dev', S.dev]].forEach(function (m) {
        menu.appendChild(Input.button(m[1], 'kertas', function () { About[m[0]](); }, { id: 'info-' + m[0] }));
      });
      akar.appendChild(menu);
      akar.appendChild(U.h('div', 'lapis motto', S.motto));
      UI.iconBar(akar);
      setTimeout(function () { main.focus({ preventScroll: true }); }, 60);
    },
    /* hook: kamera mendekat ke buku, Bulir melompat keluar dan berbicara, lalu ke layar buat hero */
    mulaiHook: function (akar) {
      if (Judul.hook) return;
      Judul.hook = true;
      akar.querySelectorAll('.btn, .logo, .sub-judul, .menu-bawah, .motto, .iconbar').forEach(function (e) { e.style.animation = 'none'; e.style.transition = 'opacity 300ms'; e.style.opacity = '0'; e.style.pointerEvents = 'none'; });
      var c = Kamera.cam, p0 = c.position.clone(), l0 = Judul.kamLihat.clone(), p1 = new THREE.Vector3(4.6, 5.4, 7.2), l1 = new THREE.Vector3(3.8, 3.6, 0.6);
      Aud.sfx('halaman');
      Tween.run(UI.kurangi ? 1 : 1100, function (e) { c.position.lerpVectors(p0, p1, e); Judul.kamLihat.lerpVectors(l0, l1, e); c.lookAt(Judul.kamLihat); }, Ease.easeInOutCubic).then(function () {
        var bl = Judul.a.bulir; bl.loncat(); bl.ekspresi('sorak'); Aud.sfx('bulir_sorak');
        var balon = U.h('div', 'lapis hook-balon', UI.dwi(NASKAH.hook.bulir));
        akar.appendChild(balon);
        var lanjut = Input.button(STR.hud.lanjut, 'emas', function () { Voice.stop(); Judul.keBuat(); }, { id: 'hook-lanjut' });
        lanjut.style.left = '1000px'; lanjut.style.top = '600px'; lanjut.style.padding = '0 30px';
        akar.appendChild(lanjut);
        Voice.say(NASKAH.hook.bulir.en, { tokoh: 'bulir', eks: 'sorak' });
        setTimeout(function () { lanjut.focus({ preventScroll: true }); }, 40);
      });
    },
    keBuat: function () {
      if (Save.data.profil) Save.baru();
      Scenes.go('buat');
    },
    lanjutkan: function () {
      var d = Save.data;
      if (!d.profil) { Scenes.go('buat'); return; }
      var urut = ['prolog', 'bab1', 'bab2', 'bab3', 'bab4', 'epilog'];
      for (var i = 0; i < urut.length; i++) if (!Save.selesaiBab(i)) { Scenes.go(urut[i], i === 3 && d.bab[3] && d.bab[3].menungguCp ? { cp: true } : undefined); return; }
      Scenes.go('hasil', { bab: 5 });
    },
    update: function (dt) {
      if (!Dunia.ok || !Judul.a) return;
      Judul.t += dt * (UI.kurangi ? 0.25 : 1);
      var a = Judul.a, t = Judul.t;
      a.butir.forEach(function (b, i) { var u = b.userData, ang = u.a + t * 0.6; b.position.set(3.4 + Math.cos(ang) * u.r * 1.3, u.y + Math.sin(t * 1.3 + i) * 0.08, 0.6 + Math.sin(ang) * u.r * 0.5); b.rotation.z = ang; });
      a.burung[0].position.set(5.6 + Math.sin(t * 0.5) * 0.4, 5.6 + Math.sin(t * 1.1) * 0.15, 0.4); a.burung[0].rotation.set(0.3, -0.8 + Math.sin(t * 0.5) * 0.3, 0.2 + Math.sin(t * 6) * 0.2);
      a.burung[1].position.set(1.4 + Math.cos(t * 0.45) * 0.5, 5.0 + Math.sin(t * 0.9) * 0.2, 0.0); a.burung[1].rotation.set(0.2, 0.9 + Math.cos(t * 0.45) * 0.3, -0.2 + Math.sin(t * 7) * 0.2);
      a.bulir.update(dt);
      if (!Judul.hook && !UI.kurangi) { var c = Kamera.cam; c.position.set(Judul.kamPos.x + Math.sin(t * 0.2) * 0.25, Judul.kamPos.y + Math.sin(t * 0.3) * 0.08, Judul.kamPos.z); c.lookAt(Judul.kamLihat); }
      Dunia.render(dt);
    },
    exit: function () { Voice.stop(); if (Judul.a) { Dunia.buangAdegan(Judul.a.scene); Judul.a = null; Dunia.scene = null; } }
  };
  Scenes.add('judul', Judul);
})(window);
