import { NextResponse } from 'next/server';
import { getSemuaFilm } from '@/lib/filmStore';

// GET /api/film?cari=interstellar&genre=Sci-Fi
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const kataKunci = (searchParams.get('cari') || '')
    .trim()
    .toLowerCase();

  const genre = (searchParams.get('genre') || '')
    .trim()
    .toLowerCase();

  let hasil = getSemuaFilm();

  if (kataKunci) {
    hasil = hasil.filter((film) =>
      film.judul.toLowerCase().includes(kataKunci)
    );
  }

  if (genre && genre !== 'semua') {
    hasil = hasil.filter(
      (film) => film.genre.toLowerCase() === genre
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 }
  );
}

// POST /api/film
export async function POST(request) {
  try {
    const body = await request.json();

    const judul =
      typeof body.judul === 'string' ? body.judul.trim() : '';

    const genre =
      typeof body.genre === 'string' ? body.genre.trim() : '';

    const tahun = Number(body.tahun);
    const rating = Number(body.rating);

    if (
      !judul ||
      !genre ||
      !Number.isInteger(tahun) ||
      tahun < 1888 ||
      tahun > new Date().getFullYear() ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 10
    ) {
      return NextResponse.json(
        {
          pesan:
            'Input tidak valid. Isi judul, genre, tahun (1888–tahun sekarang), dan rating (0–10).',
        },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();

    const idBaru = daftarFilm.length
      ? Math.max(...daftarFilm.map((film) => film.id)) + 1
      : 1;

    const filmBaru = {
      id: idBaru,
      judul,
      genre,
      tahun,
      rating,
      status: 'Belum Ditonton',
    };

    daftarFilm.push(filmBaru);

    return NextResponse.json(
      {
        pesan: 'Film berhasil ditambahkan.',
        data: filmBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}