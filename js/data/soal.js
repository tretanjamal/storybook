/* Bank soal tetap (docs/NASKAH.md bagian B). Tiap soal bertag keterampilan untuk Catatan Guru.
   bukti: kalimat di halaman cerita level itu (diuji ada di HALAMAN). Disorot pada bantuan tingkat 2.
   pilihan.umpan: umpan balik khusus untuk pengecoh dari miskonsepsi nyata. mis: kode miskonsepsi (GDD §9).
   jenis 'pilih' (bawaan) atau 'pasang' (memasangkan tokoh dengan deskripsi, ketuk-lalu-ketuk). untuk: tokoh yang ditanyakan (Kartu Tokoh). */
window.SOAL = {
  /* Prolog P-01: mencari buku tua di perpustakaan (sasaran 3D, bukan kartu) */
  prolog: {
    1: { benar: 'bukuTua', buku: ['bukuTua', 'bukuBaru'] },
    2: { benar: 'bukuEmas', buku: ['bukuEmas', 'bukuAngka', 'bukuBola'] },
    3: { benar: 'bukuPudar', buku: ['bukuAtas', 'bukuCerah', 'bukuPudar', 'bukuTengah'] }
  },

  /* Bab 1, tantangan Who's Who? (B1-06) */
  bab1: {
    1: [
      { id: 'E1', tag: 'tokoh', untuk: 'nadia', tanya: { en: 'Who is the girl from UPTD SMPN 2 Robatal?', id: 'Siapa gadis dari UPTD SMPN 2 Robatal?' },
        pilihan: [{ t: 'Nadia', gambar: 'nadia', benar: true }, { t: 'Grandmother', gambar: 'nenek', umpan: { en: 'Grandmother is not a student. Who studies at the school?', id: 'Nenek bukan murid. Siapa yang bersekolah di sana?' } }],
        bukti: { hal: 'P-02a', kalimat: 'Nadia was a student at UPTD SMPN 2 Robatal.' } },
      { id: 'E2', tag: 'sifat-bukti', untuk: 'nadia', tanya: { en: 'Nadia often helped her grandmother. Nadia is…', id: 'Nadia sering membantu neneknya. Nadia itu…' },
        pilihan: [{ t: 'kind', gambar: 'wajah_baik', benar: true }, { t: 'angry', gambar: 'wajah_marah', umpan: { en: 'Look at what Nadia does. She helps.', id: 'Lihat yang Nadia lakukan. Dia membantu.' } }],
        bukti: { hal: 'P-02a', kalimat: 'She often helped her grandmother in the rice field.' } },
      { id: 'E3', tag: 'tokoh', untuk: 'bayu', tanya: { en: 'Who said, "The King Crow took our golden seed"?', id: 'Siapa yang berkata, "Raja Gagak mengambil benih emas kami"?' },
        pilihan: [{ t: 'Bayu', gambar: 'bayu', benar: true }, { t: 'Grandmother', gambar: 'nenek', umpan: { en: 'Grandmother is at home in Robatal, in the real world. Who lives in the village inside the book?', id: 'Nenek ada di rumah di Robatal, di dunia nyata. Siapa yang tinggal di desa di dalam buku?' } }],
        bukti: { hal: 'B1-05', kalimat: 'A boy named Bayu said, "The King Crow took our golden seed.' } },
      { id: 'E4', tag: 'inferensi-perasaan', untuk: 'bayu', tanya: { en: '"Now nothing can grow." How does Bayu feel?', id: '"Sekarang tidak ada yang bisa tumbuh." Bagaimana perasaan Bayu?' },
        pilihan: [{ t: 'sad', gambar: 'wajah_sedih', benar: true }, { t: 'happy', gambar: 'wajah_gembira', mis: 'tersurat', umpan: { en: 'Would a happy boy say "Now nothing can grow"? Look at his words.', id: 'Apakah anak yang gembira berkata "Sekarang tidak ada yang bisa tumbuh"? Lihat kata-katanya.' } }],
        bukti: { hal: 'B1-05', kalimat: 'Now nothing can grow."' } }
    ],
    2: [
      { id: 'T1', tag: 'tokoh', untuk: 'nadia', jenis: 'pasang', tanya: { en: 'Match each character to the right description.', id: 'Pasangkan tiap tokoh dengan deskripsi yang tepat.' },
        pasangan: [
          { tokoh: 'Nadia', gambar: 'nadia', des: 'a student at UPTD SMPN 2 Robatal', desId: 'siswi UPTD SMPN 2 Robatal' },
          { tokoh: 'Bayu', gambar: 'bayu', des: 'a farmer boy in the strange village', desId: 'anak petani di desa yang asing' },
          { tokoh: 'The King Crow', gambar: 'raja', des: 'the bird who took the golden seed', desId: 'burung yang mengambil benih emas' }
        ],
        bukti: { hal: 'P-02a', kalimat: 'She studied at UPTD SMPN 2 Robatal' } },
      { id: 'T2', tag: 'sifat-bukti', untuk: 'nadia', tanya: { en: '"Nadia often helped her grandmother in their small rice field after school." What does this show about Nadia?', id: 'Apa yang ditunjukkan kalimat ini tentang Nadia?' },
        pilihan: [{ t: 'She is helpful.', benar: true }, { t: 'She is lazy.', umpan: { en: 'A lazy person does not help after school.', id: 'Orang malas tidak membantu sepulang sekolah.' } }, { t: 'She is rude.', umpan: { en: 'Helping Grandmother is not rude.', id: 'Membantu Nenek bukan sikap kasar.' } }],
        bukti: { hal: 'P-02a', kalimat: 'often helped her grandmother in their small rice field after school.' } },
      { id: 'T3', tag: 'sifat-bukti', untuk: 'nadia', tanya: { en: 'Nadia found an old storybook and opened it. Which word describes Nadia?', id: 'Nadia menemukan buku cerita tua lalu membukanya. Kata apa yang menggambarkan Nadia?' },
        pilihan: [{ t: 'curious', benar: true }, { t: 'bored', umpan: { en: 'A bored person does not open a new book.', id: 'Orang yang bosan tidak membuka buku baru.' } }, { t: 'angry', umpan: { en: 'Nothing in the sentence shows anger.', id: 'Tidak ada yang menunjukkan marah di kalimat itu.' } }],
        bukti: { hal: 'P-02b', kalimat: 'found an old storybook called The Land of Golden Rice. When she opened it' } },
      { id: 'T4', tag: 'inferensi-perasaan', untuk: 'bayu', tanya: { en: 'Bayu said, "Our golden seed is gone. Without it, nothing can grow." How does Bayu feel?', id: 'Bagaimana perasaan Bayu?' },
        pilihan: [{ t: 'worried', benar: true }, { t: 'excited', mis: 'tersurat', umpan: { en: 'Bayu says the seed is gone and nothing can grow. Is that exciting news?', id: 'Bayu bilang benihnya hilang dan tidak ada yang bisa tumbuh. Apakah itu kabar menyenangkan?' } }, { t: 'sleepy', umpan: { en: 'Bayu is talking about a big problem.', id: 'Bayu sedang membicarakan masalah besar.' } }],
        bukti: { hal: 'B1-05', kalimat: '"Our golden seed is gone. Without it, nothing can grow.' } }
    ],
    3: [
      { id: 'G1a', tag: 'sifat-bukti', untuk: 'nadia', tanya: { en: 'Which word describes Nadia best?', id: 'Kata mana yang paling tepat menggambarkan Nadia?' },
        pilihan: [{ t: 'caring', benar: true }, { t: 'careless', umpan: { en: 'Look at how she spends every afternoon.', id: 'Lihat bagaimana dia menghabiskan setiap sore.' } }, { t: 'proud', umpan: { en: 'Nothing shows that she thinks she is better.', id: 'Tidak ada yang menunjukkan dia merasa lebih hebat.' } }],
        bukti: { hal: 'P-02a', kalimat: 'Every afternoon after school, Nadia walked with her grandmother' } },
      { id: 'G1b', tag: 'sifat-bukti', untuk: 'nadia', tanya: { en: 'Which sentence proves it?', id: 'Kalimat mana yang membuktikannya?' },
        pilihan: [{ t: '"Every afternoon after school, Nadia walked with her grandmother along the cracked edges of their rice field…"', benar: true },
          { t: '"…while the rest of the class hurried home…"', umpan: { en: 'This is about the class, not about Nadia caring.', id: 'Ini tentang teman sekelas, bukan kepedulian Nadia.' } },
          { t: '"…the villagers spoke in low voices."', umpan: { en: 'This describes the villagers, not Nadia.', id: 'Ini menggambarkan warga, bukan Nadia.' } }],
        bukti: { hal: 'P-02a', kalimat: 'Every afternoon after school, Nadia walked with her grandmother along the cracked edges of their rice field' } },
      { id: 'G2', tag: 'inferensi-alasan', untuk: 'nadia', tanya: { en: 'Grandmother said, "Rice is patient, but even patience needs water." What does she mean?', id: 'Apa maksud Nenek?' },
        pilihan: [{ t: 'The rice can wait, but it cannot grow without rain.', benar: true }, { t: 'Rice grows faster in the dry season.', umpan: { en: 'The plants "struggle" in the dry season.', id: 'Tanaman "bersusah payah" di musim kemarau.' } }, { t: 'Grandmother is tired of rice.', umpan: { en: 'She is talking about the rice plants and water.', id: 'Dia membicarakan tanaman padi dan air.' } }],
        bukti: { hal: 'P-02a', kalimat: '"Rice is patient," her grandmother said, "but even patience needs water."' } },
      { id: 'G3', tag: 'inferensi-perasaan', untuk: 'bayu', tanya: { en: '"The villagers spoke in low voices." What does this show about the village?', id: 'Apa yang ditunjukkan kalimat ini tentang desa itu?' },
        pilihan: [{ t: 'The people are worried and sad.', benar: true }, { t: 'The people are having a party.', mis: 'tersurat', umpan: { en: 'People at a party are not quiet. The writer shows a feeling.', id: 'Orang berpesta tidak pelan. Penulis memperlihatkan perasaan.' } }, { t: 'The people are angry with Nadia.', umpan: { en: 'Nadia has just arrived. They are quiet about their own problem.', id: 'Nadia baru tiba. Mereka pelan karena masalah mereka sendiri.' } }],
        bukti: { hal: 'B1-01', kalimat: 'the villagers spoke in low voices.' } },
      { id: 'G4', tag: 'inferensi-alasan', untuk: 'bayu', tanya: { en: 'Bayu "whispered, glancing at the tallest tamarind tree on the hill." Why did he whisper?', id: 'Mengapa Bayu berbisik?' },
        pilihan: [{ t: 'He was afraid the King Crow might hear him.', benar: true }, { t: 'He had a sore throat.', umpan: { en: 'Look where he glanced: the tree of the King Crow.', id: 'Lihat ke mana dia melirik: pohon Raja Gagak.' } }, { t: 'He was telling a joke.', umpan: { en: 'The seed has vanished. It is not a joke.', id: 'Benihnya lenyap. Itu bukan lelucon.' } }],
        bukti: { hal: 'B1-05', kalimat: '"The King Crow took it," he whispered, glancing at the tallest tamarind tree on the hill.' } }
    ]
  },

  /* umpan balik standar (docs/NASKAH.md, Konvensi) */
  umpan: {
    benar: { en: 'Yes! The story says: "{bukti}"', id: 'Benar! Ceritanya berkata: "{bukti}"' },
    belum: { en: 'Not yet. Look at the highlighted sentence and try again.', id: 'Belum tepat. Baca lagi kalimat yang disorot, lalu coba lagi.' },
    dorong: { en: 'Almost! Think about what the story says.', id: 'Hampir! Pikirkan apa kata ceritanya.' },
    peraga: { en: 'Watch: this sentence shows the answer.', id: 'Perhatikan: kalimat ini menunjukkan jawabannya.' },
    ulang: { en: 'One more time, the same idea.', id: 'Sekali lagi, dengan ide yang sama.' },
    tersurat: { en: 'The story does not say it. Look at what they say and do.', id: 'Ceritanya tidak menyebutnya. Lihat yang mereka katakan dan lakukan.' },
    /* kelompok O-C-R: kotak yang keliru (bukan) + pertanyaan penuntun ke bagian yang benar (tanya) */
    kat: {
      bukan: { o: { en: 'This card is not about who, where or when.', id: 'Kartu ini bukan tentang siapa, di mana, atau kapan.' }, c: { en: 'Nothing goes wrong in this card.', id: 'Tidak ada yang salah di kartu ini.' }, r: { en: 'Nothing gets solved in this card.', id: 'Tidak ada yang terselesaikan di kartu ini.' } },
      tanya: { o: { en: 'Does it tell who, where or when?', id: 'Apakah kartu ini menceritakan siapa, di mana, atau kapan?' }, c: { en: 'Does something go wrong here?', id: 'Apakah ada yang salah di sini?' }, r: { en: 'Is a problem solved here?', id: 'Apakah ada masalah yang selesai di sini?' } }
    }
  }
};
