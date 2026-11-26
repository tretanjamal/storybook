/* Warna dan bahan kertas. API sama dengan warna.js Lompat Waktu (Warna.atur/tumbuh/kosongkan/penuh, Bahan.pulih/tetap), maknanya baru:
   - di luar lingkaran (maks. 8) dunia berupa SKETSA PENSIL (halaman belum dibaca), di dalam BERWARNA (sudah dibaca); tepinya bercahaya emas;
   - uLensa 0..1 = mode Lensa Cerita: dunia menjadi ilustrasi tinta nila, tokoh tetap berwarna;
   - serat kertas halus di semua permukaan dunia.
   Dunia yang belum dibaca bukan warna baru: abu-abu pensil dihitung dari kecerahan warna asli. */
(function (root) {
  /* Palet GDD §11. Nama Lompat Waktu tetap ada sebagai alias supaya mesin yang disalin tidak perlu diubah. */
  var PAL = { nila: 0x22314F, emas: 0xE8A92A, padi: 0x7CC14A, sawah: 0x1F6B4A, tanah: 0xC98F52, langit: 0xF7DDB0, kertas: 0xFBF3E1, batik: 0xB8352A };
  PAL.tinta = PAL.nila; PAL.kunyit = PAL.emas; PAL.pucuk = PAL.padi; PAL.zamrud = PAL.sawah; PAL.bata = PAL.batik; PAL.toska = 0x3A6E8F;
  var HEX = { nila: '#22314F', emas: '#E8A92A', padi: '#7CC14A', sawah: '#1F6B4A', tanah: '#C98F52', langit: '#F7DDB0', kertas: '#FBF3E1', batik: '#B8352A' };
  function W(hex) { return new THREE.Color(hex); }
  function campur(a, b, t) { return a.clone().lerp(b, t); }
  function gelap(c, f) { return c.clone().multiplyScalar(f); }

  var MAKS = 8;
  var U = { uLingkar: { value: [] }, uLunak: { value: 2.6 }, uLensa: { value: 0 }, uWaktu: { value: 0 }, uKering: { value: 0 } };
  for (var i = 0; i < MAKS; i++) U.uLingkar.value.push(new THREE.Vector3(0, 0, -1));

  var VS_ATAS = 'uniform vec3 uLingkar[8]; uniform float uLunak; varying float vBaca; varying vec3 vWP;\n';
  var VS_HITUNG = [
    '#ifdef USE_INSTANCING',
    ' vec4 wpK = modelMatrix * instanceMatrix * vec4(transformed, 1.0);',
    '#else',
    ' vec4 wpK = modelMatrix * vec4(transformed, 1.0);',
    '#endif',
    ' vWP = wpK.xyz;',
    ' float mK = 0.0;',
    ' for (int iK = 0; iK < 8; iK++) {',
    '   if (uLingkar[iK].z > 0.0) { float dK = distance(wpK.xz, uLingkar[iK].xy); mK = max(mK, 1.0 - smoothstep(uLingkar[iK].z - uLunak, uLingkar[iK].z, dK)); }',
    ' }',
    ' vBaca = mK;'
  ].join('\n');
  var VS_TETAP = ' vec4 wpK = modelMatrix * vec4(transformed, 1.0);\n vWP = wpK.xyz;\n vBaca = 1.0;';
  var FS_ATAS = 'uniform float uLensa; varying float vBaca; varying vec3 vWP;\n';
  var FS_SKETSA = [
    ' float lumK = dot(diffuseColor.rgb, vec3(0.30, 0.59, 0.11));',
    ' vec3 kertasK = vec3(0.90, 0.89, 0.85);',
    ' vec3 pensilK = mix(vec3(0.28, 0.29, 0.33), kertasK, smoothstep(0.01, 0.40, lumK));',
    ' float arsirK = step(0.62, fract((vWP.x + vWP.z) * 3.4));',
    ' pensilK *= 1.0 - 0.24 * arsirK * (1.0 - smoothstep(0.02, 0.36, lumK));',
    ' float tepiK = vBaca * (1.0 - vBaca) * 4.0;',
    ' diffuseColor.rgb = mix(pensilK, diffuseColor.rgb, vBaca) + tepiK * vec3(0.34, 0.20, 0.0);'
  ].join('\n');
  var FS_LENSA = [
    ' float lumL = dot(diffuseColor.rgb, vec3(0.30, 0.59, 0.11));',
    ' vec3 nilaL = mix(vec3(0.015, 0.035, 0.12), vec3(0.66, 0.70, 0.82), smoothstep(0.0, 0.42, lumL));',
    ' float garisL = step(0.82, fract((vWP.x - vWP.z) * 2.6 + vWP.y * 1.3)) * (1.0 - smoothstep(0.15, 0.5, lumL));',
    ' diffuseColor.rgb = mix(diffuseColor.rgb, nilaL * (1.0 - 0.18 * garisL), uLensa);'
  ].join('\n');
  var FS_SERAT = [
    ' float seratK = fract(sin(dot(floor(vWP.xz * 34.0 + vWP.y * 13.0), vec2(12.9898, 78.233))) * 43758.5453);',
    ' diffuseColor.rgb *= 0.965 + 0.06 * seratK;'
  ].join('\n');

  /* jenis: 'sketsa' (dunia buku), 'tetap' (tokoh: selalu berwarna, tidak ikut Lensa), 'nyata' (perpustakaan: tanpa sketsa, ikut Lensa) */
  function tempel(m, jenis) {
    m.onBeforeCompile = function (s) {
      s.uniforms.uLingkar = U.uLingkar; s.uniforms.uLunak = U.uLunak; s.uniforms.uLensa = U.uLensa;
      s.vertexShader = VS_ATAS + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (jenis === 'sketsa' ? VS_HITUNG : VS_TETAP));
      s.fragmentShader = FS_ATAS + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' +
        (jenis === 'sketsa' ? FS_SKETSA + '\n' : '') + (jenis !== 'tetap' ? FS_LENSA + '\n' : '') + FS_SERAT);
    };
    m.customProgramCacheKey = function () { return 'kertas-' + jenis; };
    return m;
  }

  var Bahan = {
    tempel: tempel,
    /* dunia buku: sketsa pensil sampai halaman dibaca. Bentuk kode berfaset (normal per segitiga), model AI halus. */
    pulih: function (opsi) { return tempel(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, opsi || {})), 'sketsa'); },
    /* perpustakaan dan benda nyata: tanpa sketsa, tetap berubah tinta saat Lensa */
    nyata: function (opsi) { return tempel(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, opsi || {})), 'nyata'); },
    /* tokoh dan pemandu: selalu berwarna dan menonjol, juga saat Lensa */
    tetap: function (opsi) { return tempel(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, opsi || {})), 'tetap'); },
    /* potongan kertas bertekstur kanvas */
    peta: function (map, jenis, opsi) { return tempel(new THREE.MeshLambertMaterial(Object.assign({ map: map, alphaTest: 0.5, side: THREE.DoubleSide }, opsi || {})), jenis || 'sketsa'); },
    /* air: sama dengan pulih (tidak ada air di gim ini, disediakan untuk medan.js) */
    air: function (ombak, opsi) { return Bahan.pulih(opsi); }
  };

  var Warna = {
    PAL: PAL, HEX: HEX, W: W, campur: campur, gelap: gelap, U: U, MAKS: MAKS,
    atur: function (i, x, z, r) { U.uLingkar.value[i].set(x, z, r); },
    kosongkan: function () { U.uLingkar.value.forEach(function (v) { v.z = -1; }); U.uLensa.value = 0; },
    penuh: function () { Warna.kosongkan(); Warna.atur(0, 0, 0, 10000); },
    /* lingkaran warna tumbuh dari titik itu (gelombang tinta setelah halaman dibaca) */
    tumbuh: function (i, x, z, r0, r1, dur, ease) {
      Warna.atur(i, x, z, Math.max(r0, 0.01));
      return Tween.run(dur, function (e) { U.uLingkar.value[i].z = Math.max(0.01, r0 + (r1 - r0) * e); }, ease || Ease.easeOutCubic);
    },
    /* Lensa Cerita naik atau turun */
    lensa: function (on, dur) {
      var a = U.uLensa.value, b = on ? 1 : 0;
      return Tween.run(dur === undefined ? 380 : dur, function (e) { U.uLensa.value = a + (b - a) * e; }, Ease.easeInOutCubic);
    }
  };
  root.Warna = Warna; root.Bahan = Bahan;
})(window);
