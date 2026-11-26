/* Video peralihan (Google Flow): "masuk" saat angin menarik hero ke dalam buku (Prolog P-03), "kembali" saat angin membawa hero
   pulang ke perpustakaan (Epilog). Pola dari Lompat Waktu (js/scenes/intro.js): bisa dilewati, berhenti saat tab disembunyikan,
   coba tanpa suara bila peramban menolak, dan batas waktu agar tidak pernah macet.
   Tidak diputar bila videonya tidak ada, Kurangi gerak atau Mode tenang menyala, atau di mode uji tanpa ?video=1.
   Video.putar(kunci, {teks}) -> Promise yang selesai saat video habis atau dilewati, berisi fungsi tutup(): lapisan video tetap menutupi
   layar (bingkai terakhir berwarna nila) sampai tutup() dipanggil, jadi adegan berikutnya bisa disiapkan di belakangnya. */
(function (root) {
  var Video = {
    ada: function (kunci) {
      var d = root.ASET && ASET.video, s = Save.data.settings;
      if (!d || !d[kunci] || UI.kurangi || s.tenang) return false;
      return !U.TEST || /[?&]video=1/.test(location.search);
    },
    putar: function (kunci, o) {
      o = o || {};
      if (!Video.ada(kunci)) return Promise.resolve(function () { });
      return new Promise(function (selesai) {
        var stage = document.getElementById('stage'), w = U.h('div', 'video-wadah'), v = U.h('video', 'video-isi'), habis = false, batas = null;
        v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
        v.muted = !!Save.data.settings.mute;
        v.volume = Save.data.settings.voice !== false ? 0.6 : 1;   // narasi suara perangkat tetap terdengar di atas video
        w.appendChild(v);
        if (o.teks) w.appendChild(U.h('div', 'video-teks', UI.dwi(o.teks)));
        var lewati = Input.button(STR.video.lewati, 'kertas video-lewati', akhir, { id: 'video-lewati' });
        w.appendChild(lewati);
        stage.appendChild(w);
        Video.aktif = w;
        function tab() {
          if (document.hidden) { v.ditahan = !v.paused; v.pause(); }
          else if (v.ditahan) { v.ditahan = false; var p = v.play(); if (p && p.catch) p.catch(function () { }); }
        }
        function tutup() {
          if (!w.parentNode) return;
          w.classList.add('pudar');
          setTimeout(function () { v.pause(); v.removeAttribute('src'); v.load(); if (w.parentNode) w.parentNode.removeChild(w); if (Video.aktif === w) Video.aktif = null; }, 320);
        }
        function akhir() {
          if (habis) return;
          habis = true;
          clearTimeout(batas);
          document.removeEventListener('visibilitychange', tab);
          lewati.disabled = true; lewati.style.visibility = 'hidden';
          v.pause();
          w.classList.add('habis');   // bingkai nila menutupi layar sampai tutup()
          selesai(tutup);
        }
        v.addEventListener('ended', akhir);
        v.addEventListener('error', akhir);
        document.addEventListener('visibilitychange', tab);
        batas = setTimeout(akhir, 14000);
        v.src = 'assets/video/' + ASET.video[kunci];
        var p = v.play();
        if (p && p.catch) p.catch(function () {
          if (habis) return;
          /* peramban menolak memutar dengan suara: coba tanpa suara, bila tetap gagal lanjut tanpa video */
          v.muted = true;
          var q = v.play();
          if (q && q.catch) q.catch(akhir);
        });
        setTimeout(function () { lewati.focus({ preventScroll: true }); }, 60);
      });
    }
  };
  root.Video = Video;
})(window);
