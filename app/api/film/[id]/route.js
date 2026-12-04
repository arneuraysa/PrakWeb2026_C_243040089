import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmStore';

function cariFilm(id) {
  if (!/^[1-9]\d*$/.test(id)) return null;

  return (
    getSemuaFilm().find((film) => film.id === Number(id)) || null
  );
}

// GET /api/film/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { data: film },
    { status: 200 }
  );
}

// PATCH /api/film/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const fields = Object.keys(body);

    if (
      !fields.length ||
      fields.some(
        (field) =>
          !['judul', 'genre', 'tahun', 'rating', 'status'].includes(
            field
          )
      )
    ) {
      return NextResponse.json(
        {
          pesan:
            'Isi minimal satu field yang valid: judul, genre, tahun, rating, atau status.',
        },
        { status: 400 }
      );
    }

    const perubahan = { ...film };

    if ('judul' in body) {
      if (
        typeof body.judul !== 'string' ||
        !body.judul.trim()
      ) {
        return NextResponse.json(
          { pesan: 'Judul tidak boleh kosong.' },
          { status: 400 }
        );
      }

      perubahan.judul = body.judul.trim();
    }

    if ('genre' in body) {
      if (
        typeof body.genre !== 'string' ||
        !body.genre.trim()
      ) {
        return NextResponse.json(
          { pesan: 'Genre tidak boleh kosong.' },
          { status: 400 }
        );
      }

      perubahan.genre = body.genre.trim();
    }

    if ('tahun' in body) {
      if (
        !Number.isInteger(body.tahun) ||
        body.tahun < 1888 ||
        body.tahun > new Date().getFullYear()
      ) {
        return NextResponse.json(
          { pesan: 'Tahun film tidak valid.' },
          { status: 400 }
        );
      }

      perubahan.tahun = body.tahun;
    }

    if ('rating' in body) {
      if (
        typeof body.rating !== 'number' ||
        body.rating < 0 ||
        body.rating > 10
      ) {
        return NextResponse.json(
          { pesan: 'Rating harus berupa angka 0 sampai 10.' },
          { status: 400 }
        );
      }

      perubahan.rating = body.rating;
    }

    if ('status' in body) {
      if (
        !['Sudah Ditonton', 'Belum Ditonton'].includes(body.status)
      ) {
        return NextResponse.json(
          { pesan: 'Status film tidak valid.' },
          { status: 400 }
        );
      }

      perubahan.status = body.status;
    }

    Object.assign(film, perubahan);

    return NextResponse.json(
      {
        pesan: 'Data film berhasil diperbarui.',
        data: film,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/film/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(
    getSemuaFilm().filter((item) => item.id !== Number(id))
  );

  return NextResponse.json(
    { pesan: `Film dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}