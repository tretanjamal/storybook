/* Story Lens: layar penutup bab (GDD §12, NASKAH B1-07). Lingkar lensa besar, nama tahap naratif, 2-3 kalimat, sorotan bahasa,
   gunung mini yang menyala di bagian yang baru dimainkan, dan catatan "This story is about Nadia" (melawan miskonsepsi tokoh utama = aku). */
(function (root) {
  /* gunung cerita mini: tahap 1 orientasi (kaki kiri), 2 komplikasi (lereng), 3 puncak, 4 resolusi (kanan) */
  function gunungMini(tahap) {
    var N = '#22314F', nyala = '#E8A92A', redup = '#E3D3AE';
    function w(t) { return t === tahap ? nyala : (t < tahap ? '#7CC14A' : redup); }
    return '<svg class="gunung-mini" viewBox="0 0 230 140" aria-hidden="true">' +
      '<path d="M6 132 L62 132 L84 96 L20 96 Z" fill="' + w(1) + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M20 96 L84 96 L104 50 L48 50 Z" fill="' + w(2) + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M48 50 L104 50 L118 14 L96 14 Z" fill="' + w(3) + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M118 14 L104 50 L150 132 L224 132 Z" fill="' + w(4) + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="110" cy="12" r="7" fill="#F6CB5E" stroke="' + N + '" stroke-width="3"/></svg>';
  }
  var StoryLens = {
    gunungMini: gunungMini,
    tampil: function (bab) {
      var lv = Save.level(), S = NASKAH.storyLens[bab], isi = S[lv];
      return new Promise(function (selesai) {
        Voice.stop();
        var ov = U.h('div', 'overlay'); ov.style.background = 'none'; ov.style.display = 'block';
        document.getElementById('scene-root').inert = true;
        ov.innerHTML = '<div class="sl-latar"></div><div class="sl" role="dialog" aria-modal="true" aria-label="Story Lens">' +
          '<div class="sl-kecil">STORY LENS' + (S.tahapKecil ? ': ' + S.tahapKecil : '') + '</div><div class="sl-tahap">' + S.tahap + '</div>' +
          '<div class="sl-judul" lang="en">' + UI.dwi(isi.judul) + '</div>' +
          '<ul class="sl-poin" lang="en">' + isi.poin.map(function (p) { return '<li>' + UI.dwi(p) + '</li>'; }).join('') + '</ul>' +
          '<div class="sl-bahasa" lang="en">' + UI.dwi(isi.bahasa) + '</div></div>' +
          '<div class="sl-catatan" lang="en">' + UI.dwi(S.catatan) + '</div>' + gunungMini(bab);
        var b = Input.button(STR.storyLens.lanjut, 'emas sl-lanjut', function () {
          Voice.stop(); ov.remove();
          if (!document.querySelector('.overlay')) document.getElementById('scene-root').inert = false;
          selesai();
        }, { id: 'sl-lanjut' });
        ov.appendChild(b);
        document.getElementById('stage').appendChild(ov);
        Aud.sfx('lensa'); setTimeout(function () { Aud.sfx('cerah'); }, 300);
        Voice.say(isi.judul.en, { tokoh: 'bulir' });
        isi.poin.forEach(function (p) { Voice.say(p.en, { tokoh: 'bulir' }); });
        Voice.say(S.catatan.en, { tokoh: 'bulir' });
        setTimeout(function () { b.focus({ preventScroll: true }); }, 40);
      });
    }
  };
  root.StoryLens = StoryLens;
})(window);
