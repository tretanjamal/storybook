/* Hasil bab: lencana tahap tumbuh padi muncul dengan nada bertingkat, bulir menghitung naik, "Your strengths" dalam bahasa remaja, tombol
   bab berikutnya, dan panel Catatan untuk Guru (tanpa data pribadi). Setelah Epilog: sertifikat Penjelajah Cerita, total bulir untuk Lumbung
   Padi Kelas, arahan ke kartu Mission Mirror, dan saran level berikutnya. MB/BSH/SB hanya di Catatan Guru. */
(function (root) {
  var TAG = STR.tag;
  var TAG_BAB = { 1: ['tokoh', 'sifat-bukti', 'inferensi-perasaan', 'inferensi-alasan'], 2: ['latar-tempat', 'latar-waktu', 'latar-sebab'], 3: ['alur-urut', 'keputusan-damai', 'inferensi-alasan', 'inferensi-perasaan', 'sifat-bukti', 'latar-sebab'], 4: ['solusi-adil', 'alur-struktur', 'moral', 'perubahan-tokoh', 'inferensi-alasan'], 5: ['alur-urut', 'inferensi-alasan'] };
  var MIS = STR.mis;
  var INDIKATOR = STR.indikator;
  var PILIH = STR.pilih;
  var LANJUT = { 0: 'bab1', 1: 'bab2', 2: 'bab3', 3: 'bab4', 4: 'epilog' };

  /* lencana per tahap padi: 1 benih, 2 tunas, 3 padi muda, 4 padi menguning, 5 panen */
  function lencana(bab) {
    var N = '#22314F', isi = '';
    if (bab === 1) isi = '<path d="M100 150c-14-28-6-52 0-60 6 8 14 32 0 60z" fill="#F2B93B" stroke="' + N + '" stroke-width="5"/><path d="M100 92c-4-18 6-32 26-36-2 20-12 32-26 36z" fill="#7CC14A" stroke="' + N + '" stroke-width="5"/>';
    else if (bab === 2) isi = '<path d="M100 156V88" stroke="' + N + '" stroke-width="7" stroke-linecap="round"/><path d="M100 112c-24 0-34-14-34-34 22 0 34 12 34 34zM100 100c2-24 16-36 38-36 0 22-14 36-38 36z" fill="#7CC14A" stroke="' + N + '" stroke-width="5"/>';
    else if (bab === 3) isi = [76, 100, 124].map(function (x, i) { return '<path d="M' + x + ' 156q' + (i - 1) * 6 + '-50 ' + (i - 1) * 14 + '-90" fill="none" stroke="#5C9A3A" stroke-width="8" stroke-linecap="round"/><path d="M' + x + ' 130q-18-8-24-28 20 4 24 28z" fill="#7CC14A" stroke="' + N + '" stroke-width="4"/>'; }).join('');
    else if (bab === 4) isi = [80, 100, 120].map(function (x, i) { return '<path d="M' + x + ' 156q0-50 ' + (i - 1) * 18 + '-80" fill="none" stroke="#8C9A3A" stroke-width="7" stroke-linecap="round"/>' + [0, 1, 2, 3].map(function (k) { return '<ellipse cx="' + (x + (i - 1) * 18 * (0.6 + k * 0.12)) + '" cy="' + (96 + k * 12) + '" rx="6" ry="10" fill="#F2B93B" stroke="' + N + '" stroke-width="3"/>'; }).join(''); }).join('');
    else isi = '<path d="M62 150h76l-8 18H70z" fill="#C9A35A" stroke="' + N + '" stroke-width="5"/>' + [70, 85, 100, 115, 130].map(function (x, i) { return '<path d="M' + x + ' 150q' + ((i - 2) * 4) + '-40 ' + ((i - 2) * 12) + '-80" fill="none" stroke="#E8A92A" stroke-width="7" stroke-linecap="round"/><ellipse cx="' + (x + (i - 2) * 12) + '" cy="70" rx="7" ry="12" fill="#F2B93B" stroke="' + N + '" stroke-width="3"/>'; }).join('');
    return '<svg class="lencana-besar" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#E8A92A" stroke="' + N + '" stroke-width="6"/><circle cx="100" cy="100" r="74" fill="#FBF3E1" stroke="' + N + '" stroke-width="5"/>' + isi + '<path d="M40 168l20-26M160 168l-20-26" stroke="#B8352A" stroke-width="16" stroke-linecap="round"/></svg>';
  }

  var Hasil = {
    enter: function (akar, params) {
      var bab = params.bab || 1, lv = Save.level(), L = NASKAH.lencana[bab], d = Save.data, H = STR.hasil, info = d.bab[bab] || {};
      Aud.musik(bab === 5 ? 'judul' : 'desa');
      var w = U.h('div', 'hasil');
      if (ASET.img && ASET.img.muat_buku) { w.style.background = 'rgba(34,49,79,.45) url(assets/img/' + ASET.img.muat_buku + ') center/cover'; w.style.backgroundBlendMode = 'multiply'; }
      var kartu = U.h('div', 'lapis hasil-kartu');
      var kuat = TAG_BAB[bab].filter(function (t) { var k = d.keterampilan[t]; return k && k.ok > 0; }).slice(0, 3);
      var benarLangsung = 0, total = 0;
      Object.keys(d.keterampilan).forEach(function (t) { var k = d.keterampilan[t]; benarLangsung += k.first; total += k.seen; });
      var saran = lv < 3 && total >= 6 && benarLangsung / total >= 0.8 ? H.saran[lv] : '';
      var akhir = bab === 5;
      kartu.innerHTML = '<div class="phead">' + (akhir ? H.tamat : H.judul) + '</div><div class="hasil-isi">' +
        '<div class="lencana-wadah">' + lencana(bab) + '<div class="lencana-nama">' + L.nama + '</div><div class="lencana-tahap">' + H.lencana + ': ' + L.tahap + ' (' + L.tahapId + ')</div></div>' +
        '<div class="hasil-kanan"><div class="hasil-bulir">' + UI.icon('bulir', 48) + '<span>0</span></div><span style="font:700 22px var(--isi);margin-left:10px">' + H.bulir + '</span>' +
        (akhir ? Hasil.sertifikat() :
        '<ul class="kuat"><li>' + UI.icon('centang', 30) + '<span lang="en">' + UI.dwi(L.kalimat) + '</span></li>' +
        kuat.map(function (t) { return '<li>' + UI.icon('daun', 30) + '<span lang="en">' + UI.dwi(TAG[t].kuat) + '</span></li>'; }).join('') + '</ul>') +
        (saran ? '<div class="segera" lang="en">' + saran + '</div>' : '') + '</div></div>';
      var tombol = U.h('div', 'hasil-tombol');
      /* Catatan Guru memuat label MB/BSH/SB: hanya dibuka dengan PIN guru */
      tombol.appendChild(Input.button(UI.icon('kartu', 34) + H.guru, 'kertas guru-btn', function () {
        Guru.minta(function () {
          var o = UI.overlay(H.guru + ' (Catatan untuk Guru)', 'info-panel catatan-panel');
          o.body.innerHTML = Hasil.catatanGuru(bab, lv, info);
          o.body.appendChild(Input.button(STR.baca.tutup, 'sawah lebar', function () { o.close(); }, { id: 'guru-tutup' }));
        });
      }, { id: 'hasil-guru' }));
      tombol.appendChild(Input.button(UI.icon('rumah', 34) + H.beranda, 'kertas', function () { Scenes.go('judul'); }, { id: 'hasil-beranda' }));
      if (akhir) {
        tombol.appendChild(Input.button(UI.icon('ulang', 34) + H.lainLevel, 'emas', function () {
          var o = UI.overlay(H.lainLevel, 'yakin');
          o.body.innerHTML = '<p lang="en">' + UI.dwi(H.lainYakin) + '</p>';
          var bar = U.h('div', 'baris-tombol');
          bar.appendChild(Input.button(STR.level.kembali, 'kertas', function () { o.close(); }, { id: 'lain-batal' }));
          bar.appendChild(Input.button(H.lainMulai, 'emas', function () { o.close(); Save.baru(); Scenes.go('buat'); }, { id: 'lain-ya' }));
          o.body.appendChild(bar);
        }, { id: 'hasil-lain' }));
      } else {
        tombol.appendChild(Input.button(UI.icon('ulang', 34) + H.ulang, 'sawah', function () { Scenes.go('bab' + bab); }, { id: 'hasil-ulang' }));
        tombol.appendChild(Input.button(H.lanjut, 'emas', function () { Scenes.go(LANJUT[bab]); }, { id: 'hasil-lanjut' }));
      }
      kartu.appendChild(tombol);
      w.appendChild(kartu); akar.appendChild(w);
      [0, 1, 2, 3].forEach(function (i) { Tween.wait(250 + i * 180).then(function () { Aud.sfx('star', i); }); });
      Tween.wait(1000).then(function () { Aud.sfx('fanfare', 3); });
      var el = kartu.querySelector('.hasil-bulir span');
      Tween.value(0, d.bulir, 1400, Ease.easeOutCubic, function (v) { var n = Math.round(v); if (n !== +el.textContent) { el.textContent = n; if (n % 3 === 0) Aud.sfx('tick', 1 + (n % 12) / 12); } });
      Voice.say(akhir ? U.fmt(NASKAH.epilog.selesai.en, { n: d.bulir }) : L.kalimat.en, { tokoh: 'bulir' });
      if (akhir) Voice.say(NASKAH.epilog.mirror.en, { tokoh: 'bulir' });
    },
    sertifikat: function () {
      var E = NASKAH.epilog;
      return '<div class="sertifikat"><div class="sert-kecil">Certificate</div><div class="sert-gelar">' + E.sertifikat + '</div><div class="sert-id">' + E.sertifikatId + '</div>' +
        '<div class="sert-nama">' + Save.nama() + '</div><div class="sert-level">' + STR.level.nama[Save.level()] + ' · The Secret of the Golden Harvest</div></div>' +
        '<div class="sert-pesan" lang="en">' + UI.dwi({ en: U.fmt(E.selesai.en, { n: Save.data.bulir }), id: U.fmt(E.selesai.id, { n: Save.data.bulir }) }) + UI.dwi(E.mirror) + '</div>';
    },
    /* panel guru: ringkasan per indikator RPP, per keterampilan (benar langsung, salah), petunjuk, level, keputusan, miskonsepsi, teks cerita.
       d: data murid (bawaan Save.data; arsip Pojok Guru memberikan salinan lama) */
    catatanGuru: function (bab, lv, info, d) {
      d = d || Save.data;
      ['keterampilan', 'miskonsepsi', 'kuota', 'petunjuk', 'kata', 'bab'].forEach(function (k) { if (!d[k] || typeof d[k] !== 'object') d[k] = {}; });   // arsip lama bisa belum punya semua bagian
      var baris = '', label = function (f, n) { if (!n) return 'belum'; var r = f / n; return r >= 0.8 ? 'SB' : (r >= 0.5 ? 'BSH' : 'MB'); };
      Object.keys(TAG).forEach(function (t) {
        var k = d.keterampilan[t]; if (!k || !k.seen) return;
        baris += '<tr><td>' + TAG[t].guru + '</td><td>' + k.first + '/' + k.seen + ' ' + STR.catatan.benarLangsung + (k.wrong ? ', ' + STR.catatan.salah + ' ' + k.wrong + 'x' : '') + '</td><td><b>' + label(k.first, k.seen) + '</b></td></tr>';
      });
      /* ringkasan per indikator: gabungan butir semua keterampilan di indikator itu */
      var jumlahBSH = 0, adaInd = 0, ringkas = INDIKATOR.map(function (ind, i) {
        var f = 0, n = 0;
        ind.tag.forEach(function (t) { var k = d.keterampilan[t]; if (k) { f += k.first; n += k.seen; } });
        var lb = label(f, n);
        if (n && i < 3) { adaInd++; if (lb !== 'MB') jumlahBSH++; }
        return '<tr class="ind"><td><b>' + ind.nama + '</b></td><td>' + (n ? f + '/' + n + ' ' + STR.catatan.butir + ' (' + Math.round(f / n * 100) + '%)' + (n < 3 ? ', ' + STR.catatan.butirSedikit : '') : STR.catatan.belumButir) + '</td><td><b>' + lb + '</b></td></tr>';
      }).join('');
      var pr = d.profil || {}, lvAwal = pr.levelAwal || lv;
      var teksLevel = STR.level.nama[lvAwal] + (pr.gantiLevel && pr.gantiLevel.length ? ' (' + STR.catatan.diganti + ' ' + pr.gantiLevel.map(function (x) { return STR.level.nama[x]; }).join(STR.catatan.lalu) + ')' : '');
      var mis = Object.keys(d.miskonsepsi).filter(function (m) { var x = d.miskonsepsi[m]; return x.muncul > x.teratasi; }).map(function (m) { return MIS[m] || m; });
      var menit = function (b) { var x = d.bab[b]; return x && x.detik ? Math.max(1, Math.round(x.detik / 60)) + ' ' + STR.catatan.menit : '-'; };
      var waktu = [0, 1, 2, 3, 4, 5].filter(function (b) { return d.bab[b] && d.bab[b].selesai; }).map(function (b) { return (b === 0 ? 'P' : (b === 5 ? 'E' : 'B' + b)) + ' ' + menit(b); }).join(', ');
      var keputusan = [];
      if (d.bab[1] && d.bab[1].pilih) keputusan.push('B1-03: ' + PILIH[d.bab[1].pilih]);
      if (d.bab[2] && d.bab[2].jalur) keputusan.push('B2-03: ' + PILIH[d.bab[2].jalur]);
      if (d.bab[3] && d.bab[3].pilihan) keputusan.push('B3-04: ' + d.bab[3].pilihan.split(',').map(function (k) { return PILIH[k]; }).join(' → '));
      if (d.bab[4] && d.bab[4].pilihan) keputusan.push('B4-02: ' + d.bab[4].pilihan.split(',').map(function (k) { return PILIH[k]; }).join(' → '));
      var c = d.cerita && d.cerita.kalimat ? d.cerita : null;
      return '<div class="catatan-guru"><table>' +
        '<tr><td>' + STR.catatan.level + '</td><td colspan="2"><b>' + teksLevel + '</b></td></tr>' +
        ringkas +
        '<tr><td>' + STR.catatan.kriteria + '</td><td colspan="2">' + STR.catatan.kriteriaIsi + ': ' + (adaInd ? (jumlahBSH >= 2 ? STR.catatan.tercapai : STR.catatan.belum) + ' (' + jumlahBSH + ' ' + STR.catatan.dariTiga + ')' : '-') + '. ' + STR.catatan.ambang + (lvAwal === 1 ? ' ' + STR.catatan.explorer : '') + '</td></tr>' +
        '<tr><td>' + STR.catatan.waktu + '</td><td colspan="2">' + (waktu || '-') + '</td></tr>' +
        (keputusan.length ? '<tr><td>' + STR.catatan.keputusan + '</td><td colspan="2">' + keputusan.join('<br>') + '</td></tr>' : '') +
        baris +
        '<tr><td>' + STR.catatan.petunjuk + '</td><td colspan="2">' + Object.keys(d.kuota).map(function (b) { return 'Bab ' + b + ': ' + d.kuota[b]; }).join(', ') + (Object.keys(d.kuota).length ? '' : '0') + '</td></tr>' +
        '<tr><td>' + STR.catatan.lensa + '</td><td colspan="2">' + Object.keys(d.petunjuk).length + '</td></tr>' +
        '<tr><td>' + STR.catatan.kata + '</td><td colspan="2">' + (Object.keys(d.kata).join(', ') || '-') + '</td></tr>' +
        '<tr><td>' + STR.catatan.mis + '</td><td colspan="2">' + (mis.join('; ') || STR.catatan.tidakAda) + '</td></tr>' +
        (c ? '<tr><td>Tell the Village' + (c.lisan ? STR.catatan.lisan : '') + (c.raja ? STR.catatan.raja : '') + '</td><td colspan="2" lang="en">' + c.kalimat.join(' ') + '</td></tr>' : '') +
        '</table><div style="margin-top:6px">' + STR.catatan.catatan + '</div></div>';
    },
    exit: function () { Voice.stop(); }
  };
  Scenes.add('hasil', Hasil);
  root.Hasil = Hasil;   // catatanGuru dipakai juga di Pojok Guru
})(window);
