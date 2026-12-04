const dataAwal = [
  {
    id: 1,
    judul: 'Interstellar',
    genre: 'Sci-Fi',
    tahun: 2014,
    rating: 8.7,
    status: 'Belum Ditonton',
  },
  {
    id: 2,
    judul: 'Spirited Away',
    genre: 'Animasi',
    tahun: 2001,
    rating: 8.6,
    status: 'Sudah Ditonton',
  },
  {
    id: 3,
    judul: 'The Dark Knight',
    genre: 'Action',
    tahun: 2008,
    rating: 9.0,
    status: 'Belum Ditonton',
  },
];

// Penyimpanan sementara di memori server untuk kebutuhan praktikum.
if (!globalThis.daftarFilmStore) {
  globalThis.daftarFilmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmStore = daftarBaru;
}