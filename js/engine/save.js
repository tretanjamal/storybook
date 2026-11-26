/* Save: progres di localStorage (try/catch); tetap jalan bila penyimpanan diblokir. Tanpa data pribadi: nama hero hanya nama depan
   yang diketik murid untuk dialog, tidak dikirim ke mana pun. Kerangka dari Lompat Waktu, isi untuk gim ini. */
(function (root) {
  var KEY = 'storybook.golden.v1';
  var memory = null;
  function fresh() {
    return {
      settings: { mute: false, voice: true, reduce: false, kualitas: 'auto', teks: 'normal', fontMudah: false, kontras: false, tenang: false, bantuId: true, bacaOtomatis: false, misiRingkas: false },
      profil: null,      // { hero: 'putri'|'putra', nama, level: 1-3, mulai: tanggal } ; null = belum membuat hero
      bulir: 0,
      bab: {},           // nomor -> { selesai, lencana, detik, petunjukDipakai }
      petunjuk: {},      // id -> { en, id, bab } (Buku Petunjuk)
      kartu: {},         // tokoh -> { sifat, bukti } (Kartu Tokoh)
      kata: {},          // kata glosarium yang diketuk -> jumlah
      keterampilan: {},  // tag -> { seen, ok, first, wrong }
      miskonsepsi: {},   // kode -> { muncul, teratasi }
      tutorial: false,   // tooltip halaman pertama sudah tampil
      kuota: {},         // bab -> petunjuk yang sudah dipakai (Tracker 3, Guardian 1 per bab)
      cerita: null,      // Tell the Village: { level, kalimat[], raja, lisan } untuk Catatan Guru
      gleaning: 0,       // kata Gleaning yang sudah dipungut (maks. 8)
      checkpointLewat: false,
      sesi: 0
    };
  }
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  /* simpanan lama atau rusak: kunci yang hilang diisi, entri salah bentuk dibuang (gim tidak boleh macet karena data) */
  function clean(d) {
    var f = fresh(), k;
    if (!isObj(d)) return f;
    if (!isObj(d.settings)) d.settings = f.settings;
    for (k in f.settings) if (typeof d.settings[k] !== typeof f.settings[k]) d.settings[k] = f.settings[k];
    if (d.settings.teks !== 'normal' && d.settings.teks !== 'besar') d.settings.teks = 'normal';
    ['bulir', 'sesi'].forEach(function (n) { if (typeof d[n] !== 'number' || !isFinite(d[n]) || d[n] < 0) d[n] = f[n]; });
    if (typeof d.tutorial !== 'boolean') d.tutorial = false;
    if (typeof d.gleaning !== 'number') d.gleaning = 0;
    if (typeof d.checkpointLewat !== 'boolean') d.checkpointLewat = false;
    if (d.cerita !== null && (!isObj(d.cerita) || !Array.isArray(d.cerita.kalimat))) d.cerita = null;
    if (d.cerita) d.cerita.kalimat = d.cerita.kalimat.filter(function (k) { return typeof k === 'string'; }).map(function (k) { return k.replace(/[<>&"]/g, '').slice(0, 200); });
    ['bab', 'petunjuk', 'kartu', 'kata', 'keterampilan', 'miskonsepsi', 'kuota'].forEach(function (n) { if (!isObj(d[n])) d[n] = {}; });
    if (d.profil !== null) {
      var p = d.profil;
      if (!isObj(p) || (p.hero !== 'putri' && p.hero !== 'putra') || typeof p.nama !== 'string' || [1, 2, 3].indexOf(p.level) < 0) d.profil = null;
      else p.nama = p.nama.replace(/[<>&"]/g, '').slice(0, 16);
    }
    Object.keys(d.keterampilan).forEach(function (e) { var v = d.keterampilan[e]; if (!isObj(v) || ['seen', 'ok', 'first', 'wrong'].some(function (x) { return typeof v[x] !== 'number'; })) delete d.keterampilan[e]; });
    Object.keys(d.bab).forEach(function (e) { if (!isObj(d.bab[e])) delete d.bab[e]; });
    return d;
  }
  function slot(map, k) { return map[k] || (map[k] = { seen: 0, ok: 0, first: 0, wrong: 0 }); }
  var Save = {
    data: fresh(),
    load: function () {
      try {
        var raw = root.localStorage.getItem(KEY);
        if (raw) Save.data = clean(JSON.parse(raw));
      } catch (e) { Save.data = memory || fresh(); }
    },
    save: function () {
      memory = Save.data;
      try { root.localStorage.setItem(KEY, JSON.stringify(Save.data)); } catch (e) { /* diblokir: abaikan */ }
    },
    level: function () { return Save.data.profil ? Save.data.profil.level : 1; },
    nama: function () { return Save.data.profil ? Save.data.profil.nama : 'Explorer'; },
    hero: function () { return 'hero_' + (Save.data.profil ? Save.data.profil.hero : 'putri'); },
    /* satu soal: benar langsung (tanpa salah)? */
    /* ulangan: soal yang sama muncul lagi sesudah diperagakan; tidak dihitung sebagai butir baru dan tidak pernah "benar langsung" */
    catat: function (tag, langsung, ulangan) { var s = slot(Save.data.keterampilan, tag); if (!ulangan) s.seen++; s.ok++; if (langsung && !ulangan) s.first++; Save.save(); },
    /* soal ditutup dengan peragaan (jawaban ditunjukkan): dihitung dilihat, belum dikuasai */
    lihat: function (tag) { slot(Save.data.keterampilan, tag).seen++; Save.save(); },
    catatSalah: function (tag) { slot(Save.data.keterampilan, tag).wrong++; },
    catatMis: function (kode) { if (!kode) return; var m = Save.data.miskonsepsi[kode] || (Save.data.miskonsepsi[kode] = { muncul: 0, teratasi: 0 }); m.muncul++; },
    atasiMis: function (kode) { var m = Save.data.miskonsepsi[kode]; if (m) m.teratasi = m.muncul; },
    /* status keterampilan untuk guru: proporsi benar langsung. Label MB/BSH/SB hanya di Catatan Guru. */
    status: function (tag) {
      var s = Save.data.keterampilan[tag];
      if (!s || !s.seen) return 'belum';
      var r = s.first / s.seen;
      return r >= 0.8 ? 'SB' : (r >= 0.5 ? 'BSH' : 'MB');
    },
    /* kuota petunjuk yang ditekan sendiri: Explorer tak terbatas, Tracker 3, Guardian 1 per bab */
    sisaPetunjuk: function (bab) { var batas = [Infinity, Infinity, 3, 1][Save.level()]; return batas - (Save.data.kuota[bab] || 0); },
    pakaiPetunjuk: function (bab) { Save.data.kuota[bab] = (Save.data.kuota[bab] || 0) + 1; Save.save(); },
    simpanPetunjuk: function (id, isi, bab) { if (Save.data.petunjuk[id]) return false; Save.data.petunjuk[id] = { en: isi.en, id: isi.id, bab: bab }; Save.save(); return true; },
    terbuka: function (n) { return n <= 0 || !!(Save.data.bab[n - 1] && Save.data.bab[n - 1].selesai); },
    selesaiBab: function (n) { return !!(Save.data.bab[n] && Save.data.bab[n].selesai); },
    catatBab: function (n, isi) { Save.data.bab[n] = Object.assign({}, Save.data.bab[n] || {}, isi); Save.save(); },
    /* permainan baru: profil dan progres dihapus, pengaturan tetap */
    /* permainan baru: catatan murid sebelumnya diarsipkan dulu ke data guru (tidak ikut terhapus), lalu progres dikosongkan */
    baru: function () { if (root.GuruData && Save.data.profil) GuruData.arsipkan(Save.data); var s = Save.data.settings; Save.data = fresh(); Save.data.settings = s; Save.save(); },
    reset: function () { Save.data = fresh(); Save.save(); },
    newStudent: function () { Save.baru(); }
  };
  root.Save = Save;
})(typeof window !== 'undefined' ? window : globalThis);
