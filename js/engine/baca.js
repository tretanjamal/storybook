/* Panel Baca: buku terbuka dua halaman (GDD §12). Kiri ilustrasi 2D, kanan teks halaman cerita sesuai level, kata per kata dari HALAMAN
   (Appendix 1). Kata glosarium bergaris titik dan bisa diketuk; tombol Listen membacakan dengan sorot kata; tombol "I read it" langsung aktif
   (membaca bukan balapan). Hasil: Promise {dukungan: true bila Listen atau glosarium dipakai}.
   Baca.sorot(kalimat) menyorot kalimat bukti (dipakai bantuan tingkat 2). */
(function (root) {
  function norm(w) { return w.toLowerCase().replace(/[^a-z'-]/g, ''); }
  /* halaman tanpa ilustrasi sendiri memakai ilustrasi halaman terdekat */
  var GANTI = { 'B2-01': 'B2-05' };
  function ilustrasi(idHal) { idHal = GANTI[idHal] || idHal; return 'ilu_' + idHal.toLowerCase().replace('-', '').replace(/^b(\d)(\d\d)$/, 'b$1_$2'); }
  /* entri glosarium yang tampil di level ini (GLOSARIUM[].lv; Explorer kata dasar, Guardian hanya kata sulit) */
  function daftarKata(lv) {
    var d = [];
    GLOSARIUM.forEach(function (g) {
      if (!g.lv || g.lv.indexOf(lv) < 0) return;
      [g.k].concat(g.bentuk || []).forEach(function (b) { d.push({ kata: b.split(' '), g: g }); });
    });
    return d.sort(function (a, b) { return b.kata.length - a.kata.length; });
  }

  /* teks -> HTML: kalimat (.kal), kata (.w, indeks sama dengan Voice: text.split(/\s+/)), kata glosarium (button.kata). textContent tetap sama dengan teks asli. */
  function susun(teks, lv) {
    var bagian = teks.split(/(\s+)/), kata = [], spasi = [], i;
    for (i = 0; i < bagian.length; i += 2) { kata.push(bagian[i]); spasi.push(bagian[i + 1] || ''); }
    var gl = daftarKata(lv), cocok = {}, lewat = {};
    for (i = 0; i < kata.length; i++) {
      if (lewat[i]) continue;
      for (var j = 0; j < gl.length; j++) {
        var k = gl[j].kata, ok = true;
        for (var n = 0; n < k.length; n++) if (!kata[i + n] || norm(kata[i + n]) !== k[n]) { ok = false; break; }
        if (ok) { cocok[i] = { n: k.length, g: gl[j].g }; for (n = 0; n < k.length; n++) lewat[i + n] = true; break; }
      }
    }
    var html = '<span class="kal">', kal = 0;
    for (i = 0; i < kata.length; i++) {
      var c = cocok[i];
      if (c && c.n === 1) {
        var m = /^([^A-Za-z]*)([A-Za-z'-]+)(.*)$/.exec(kata[i]) || ['', '', kata[i], ''];
        html += '<span class="w" data-i="' + i + '">' + m[1] + '<button type="button" class="kata" data-k="' + c.g.k + '">' + m[2] + '</button>' + m[3] + '</span>';
      } else if (c) {
        html += '<button type="button" class="kata" data-k="' + c.g.k + '">';
        for (var q = 0; q < c.n; q++) html += '<span class="w" data-i="' + (i + q) + '">' + kata[i + q] + '</span>' + (q < c.n - 1 ? spasi[i + q] : '');
        html += '</button>';
        i += c.n - 1;
      } else html += '<span class="w" data-i="' + i + '">' + kata[i] + '</span>';
      var akhirKal = /[.!?]["”’']*$/.test(kata[i]) && !/^(Mr|Mrs|Dr)\.$/.test(kata[i]);
      if (akhirKal && i < kata.length - 1) { html += '</span>' + spasi[i] + '<span class="kal">'; kal++; }
      else if (i < kata.length - 1) html += spasi[i];
    }
    return html + '</span>';
  }

  var Baca = {
    aktif: null,
    ilustrasi: ilustrasi,
    susun: susun,
    /* idHal: kunci HALAMAN. o: { nomor, jumlah, ulang, tutorial } */
    buka: function (idHal, o) {
      o = o || {};
      var lv = Save.level(), teks = (HALAMAN[idHal] || {})[lv];
      if (!teks) return Promise.resolve({ dukungan: false, kosong: true });
      Voice.stop();
      return new Promise(function (selesai) {
        var stage = document.getElementById('stage'), wadah = U.h('div', 'overlay baca-wadah'), dukungan = false;
        wadah.style.background = 'none'; wadah.style.display = 'block';
        document.getElementById('scene-root').inert = true;
        var img = ASET.img && ASET.img[ilustrasi(idHal)];
        wadah.innerHTML = '<div class="baca-latar"></div><div class="baca-buku" role="dialog" aria-modal="true" aria-label="Story page">' +
          '<div class="hal hal-kiri">' + (img ? '<img alt="" draggable="false" src="assets/img/' + img + '">' : '') + '</div>' +
          '<div class="hal hal-kanan"><div class="hal-judul"><span>' + STR.lain.judulBuku + '</span><span>' + (o.jumlah ? U.fmt(STR.baca.halaman, { a: o.nomor || 1, b: o.jumlah }) : '') + '</span></div>' +
          '<div class="teks-cerita" lang="en">' + susun(teks, lv) + '</div><div class="baca-alat"></div></div></div>';
        stage.appendChild(wadah);
        var tk = wadah.querySelector('.teks-cerita'), alat = wadah.querySelector('.baca-alat'), ws = tk.querySelectorAll('.w'), pop = null;
        function sorotKata(i) { for (var k = 0; k < ws.length; k++) ws[k].classList.toggle('on', +ws[k].dataset.i === i); }
        function dengar() {
          dukungan = true; tutupPop();
          Voice.stop();
          Voice.say(teks, { onWord: sorotKata, rate: lv === 1 ? 0.85 : undefined });
        }
        var bD = Input.button(UI.icon('dengar', 38) + STR.baca.dengar, 'kertas', dengar, { id: 'baca-dengar' });
        var bS = Input.button((o.ulang ? STR.baca.lagi : STR.baca.sudah), 'emas sudah', function () {
          Voice.stop(); tutupPop();
          wadah.querySelector('.baca-buku').style.animation = 'bukaBuku 260ms ease-in reverse both';
          Aud.sfx('halaman');
          setTimeout(function () {
            if (wadah.parentNode) wadah.parentNode.removeChild(wadah);
            if (!document.querySelector('.overlay')) document.getElementById('scene-root').inert = false;
            Baca.aktif = null;
            selesai({ dukungan: dukungan });
          }, 240);
        }, { id: 'baca-sudah' });
        alat.appendChild(bD); alat.appendChild(bS);
        /* glosarium */
        function tutupPop() { if (pop && pop.parentNode) pop.parentNode.removeChild(pop); pop = null; tk.querySelectorAll('.kata.dicari').forEach(function (b) { b.classList.remove('dicari'); }); }
        tk.addEventListener('click', function (e) {
          var b = e.target.closest('.kata'); if (!b) { tutupPop(); return; }
          var g = GLOSARIUM.filter(function (x) { return x.k === b.dataset.k; })[0]; if (!g) return;
          tutupPop();
          dukungan = true; Aud.sfx('pilih');
          Save.data.kata[g.k] = (Save.data.kata[g.k] || 0) + 1; Save.save();
          b.classList.add('dicari');
          pop = U.h('div', 'arti-pop');
          pop.dataset.k = g.k;
          /* semua level: arti Indonesia langsung tampil; Tracker juga melihat definisi Inggris di bawahnya */
          pop.innerHTML = '<b>' + g.k + '</b>' + g.id + (lv === 2 && g.en ? '<small lang="en">' + g.en + '</small>' : '') + (g.md ? '<small>Madura: ' + g.md + '</small>' : '');
          var r = b.getBoundingClientRect(), p = Stage.toLocal(r.left + r.width / 2, r.top);
          /* dekat tepi atas: munculkan di bawah kata supaya tidak menutupi baris pertama */
          var bawahKata = p.y < 250;
          if (bawahKata) { var p2 = Stage.toLocal(r.left + r.width / 2, r.bottom); pop.style.transform = 'translate(-50%, 14px)'; pop.style.top = p2.y + 'px'; } else pop.style.top = p.y + 'px';
          pop.style.left = Math.max(170, Math.min(1110, p.x)) + 'px';
          wadah.appendChild(pop);
        });
        wadah.querySelector('.baca-latar').addEventListener('pointerdown', tutupPop);
        Baca.aktif = { wadah: wadah, tk: tk };
        Aud.sfx('halaman');
        /* tooltip tutorial sekali saja */
        if (o.tutorial && !Save.data.tutorial) {
          Save.data.tutorial = true; Save.save();
          var tips = NASKAH.tutorial, iTip = 0;
          var tunjuk = function () {
            var lama = wadah.querySelector('.tip-tutorial'); if (lama) lama.remove();
            if (iTip >= tips.length || !wadah.parentNode) return;
            var t = tips[iTip++], el = U.h('div', 'tip-tutorial', UI.dwi(t)), pos;
            if (t.sasar === 'dengar') pos = { x: 560, y: 520 };
            else if (t.sasar === 'kata') { var kb = tk.querySelector('.kata'); if (kb) { var rr = kb.getBoundingClientRect(), pp = Stage.toLocal(rr.left, rr.bottom); pos = { x: Math.min(860, pp.x), y: pp.y + 12 }; } else pos = { x: 640, y: 300 }; }
            else pos = { x: 860, y: 40 };
            el.style.left = pos.x + 'px'; el.style.top = pos.y + 'px';
            wadah.appendChild(el);
            setTimeout(tunjuk, 3200);
          };
          setTimeout(tunjuk, 600);
        }
        if (Save.data.settings.bacaOtomatis || lv === 1) setTimeout(function () { if (wadah.parentNode) dengar(); }, 500);
        setTimeout(function () { bS.focus({ preventScroll: true }); }, 40);
      });
    },
    /* sorot kalimat di teks tertentu (HTML string) untuk kotak bukti */
    tandai: function (teks, kalimat) {
      var i = teks.indexOf(kalimat);
      if (i < 0) return teks;
      return teks.slice(0, i) + '<mark>' + kalimat + '</mark>' + teks.slice(i + kalimat.length);
    }
  };
  root.Baca = Baca;
})(window);
