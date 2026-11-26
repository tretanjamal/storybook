/* Checkpoint Guru setelah Bab 3 (NASKAH bagian C, GDD §7): layar "Teacher Time" dengan analogi menanam - kemarau - panen, kolom kode guru
   (bawaan PANEN, diatur di config/guru.js), dan Gleaning sambil menunggu (8 kosakata bergambar Appendix 2, +1 bulir per kata, maks. 8).
   Checkpoint bisa dimatikan guru (config/guru.js atau Pojok Guru nanti). */
(function (root) {
  var Checkpoint = {
    tampil: function () {
      var C = NASKAH.checkpoint, G = GuruData.atur();
      if (!G.checkpointAktif || Save.data.checkpointLewat) return Promise.resolve();
      return new Promise(function (selesai) {
        var o = UI.overlay(STR.lain.checkpoint, 'checkpoint');
        var b = o.body;
        b.innerHTML = '<div class="cp-judul" lang="en">' + UI.dwi(C.judul) + '</div><div class="cp-analogi">' + C.analogi.map(function (a, i) {
          return '<div class="cp-tahap">' + UI.icon(['daun', 'matahari', 'bulir'][i], 64) + '<span lang="en">' + UI.dwi(a) + '</span></div>';
        }).join('<span class="cp-panah">' + UI.icon('panah', 40) + '</span>') + '</div>' +
          '<label class="cp-label" for="kode-guru" lang="en">' + UI.dwi(C.kode) + '</label>';
        var baris = U.h('div', 'cp-baris'), inp = U.h('input', 'input-nama cp-kode'), pesan = U.h('div', 'nama-salah');
        inp.id = 'kode-guru'; inp.type = 'text'; inp.maxLength = 12; inp.autocomplete = 'off'; inp.setAttribute('spellcheck', 'false');
        inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') cek(); });
        baris.appendChild(inp);
        baris.appendChild(Input.button(STR.tanya.periksa, 'emas', cek, { id: 'kode-cek' }));
        baris.appendChild(Input.button(UI.icon('bulir', 34) + STR.lain.gleaning, 'sawah', gleaning, { id: 'gleaning' }));
        b.appendChild(baris); b.appendChild(pesan);
        function cek() {
          if (inp.value.trim().toUpperCase() === String(G.kodeCheckpoint || 'PANEN').toUpperCase()) {
            Aud.sfx('cerah'); Save.data.checkpointLewat = true; Save.save(); o.close(); selesai();
          } else { Aud.sfx('bad'); pesan.innerHTML = UI.dwi(C.salah); inp.classList.remove('salah'); void inp.offsetWidth; inp.classList.add('salah'); }
        }
        function gleaning() {
          var kata = C.kata, sudah = Save.data.gleaning || 0;
          if (sudah >= 8) { UI.toast(STR.cpSudah || 'Gleaning done! 8/8'); return; }
          Voice.say(C.gleaning.en, { tokoh: 'bulir' });
          var ronde = [kata.slice(0, 4), kata.slice(4, 8)];
          ronde.reduce(function (p, daftar, n) {
            return p.then(function () {
              return Tanya.satu(Object.assign({}, SOAL.gleaning, { id: 'GL' + n, pasangan: daftar.map(function (k) { return { tokoh: '', gambar: 'kosa_' + k, des: k, desId: (GLOSARIUM.filter(function (g) { return g.k === k; })[0] || {}).id || '' }; }) }), { bab: 3, judul: STR.lain.gleaning, tanpaPetunjuk: true }, 30 + n);
            });
          }, Promise.resolve()).then(function () {
            var tambah = 8 - sudah; Save.data.gleaning = 8; Save.data.bulir += tambah; Save.save();
            Aud.sfx('bulir'); UI.toast(U.fmt(STR.toast.bulirTambah, { n: tambah }));
            if (Arena.elBulir) Arena.elBulir.querySelector('span').textContent = Save.data.bulir;
          });
        }
        Voice.say(C.judul.en, { tokoh: 'bulir' });
        setTimeout(function () { inp.focus({ preventScroll: true }); }, 60);
      });
    }
  };
  root.Checkpoint = Checkpoint;
})(window);
