/* Naskah khusus gim Bab 2 sampai Epilog (docs/NASKAH.md bagian B dan C). Melengkapi naskah.js; halaman cerita tetap di halaman.js.
   Bentuk sama: { en, id }, per level { 1, 2, 3 }. Baris dialog: [tokoh, en, id, ekspresi]. */
(function () {
  var N = window.NASKAH;
  N.tokoh.raja = 'King Crow';

  /* ===== BAB 2: The Dry Fields (Complication) ===== */
  N.bab2 = {
    nama: 'The Dry Fields',
    buka: { en: 'The path goes up the Story Mountain.', id: 'Jalan ini mendaki Gunung Cerita.' },
    bayu: {
      1: ['bayu', 'The King Crow is in the tallest tree. I know the way!', 'Raja Gagak ada di pohon tertinggi. Aku tahu jalannya!', 'senang'],
      2: ['bayu', 'I know every path in this village. Follow me!', 'Aku tahu semua jalan di desa ini. Ikuti aku!', 'senang'],
      3: ['bayu', 'I know every shortcut. But which way is best?', 'Aku tahu semua jalan pintas. Tapi jalan mana yang terbaik?', 'berpikir']
    },
    tanya: { en: 'Which way should we go?', id: 'Kita lewat jalan mana?' },
    jalur: {
      sawah: { nama: 'Through the paddies', pikir: { en: 'Cracked rice fields and a scarecrow.', id: 'Sawah retak dan orang-orangan sawah.' } },
      sungai: { nama: 'Along the dry river', pikir: { en: 'A dry river and old trees.', id: 'Sungai kering dan pohon-pohon tua.' } }
    },
    cari: { en: 'Find 3 clues on the way. Tap the shining spots.', id: 'Temukan 3 petunjuk di perjalanan. Ketuk titik yang bersinar.' },
    cariL3: { en: 'Lift the Story Lens to find 3 clues on the way.', id: 'Angkat Lensa Cerita untuk menemukan 3 petunjuk di perjalanan.' },
    lensaDulu: { en: 'Lift the Story Lens first, then tap the spot.', id: 'Angkat Lensa Cerita dulu, lalu ketuk titiknya.' },
    /* titik petunjuk per jalur: matahari (waktu), tempat, tersembunyi (bukti Bab 3) */
    titik: {
      matahari: { jenis: 'time', 1: { en: 'The sun is hot. It is the afternoon.', id: 'Mataharinya panas. Hari sudah sore.' }, 2: { en: 'The afternoon sun is hot. It is the dry season.', id: 'Matahari sore terasa panas. Ini musim kemarau.' }, 3: { en: 'The white sky burns. The dry season has stayed too long.', id: 'Langit putih menyengat. Kemarau sudah terlalu lama.' } },
      sawah: { jenis: 'place', 1: { en: 'The rice field is dry.', id: 'Sawahnya kering.' }, 2: { en: 'The paddies are dry and cracked.', id: 'Sawahnya kering dan retak.' }, 3: { en: 'The cracked paddies crunch under your feet.', id: 'Sawah yang retak berderak di bawah kakimu.' } },
      batu: { jenis: 'rahasia', 1: { en: 'A scarecrow. It chases birds.', id: 'Orang-orangan sawah. Ia mengusir burung.' }, 2: { en: 'A scarecrow stands in the field to chase the birds away.', id: 'Orang-orangan sawah berdiri untuk mengusir burung.' }, 3: { en: 'Near a scarecrow, someone has piled stones, ready to throw at birds.', id: 'Di dekat orang-orangan, seseorang menumpuk batu untuk melempari burung.' } },
      sungai: { jenis: 'place', 1: { en: 'The river is dry.', id: 'Sungainya kering.' }, 2: { en: 'There is no water in the river.', id: 'Tidak ada air di sungai.' }, 3: { en: 'The riverbed is cracked and silent.', id: 'Dasar sungai retak dan sunyi.' } },
      sarang: { jenis: 'rahasia', 1: { en: 'A crow. It looks hungry.', id: 'Seekor gagak. Ia tampak lapar.' }, 2: { en: 'A thin crow looks for food between the stones.', id: 'Gagak kurus mencari makan di antara batu.' }, 3: { en: 'In a dead tree above the river, every nest is empty.', id: 'Di pohon mati di atas sungai, semua sarang kosong.' } }
    },
    sudah3: { en: 'Three clues! Look, a page by the big tree.', id: 'Tiga petunjuk! Lihat, ada halaman di dekat pohon besar.' },
    jalan: { en: 'The page drew a path to the top!', id: 'Halaman itu menggambar jalan ke puncak!' },
    peta: { en: 'Put the setting on the story map.', id: 'Pasang latar cerita di peta cerita.' },
    papan: {
      jalur: { en: 'Choose a way up the mountain.', id: 'Pilih jalan mendaki gunung.' },
      cari: { en: 'Find 3 clues on the way.', id: 'Temukan 3 petunjuk di perjalanan.' },
      baca: { en: 'Read the page by the big tree.', id: 'Baca halaman di dekat pohon besar.' },
      peta: { en: 'Setting Explorer: where and when?', id: 'Penjelajah Latar: di mana dan kapan?' },
      lensa: { en: 'Story Lens: what did you learn?', id: 'Story Lens: apa yang kamu pelajari?' }
    }
  };

  /* ===== BAB 3: The Tallest Tree (Complication, puncak) ===== */
  N.bab3 = {
    nama: 'The Tallest Tree',
    angin: {
      1: { en: 'Whoosh! Something big flies over you. Your clue pages fly away!', id: 'Wus! Sesuatu yang besar terbang di atasmu. Halaman petunjukmu beterbangan!' },
      2: { en: 'WHOOSH! Something huge flies over your heads. Your Clue Notebook pages fly everywhere!', id: 'WUS! Sesuatu yang sangat besar terbang di atas kepala kalian. Halaman Buku Petunjuk beterbangan ke mana-mana!' },
      3: { en: 'WHOOSH! A huge dark shape sweeps over the hill. The wind from its wings scatters your Clue Notebook pages.', id: 'WUS! Bayangan gelap besar menyapu bukit. Angin dari sayapnya menerbangkan halaman Buku Petunjukmu.' }
    },
    urut: { en: 'Put your memories back in order.', id: 'Susun kembali ingatanmu sesuai urutan.' },
    batuJadi: { en: 'Each memory becomes a stepping stone!', id: 'Setiap ingatan menjadi batu pijakan!' },
    keputusan: { en: 'What should Nadia do?', id: 'Apa yang sebaiknya Nadia lakukan?' },
    pilih: {
      bicara: { nama: 'Talk to him and listen', pikir: ['nadia', 'Maybe he has a reason…', 'Mungkin dia punya alasan…'] },
      batu: { nama: 'Throw stones to scare him away', pikir: ['nadia', 'Hmm… will stones make him angrier?', 'Hmm… apakah batu akan membuatnya makin marah?'] },
      endap: { nama: 'Sneak up the tree and grab the seed', pikir: ['bayu', 'Is it fair to take it without asking?', 'Apakah adil mengambilnya tanpa bertanya?'] }
    },
    akibat: {
      batu: {
        1: [['narasi', 'You pick up a stone. The crows fly up: "Caw! Caw!" The King Crow is MORE angry.', 'Kamu memungut batu. Gagak-gagak terbang: "Kaak! Kaak!" Raja Gagak makin marah.'], ['nadia', 'Wait! Read his words again.', 'Tunggu! Baca lagi ucapannya.']],
        2: [['narasi', 'You pick up a stone. The crows scream and fly higher. The King Crow holds the seed tighter.', 'Kamu memungut batu. Gagak-gagak menjerit dan terbang lebih tinggi. Raja Gagak memegang benih lebih erat.'], ['nadia', "Stop! Let's read what he said again.", 'Berhenti! Ayo baca lagi ucapannya.']],
        3: [['narasi', 'You reach for a stone. The crows burst into the air. The King Crow pulls the seed deeper under his wing.', 'Kamu meraih batu. Gagak-gagak melesat ke udara. Raja Gagak menarik benih makin dalam ke bawah sayapnya.'], ['nadia', 'Wait. Read his words again. What is he really telling us?', 'Tunggu. Baca lagi ucapannya. Apa yang sebenarnya ia katakan?']]
      },
      endap: {
        2: [['narasi', 'You climb quietly… CRACK! A branch breaks. "Thieves!" the King Crow cries and flies higher.', 'Kamu memanjat diam-diam… KRAK! Dahan patah. "Pencuri!" teriak Raja Gagak, lalu terbang lebih tinggi.'], ['nadia', "Taking it without asking is not fair. Let's read his words again.", 'Mengambil tanpa bertanya itu tidak adil. Ayo baca lagi ucapannya.']],
        3: [['narasi', 'You creep up the trunk. A dry branch snaps. "Thieves!" the King Crow croaks, rising higher.', 'Kamu merayap di batang pohon. Dahan kering patah. "Pencuri!" Raja Gagak bersuara serak dan naik lebih tinggi.'], ['nadia', 'Grabbing it will not solve his problem. Read his words again.', 'Merebutnya tidak akan menyelesaikan masalahnya. Baca lagi ucapannya.']]
      }
    },
    benar: { en: "Good choice! Let's listen.", id: 'Pilihan bagus! Ayo dengarkan.' },
    dengar: {
      1: [['nadia', 'We want to listen.', 'Kami ingin mendengarkan.', 'senang'], ['raja', '…Hmm. My birds are hungry. That is all.', '…Hmm. Burung-burungku lapar. Itu saja.', 'curiga']],
      2: [['nadia', 'Please, tell us more.', 'Tolong ceritakan lebih banyak.', 'senang'], ['raja', 'My birds search the fields every day. But the farmers always chase us away. What can we eat?', 'Burung-burungku mencari di sawah setiap hari. Tapi petani selalu mengusir kami. Apa yang bisa kami makan?', 'sedih']],
      3: [['nadia', 'We will not hurt you. Tell us what happened.', 'Kami tidak akan menyakitimu. Ceritakan apa yang terjadi.', 'senang'], ['raja', 'Every season the stones fly. Every season the nests grow emptier. What would you do?', 'Setiap musim batu-batu melayang. Setiap musim sarang makin kosong. Apa yang akan kalian lakukan?', 'sedih']]
    },
    lensa: { en: 'Lift the Story Lens. Look closely at the King Crow.', id: 'Angkat Lensa Cerita. Perhatikan Raja Gagak baik-baik.' },
    lensaTokoh: { en: 'Tap the King Crow to read between the lines.', id: 'Ketuk Raja Gagak untuk membaca yang tersirat.' },
    papan: {
      urut: { en: 'Put your memories back in order.', id: 'Susun kembali ingatanmu sesuai urutan.' },
      baca: { en: 'Read the page under the tree.', id: 'Baca halaman di bawah pohon.' },
      pilih: { en: 'What should Nadia do?', id: 'Apa yang sebaiknya Nadia lakukan?' },
      tersirat: { en: 'Use the Story Lens: read between the lines.', id: 'Pakai Lensa Cerita: baca yang tersirat.' },
      lensa: { en: 'Story Lens: what did you learn?', id: 'Story Lens: apa yang kamu pelajari?' }
    }
  };

  /* ===== BAB 4: The Golden Seed (Resolution) ===== */
  N.bab4 = {
    nama: 'The Golden Seed',
    ide: { 1: ['nadia', 'Hmm… I have an idea!', 'Hmm… aku punya ide!', 'berpikir'], 2: ['nadia', 'Wait. I think I know how to help everyone.', 'Tunggu. Sepertinya aku tahu cara menolong semua.', 'berpikir'], 3: ['nadia', 'There must be a way for the fields to feed everyone.', 'Pasti ada cara agar sawah memberi makan semua.', 'berpikir'] },
    tanya: { 1: { en: "What is Nadia's idea?", id: 'Apa ide Nadia?' }, 2: { en: 'What is a fair idea for the farmers AND the birds?', id: 'Ide apa yang adil untuk petani DAN burung?' }, 3: { en: 'What is a fair idea for the farmers AND the birds?', id: 'Ide apa yang adil untuk petani DAN burung?' } },
    pilih: {
      bagi: { nama: { 1: 'Share a small part of the field with the birds', 2: 'Leave one corner of every field for the birds', 3: 'Leave one corner of every field for the birds' }, pikir: { en: 'Can both farmers and birds eat?', id: 'Bisakah petani dan burung sama-sama makan?' } },
      usir: { nama: { 1: 'Chase all the birds away', 2: 'Build more scarecrows and chase the birds away', 3: 'Build more scarecrows and chase the birds away' }, pikir: { en: 'Will the birds still be hungry?', id: 'Apakah burung-burung tetap lapar?' } },
      semua: { nama: { 2: 'Give all the rice to the birds', 3: 'Give all the rice to the birds' }, pikir: { en: 'What will the farmers eat?', id: 'Lalu petani makan apa?' } }
    },
    akibat: {
      usir: { 1: [['narasi', 'The birds are still hungry. The King Crow keeps the seed. Try again!', 'Burung-burung tetap lapar. Raja Gagak menyimpan benihnya. Coba lagi!']], 2: [['narasi', 'If the farmers chase the birds, the crows stay hungry. The King Crow will never give back the seed.', 'Jika petani mengusir burung, gagak tetap lapar. Raja Gagak tidak akan mengembalikan benih.']], 3: [['narasi', 'More scarecrows, more stones… and more hungry crows. The King Crow holds the seed even tighter.', 'Makin banyak orang-orangan, makin banyak batu… dan makin banyak gagak lapar. Raja Gagak memegang benih makin erat.']] },
      semua: { 2: [['narasi', "If the birds get all the rice, the farmers' families will go hungry.", 'Jika burung mendapat semua padi, keluarga petani akan kelaparan.'], ['bayu', 'That is not fair to us!', 'Itu tidak adil untuk kami!', 'khawatir']], 3: [['narasi', "The birds would feast, but every farmer's family would go hungry.", 'Burung akan berpesta, tetapi setiap keluarga petani akan kelaparan.'], ['bayu', 'That is not fair to us.', 'Itu tidak adil untuk kami.', 'khawatir']] }
    },
    benar: { en: 'You think like Nadia!', id: 'Kamu berpikir seperti Nadia!' },
    bendera: { en: 'Plant a paper flag in the corner of the field.', id: 'Tancapkan bendera kertas di sudut sawah.' },
    halaman: { en: 'A page landed by the flag!', id: 'Sebuah halaman jatuh di dekat bendera!' },
    panen: { en: 'Look! The golden seed wakes up the fields!', id: 'Lihat! Benih emas membangunkan sawah!' },
    gunung: { en: 'Build your Story Mountain.', id: 'Susun Gunung Ceritamu.' },
    papan: {
      ide: { en: 'Find a fair idea.', id: 'Temukan ide yang adil.' },
      bendera: { en: 'Plant the flag in the corner of the field.', id: 'Tancapkan bendera di sudut sawah.' },
      baca: { en: 'Read the page by the flag.', id: 'Baca halaman di dekat bendera.' },
      gunung: { en: 'Build your Story Mountain.', id: 'Susun Gunung Ceritamu.' },
      lensa: { en: 'Story Lens: what did you learn?', id: 'Story Lens: apa yang kamu pelajari?' }
    }
  };

  /* ===== EPILOG: Back in the Library (Reorientation) ===== */
  N.epilog = {
    nama: 'Back in the Library',
    tetua: { 1: ['tetua', 'Thank you! Tell our village the story!', 'Terima kasih! Ceritakan kisahnya kepada desa kami!', 'senang'], 2: ['tetua', 'Thank you, children! Please tell the village what happened, so we never forget.', 'Terima kasih, anak-anak! Ceritakan kepada desa apa yang terjadi, agar kami tidak pernah lupa.', 'senang'], 3: ['tetua', 'A story keeps a village wise. Tell us what happened, so we never forget.', 'Cerita menjaga desa tetap bijak. Ceritakan apa yang terjadi, agar kami tidak lupa.', 'tenang'] },
    panggung: { en: 'Walk onto the village stage.', id: 'Naiklah ke panggung desa.' },
    sorak: { en: 'The village cheers for your story!', id: 'Warga desa bersorak untuk ceritamu!' },
    halaman: { en: 'The last page is glowing.', id: 'Halaman terakhir bersinar.' },
    bulir: {
      1: { en: 'You are back in the library, too! Look, a golden grain in your hand!', id: 'Kamu juga kembali ke perpustakaan! Lihat, ada bulir emas di tanganmu!' },
      2: { en: 'The wind blows you back to the library, too. You open your hand. One golden grain shines in it!', id: 'Angin juga membawamu kembali ke perpustakaan. Kamu membuka tangan. Sebutir bulir emas bersinar di sana!' },
      3: { en: 'You land on the library floor beside the old book. In your hand, a single golden grain is shining.', id: 'Kamu mendarat di lantai perpustakaan di samping buku tua. Di tanganmu, sebutir bulir emas bersinar.' }
    },
    pamit: { en: 'Thank you for reading me home.', id: 'Terima kasih sudah membacaku sampai pulang.' },
    selesai: { en: 'Mission complete! You collected {n} golden grains. Bring them to the Class Rice Barn!', id: 'Misi selesai! Kamu mengumpulkan {n} bulir emas. Bawa ke Lumbung Padi Kelas!' },
    mirror: { en: 'Now, ask your teacher for the Mission Mirror card.', id: 'Sekarang, minta kartu Mission Mirror kepada gurumu.' },
    sertifikat: 'Story Explorer', sertifikatId: 'Penjelajah Cerita',
    papan: {
      cerita: { en: 'Tell the village what happened.', id: 'Ceritakan kepada desa apa yang terjadi.' },
      baca: { en: 'Read the last page.', id: 'Baca halaman terakhir.' },
      lensa: { en: 'Story Lens: the whole story.', id: 'Story Lens: cerita utuh.' }
    }
  };

  /* Checkpoint Guru dan Gleaning (bagian C) */
  N.checkpoint = {
    judul: { en: 'TEACHER TIME! Look at your teacher.', id: 'Waktunya Guru! Lihat ke gurumu.' },
    analogi: [{ en: 'Planting = Orientation', id: 'Menanam = Orientasi' }, { en: 'Dry season = Complication', id: 'Kemarau = Komplikasi' }, { en: 'Harvest = Resolution', id: 'Panen = Resolusi' }],
    kode: { en: 'Enter the code from your teacher to continue.', id: 'Masukkan kode dari gurumu untuk melanjutkan.' },
    salah: { en: 'Not the right code. Listen to your teacher.', id: 'Kodenya belum tepat. Dengarkan gurumu.' },
    gleaning: { en: 'Gleaning time! Pick up extra grains.', id: 'Waktunya memungut sisa panen! Kumpulkan bulir tambahan.' },
    kata: ['book', 'wind', 'seed', 'crow', 'hungry', 'share', 'brave', 'harvest']
  };

  /* Petunjuk Lensa Bab 3: Baca yang Tersirat (tinta dan gema di sekitar Raja Gagak) */
  N.lensa.bab3 = [
    { id: 'sayap', en: 'thin wings', id2: 'sayap kurus', pada: 'raja' },
    { id: 'sarang', en: 'empty nests', id2: 'sarang kosong', pada: 'sarang' },
    { id: 'gema', en: 'Memory: farmers chase the birds', id2: 'Kenangan: petani mengusir burung', pada: 'gema' }
  ];

  /* Story Lens 2-5 */
  N.storyLens[2] = { tahap: 'Complication',
    1: { judul: { en: 'COMPLICATION: something goes wrong! The golden seed is gone. Nothing can grow.', id: 'Komplikasi: muncul masalah! Benih emas hilang. Tidak ada yang bisa tumbuh.' }, poin: [{ en: 'SETTING. Where? the school library, a strange village, the dry fields, the tallest tree.', id: 'Latar. Di mana? perpustakaan sekolah, desa yang asing, sawah kering, pohon tertinggi.' }, { en: 'When? one afternoon.', id: 'Kapan? suatu sore.' }], bahasa: { en: 'Time words: One afternoon, Suddenly.', id: 'Kata waktu: suatu sore, tiba-tiba.' } },
    2: { judul: { en: 'COMPLICATION: the problem grows. There is no seed, no rice, and the fields are dry.', id: 'Komplikasi: masalahnya membesar. Tidak ada benih, tidak ada beras, dan sawah kering.' }, poin: [{ en: 'SETTING tells where and when: one afternoon, in a long dry season.', id: 'Latar memberi tahu di mana dan kapan: suatu sore, di musim kemarau panjang.' }, { en: 'The setting can make the problem worse!', id: 'Latar bisa membuat masalah makin berat!' }], bahasa: { en: 'Language spotlight: time connectives (That year, One afternoon, Suddenly).', id: 'Sorotan bahasa: kata penghubung waktu.' } },
    3: { judul: { en: 'COMPLICATION: the trouble deepens.', id: 'Komplikasi: masalahnya makin dalam.' }, poin: [{ en: 'The SETTING is not just a background: the long dry season makes everyone hungry and afraid.', id: 'Latar bukan sekadar latar belakang: kemarau panjang membuat semua lapar dan takut.' }, { en: 'Notice the details: cracked edges, white sky, brown fields, empty granaries.', id: 'Perhatikan detailnya: pematang retak, langit putih, sawah cokelat, lumbung kosong.' }], bahasa: { en: 'Language spotlight: time phrases (On Thursday, before long).', id: 'Sorotan bahasa: frasa waktu.' } },
    catatan: { en: 'Setting is WHERE and WHEN. It can make the problem bigger.', id: 'Latar adalah DI MANA dan KAPAN. Latar bisa membuat masalah makin besar.' } };
  N.storyLens[3] = { tahap: 'Complication', tahapKecil: 'THE PEAK',
    1: { judul: { en: 'COMPLICATION: the BIGGEST problem! The King Crow is angry. Nadia must choose: fight or listen?', id: 'Komplikasi: masalah TERBESAR! Raja Gagak marah. Nadia harus memilih: melawan atau mendengar?' }, poin: [{ en: 'READING BETWEEN THE LINES: the story does not say "The birds are sad."', id: 'Membaca yang tersirat: cerita tidak menulis "Burung-burung sedih."' }, { en: 'But they are hungry and chased away, so we can guess how they feel.', id: 'Tetapi mereka lapar dan diusir, jadi kita bisa menebak perasaan mereka.' }], bahasa: { en: 'Language spotlight: He said, "We are hungry!" (direct speech)', id: 'Sorotan bahasa: kalimat langsung.' } },
    2: { judul: { en: 'The complication reaches its PEAK.', id: 'Komplikasi mencapai PUNCAK.' }, poin: [{ en: 'To find feelings that are not written, look at what characters SAY ("Go away!"), what they DO, and WHY.', id: 'Untuk menemukan perasaan yang tidak ditulis, lihat yang tokoh KATAKAN, LAKUKAN, dan MENGAPA.' }], bahasa: { en: 'Language spotlight: past tense verbs (shouted, took, listened, understood).', id: 'Sorotan bahasa: kata kerja lampau.' } },
    3: { judul: { en: 'The PEAK of the complication: a choice between force and understanding.', id: 'PUNCAK komplikasi: pilihan antara kekerasan dan pengertian.' }, poin: [{ en: 'Details are clues: "thin wings", "empty nests", "If we cannot eat, nobody will."', id: 'Detail adalah petunjuk: sayap kurus, sarang kosong, dan ucapan Raja Gagak.' }, { en: 'Good readers connect clues to infer reasons and feelings.', id: 'Pembaca yang baik menghubungkan petunjuk untuk menyimpulkan alasan dan perasaan.' }], bahasa: { en: 'Language spotlight: reporting verbs in direct speech (said, whispered, croaked).', id: 'Sorotan bahasa: kata kerja pelapor dalam kalimat langsung.' } },
    catatan: { en: 'An angry character is not always bad. Ask: what does he need?', id: 'Tokoh yang marah belum tentu jahat. Tanyakan: apa yang ia butuhkan?' } };
  N.storyLens[4] = { tahap: 'Resolution',
    1: { judul: { en: 'RESOLUTION: the problem is solved!', id: 'Resolusi: masalahnya terpecahkan!' }, poin: [{ en: 'Nadia shares an idea. The King Crow gives back the seed.', id: 'Nadia membagikan ide. Raja Gagak mengembalikan benih.' }, { en: 'The rice grows again. Harvest!', id: 'Padi tumbuh lagi. Panen!' }], bahasa: { en: 'Language spotlight: past tense verbs (had, gave, grew).', id: 'Sorotan bahasa: kata kerja lampau (had, gave, grew).' } },
    2: { judul: { en: 'RESOLUTION: how is the problem solved? By listening and finding a fair idea.', id: 'Resolusi: bagaimana masalah terpecahkan? Dengan mendengar dan menemukan ide yang adil.' }, poin: [{ en: 'Characters can CHANGE: the King Crow was angry, then generous.', id: 'Tokoh bisa BERUBAH: Raja Gagak tadinya marah, lalu murah hati.' }], bahasa: { en: 'Language spotlight: time connectives (then, soon).', id: 'Sorotan bahasa: kata penghubung waktu.' } },
    3: { judul: { en: 'RESOLUTION: the conflict ends with understanding, not force.', id: 'Resolusi: konflik berakhir dengan pengertian, bukan kekerasan.' }, poin: [{ en: "Notice the King Crow's change: from guarding the seed to placing it in Nadia's palm.", id: 'Perhatikan perubahan Raja Gagak: dari menjaga benih sampai menaruhnya di telapak tangan Nadia.' }], bahasa: { en: 'Language spotlight: "For a long time" and "By the next morning" show time passing.', id: 'Sorotan bahasa: frasa yang menunjukkan waktu berlalu.' } },
    catatan: { en: 'Resolution is HOW the problem is solved. Going home comes next.', id: 'Resolusi adalah BAGAIMANA masalah terpecahkan. Pulang datang sesudahnya.' } };
  N.storyLens[5] = { tahap: 'Reorientation',
    1: { judul: { en: 'THE END. Nadia goes back to the library.', id: 'TAMAT. Nadia kembali ke perpustakaan.' }, poin: [{ en: 'Every story has 3 parts: Orientation, Complication, Resolution.', id: 'Setiap cerita punya 3 bagian: Orientasi, Komplikasi, Resolusi.' }], bahasa: { en: 'Language spotlight: Then… (Then the wind took Nadia back.)', id: 'Sorotan bahasa: Then (lalu).' } },
    2: { judul: { en: 'REORIENTATION: the ending brings the character home and shows what changed: a golden grain in her pocket!', id: 'Reorientasi: akhir cerita membawa tokoh pulang dan memperlihatkan perubahan: bulir emas di sakunya!' }, poin: [{ en: 'A narrative text has: Orientation, Complication, Resolution (and Reorientation).', id: 'Teks naratif punya: Orientasi, Komplikasi, Resolusi (dan Reorientasi).' }], bahasa: { en: 'Language spotlight: Suddenly, once more.', id: 'Sorotan bahasa: Suddenly, once more.' } },
    3: { judul: { en: 'REORIENTATION: the story returns to where it began, but something has changed.', id: 'Reorientasi: cerita kembali ke awal, tetapi ada yang berubah.' }, poin: [{ en: 'The golden grain makes us wonder: was it a dream?', id: 'Bulir emas membuat kita bertanya-tanya: apakah itu mimpi?' }, { en: 'Writers use endings to make readers think.', id: 'Penulis memakai akhir cerita untuk membuat pembaca berpikir.' }], bahasa: { en: 'Language spotlight: "She might have believed it was a dream, if not for…"', id: 'Sorotan bahasa: kalimat pengandaian.' } },
    catatan: { en: 'You read the whole story: Orientation, Complication, Resolution, Reorientation.', id: 'Kamu sudah membaca cerita utuh: Orientasi, Komplikasi, Resolusi, Reorientasi.' } };

  /* lencana tahap tumbuh padi (GDD §6) */
  N.lencana[2] = { nama: 'Setting Scout', tahap: 'Sprout', tahapId: 'Tunas', kalimat: { en: 'You can find where and when a story happens.', id: 'Kamu bisa menemukan di mana dan kapan cerita terjadi.' } };
  N.lencana[3] = { nama: 'Mind Reader', tahap: 'Young Rice', tahapId: 'Padi Muda', kalimat: { en: 'You can read feelings and reasons between the lines.', id: 'Kamu bisa membaca perasaan dan alasan yang tersirat.' } };
  N.lencana[4] = { nama: 'Story Builder', tahap: 'Golden Rice', tahapId: 'Padi Menguning', kalimat: { en: 'You can put a story into orientation, complication, and resolution.', id: 'Kamu bisa menyusun cerita ke orientasi, komplikasi, dan resolusi.' } };
  N.lencana[5] = { nama: 'Village Storyteller', tahap: 'Harvest', tahapId: 'Panen', kalimat: { en: 'You can retell the whole story with time words.', id: 'Kamu bisa menceritakan ulang seluruh cerita dengan kata waktu.' } };
})();
