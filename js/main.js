/* Main: muat simpanan, siapkan dunia, muat model umum, lalu ke layar judul. ?test=1 hanya untuk bot QA (tidak terlihat murid). */
(function () {
  Save.load();
  document.getElementById('rotate-text').textContent = STR.rotate;
  bootStage();
  document.body.classList.toggle('hp', U.HP);
  Muat.buka();
  Dunia.init();
  UI.applySettings();
  if (U.TEST) {
    window.__test = {
      scene: function () { return Scenes.name; },
      save: function () { return Save.data; },
      sasaran: function () { return Arena.mati ? [] : Object.keys(Arena.sasaran); },
      sibuk: function () { return Arena.sibuk || Arena.kunci; },
      lensa: function () { return Lensa.aktif; },
      info: function () { return { segitiga: Dunia.ok ? Dunia.r.info.render.triangles : 0, gambar: Dunia.ok ? Dunia.r.info.render.calls : 0, webgl: Dunia.ok ? (Dunia.r.capabilities.isWebGL2 ? 2 : 1) : 0, tingkat: Dunia.tingkat }; },
      teksHalaman: function () { var t = document.querySelector('.teks-cerita'); return t ? t.textContent : null; },
      profil: function (hero, nama, level) { Save.data.profil = { hero: hero || 'putri', nama: nama || 'Tester', level: level || 1, mulai: '2026-11-26' }; Save.save(); },
      diam: function (dt) { Arena.diamT = dt; }
    };
    if (/[?&]fresh=1/.test(location.search)) Save.reset();
    var lvUji = /[?&]level=([123])/.exec(location.search);
    if (lvUji) window.__test.profil(/[?&]putra=1/.test(location.search) ? 'putra' : 'putri', 'Tester', +lvUji[1]);
    if (/[?&]fast=1/.test(location.search)) Tween.speed = 0.3;
  }
  if (U.HP && !U.TEST && FS.supported()) document.addEventListener('pointerup', function sekali() { document.removeEventListener('pointerup', sekali); if (!FS.isFull()) FS.toggle(); });
  var fontsReady = document.fonts && document.fonts.load ? Promise.all([
    document.fonts.load('800 40px "Plus Jakarta Sans"'), document.fonts.load('700 26px Andika'), document.fonts.load('400 26px Andika')
  ]).catch(function () { }) : Promise.resolve();
  var timeout = new Promise(function (r) { setTimeout(r, 2500); });
  var scene = U.TEST && /[?&]scene=(\w+)/.exec(location.search);
  var model = (ASET.model && ASET.model.umum) || [], dimuat = 0, hurufSiap = false;
  function lapor() { Muat.atur((hurufSiap ? 0.15 : 0) + 0.75 * dimuat / Math.max(1, model.length)); }
  Promise.all([
    Promise.race([fontsReady, timeout]).then(function () { hurufSiap = true; lapor(); }),
    Aset3D.muatZona('umum', function () { dimuat++; lapor(); })
  ]).then(function () {
    Muat.atur(1);
    Aud.pramuat && Aud.pramuat('judul');
    return Muat.tunggu();
  }).then(function () {
    return Scenes.go(scene ? scene[1] : 'judul');
  }).then(function () { Muat.tutup(); }).catch(function (e) { console.error(e); Muat.tutup(); });   // layar muat tidak boleh menggantung
})();
