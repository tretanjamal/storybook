/* Semua teks antarmuka di satu tempat agar mudah ditinjau guru (CLAUDE.md §2). Bahasa layar Inggris sederhana; id = bantuan Bahasa Indonesia.
   Teks cerita ada di halaman.js, dialog di naskah.js, soal di soal.js. */
window.STR = {
  rotate: 'Turn your device sideways to play. / Putar perangkatmu mendatar untuk bermain.',
  judul: { kecil: 'Lost in the', besar1: 'Storybook', besar2: 'World', sub: 'The Secret of the Golden Harvest', motto: 'Read it. Walk it. See between the lines.', info: 'Informasi', ref: 'Referensi', dev: 'Pengembang' },
  main: 'Play', lanjutkan: 'Continue', baruYakin: { en: 'Start a new story? Progress on this device will be cleared.', id: 'Mulai cerita baru? Progres di perangkat ini akan dihapus.' },
  muat: 'Opening the book', muatTahu: 'Did you know?',
  muatTips: [
    'A narrative text has three parts: orientation, complication, and resolution.',
    'The orientation tells us WHO, WHERE, and WHEN.',
    'Writers often SHOW feelings: "he whispered" can mean he is afraid.',
    'Stories often use the simple past: walked, found, said.',
    'Time words move a story: one afternoon, suddenly, finally.'
  ],
  webglHilang: 'The 3D view stopped. Please wait a moment.',
  webglTidak: { judul: 'This device cannot show the 3D story', langkah: ['Open the game in Chrome or Edge.', 'Turn on hardware acceleration in the browser settings.', 'Ask your teacher for the printed story.'], catatan: 'Perangkat ini tidak bisa menampilkan dunia 3D. Coba Chrome atau Edge, atau minta teks cetak kepada guru.' },

  /* pembuatan profil */
  hero: {
    judul: 'Create your hero', judulId: 'Buat hero-mu',
    putri: 'Putri', putra: 'Putra', nama: 'Your name', namaId: 'Namamu', namaContoh: 'Type your name', lanjut: 'Next',
    namaKosong: 'Write your first name, please. / Tulis nama depanmu.', aksen: 'Bag colour'
  },
  level: {
    judul: 'Choose your level', judulId: 'Pilih levelmu', guru: 'Your teacher can help you choose. / Gurumu bisa membantu memilih.',
    nama: { 1: 'Explorer', 2: 'Tracker', 3: 'Guardian' },
    des: {
      1: { en: 'Short pages, picture answers, and lots of help.', id: 'Halaman pendek, jawaban bergambar, banyak bantuan.' },
      2: { en: 'Longer pages and three answers to choose from.', id: 'Halaman lebih panjang dan tiga pilihan jawaban.' },
      3: { en: 'The longest pages. Find clues alone and prove your answers.', id: 'Halaman terpanjang. Cari petunjuk sendiri dan buktikan jawabanmu.' }
    },
    yakin: 'You will play the whole story at this level.', yakinId: 'Kamu akan memainkan seluruh cerita di level ini.',
    pilih: 'Choose', ya: 'Yes, start', kembali: 'Back'
  },
  nyaman: {
    judul: 'Make it comfortable', judulId: 'Atur kenyamanan', contoh: 'Nadia often helped her grandmother in the rice field.',
    teks: 'Text size (Ukuran teks)', teksPilih: { normal: 'Normal', besar: 'Big' }, font: 'Wider letter spacing (Spasi lebar)', kontras: 'High contrast (Kontras tinggi)', tenang: 'Calm mode (Mode tenang)', tenangNote: 'Softer music, fewer moving things / Musik lebih pelan, gerak lebih sedikit',
    bantuId: 'Indonesian help', bantuIdNote: 'Bantuan Bahasa Indonesia', baca: 'Read aloud by itself (Dibacakan otomatis)', bacaNote: 'Pages are read to you / Halaman dibacakan untukmu', mulai: 'Start the story'
  },

  /* HUD */
  hud: {
    yakin: { en: 'Choose this', id: 'Pilih ini' },
    bab: 'Chapter {n}: {nama}', prolog: 'Prologue: The Old Book', bulir: 'Golden grains', buku: 'Clue Notebook', peta: 'Story map', jeda: 'Pause',
    dengar: 'Listen again', lanjut: 'Next', lensa: 'Story Lens', lensaTurun: 'Lens down', halaman: 'Pages',
    langkah: { baca: 'Read', pilih: 'Choose', tantangan: 'Challenge', lensa: 'Story Lens' },
    lipatTutup: 'Show only the chapter name', lipatBuka: 'Show the mission',
    gerak: { judul: 'Move buttons', atas: 'Walk up', bawah: 'Walk down', kiri: 'Walk left', kanan: 'Walk right' }
  },
  video: { lewati: 'Skip' },
  baca: { dengar: 'Listen', sudah: 'I read it', lagi: 'Read again', halaman: 'Page {a} of {b}', arti: 'Meaning', tutup: 'Close' },
  tanya: { judul: 'Who\'s Who?', petunjuk: 'Hint', habis: 'No hints left in this chapter', sisa: '{n} hints left', periksa: 'Check', lanjut: 'Next', bukti: 'From the story', pasangTokoh: 'Tap a character, then its description.', kamus: 'Dictionary', kamusJudul: 'Words in the answers / Kata di pilihan jawaban' },
  bukuPetunjuk: {
    judul: 'Clue Notebook', petunjuk: 'Clues', kartu: 'Character cards', kata: 'Words I looked up',
    intro: { en: 'Everything you find in the story is saved here.', id: 'Semua yang kamu temukan di cerita tersimpan di sini.' },
    kosong: 'No clues yet. Lift the Story Lens to find them.', kosongKartu: 'No cards yet. You meet the characters in Chapter 1.', kosongKata: 'No words yet. Tap a dotted word on a story page.'
  },
  peta: { judul: 'Story Mountain', ulang: 'Play again', bab: ['Prologue', 'Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Epilogue'], tahap: ['', 'Orientation', 'Complication', 'Complication: the peak', 'Resolution', 'Reorientation'] },
  jeda: { judul: 'Paused', lanjut: 'Continue', atur: 'Settings', ulang: 'Restart chapter', beranda: 'Home', yakin: 'Sure? This chapter starts over. Tap again' },
  storyLens: { judul: 'Story Lens', lanjut: 'Next' },
  pojok: {
    judul: 'Teacher Corner', buka: 'Open', pin: { en: 'Enter the teacher PIN.', id: 'Masukkan PIN guru.' }, salah: { en: 'Wrong PIN.', id: 'PIN salah.' }, bukaPojok: 'Open Teacher Corner',
    tabMurid: 'This device', tabLumbung: 'Class Rice Barn', tabAtur: 'Settings',
    kosong: 'No student profile on this device yet.', level: 'Level', bab: 'Chapters', bulir: 'Golden grains',
    ganti: 'Change to', diganti: 'Level changed to', mulaiDari: 'Continue from:', siapLanjut: 'Continue will open', hapus: 'Clear this device', hapusYakin: 'Sure? Tap again', terhapus: 'Progress cleared. A copy of the notes is kept below.',
    lumbungJudul: 'Class Rice Barn', lumbungKosong: 'No grains yet. Add each group or device.', kelompok: 'Group', tambah: 'Add', tambahPerangkat: 'Add this device', perangkat: 'Device', proyektor: 'Projector view', kosongkan: 'Empty the barn',
    lumbungKalimat: { en: 'golden grains from our whole class. Thank you for reading!', id: 'bulir emas dari seluruh kelas. Terima kasih sudah membaca!' },
    checkpoint: 'Teacher Time checkpoint after Chapter 3', checkpointNote: 'Off = students go straight to the results', kode: 'Checkpoint code', kodeNote: 'Letters and numbers, tell students in class', tersimpan: 'Saved.',
    arsip: 'Earlier players on this device', arsipNote: 'Saved automatically when a new game starts', lihat: 'View',
    catatanPin: 'The Teacher Corner PIN is set in config/guru.js (default 2468). Teacher settings and the Class Rice Barn stay on this device and are not removed by "New student".'
  },
  hasil: {
    judul: 'Chapter complete!', tamat: 'Story complete!', lainLevel: 'Play again with another level', lencana: 'New badge', bulir: 'Golden grains', kuat: 'Your strengths', guru: 'Notes for the teacher', lanjut: 'Next chapter', beranda: 'Home', ulang: 'Play again',
    saran: { 1: 'Next time, try Tracker!', 2: 'Next time, try Guardian!' },
    lainYakin: { en: 'Start a new game? Your teacher can still find your notes in Teacher Corner.', id: 'Mulai permainan baru? Gurumu tetap bisa melihat catatanmu di Pojok Guru.' }, lainMulai: 'Start a new game'
  },
  settings: {
    title: 'Settings', sound: 'Sound (Suara)', voice: 'Read aloud (Dibacakan)', voiceNote: 'Device voice reads the English text / Suara perangkat membacakan teks Inggris', reduce: 'Reduce motion (Kurangi gerak)', kualitas: '3D quality (Kualitas 3D)', kualitasNote: 'Lower is smoother on old devices / Lebih rendah, lebih lancar di perangkat lama',
    kualitasPilih: { auto: 'Auto', hemat: 'Light', sedang: 'Medium', tinggi: 'High' }, fresh: 'New student (Murid baru)', freshNote: 'For shared devices: clears this device\'s progress / Untuk perangkat bersama: progres dikosongkan', freshBtn: 'Clear', freshSure: 'Sure? / Yakin?', close: 'Close', on: 'On', off: 'Off'
  },
  icons: { soundOn: 'Sound on', soundOff: 'Sound off', full: 'Full screen', fullExit: 'Exit full screen', settings: 'Settings', fsDenied: 'Full screen is not available here.' },
  /* panel di layar judul: Informasi (bertab), Referensi (bertab), Pengembang. Bahasa Indonesia, karena isinya keterangan tentang gim. Tanpa tautan keluar. */
  about: {
    info: {
      title: 'Informasi',
      tabs: { goal: 'Tujuan', how: 'Cara Main', bab: 'Bab', teacher: 'Untuk Guru' },
      intro: 'Kamu tersedot ke dalam buku cerita tua dan membantu Nadia mencari benih padi emas yang hilang. Halaman yang kamu baca menjadi nyata di dunia kertas 3D.',
      tujuan: 'Tujuan pembelajaran: kamu dapat menganalisis tokoh, latar, dan alur teks naratif "The Secret of the Golden Harvest" dengan menyelesaikan misi cerita.',
      goalHead: 'Setelah bermain, kamu bisa:',
      goals: [
        'Menyebutkan tokoh dan sifatnya, dengan bukti dari cerita.',
        'Menemukan latar tempat dan waktu.',
        'Menyusun peristiwa menjadi orientation, complication, dan resolution.',
        'Menyimpulkan perasaan dan alasan tokoh, lalu menemukan pesan cerita.'
      ],
      meta: 'Bahasa Inggris, Fase D, teks naratif. Bisa dimainkan tanpa internet.',
      steps: [
        'Ketuk tanah untuk berjalan. Ketuk tanda kuning untuk bertindak.',
        'Baca halaman cerita. Ketuk kata bergaris titik untuk melihat artinya.',
        'Angkat Lensa Cerita untuk menemukan petunjuk tersembunyi.',
        'Petunjuk, kartu tokoh, dan kata yang kamu cari tersimpan di Buku Petunjuk.',
        'Jawab tantangan. Bila salah, petunjuk akan membantumu.'
      ],
      howNote: 'Keyboard: panah untuk berjalan, L untuk Lensa Cerita, Tab untuk memilih, Enter untuk memakai.',
      bab: [
        ['Prologue: The Old Book', 'Temukan buku tua di perpustakaan dengan Lensa Cerita.'],
        ['Chapter 1: A Strange Village', 'Orientation. Kenali para tokoh di desa yang asing.'],
        ['Chapter 2: The Dry Fields', 'Complication. Pilih jalan dan temukan petunjuk latar.'],
        ['Chapter 3: The Tallest Tree', 'Puncak complication. Hadapi Raja Gagak dan baca yang tersirat.'],
        ['Chapter 4: The Golden Seed', 'Resolution. Pilih solusi yang adil, lalu susun Story Mountain.'],
        ['Epilogue: Back in the Library', 'Reorientation. Ceritakan ulang kisahnya kepada warga desa.']
      ],
      teacher: [
        ['Durasi', 'Sekitar 40 menit. Satu murid atau satu pasangan per perangkat.'],
        ['Level', 'Pilih level tiap murid sebelum mulai: Explorer, Tracker, atau Guardian. Level tetap sama sampai cerita selesai.'],
        ['Catatan Guru', 'Ada di layar hasil (dengan PIN): keterampilan, miskonsepsi, dan tulisan murid. Tidak ada data pribadi.'],
        ['Teacher Time', 'Sesudah Bab 3 murid menunggu kode dari guru. Kode dan PIN diatur di Pojok Guru.'],
        ['Perangkat bersama', 'Pakai New student di Settings untuk mengosongkan progres sebelum murid berikutnya.']
      ]
    },
    ref: {
      title: 'Referensi',
      tabs: { source: 'Sumber Materi', ai: 'Kecerdasan Artifisial', lain: 'Aset Lain' },
      sourceIntro: 'Sumber materi gim ini:',
      sources: [
        ['Jamaluddin (2026).', 'Final Action Plan: The Secret of the Golden Harvest (Appendix 1: teks cerita tiga level).', 'UPTD SMPN 2 Robatal.'],
        ['Emilia, E., Wijayanti, M.A., dkk. (2025).', 'Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut.', 'Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.'],
        ['Badan Standar, Kurikulum, dan Asesmen Pendidikan (2025).', 'Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran.', 'Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.']
      ],
      topic: 'Topik gim ini: teks naratif (narrative text), elemen Membaca dan Memirsa, Bahasa Inggris Fase D.',
      aiIntro: 'Pengembang memakai kecerdasan artifisial (KA) sebagai alat bantu.',
      aiRows: [
        ['Kode dan konsep', 'Program, dunia 3D dari kode, dan draf teks dibuat bersama Claude (Anthropic).'],
        ['Gambar', 'Ilustrasi halaman dan potret tokoh dibuat dengan ChatGPT (OpenAI).'],
        ['Model 3D', 'Model tokoh dan bangunan dibuat dengan Meshy dari gambar acuan.'],
        ['Video', 'Video masuk dan kembali ke buku dibuat dengan Google Flow.'],
        ['Musik', 'Musik latar dibuat dengan Suno, lalu dipotong oleh program.'],
        ['Peninjauan', 'Pengembang mengarahkan, memilih, dan meninjau semua hasilnya.']
      ],
      lainIntro: 'Aset yang tidak dibuat dengan kecerdasan artifisial:',
      lainRows: [
        ['Efek suara', 'Dari Pixabay (Lisensi Konten Pixabay). Bunyi tombol dibuat langsung oleh program.'],
        ['Suara pembaca', 'Suara bawaan perangkat (speechSynthesis), bukan rekaman orang.'],
        ['Pustaka dan font', 'three.js (lisensi MIT). Font Plus Jakarta Sans dan Andika (SIL Open Font License).']
      ],
      aiRefHead: 'Rujukan',
      aiRef: ['Purwarianti, A., dkk. (2025).', 'Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah.', 'Jakarta: Pusat Kurikulum dan Pembelajaran & Pusat Standar dan Kebijakan Pendidikan.']
    },
    dev: {
      title: 'Pengembang', year: 'Tahun pembuatan: 2026', igAlt: 'Instagram',
      prev: 'Pengembang sebelumnya', next: 'Pengembang berikutnya', count: '{n} dari {total}',
      people: [
        {
          photo: 'pengembang.webp', photoAlt: 'Foto Jamaluddin',
          name: 'Jamaluddin', school: 'UPTD SMPN 2 Robatal', email: 'jamaluddin551@guru.smp.belajar.id', instagram: 'tretanjamal',
          listHead: 'Prestasi dan Pengalaman',
          list: [
            'Narasumber Digitalisasi Pembelajaran Kemendikdasmen',
            'Guru Pejuang Digital',
            'Juara 1 Lomba Inovasi Guru SMP Kabupaten Sampang 2026',
            'Juara 1 Guru Inspiratif SMP Kabupaten Sampang 2026',
            'Komunitas Belajar Terbaik BLPT Kemendikdasmen 2024'
          ]
        }
      ]
    },
    pojok: 'Buka Pojok Guru',
    tutorial: 'Tonton Tutorial',
    tutup: 'Tutup'
  }
};

/* ===== Catatan untuk Guru (layar hasil dan Pojok Guru) ===== */
/* keterampilan: kalimat "kekuatanmu" untuk murid (kuat) dan label untuk guru (guru) */
STR.tag = {
    'membaca-instruksi': { kuat: { en: 'You follow clues to find the right book.', id: 'Kamu mengikuti petunjuk untuk menemukan buku.' }, guru: 'Memindai petunjuk (Prolog)' },
    tokoh: { kuat: { en: 'You can name the characters.', id: 'Kamu bisa menyebut para tokoh.' }, guru: 'Mengidentifikasi tokoh (Indikator 1)' },
    'sifat-bukti': { kuat: { en: 'You prove what characters are like with the story.', id: 'Kamu membuktikan sifat tokoh dengan cerita.' }, guru: 'Sifat tokoh dengan bukti (Indikator 1)' },
    'perubahan-tokoh': { kuat: { en: 'You notice how a character changes.', id: 'Kamu melihat bagaimana tokoh berubah.' }, guru: 'Perubahan tokoh (Indikator 1, SB)' },
    'latar-tempat': { kuat: { en: 'You find where the story happens.', id: 'Kamu menemukan di mana cerita terjadi.' }, guru: 'Latar tempat (Indikator 2)' },
    'latar-waktu': { kuat: { en: 'You find when the story happens.', id: 'Kamu menemukan kapan cerita terjadi.' }, guru: 'Latar waktu (Indikator 2)' },
    'latar-sebab': { kuat: { en: 'You see how the setting causes the problem.', id: 'Kamu melihat bagaimana latar memicu masalah.' }, guru: 'Latar memicu masalah (Indikator 2, SB)' },
    'alur-urut': { kuat: { en: 'You put events in the right order.', id: 'Kamu mengurutkan peristiwa dengan benar.' }, guru: 'Urutan peristiwa (Indikator 3)' },
    'alur-struktur': { kuat: { en: 'You build the Story Mountain.', id: 'Kamu menyusun Gunung Cerita.' }, guru: 'Orientasi, komplikasi, resolusi (Indikator 3)' },
    'inferensi-perasaan': { kuat: { en: 'You read feelings between the lines.', id: 'Kamu membaca perasaan yang tersirat.' }, guru: 'Inferensi perasaan (TP 4)' },
    'inferensi-alasan': { kuat: { en: 'You find the reasons behind what characters do.', id: 'Kamu menemukan alasan di balik tindakan tokoh.' }, guru: 'Inferensi alasan (TP 4)' },
    moral: { kuat: { en: 'You understand the message of the story.', id: 'Kamu memahami pesan cerita.' }, guru: 'Nilai moral (TP 4)' },
    'keputusan-damai': { kuat: { en: 'You chose to listen instead of fight.', id: 'Kamu memilih mendengar, bukan melawan.' }, guru: 'Keputusan B3-04 benar di percobaan pertama' },
    'solusi-adil': { kuat: { en: 'You found a fair idea for everyone.', id: 'Kamu menemukan ide yang adil untuk semua.' }, guru: 'Keputusan B4-02 benar di percobaan pertama' },
    kosakata: { kuat: { en: 'You know the story words.', id: 'Kamu tahu kosakata cerita.' }, guru: 'Kosakata (Gleaning)' }
  };
/* indikator RPP Bagian E; inferensi dan moral (TP 4) ditampilkan terpisah dan tidak ikut kriteria 2 dari 3 */
STR.tag.detail = { kuat: { en: 'You remember the details of the story.', id: 'Kamu ingat detail cerita.' }, guru: 'Detail cerita yang tersurat' };
STR.indikator = [
    { nama: 'Indikator 1: tokoh', tag: ['tokoh', 'sifat-bukti', 'perubahan-tokoh'] },
    { nama: 'Indikator 2: latar', tag: ['latar-tempat', 'latar-waktu', 'latar-sebab'] },
    { nama: 'Indikator 3: alur', tag: ['alur-urut', 'alur-struktur'] },
    { nama: 'TP 4: tersirat dan pesan', tag: ['inferensi-perasaan', 'inferensi-alasan', 'moral'] }
  ];
STR.mis = { tersurat: 'Menganggap perasaan hanya bisa diketahui bila ditulis', 'latar-tempat': 'Menganggap latar hanya tempat', 'marah-jahat': 'Menganggap tokoh yang marah pasti jahat', kekerasan: 'Memilih kekerasan untuk menyelesaikan masalah (B3-04)', 'adil-menang': 'Menganggap adil berarti satu pihak menang (B4-02)', 'orientasi-masalah': 'Memasukkan masalah ke orientasi', 'resolusi-akhir': 'Menganggap resolusi hanyalah akhir cerita' };
STR.pilih = { bayu: 'Bayu', tetua: 'Tetua desa', penjual: 'Penjual pasar', sawah: 'Jalan sawah', sungai: 'Jalan sungai kering', bicara: 'Bicara dan mendengar', batu: 'Lempar batu', endap: 'Mengendap', bagi: 'Sudut sawah untuk burung', usir: 'Mengusir burung', semua: 'Semua padi untuk burung' };
STR.catatan = {
  level: 'Level dipilih di awal', diganti: 'diganti guru ke', lalu: ', lalu ', waktu: 'Waktu per bab', keputusan: 'Keputusan',
  benarLangsung: 'benar langsung', salah: 'salah', butir: 'butir benar langsung', butirSedikit: 'butir sedikit: pastikan dengan LKPD', belumButir: 'belum ada butir',
  kriteria: 'Kriteria sukses RPP', kriteriaIsi: 'BSH pada minimal 2 dari 3 indikator', tercapai: 'tercapai', belum: 'belum', dariTiga: 'dari 3 indikator BSH/SB',
  explorer: 'Explorer: label berasal dari soal 2 pilihan bergambar, jadi bandingkan dengan LKPD sebelum menetapkan tingkat.',
  ambang: 'Ambang: SB 80% ke atas, BSH 50% ke atas, MB di bawah 50% benar langsung.',
  petunjuk: 'Petunjuk yang ditekan sendiri', lensa: 'Petunjuk Lensa disimpan', kata: 'Kata glosarium yang dicari', mis: 'Miskonsepsi yang masih muncul', tidakAda: 'tidak ada',
  lisan: ' (juga lisan)', raja: ' (sudut pandang Raja Gagak)', menit: 'mnt',
  catatan: 'MB/BSH/SB hanya bantuan observasi (RPP Bagian E), bukan nilai. Tidak ada data pribadi yang disimpan atau dikirim.'
};

/* ===== umpan balik tantangan (js/engine/tanya.js) dan Tell the Village (js/engine/cerita.js) ===== */
STR.umpanTanya = {
  benarBukti: 'Benar! Itu kalimat dari ceritanya.', ya: { en: 'Yes!', id: 'Benar!' },
  bacaSorot: { en: 'Read the highlighted sentence.', id: 'Baca kalimat yang disorot.' },
  satuHilang: { en: 'One wrong answer is gone.', id: 'Satu jawaban salah sudah hilang.' },
  lihatLagi: { en: 'Look at the story sentence again.', id: 'Lihat lagi kalimat dari cerita.' },
  ketukKartu: { en: 'First tap a card.', id: 'Ketuk kartunya dulu.' },
  bukanBagian: { en: 'Not this part. Read the card again.', id: 'Bukan bagian ini. Baca lagi kartunya.' },
  palsuBenar: { en: 'Yes! That never happened.', id: 'Benar! Itu tidak pernah terjadi.' },
  palsuSalah: { en: 'This really happened. Keep it.', id: 'Ini benar terjadi. Simpan.' },
  buang: 'Remove',
  buangArah: { en: 'Tap the memory that never happened.', id: 'Ketuk ingatan yang tidak pernah terjadi.' },
  palsuBuang: { en: 'That never happened! Remove it.', id: 'Itu tidak pernah terjadi! Buang.' },
  urutTepat: { en: '{t} of {n} are in the right place. Look for the time words.', id: '{t} dari {n} sudah di tempat yang benar. Cari kata waktunya.' },
  peragaLangkah: { en: 'Watch: this one goes here.', id: 'Perhatikan: kartu ini di sini.' },
  frasaLagi: { en: 'Yes! {n} more.', id: 'Benar! {n} lagi.' },
  frasaSalah: { en: '"{f}" does not answer the question.', id: 'Frasa itu tidak menjawab pertanyaannya.' },
  ketukTokoh: { en: 'First tap a character.', id: 'Ketuk tokohnya dulu.' },
  lihatFrasa: { en: 'Look at the glowing words.', id: 'Lihat kata yang menyala.' },
  pasangBukan: { en: 'That card is not about {t}. Read it again.', id: 'Kartu itu bukan tentang {t}. Baca lagi.' }
};
STR.cerita = {
  labelWaktu: 'Time words', labelCerita: 'Story words',
  arah3: { en: 'Tell the village what happened in 3–5 sentences. Use at least 3 time words.', id: 'Ceritakan apa yang terjadi dalam 3–5 kalimat. Pakai minimal 3 kata waktu.' },
  status3: { en: 'Sentences: {k}/3 · Time words used: {w}/3', id: 'Kalimat {k}/3, kata waktu {w}/3' },
  judul: 'Tell the Village', bingkaiArah: { en: 'Finish the story. Tap the right words.', id: 'Lengkapi ceritanya. Ketuk kata yang tepat.' },
  lisan: 'I told it to a friend', lisanToast: 'Great storytelling! / Hebat!', raja: 'As the King Crow',
  arah2: { en: 'Tell the story in 3–4 sentences.', id: 'Ceritakan dalam 3–4 kalimat.' },
  status2: { en: 'Sentences: {k}/3', id: 'Kalimat lengkap: {k}/3' }
};
/* judul panel tantangan dan label sasaran di dunia 3D */
STR.judulTantangan = { latar: 'Setting Explorer', gunung: 'Story Mountain', ingatan: 'Lost Memories', tersirat: 'Read Between the Lines', bacaLagi: 'Read again', raja: 'King Crow', adil: 'Fair idea', bulir: 'The golden grain', gleaning: 'Gleaning' };
STR.lain = { checkpoint: 'Teacher Time', gleaning: 'Gleaning', judulBuku: 'The Land of Golden Rice', pratinjau: 'Preview', contohId: 'Nadia sering membantu neneknya di sawah.' };
STR.sasaran = { halaman: 'Story page', panggung: 'Stage', panggungLabel: 'Village stage', buku: 'Book' };
STR.lensaTeks = { auraRaja: { en: 'Why did he take the seed?', id: 'Mengapa dia mengambil benih?' } };
STR.toast = { petunjukBantu: 'Your clue helps! / Petunjukmu membantu!', bulirTambah: '+{n} golden grains' };
/* label titik petunjuk latar di Bab 2 (tampil saat Lensa diangkat) */
STR.labelBab2 = { matahari: { en: 'the hot sun', id: 'matahari panas' }, sawah: { en: 'cracked paddies', id: 'sawah retak' }, batu: { en: 'a pile of stones', id: 'tumpukan batu' }, sungai: { en: 'a dry river', id: 'sungai kering' }, sarang: { en: 'empty nests', id: 'sarang kosong' } };
