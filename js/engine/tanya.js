/* Kartu soal dengan petunjuk bertingkat (GDD §10, CLAUDE.md §5):
   salah ke-1: dorongan ringan (umpan khusus pengecoh bila ada); ke-2: kalimat bukti di halaman disorot; ke-3: Bulir memperagakan, lalu soal serupa di akhir.
   Tombol Petunjuk memakai kuota per bab (Explorer tak terbatas, Tracker 3, Guardian 1): 1 = bukti, 2 = buang pengecoh, 3 (Explorer) = tunjukkan jawaban.
   Soal yang salah muncul lagi di akhir dengan urutan pilihan berbeda. Tidak ada timer.
   Tanya.mainkan(soal[], o) -> Promise. o: { bab, judul, onBenar(soal, langsung), onSalah(soal) } */
(function (root) {
  var HURUF = ['A', 'B', 'C', 'D'];
  function acak(arr, benih) { return U.shuffle(U.rng(benih), arr); }
  function teksHal(bukti) { return bukti && HALAMAN[bukti.hal] ? HALAMAN[bukti.hal][Save.level()] || '' : ''; }
  /* gambar pilihan: 'wajah_*' dan 'ikon:nama' = ikon kode, 'ilu:kunci' atau 'ilu_*' / 'kosa_*' = gambar 2D, selain itu potret tokoh */
  function gambarPilihan(p, ukuran) {
    var g = p.gambar, u = ukuran || 150;
    if (!g) return '';
    if (g.indexOf('wajah_') === 0) return UI.icon(g, u);
    if (g.indexOf('ikon:') === 0) return UI.icon(g.slice(5), u);
    var k = g.indexOf('ilu:') === 0 ? g.slice(4) : g;
    if (/^(ilu_|kosa_)/.test(k)) return ASET.img && ASET.img[k] ? '<img alt="" draggable="false" src="assets/img/' + ASET.img[k] + '">' : '';
    if (p.gambar === 'nenek') return '<img alt="" draggable="false" src="' + (ASET.img && ASET.img.ilu_p02a ? 'assets/img/' + ASET.img.ilu_p02a : UI.potret('narasi')) + '" style="object-position:62% 30%">';
    if (p.gambar) return '<img alt="" draggable="false" src="' + UI.potret(p.gambar, 'senang') + '">';
    return '';
  }

  var Tanya = {
    mainkan: function (daftar, o) {
      o = o || {};
      var antre = daftar.slice(), ulang = [], benih = 7;
      return new Promise(function (selesai) {
        function berikut() {
          if (!antre.length && ulang.length) { antre = ulang.map(function (s) { return Object.assign({}, s, { ulangan: true }); }); ulang = []; }
          if (!antre.length) { selesai(); return; }
          var s = antre.shift();
          Tanya.satu(s, o, benih++).then(function (hasil) { if (hasil.ulang && !s.ulangan) ulang.push(s); berikut(); });
        }
        berikut();
      });
    },
    /* kata di pilihan jawaban (pilihan, kartu, frasa, deskripsi) yang ada di GLOSARIUM atau KAMUS, urut kemunculan, paling banyak 12.
       Explorer melihat semua; Tracker dan Guardian tidak melihat kata dasar (KAMUS.mudah, glosarium khusus Explorer). */
    kamus: function (s, lv) {
      var teks = [];
      (s.pilihan || []).forEach(function (p) { teks.push(p.t); });
      (s.kartu || []).concat(s.palsu || [], s.frasa || []).forEach(function (c) { teks.push(c.t); });
      (s.pasangan || []).forEach(function (p) { teks.push(p.des); });
      var entri = [];
      GLOSARIUM.forEach(function (g) { if (lv === 1 || !(g.lv.length === 1 && g.lv[0] === 1)) entri.push(g); });
      (root.KAMUS || []).forEach(function (g) { if (lv === 1 || !g.mudah) entri.push(g); });
      var bentuk = [];
      entri.forEach(function (g) { [g.k].concat(g.bentuk || []).forEach(function (b) { bentuk.push({ kata: b.split(' '), g: g }); }); });
      bentuk.sort(function (a, b) { return b.kata.length - a.kata.length; });
      var hasil = [], ada = {};
      teks.forEach(function (t) {
        var w = String(t || '').split(/\s+/).map(function (x) { return x.toLowerCase().replace(/[^a-z'-]/g, '').replace(/'s$/, ''); });
        for (var i = 0; i < w.length; i++) {
          for (var j = 0; j < bentuk.length; j++) {
            var k = bentuk[j].kata, ok = true;
            for (var n = 0; n < k.length; n++) if (w[i + n] !== k[n]) { ok = false; break; }
            if (ok) { if (!ada[bentuk[j].g.k]) { ada[bentuk[j].g.k] = 1; hasil.push(bentuk[j].g); } i += k.length - 1; break; }
          }
        }
      });
      return hasil.slice(0, 12);
    },
    /* satu soal. Hasil: { langsung, ulang } */
    satu: function (s, o, benih) {
      var lv = Save.level(), T = STR.tanya, salah = 0, petunjukDipakai = 0;
      return new Promise(function (selesai) {
        var ov = UI.overlay(o.judul || T.judul, 'tanya-panel'), b = ov.body;
        var kep = U.h('div', 'tanya-kepala');
        /* penanya selalu Bulir: potret tokoh yang ditanyakan bisa membocorkan jawaban */
        kep.innerHTML = '<img alt="" draggable="false" src="' + UI.potret('bulir', 'pikir') + '">' + '<div class="tanya-teks" lang="en">' + UI.dwi(s.tanya) + (s.ulangan ? '<span class="id" lang="id">' + SOAL.umpan.ulang.en + '</span>' : '') + '</div>';
        if ((s.kartu && s.kartu.length > 6) || (s.palsu && s.kartu.length >= 5)) ov.panel.classList.add('rapat');
        b.appendChild(kep);
        var isi = U.h('div', ''), bawah = U.h('div', 'tanya-bawah'), umpan = U.h('div', 'tanya-umpan'), kotakBukti = null;
        umpan.setAttribute('role', 'status'); umpan.setAttribute('aria-live', 'polite');
        b.appendChild(isi); b.appendChild(bawah);
        var bP = Input.button(UI.icon('petunjuk', 34) + T.petunjuk, 'kertas', function () { petunjuk(); }, { id: 'petunjuk' });
        /* Dictionary: arti kata di pilihan jawaban. Bantuan kosakata, bukan petunjuk jawaban, jadi tidak memakai jatah Hint */
        var daftarKamus = Tanya.kamus(s, lv), kotakKamus = null;
        var bK = Input.button(UI.icon('kamus', 34) + T.kamus, 'kertas', function () { kamus(); }, { id: 'kamus' });
        if (!daftarKamus.length) bK.style.display = 'none';
        bawah.appendChild(bK); bawah.appendChild(bP); bawah.appendChild(umpan);
        function kamus() {
          Aud.sfx('pilih');
          if (kotakKamus) { kotakKamus.remove(); kotakKamus = null; bK.classList.remove('on'); return; }
          bK.classList.add('on');
          Save.data.kamus = (Save.data.kamus || 0) + 1; Save.save();
          kotakKamus = U.h('div', 'kamus-kotak', '<b>' + T.kamusJudul + '</b><div class="kamus-isi">' + daftarKamus.map(function (g) {
            return '<span class="kamus-kata"><b lang="en">' + g.k + '</b> = ' + g.id + (lv === 2 && g.en ? '<small lang="en">' + g.en + '</small>' : '') + '</span>';
          }).join('') + '</div>');
          b.insertBefore(kotakKamus, kotakBukti || bawah);
          setTimeout(function () {
            var pb = kotakKamus && kotakKamus.closest('.pbody'); if (!pb || !pb.offsetHeight) return;
            var rk = kotakKamus.getBoundingClientRect(), rp = pb.getBoundingClientRect(), skala = rp.height / pb.offsetHeight || 1, lebih = (rk.bottom - rp.bottom) / skala;
            if (lebih > 0) pb.scrollTop += lebih + 90;
          }, 30);
        }
        if (o.tanpaPetunjuk) bP.style.display = 'none';
        function aturTombolPetunjuk() {
          var sisa = Save.sisaPetunjuk(o.bab || 0);
          bP.disabled = sisa <= 0;
          bP.setAttribute('aria-label', sisa <= 0 ? T.habis : T.petunjuk);
          if (isFinite(sisa)) bP.querySelector('.lbl').innerHTML = UI.icon('petunjuk', 34) + T.petunjuk + ' (' + Math.max(0, sisa) + ')';
        }
        aturTombolPetunjuk();
        function tulis(l, baik) { umpan.className = 'tanya-umpan' + (baik ? ' baik' : ''); umpan.innerHTML = UI.dwi(l); }
        function tunjukkanBukti() {
          if (kotakBukti || !s.bukti) return;
          var t = teksHal(s.bukti);
          kotakBukti = U.h('div', 'bukti-kotak', '<b>' + T.bukti + '</b>' + Baca.tandai(t, s.bukti.kalimat));
          b.insertBefore(kotakBukti, bawah);
          /* halaman panjang: gulir kotak bukti ke kalimat yang disorot */
          var mk = kotakBukti.querySelector('mark'); if (mk) kotakBukti.scrollTop = Math.max(0, mk.offsetTop - 34);
          /* panel yang bergulir: bawa kotak bukti ke pandangan agar murid tahu buktinya ada */
          setTimeout(function () {
            var pb = kotakBukti.closest('.pbody'); if (!pb || !pb.offsetHeight) return;
            var rk = kotakBukti.getBoundingClientRect(), rp = pb.getBoundingClientRect(), skala = rp.height / pb.offsetHeight || 1, lebih = (rk.bottom - rp.bottom) / skala;
            if (lebih > 0) pb.scrollTop += lebih + 90;   // +90: baris tombol yang menempel di bawah tidak menutupi bukti
          }, 30);
        }
        Voice.say(s.tanya.en, { tokoh: 'bulir', info: true });

        /* ===== pilihan ganda ===== */
        var tombol = [], bantuJenis = null;
        if (s.jenis === 'pasang') pasangkan();
        else if (s.jenis === 'kelompok') kelompokkan();
        else if (s.jenis === 'urut') urutkan();
        else if (s.jenis === 'tandai') tandaiTeks();
        else {
          var pilihan = acak(s.pilihan, benih * 31 + s.id.length), bergambar = pilihan.some(function (p) { return p.gambar; });
          var baris = U.h('div', bergambar ? 'pilihan-baris' : (pilihan[0].t.length > 40 ? 'pilihan-kolom' : 'pilihan-baris'));
          pilihan.forEach(function (p, i) {
            var lbl = bergambar ? gambarPilihan(p) + '<span>' + p.t + '</span>' : '<span class="huruf">' + HURUF[i] + '</span><span lang="en">' + p.t + '</span>';
            var t = Input.button(lbl, 'jawab' + (bergambar ? ' bergambar' : ''), function () { pilih(p, t); }, { id: 'jawab-' + i, aria: p.t });
            t._p = p; tombol.push(t); baris.appendChild(t);
          });
          isi.appendChild(baris);
        }

        function pilih(p, t) {
          if (ov._kunci) return;
          Voice.stop();
          if (p.benar) return benar(t);
          salah++;
          Aud.sfx('bad');
          t.classList.remove('salah'); void t.offsetWidth; t.classList.add('salah');
          Save.catatSalah(s.tag); if (p.mis) Save.catatMis(p.mis);
          if (o.onSalah) o.onSalah(s);
          if (salah === 1) tulis(p.umpan || SOAL.umpan.dorong);
          else if (salah === 2) { tunjukkanBukti(); tulis(p.umpan ? { en: p.umpan.en + ' ' + SOAL.umpan.belum.en, id: (p.umpan.id || '') + ' ' + SOAL.umpan.belum.id } : SOAL.umpan.belum); }
          else peraga();
        }
        /* arti Indonesia pilihan yang benar, di dalam tombolnya (ARTI_JAWABAN) */
        function tampilArti(t) {
          var a = t && t._p && root.ARTI_JAWABAN && ARTI_JAWABAN[t._p.t];
          if (!a || t.querySelector('.arti-benar')) return;
          (t.querySelector('.lbl > span:last-child') || t.querySelector('.lbl') || t).appendChild(U.h('span', 'arti-benar', a));
          t.querySelector('.arti-benar').setAttribute('lang', 'id');
        }
        function peraga() {
          if (!s.ulangan) Save.lihat(s.tag);
          tunjukkanBukti();
          tulis(SOAL.umpan.peraga);
          tombol.forEach(function (t) { if (t._p.benar) { t.classList.add('benar'); tampilArti(t); } else t.disabled = true; });
          ov._kunci = true;
          var lanjut = Input.button(T.lanjut, 'emas', function () { ov.close(); selesai({ langsung: false, ulang: true }); }, { id: 'tanya-lanjut' });
          bawah.appendChild(lanjut); setTimeout(function () { lanjut.focus(); }, 30);
        }
        function benar(t) {
          ov._kunci = true;
          var langsung = salah === 0 && petunjukDipakai === 0 && !s.ulangan;
          if (t) { t.classList.add('benar'); tampilArti(t); }
          tombol.forEach(function (x) { if (x !== t) x.disabled = true; });
          Aud.sfx('good');
          Save.catat(s.tag, langsung, s.ulangan);
          if (langsung) tombol.forEach(function (x) { if (x._p && x._p.mis) Save.atasiMis(x._p.mis); });
          /* soal yang membuktikan pemahaman baru (mis. moral sesudah keputusan tidak adil) menandai miskonsepsinya teratasi */
          if (langsung && s.atasi) s.atasi.forEach(function (m) { Save.atasiMis(m); });
          var bk = s.bukti ? s.bukti.kalimat.replace(/^["“]|["”]$/g, '') : '';
          tulis(bk ? { en: U.fmt(SOAL.umpan.benar.en, { bukti: bk }), id: STR.umpanTanya.benarBukti } : STR.umpanTanya.ya, true);
          if (o.onBenar) o.onBenar(s, langsung, t);
          var lanjut = Input.button(T.lanjut, 'emas', function () { ov.close(); selesai({ langsung: langsung, ulang: false }); }, { id: 'tanya-lanjut' });
          bP.style.display = 'none'; bK.style.display = 'none';
          bawah.appendChild(lanjut); setTimeout(function () { lanjut.focus(); }, 30);
        }
        function petunjuk() {
          if (ov._kunci) return;
          if (Save.sisaPetunjuk(o.bab || 0) <= 0) { UI.toast(T.habis); return; }
          Save.pakaiPetunjuk(o.bab || 0); petunjukDipakai++;
          aturTombolPetunjuk();
          if (bantuJenis) { bantuJenis(); return; }
          if (petunjukDipakai === 1 || s.jenis === 'pasang') { tunjukkanBukti(); tulis(STR.umpanTanya.bacaSorot); return; }
          var pengecoh = tombol.filter(function (t) { return !t._p.benar && !t.classList.contains('hilang'); });
          if (petunjukDipakai === 2 && pengecoh.length > 1) { pengecoh[pengecoh.length - 1].classList.add('hilang'); tulis(STR.umpanTanya.satuHilang); return; }
          if (lv === 1) peraga(); else tulis(STR.umpanTanya.lihatLagi);
        }

        function salahJenis(el, pesan) {
          salah++; Aud.sfx('bad'); Save.catatSalah(s.tag); if (s.mis) Save.catatMis(s.mis);
          if (el) { el.classList.remove('salah'); void el.offsetWidth; el.classList.add('salah'); }
          if (o.onSalah) o.onSalah(s);
          if (salah >= 2) tunjukkanBukti();
          tulis(pesan || SOAL.umpan.dorong);
          if (salah >= 3 && bantuJenis) bantuJenis();   // salah ke-3: Bulir memperagakan satu langkah
        }

        /* ===== kelompokkan: ketuk kartu, lalu ketuk kotak kategorinya ===== */
        function kelompokkan() {
          var w = U.h('div', 'kelompok' + (s.kartu.length > 6 ? ' banyak' : '')), kotak = U.h('div', 'kat-baris'), kolam = U.h('div', 'kartu-kolam'), pilihK = null, sisa = s.kartu.length, el = {};
          s.kategori.forEach(function (k) {
            var bx = Input.button('<b>' + k.en + '</b><small>' + (k.tanya || k.id2) + '</small><span class="kat-isi"></span>', 'kat-kotak', function () { taruh(k, bx); }, { id: 'kat-' + k.id, aria: k.en });
            bx._k = k; bx._n = 0; bx._jml = s.kartu.filter(function (c) { return c.k === k.id; }).length; el[k.id] = bx;
            bx.querySelector('.kat-isi').textContent = '0/' + bx._jml;
            kotak.appendChild(bx);
          });
          acak(s.kartu, benih + 3).forEach(function (c, i) {
            var t = Input.button(gambarPilihan(c, 64) + '<span lang="en">' + c.t + '</span>', 'kartu-k', function () {
              kolam.querySelectorAll('.pilih').forEach(function (x) { x.classList.remove('pilih'); });
              t.classList.add('pilih'); pilihK = t; Aud.sfx('pilih');
            }, { id: 'kk-' + i, aria: c.t });
            t._c = c; kolam.appendChild(t);
          });
          function hitung(bx) { bx.querySelector('.kat-isi').textContent = bx._n + '/' + bx._jml; }
          function masuk(t, bx) {
            /* kartu yang boleh di dua bagian (mis. kemarau di G1) dipindahkan hitungannya ke kotak yang dipilih */
            if (t._c.k !== bx._k.id) { el[t._c.k]._jml--; hitung(el[t._c.k]); bx._jml++; }
            t.remove(); bx._n++; hitung(bx);
            bx.classList.remove('nyala'); void bx.offsetWidth; bx.classList.add('nyala');
            Aud.sfx('good'); pilihK = null;
            tulis(t._c.k !== bx._k.id && t._c.umpanBoleh ? t._c.umpanBoleh : { en: bx._k.en + ': ' + t._c.t, id: bx._k.id2 }, true);
            if (--sisa === 0) benar(null);
          }
          function taruh(k, bx) {
            if (ov._kunci) return;
            if (!pilihK) { tulis(STR.umpanTanya.ketukKartu); return; }
            var c = pilihK._c;
            if (c.k === k.id || (c.boleh && c.boleh.indexOf(k.id) >= 0)) { masuk(pilihK, bx); return; }
            /* umpan per kartu: mengapa kotak ini keliru, lalu pertanyaan penuntun ke bagian yang benar */
            var KT = SOAL.umpan.kat, pesan = c.umpan || (KT && KT.bukan[k.id] && KT.tanya[c.k] ? { en: KT.bukan[k.id].en + ' ' + KT.tanya[c.k].en, id: KT.bukan[k.id].id + ' ' + KT.tanya[c.k].id } : null);
            if (c.k === 'c' && k.id === 'o') Save.catatMis('orientasi-masalah');
            salahJenis(bx, pesan || STR.umpanTanya.bukanBagian);
          }
          bantuJenis = function () { var t = pilihK || kolam.querySelector('.kartu-k'); if (t) masuk(t, el[t._c.k]); };
          w.appendChild(kotak); w.appendChild(kolam); isi.appendChild(w);
        }

        /* ===== urutkan: ketuk kartu untuk mengisi slot berikutnya, ketuk slot untuk mengembalikan, lalu Check.
           Ingatan palsu dibuang dengan tombol Remove, lalu ketuk kartunya. ===== */
        function urutkan() {
          var n = s.kartu.length, slot = [], kolam = U.h('div', 'kartu-kolam urut-kolam'), baris = U.h('div', 'slot-baris'), modeBuang = false, bBuang = null, kunci = {};
          for (var i = 0; i < n; i++) (function (i) {
            var sl = Input.button('<span class="no">' + (i + 1) + '</span><span class="isi-slot"></span>', 'slot-urut', function () {
              if (ov._kunci || !sl._c || kunci[i]) return;
              kembali(sl);
            }, { id: 'slot-' + i, aria: 'Step ' + (i + 1) });
            slot.push(sl); baris.appendChild(sl);
          })(i);
          var semua = s.kartu.map(function (c, i) { return Object.assign({ urut: i }, c); }).concat((s.palsu || []).map(function (c) { return Object.assign({ palsu: true }, c); }));
          acak(semua, benih + 9).forEach(function (c, i) {
            var t = Input.button(gambarPilihan(c, 64) + '<span lang="en">' + c.t + '</span>', 'kartu-k', function () { ketuk(t); }, { id: 'ku-' + i, aria: c.t });
            t._c = c; kolam.appendChild(t);
          });
          function isiSlot(sl, t) { sl._c = t._c; sl._t = t; sl.querySelector('.isi-slot').innerHTML = gambarPilihan(t._c, 44) + '<span lang="en">' + t._c.t + '</span>'; sl.classList.add('terisi'); t.style.display = 'none'; }
          function ketuk(t) {
            if (ov._kunci) return;
            if (modeBuang) {
              modeBuang = false; bBuang.classList.remove('pilih');
              if (t._c.palsu) { t.remove(); Aud.sfx('good'); tulis(STR.umpanTanya.palsuBenar, true); cekSiap(); }
              else salahJenis(t, STR.umpanTanya.palsuSalah);
              return;
            }
            var kosong = slot.filter(function (x) { return !x._c; })[0];
            if (!kosong) return;
            isiSlot(kosong, t); Aud.sfx('pilih');
            cekSiap();
          }
          function kembali(sl) { sl._t.style.display = ''; sl._c = null; sl._t = null; sl.querySelector('.isi-slot').innerHTML = ''; sl.classList.remove('terisi', 'tepat'); cekSiap(); }
          var bCek = Input.button(STR.tanya.periksa, 'emas', function () { periksa(); }, { id: 'urut-cek' });
          bawah.insertBefore(bCek, umpan);
          if (s.palsu) {
            bBuang = Input.button(UI.icon('tutup', 30) + STR.umpanTanya.buang, 'kertas', function () {
              modeBuang = !modeBuang; bBuang.classList.toggle('pilih', modeBuang);
              if (modeBuang) tulis(STR.umpanTanya.buangArah);
            }, { id: 'urut-buang' });
            bawah.insertBefore(bBuang, umpan);
          }
          function cekSiap() { bCek.disabled = slot.some(function (x) { return !x._c; }); }
          function periksa() {
            if (ov._kunci) return;
            var tepat = 0, adaPalsu = false;
            slot.forEach(function (sl, i) {
              if (sl._c && sl._c.palsu) adaPalsu = true;
              if (sl._c && sl._c.urut === i) { tepat++; kunci[i] = true; sl.classList.add('tepat'); }
            });
            if (o.onUrut) o.onUrut(tepat, n);
            if (tepat === n) { bCek.style.display = 'none'; if (bBuang) bBuang.style.display = 'none'; benar(null); return; }
            slot.forEach(function (sl, i) { if (sl._c && !kunci[i]) kembali(sl); });
            var pesan = adaPalsu ? (s.palsu[0].umpan || STR.umpanTanya.palsuBuang) : { en: U.fmt(STR.umpanTanya.urutTepat.en, { t: tepat, n: n }), id: U.fmt(STR.umpanTanya.urutTepat.id, { t: tepat, n: n }) };
            salahJenis(baris, pesan);
          }
          bantuJenis = function () {
            for (var i = 0; i < n; i++) {
              if (kunci[i]) continue;
              if (slot[i]._c) kembali(slot[i]);
              var t = [].filter.call(kolam.querySelectorAll('.kartu-k'), function (x) { return x._c.urut === i; })[0];
              if (!t) return;
              if (t.style.display === 'none') slot.forEach(function (x) { if (x._t === t) kembali(x); });
              isiSlot(slot[i], t); kunci[i] = true; slot[i].classList.add('tepat'); cekSiap();
              if (o.onUrut) o.onUrut(Object.keys(kunci).length, n);
              tulis(STR.umpanTanya.peragaLangkah);
              return;
            }
          };
          cekSiap();
          /* kartu bergambar (Explorer, Tell the Village): gambar besar berderet, slot di atasnya; selain itu slot dan kartu berdampingan supaya 5-6 kartu muat */
          var bergambar = n <= 4 && !s.palsu && s.kartu.every(function (c) { return /^(ilu:|ilu_)/.test(c.gambar || ''); });
          var dua = U.h('div', 'urut-isi' + (bergambar ? ' bergambar' : '')); if (bergambar) dua.style.setProperty('--n', n);
          dua.appendChild(baris); dua.appendChild(kolam); isi.appendChild(dua);
        }

        /* ===== tandai teks: ketuk frasa di halaman cerita (Guardian) ===== */
        function tandaiTeks() {
          var teks = s.hal.map(function (h) { return HALAMAN[h][Save.level()] || ''; }), html = '', dapat = 0, hitung = U.h('div', 'tandai-hitung'), dipakai = {};
          teks.forEach(function (t) {
            var cocok = [];
            s.frasa.forEach(function (f, fi) {
              if (dipakai[fi]) return;
              var i = t.indexOf(f.t);
              if (i >= 0 && !cocok.some(function (c) { return i < c.i + c.t.length && c.i < i + f.t.length; })) { cocok.push({ i: i, t: f.t, fi: fi }); dipakai[fi] = true; }
            });
            cocok.sort(function (a, b) { return a.i - b.i; });
            var pos = 0, h = '';
            cocok.forEach(function (c) { h += t.slice(pos, c.i) + '<button type="button" class="frasa" data-fi="' + c.fi + '">' + c.t + '</button>'; pos = c.i + c.t.length; });
            html += '<p>' + h + t.slice(pos) + '</p>';
          });
          var kotak = U.h('div', 'tandai-teks', html); kotak.setAttribute('lang', 'en');
          hitung.textContent = '0/' + s.butuh;
          isi.appendChild(kotak); bawah.insertBefore(hitung, umpan);
          kotak.addEventListener('click', function (e) {
            var b = e.target.closest('.frasa'); if (!b || ov._kunci || b.classList.contains('benar')) return;
            Aud.init();
            var f = s.frasa[+b.dataset.fi];
            if (f.benar) {
              b.classList.add('benar'); b.classList.remove('sorot'); dapat++; hitung.textContent = dapat + '/' + s.butuh; Aud.sfx('good');
              if (dapat >= s.butuh) benar(null); else tulis({ en: U.fmt(STR.umpanTanya.frasaLagi.en, { n: s.butuh - dapat }), id: U.fmt(STR.umpanTanya.frasaLagi.id, { n: s.butuh - dapat }) }, true);
            } else salahJenis(b, { en: U.fmt(STR.umpanTanya.frasaSalah.en, { f: f.t }), id: STR.umpanTanya.frasaSalah.id });
          });
          bantuJenis = function () { var b = [].filter.call(kotak.querySelectorAll('.frasa'), function (x) { return s.frasa[+x.dataset.fi].benar && !x.classList.contains('benar'); })[0]; if (b) { b.classList.add('sorot'); tulis(STR.umpanTanya.lihatFrasa); } };
        }

        /* ===== memasangkan tokoh dengan deskripsi: ketuk tokoh, lalu ketuk deskripsinya ===== */
        function pasangkan() {
          var w = U.h('div', 'pasang'), kiri = U.h('div', 'kol'), kanan = U.h('div', 'kol'), pilihT = null, sisa = s.pasangan.length;
          isi.appendChild(U.h('div', 'tanya-umpan', s.arahPasang ? UI.dwi(s.arahPasang) : STR.tanya.pasangTokoh));
          acak(s.pasangan, benih).forEach(function (p, i) {
            var t = Input.button((/^(ilu_|kosa_)/.test(p.gambar) ? gambarPilihan(p, 70) : '<img alt="" draggable="false" src="' + UI.potret(p.gambar, 'senang') + '">') + p.tokoh, 'ptokoh', function () {
              if (t.classList.contains('cocok')) return;
              kiri.querySelectorAll('.pilih').forEach(function (x) { x.classList.remove('pilih'); });
              t.classList.add('pilih'); pilihT = p; Aud.sfx('pilih');
            }, { id: 'pt-' + i });
            t._p = p; kiri.appendChild(t);
          });
          acak(s.pasangan, benih + 5).forEach(function (p, i) {
            var d = Input.button('<span lang="en">' + p.des + '</span>', 'pdes', function () {
              if (d.classList.contains('cocok')) return;
              if (!pilihT) { tulis(STR.umpanTanya.ketukTokoh); return; }
              if (pilihT === p) cocokkan(p, d);
              else {
                salah++; Aud.sfx('bad'); Save.catatSalah(s.tag);
                d.classList.remove('salah'); void d.offsetWidth; d.classList.add('salah');
                if (salah >= 2) tunjukkanBukti();
                /* umpan per kartu: kartu itu bukan tentang tokoh yang dipilih; salah ke-3: Bulir memperagakan pasangan tokoh itu */
                var T2 = STR.umpanTanya.pasangBukan, nm = pilihT.tokoh;
                tulis(p.umpan || (nm ? { en: U.fmt(T2.en, { t: nm }), id: U.fmt(T2.id, { t: nm }) } : SOAL.umpan.dorong));
                if (salah >= 3) { var dB = [].filter.call(kanan.querySelectorAll('.pdes'), function (x) { return x._p === pilihT; })[0]; if (dB) { cocokkan(pilihT, dB); tulis(STR.umpanTanya.peragaLangkah); } }
              }
            }, { id: 'pd-' + i });
            d._p = p; kanan.appendChild(d);
          });
          function cocokkan(p, d) {
            Aud.sfx('good');
            d.classList.add('cocok');
            kiri.querySelectorAll('.btn').forEach(function (x) { if (x._p === p) { x.classList.remove('pilih'); x.classList.add('cocok'); } });
            tulis({ en: (p.tokoh ? p.tokoh + ': ' : '') + p.des + '.', id: p.desId }, true);
            pilihT = null;
            if (--sisa === 0) benar(null);
          }
          w.appendChild(kiri); w.appendChild(kanan); isi.appendChild(w);
        }
      });
    }
  };
  root.Tanya = Tanya;
})(window);
