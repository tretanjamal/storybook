/* Naskah khusus gim (bukan halaman cerita): narasi, dialog, keputusan, petunjuk Lensa, dan Story Lens. Sumber: docs/NASKAH.md bagian B.
   Halaman cerita ada di halaman.js (dihasilkan dari Appendix 1) dan tidak pernah disalin ke sini.
   Bentuk kalimat: { en, id }. Per level: { 1: {...}, 2: {...}, 3: {...} }. {name} = nama hero.
   Panjang kalimat: L1 <= 8 kata, L2 <= 12, L3 <= 18 (docs/NASKAH.md, Konvensi). */
window.NASKAH = {
  tokoh: { bulir: 'Bulir', narasi: 'Story', nadia: 'Nadia', bayu: 'Bayu', tetua: 'Village elder', penjual: 'Market seller', raja: 'King Crow' },

  /* ===== Hook layar judul (GDD §3) ===== */
  hook: {
    bulir: { en: 'You can read? Perfect. The wind stole our pages.', id: 'Kamu bisa membaca? Bagus. Angin mencuri halaman-halaman kami.' }
  },

  /* ===== PROLOG: The Old Book ===== */
  prolog: {
    buka: {
      1: { en: 'You are in the school library. It is the afternoon.', id: 'Kamu ada di perpustakaan sekolah. Hari sudah sore.' },
      2: { en: 'It is a quiet afternoon in the library of UPTD SMPN 2 Robatal.', id: 'Sore yang sepi di perpustakaan UPTD SMPN 2 Robatal.' },
      3: { en: 'The library of UPTD SMPN 2 Robatal is quiet. Everyone else has gone home.', id: 'Perpustakaan UPTD SMPN 2 Robatal sepi. Semua orang sudah pulang.' }
    },
    lensa: { en: 'Tap the Story Lens. It shows hidden clues.', id: 'Ketuk Lensa Cerita. Lensa memperlihatkan petunjuk tersembunyi.' },
    lensaLagi: { en: 'Look! The Lens shows words. Now tap a book.', id: 'Lihat! Lensa memperlihatkan kata-kata. Sekarang ketuk sebuah buku.' },
    cari: {
      1: { en: 'Find the OLD book. Tap it.', id: 'Temukan buku TUA. Ketuk bukunya.' },
      2: { en: 'Find the storybook called The Land of Golden Rice.', id: 'Temukan buku cerita berjudul The Land of Golden Rice.' },
      3: { en: 'Find the book on the lowest shelf with a faded cover.', id: 'Temukan buku di rak paling bawah yang sampulnya pudar.' }
    },
    benar: { en: 'You found it! The old book feels warm in your hands.', id: 'Kamu menemukannya! Buku tua itu terasa hangat di tanganmu.' },
    belum: { en: 'Not this one. Read the clue again.', id: 'Bukan yang ini. Baca lagi petunjuknya.' },
    bantu2: { en: 'Use the Story Lens. Read the words on the books.', id: 'Pakai Lensa Cerita. Baca kata-kata di buku.' },
    bantu3: { en: 'Here it is. Tap the glowing book.', id: 'Ini dia. Ketuk buku yang bersinar.' },
    /* Buku Petunjuk dikenalkan sebelum murid membaca halaman pertama; petunjuk pertama berasal dari pencarian buku tadi */
    buku: { en: 'Before you read, meet your Clue Notebook! Tap it.', id: 'Sebelum membaca, kenali Buku Petunjukmu! Ketuk bukunya.' },
    bukuTutup: { en: 'Your clues, character cards, and the words you tap are saved there. Open it any time!', id: 'Petunjuk, kartu tokoh, dan kata yang kamu ketuk tersimpan di sana. Buka kapan saja!' },
    petunjukBuku: {
      1: { en: 'The OLD book was in the school library.', id: 'Buku TUA itu ada di perpustakaan sekolah.' },
      2: { en: 'The old book is called The Land of Golden Rice.', id: 'Buku tua itu berjudul The Land of Golden Rice.' },
      3: { en: 'The old book was on the lowest shelf, with a faded cover.', id: 'Buku tua itu ada di rak paling bawah, sampulnya pudar.' }
    },
    buka2: { en: 'The book opens by itself. Read the first page.', id: 'Buku itu terbuka sendiri. Baca halaman pertama.' },
    lanjutHal: { en: 'There is one more page. Keep reading.', id: 'Masih ada satu halaman. Lanjutkan membaca.' },
    transisi: {
      1: { en: 'Whoosh! The wind pulls YOU into the book, too!', id: 'Wus! Angin juga menarik KAMU ke dalam buku!' },
      2: { en: 'Whoosh! A strong wind blows from YOUR book, too. It pulls you inside!', id: 'Wus! Angin kencang juga bertiup dari bukumu. Kamu tertarik ke dalam!' },
      3: { en: 'A warm wind rushes out of the pages in your hands, smelling of wet earth. The library disappears.', id: 'Angin hangat berembus dari halaman di tanganmu, berbau tanah basah. Perpustakaan menghilang.' }
    },
    misi: { en: 'YOUR MISSION: Help Nadia bring back the golden seed. Then you can go home.', id: 'MISIMU: Bantu Nadia mengembalikan benih emas. Setelah itu kamu bisa pulang.' },
    papan: {
      lensa: { en: 'Tap the Story Lens to look closely.', id: 'Ketuk Lensa Cerita untuk melihat lebih teliti.' },
      baca: { en: 'Read the old book.', id: 'Baca buku tua itu.' },
      buku: { en: 'Open your Clue Notebook.', id: 'Buka Buku Petunjukmu.' }
    }
  },

  /* tooltip tutorial, sekali saja, di halaman pertama yang dibaca */
  tutorial: [
    { en: 'Tap the speaker to listen.', id: 'Ketuk tombol suara untuk mendengarkan.', sasar: 'dengar' },
    { en: 'Tap a dotted word to see its meaning.', id: 'Ketuk kata bergaris titik untuk melihat artinya.', sasar: 'kata' }
  ],

  /* ===== BAB 1: A Strange Village (Orientation) ===== */
  bab1: {
    nama: 'A Strange Village',
    halo: { en: 'I am Bulir, a grain of the golden seed.', id: 'Aku Bulir, sebutir padi dari benih emas.' },
    cariHal: {
      1: { en: 'Find the glowing page. Tap it.', id: 'Temukan halaman yang bersinar. Ketuk.' },
      2: { en: 'A glowing page! Walk to it and tap it.', id: 'Ada halaman bersinar! Berjalanlah ke sana lalu ketuk.' },
      3: { en: 'One page landed in the yard. Go and read it.', id: 'Satu halaman jatuh di halaman rumah. Pergi dan bacalah.' }
    },
    jadiNyata: { en: 'The page came true! Look, a girl!', id: 'Halamannya jadi nyata! Lihat, ada seorang gadis!' },
    sapa: {
      1: [['nadia', 'Hello! I am Nadia. Who are you?', 'Halo! Aku Nadia. Kamu siapa?'], ['hero', 'I am {name}.', 'Aku {name}.'], ['nadia', "Let's find help!", 'Ayo cari bantuan!']],
      2: [['nadia', "Hi! I'm Nadia. Did the wind pull you in, too?", 'Hai! Aku Nadia. Kamu juga tertarik angin?'], ['hero', "Yes! I'm {name}.", 'Ya! Aku {name}.'], ['nadia', "Let's find someone who can help us.", 'Ayo cari orang yang bisa membantu kita.']],
      3: [['nadia', "You came through the book, too? I'm Nadia.", 'Kamu juga datang lewat buku itu? Aku Nadia.'], ['hero', "I'm {name}. This place looks like Robatal… but different.", 'Aku {name}. Tempat ini mirip Robatal… tapi berbeda.'], ['nadia', "Something is wrong here. Let's ask someone.", 'Ada yang tidak beres di sini. Ayo tanya seseorang.']]
    },
    tanya: { en: 'Who should we ask for help?', id: 'Kepada siapa kita minta tolong?' },
    tanyaJalan: { en: 'Walk to someone and ask.', id: 'Berjalanlah ke seseorang dan bertanya.' },
    /* gelembung pikiran L1/L2: ketukan pertama memperlihatkan, ketukan kedua mengonfirmasi */
    pikir: {
      bayu: { en: 'He is near the field.', id: 'Dia di dekat sawah.' },
      tetua: { en: 'Elders know old stories.', id: 'Tetua tahu cerita lama.' },
      penjual: { en: 'Sellers hear a lot of news.', id: 'Penjual mendengar banyak kabar.' }
    },
    yakin: { en: 'Ask', id: 'Tanya' },
    npc: {
      tetua: {
        1: { en: 'Our golden seed is gone. Ask Bayu. He knows the way.', id: 'Benih emas kami hilang. Tanya Bayu. Dia tahu jalannya.' },
        2: { en: 'Children, our golden seed is gone. Without it, our fields stay brown. Find Bayu, the farmer boy.', id: 'Anak-anak, benih emas kami hilang. Tanpa benih itu, sawah kami tetap cokelat. Carilah Bayu, anak petani.' },
        3: { en: 'The golden seed wakes up every harvest. Now it is gone, and our granaries are empty. Bayu can guide you.', id: 'Benih emas bangun setiap panen. Kini benih itu hilang, dan lumbung kami kosong. Bayu bisa menuntunmu.' }
      },
      penjual: {
        2: { en: 'Rice? I have no rice to sell! The fields are empty. And every day the farmers chase the crows away. Ask Bayu.', id: 'Beras? Aku tidak punya beras untuk dijual! Sawahnya kosong. Dan setiap hari para petani mengusir gagak. Tanya Bayu.' },
        3: { en: 'My baskets are empty. The farmers throw stones at the crows, but the fields are still bare. Ask Bayu. He knows what happened.', id: 'Keranjangku kosong. Para petani melempari gagak dengan batu, tapi sawah tetap gundul. Tanya Bayu. Dia tahu apa yang terjadi.' }
      },
      bayu: {
        1: { en: 'Hi. I am Bayu.', id: 'Hai. Aku Bayu.' },
        2: { en: "Hello. I'm Bayu. You look lost!", id: 'Halo. Aku Bayu. Kalian tampak tersesat!' },
        3: { en: "You are not from here, are you? I'm Bayu.", id: 'Kalian bukan dari sini, ya? Aku Bayu.' }
      },
      datang: {
        1: { en: 'This is Bayu.', id: 'Ini Bayu.', tokoh: 'bulir' },
        2: { en: 'Were you looking for me?', id: 'Kalian mencariku?', tokoh: 'bayu' },
        3: { en: 'Were you looking for me?', id: 'Kalian mencariku?', tokoh: 'bayu' }
      }
    },
    /* petunjuk yang masuk Buku Petunjuk */
    petunjuk: {
      tetua: { en: 'The golden seed makes the rice grow.', id: 'Benih emas membuat padi tumbuh.' },
      penjual: { 2: { en: 'The farmers chase the crows.', id: 'Para petani mengusir gagak.' }, 3: { en: 'The farmers throw stones at the crows.', id: 'Para petani melempari gagak dengan batu.' } },
      bayu: { en: 'The King Crow lives in the tallest tree.', id: 'Raja Gagak tinggal di pohon tertinggi.' }
    },
    halKedua: { en: 'Another page! It flew to Bayu.', id: 'Satu halaman lagi! Halaman itu terbang ke Bayu.' },
    pohon: { en: 'Look at the tallest tree on the hill!', id: 'Lihat pohon tertinggi di bukit!' },
    /* Kartu Tokoh */
    kartu: {
      1: { en: 'Lift the Story Lens. Look at Nadia.', id: 'Angkat Lensa Cerita. Lihat Nadia.' },
      2: { en: 'Lift the Story Lens. What do Nadia and Bayu say and do?', id: 'Angkat Lensa Cerita. Apa yang Nadia dan Bayu katakan dan lakukan?' },
      3: { en: 'Lift the Story Lens. Find each trait and prove it with the story.', id: 'Angkat Lensa Cerita. Temukan sifat tiap tokoh dan buktikan dengan cerita.' }
    },
    ketukTokoh: { en: 'Tap a character to make a card.', id: 'Ketuk seorang tokoh untuk membuat kartunya.' },
    kartuSelesai: { en: 'Two character cards! Great detective work.', id: 'Dua kartu tokoh! Kerja detektif yang hebat.' },
    papan: {
      cari: { en: 'Find the glowing page.', id: 'Temukan halaman yang bersinar.' },
      tanya: { en: 'Who can help Nadia? Walk to someone and ask.', id: 'Siapa yang bisa membantu Nadia? Datangi dan tanya.' },
      baca2: { en: 'Read the page near Bayu.', id: 'Baca halaman di dekat Bayu.' },
      kartu: { en: 'Use the Story Lens. Make character cards.', id: 'Pakai Lensa Cerita. Buat kartu tokoh.' },
      lensa: { en: 'Story Lens: what did you learn?', id: 'Story Lens: apa yang kamu pelajari?' }
    }
  },

  /* Petunjuk Lensa di dunia. jenis: tinta (frasa dari teks), aura (perasaan tokoh), gema (kejadian yang tidak diceritakan).
     level: level yang menampilkannya. ikon Explorer selalu terlihat; Guardian harus mencarinya dengan Lensa. */
  lensa: {
    prolog: {
      1: [{ id: 'tua', en: 'old', id2: 'tua', pada: 'bukuTua' }, { id: 'baru', en: 'new', id2: 'baru', pada: 'bukuBaru' }],
      2: [{ id: 'judul', en: 'The Land of Golden Rice', id2: 'Tanah Padi Emas', pada: 'bukuEmas' }, { id: 'angka', en: 'Fun with Numbers', id2: 'Asyik Berhitung', pada: 'bukuAngka' }, { id: 'bola', en: 'Football Stars', id2: 'Bintang Sepak Bola', pada: 'bukuBola' }],
      /* Guardian menggabungkan dua petunjuk: hanya satu buku yang pudar DAN ada di rak paling bawah */
      3: [{ id: 'bawah1', en: 'lowest shelf', id2: 'rak paling bawah', pada: 'rakBawah1' }, { id: 'bawah2', en: 'lowest shelf', id2: 'rak paling bawah', pada: 'rakBawah2' },
        { id: 'pudar1', en: 'faded cover', id2: 'sampul pudar', pada: 'bukuAtas' }, { id: 'pudar2', en: 'faded cover', id2: 'sampul pudar', pada: 'bukuTengah' },
        { id: 'pudar3', en: 'faded cover', id2: 'sampul pudar', pada: 'bukuPudar' }, { id: 'cerah', en: 'bright cover', id2: 'sampul cerah', pada: 'bukuCerah' }]
    },
    bab1: {
      1: [{ id: 'kosong', en: 'empty', id2: 'kosong', pada: 'sawah' }, { id: 'aneh', en: 'a strange village', id2: 'desa yang asing', pada: 'rumah' }],
      2: [{ id: 'cokelat', en: 'brown and empty', id2: 'cokelat dan kosong', pada: 'sawah' }, { id: 'aneh', en: 'a strange village', id2: 'desa yang asing', pada: 'rumah' }],
      3: [{ id: 'cokelat', en: 'The fields were brown', id2: 'Sawahnya cokelat', pada: 'sawah' }, { id: 'lumbung', en: 'the granaries were empty', id2: 'lumbungnya kosong', pada: 'lumbung' }, { id: 'pelan', en: 'spoke in low voices', id2: 'berbicara pelan', pada: 'warga' }]
    },
    /* Kartu Tokoh: tinta ucapan dan tindakan di atas tokoh */
    tokoh: {
      nadia: { 1: { en: 'often helped her grandmother', id: 'sering membantu neneknya' }, 2: { en: 'often helped her grandmother', id: 'sering membantu neneknya' }, 3: { en: 'walked with her grandmother', id: 'berjalan bersama neneknya' } },
      bayu: { 1: { en: '"Now nothing can grow."', id: '"Sekarang tidak ada yang bisa tumbuh."' }, 2: { en: '"Our golden seed is gone."', id: '"Benih emas kami hilang."' }, 3: { en: 'he whispered', id: 'dia berbisik' } }
    }
  },

  /* ===== Story Lens 1: ORIENTATION (B1-07) ===== */
  storyLens: {
    1: {
      tahap: 'Orientation',
      1: { judul: { en: 'The beginning of a story tells us WHO and WHERE.', id: 'Bagian awal cerita memperkenalkan SIAPA dan DI MANA.' },
        poin: [{ en: 'Who? Nadia, Grandmother, Bayu.', id: 'Siapa? Nadia, Nenek, Bayu.' }, { en: 'Where? Robatal, the school library, a strange village.', id: 'Di mana? Robatal, perpustakaan sekolah, desa yang asing.' }, { en: 'Oh no, a problem! The golden seed is gone.', id: 'Gawat, ada masalah! Benih emas hilang.' }],
        bahasa: { en: 'Words for characters: kind, sad, brave.', id: 'Kata untuk tokoh: baik hati, sedih, berani.' } },
      2: { judul: { en: 'ORIENTATION introduces the characters (who), the place (where) and the time (when).', id: 'ORIENTASI memperkenalkan tokoh (siapa), tempat (di mana), dan waktu (kapan).' },
        poin: [{ en: 'We learn what characters are like from what they SAY and DO.', id: 'Kita mengenal sifat tokoh dari yang mereka KATAKAN dan LAKUKAN.' }, { en: 'The COMPLICATION starts when Nadia\'s normal day ends: the wind pulls her into the book. Then the problem grows: the golden seed is gone.', id: 'KOMPLIKASI dimulai saat hari biasa Nadia berakhir: angin menariknya ke dalam buku. Lalu masalahnya membesar: benih emas hilang.' }],
        bahasa: { en: 'Language spotlight: adjectives (helpful, curious, worried).', id: 'Sorotan bahasa: kata sifat (suka menolong, ingin tahu, cemas).' } },
      3: { judul: { en: 'ORIENTATION sets the scene: who, where, when.', id: 'ORIENTASI menyiapkan panggung: siapa, di mana, kapan.' },
        poin: [{ en: 'Writers often SHOW feelings instead of telling them: "the villagers spoke in low voices."', id: 'Penulis sering MEMPERLIHATKAN perasaan, bukan menyebutkannya: "warga berbicara pelan."' }, { en: 'The COMPLICATION begins when the warm wind pulls Nadia out of her normal day. The vanished seed makes the trouble bigger.', id: 'KOMPLIKASI dimulai saat angin hangat menarik Nadia keluar dari hari biasanya. Benih yang lenyap membuat masalahnya makin besar.' }],
        bahasa: { en: 'Language spotlight: adjectives for traits (caring, curious, afraid).', id: 'Sorotan bahasa: kata sifat untuk watak (peduli, ingin tahu, takut).' } },
      catatan: { en: 'This story is about Nadia. You are the explorer who helps her.', id: 'Cerita ini tentang Nadia. Kamu adalah penjelajah yang membantunya.' }
    }
  },

  /* lencana per bab (tahap tumbuh padi) */
  lencana: {
    1: { nama: 'Character Spotter', tahap: 'Seed', tahapId: 'Benih', kalimat: { en: 'You can name the characters and prove what they are like.', id: 'Kamu bisa menyebut tokoh dan membuktikan sifat mereka.' } }
  }
};
