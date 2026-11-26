/* Tell the Village (NASKAH E-02): murid menceritakan ulang. Tidak dinilai otomatis; teksnya disimpan untuk Catatan Guru.
   Explorer: urutkan 3 gambar, lalu bingkai kalimat (pilih frasa), bisa dibacakan, atau bercerita lisan kepada teman.
   Tracker: pemula kalimat + bank kata, minimal 3 kalimat masing-masing minimal 4 kata (hanya kelengkapan yang dicek).
   Guardian: kalimat bebas 3-5, minimal 3 kata waktu (penghitung tampil), opsi sudut pandang Raja Gagak (+2 bulir).
   Cerita.mainkan() -> Promise { kalimat: [..], raja: bool, lisan: bool } */
(function (root) {
  function hitungKata(t) { return t.trim() ? t.trim().split(/\s+/).length : 0; }
  function bersih(t) { return t.replace(/[<>&"]/g, '').replace(/\s+/g, ' ').trim(); }
  var Cerita = {
    mainkan: function () {
      var lv = Save.level(), C = SOAL.cerita;
      if (lv === 1) return Tanya.satu(C.urut1, { bab: 5, judul: STR.cerita.judul }, 51).then(function () { return Cerita.bingkai(); }).then(simpan);
      return Cerita.tulis(lv).then(simpan);
      function simpan(h) { Save.data.cerita = { level: lv, kalimat: h.kalimat, raja: !!h.raja, lisan: !!h.lisan }; Save.save(); return h; }
    },
    /* Explorer: tiga bingkai kalimat */
    bingkai: function () {
      var C = SOAL.cerita;
      return new Promise(function (selesai) {
        var o = UI.overlay(STR.cerita.judul, 'cerita-panel'), b = o.body, hasil = [], sisa = C.bingkai.length;
        b.appendChild(U.h('div', 'tanya-teks', UI.dwi(STR.cerita.bingkaiArah)));
        C.bingkai.forEach(function (f, i) {
          var row = U.h('div', 'bingkai-baris');
          row.innerHTML = '<span lang="en">' + f.awal + ' <span class="kosong">_____</span>' + f.akhir + '</span>';
          var pil = U.h('div', 'bingkai-pilih');
          U.shuffle(U.rng(60 + i), f.pilihan).forEach(function (p, j) {
            var t = Input.button(p.t, 'kertas', function () {
              if (row.classList.contains('selesai')) return;
              if (!p.benar) { Aud.sfx('bad'); t.classList.remove('salah'); void t.offsetWidth; t.classList.add('salah'); return; }
              Aud.sfx('good'); row.classList.add('selesai'); pil.remove();
              row.querySelector('.kosong').textContent = p.t; row.querySelector('.kosong').classList.add('terisi');
              hasil[i] = f.awal + ' ' + p.t + f.akhir;
              if (--sisa === 0) akhir();
            }, { id: 'bingkai-' + i + '-' + j });
            pil.appendChild(t);
          });
          row.appendChild(pil); b.appendChild(row);
        });
        function akhir() {
          var bawah = U.h('div', 'tanya-bawah');
          bawah.appendChild(Input.button(UI.icon('dengar', 34) + 'Listen', 'kertas', function () { Voice.stop(); hasil.forEach(function (k) { Voice.say(k, { tokoh: Save.hero() }); }); }, { id: 'cerita-dengar' }));
          var lisan = false;
          bawah.appendChild(Input.button(UI.icon('centang', 34) + STR.cerita.lisan, 'sawah', function () { lisan = true; Aud.sfx('cerah'); UI.toast(STR.cerita.lisanToast); }, { id: 'cerita-lisan' }));
          bawah.appendChild(Input.button(STR.tanya.lanjut, 'emas', function () { Voice.stop(); o.close(); selesai({ kalimat: hasil, lisan: lisan }); }, { id: 'cerita-selesai' }));
          b.appendChild(bawah);
          hasil.forEach(function (k) { Voice.say(k, { tokoh: Save.hero() }); });
        }
      });
    },
    /* Tracker dan Guardian: menulis */
    tulis: function (lv) {
      var C = SOAL.cerita;
      return new Promise(function (selesai) {
        var o = UI.overlay(STR.cerita.judul, 'cerita-panel'), b = o.body, inputs = [], aktif = null, rajaOn = false;
        var arah = lv === 2 ? STR.cerita.arah2 : STR.cerita.arah3;
        b.appendChild(U.h('div', 'tanya-teks', UI.dwi(arah)));
        var daftar = U.h('div', 'tulis-daftar');
        var jumlah = lv === 2 ? 4 : 5;
        for (var i = 0; i < jumlah; i++) {
          var row = U.h('div', 'tulis-baris'), inp = U.h('input', 'input-nama tulis-input');
          inp.type = 'text'; inp.maxLength = 140; inp.autocomplete = 'off'; inp.setAttribute('spellcheck', 'false'); inp.setAttribute('lang', 'en');
          inp.value = lv === 2 ? C.pemula[i] + ' ' : '';
          if (lv === 3 && C.panduan3) inp.placeholder = C.panduan3[i];
          inp.setAttribute('aria-label', 'Sentence ' + (i + 1));
          inp.addEventListener('keydown', function (e) { e.stopPropagation(); });
          inp.addEventListener('focus', function () { aktif = this; });
          inp.addEventListener('input', periksa);
          row.appendChild(U.h('span', 'tulis-no', String(i + 1))); row.appendChild(inp); daftar.appendChild(row); inputs.push(inp);
        }
        b.appendChild(daftar);
        /* bank kata atau kartu kata waktu: mengetuk menyisipkan ke kotak yang sedang aktif */
        var bank = U.h('div', 'kata-bank');
        function isiBank(wadah, daftar, awalan) {
          daftar.forEach(function (w, j) {
            wadah.appendChild(Input.button(w, 'kertas', function () {
              var t = aktif || inputs.filter(function (x) { return hitungKata(x.value) < 4; })[0] || inputs[0];
              t.value = (t.value.replace(/\s+$/, '') + ' ' + w + ' ').replace(/^\s+/, ''); t.focus(); periksa();
            }, { id: awalan + j }));
          });
        }
        if (lv === 3 && C.bank3) {
          /* Guardian: dua bank kata (kata waktu, kata cerita) dalam dua tab kecil, agar panel tidak perlu digulir */
          var tabBank = U.h('div', 'bank-tab'), bankW = U.h('div', 'kata-bank'), bankC = U.h('div', 'kata-bank');
          isiBank(bankW, C.waktu, 'kata-'); isiBank(bankC, C.bank3, 'kata-cerita-');
          bankC.style.display = 'none';
          var tW, tC;
          function pilihBank(w) { bankW.style.display = w ? '' : 'none'; bankC.style.display = w ? 'none' : ''; tW.classList.toggle('on', w); tC.classList.toggle('on', !w); Aud.sfx('pilih'); }
          tW = Input.button(STR.cerita.labelWaktu, 'kertas on', function () { pilihBank(true); }, { id: 'bank-waktu' });
          tC = Input.button(STR.cerita.labelCerita, 'kertas', function () { pilihBank(false); }, { id: 'bank-cerita' });
          tabBank.appendChild(tW); tabBank.appendChild(tC);
          bank.className = 'bank-wadah'; bank.appendChild(tabBank); bank.appendChild(bankW); bank.appendChild(bankC);
        } else isiBank(bank, lv === 2 ? C.bank : C.waktu, 'kata-');
        b.appendChild(bank);
        var bawah = U.h('div', 'tanya-bawah'), status = U.h('div', 'tanya-umpan');
        if (lv === 3) {
          var rajaInp = U.h('input', 'input-nama tulis-input'); rajaInp.style.display = 'none'; rajaInp.maxLength = 160; rajaInp.value = C.raja + ' '; rajaInp.setAttribute('lang', 'en'); rajaInp.setAttribute('aria-label', 'King Crow ending');
          rajaInp.addEventListener('keydown', function (e) { e.stopPropagation(); });
          b.insertBefore(rajaInp, bank);
          bawah.appendChild(Input.button(UI.icon('bintang', 30) + STR.cerita.raja, 'kertas', function () { rajaOn = !rajaOn; rajaInp.style.display = rajaOn ? '' : 'none'; if (rajaOn) rajaInp.focus(); }, { id: 'cerita-raja' }));
        }
        bawah.appendChild(status);
        var bSelesai = Input.button(STR.tanya.lanjut, 'emas', function () {
          var kal = inputs.map(function (x) { return bersih(x.value); }).filter(function (x) { return hitungKata(x) >= 4; });
          var raja = rajaOn && lv === 3 && hitungKata(rajaInp.value) >= 10;
          if (raja) kal.push(bersih(rajaInp.value));
          o.close(); selesai({ kalimat: kal, raja: raja });
        }, { id: 'cerita-selesai' });
        bawah.appendChild(bSelesai); b.appendChild(bawah);
        function periksa() {
          var lengkap = inputs.filter(function (x) { return hitungKata(x.value) >= 4; }).length, waktu = 0;
          if (lv === 3) {
            var semua = inputs.map(function (x) { return x.value.toLowerCase(); }).join(' ');
            waktu = C.waktu.filter(function (w) { return semua.indexOf(w.toLowerCase()) >= 0; }).length;
          }
          var cukup = lengkap >= 3 && (lv === 2 || waktu >= 3);
          bSelesai.disabled = !cukup;
          status.innerHTML = UI.dwi(lv === 2 ? { en: U.fmt(STR.cerita.status2.en, { k: lengkap }), id: U.fmt(STR.cerita.status2.id, { k: lengkap }) } : { en: U.fmt(STR.cerita.status3.en, { k: lengkap, w: waktu }), id: U.fmt(STR.cerita.status3.id, { k: lengkap, w: waktu }) });
        }
        periksa();
        Voice.say(arah.en, { tokoh: 'bulir' });
        setTimeout(function () { inputs[0].focus(); var v = inputs[0].value; inputs[0].setSelectionRange(v.length, v.length); }, 60);
      });
    }
  };
  root.Cerita = Cerita;
})(window);
