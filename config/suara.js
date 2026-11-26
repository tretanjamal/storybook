/* Suara perangkat (speechSynthesis) bahasa Inggris untuk teks cerita dan dialog. Rekaman suara guru (bila ada) didahulukan.
   jenis: p pria, w wanita; suara perangkat yang sejenis didahulukan. pitch: tinggi nada bila sejenis, pitchLain bila hanya ada suara lawan jenis.
   Banyak laptop sekolah hanya punya satu suara Inggris: kejelasan didahulukan, nada tidak dibuat ekstrem. Ubah angkanya di sini setelah didengarkan. */
window.SUARA = {
  bahasa: 'en-US',                      // cadangan: en-GB, lalu suara Inggris apa pun
  namaPria: /david|mark|guy|george|ryan|\bmale\b|daniel|james|fred/i,
  tundaPanggilan: 0.35,
  jedaPanggilan: 8,
  narasi: { jenis: 'w', pitch: 1, pitchLain: 1, rate: 0.92 },   // halaman cerita: sedikit lebih pelan untuk pembaca Fase D
  tokoh: {
    bulir: { jenis: 'w', pitch: 1.3, pitchLain: 1.5, rate: 1, panggilan: true },
    nadia: { jenis: 'w', pitch: 1.12, pitchLain: 1.35, rate: 0.95 },
    bayu: { jenis: 'p', pitch: 1.2, pitchLain: 1.0, rate: 0.98 },
    tetua: { jenis: 'p', pitch: 0.7, pitchLain: 0.6, rate: 0.85 },
    penjual: { jenis: 'w', pitch: 1.0, pitchLain: 1.1, rate: 1 },
    raja: { jenis: 'p', pitch: 0.55, pitchLain: 0.5, rate: 0.88 },
    hero_putri: { jenis: 'w', pitch: 1.2, pitchLain: 1.45, rate: 1 },
    hero_putra: { jenis: 'p', pitch: 1.15, pitchLain: 1.0, rate: 1 }
  }
};
