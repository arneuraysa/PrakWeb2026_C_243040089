
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

const TAHUN_SEKARANG = 2026;

const formAwal = {
  judul: '',
  genre: 'Drama',
  tahun: String(TAHUN_SEKARANG),
  rating: '8',
};

const pilihanGenre = [
  'Semua',
  'Action',
  'Animasi',
  'Drama',
  'Sci-Fi',
  'Komedi',
  'Horor',
];

export default function KoleksiFilmClient() {
  const [film, setFilm] = useState([]);
  const [form, setForm] = useState(formAwal);
  const [cari, setCari] = useState('');
  const [genre, setGenre] = useState('Semua');
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [pesan, setPesan] = useState('');
  const [error, setError] = useState('');

  const ambilFilm = useCallback(async () => {
    setSedangMemuat(true);
    setError('');

    try {
      const params = new URLSearchParams();

      if (cari.trim()) params.set('cari', cari.trim());
      if (genre !== 'Semua') params.set('genre', genre);

      const res = await fetch(`/api/film?${params.toString()}`);
      const hasil = await res.json();

      if (!res.ok) {
        throw new Error(hasil.pesan || 'Gagal mengambil data film.');
      }

      setFilm(hasil.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSedangMemuat(false);
    }
  }, [cari, genre]);

  useEffect(() => {
    ambilFilm();
  }, [ambilFilm]);

  const totalDitonton = useMemo(
    () => film.filter((item) => item.status === 'Sudah Ditonton').length,
    [film]
  );

  const totalBelumDitonton = film.length - totalDitonton;

  async function tambahFilm(event) {
    event.preventDefault();
    setPesan('');
    setError('');

    try {
      const res = await fetch('/api/film', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tahun: Number(form.tahun),
          rating: Number(form.rating),
        }),
      });

      const hasil = await res.json();

      if (!res.ok) throw new Error(hasil.pesan);

      setPesan(hasil.pesan);
      setForm(formAwal);
      await ambilFilm();
    } catch (err) {
      setError(err.message);
    }
  }

  async function ubahStatus(item) {
    const statusBaru =
      item.status === 'Sudah Ditonton'
        ? 'Belum Ditonton'
        : 'Sudah Ditonton';

    try {
      const res = await fetch(`/api/film/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: statusBaru }),
      });

      const hasil = await res.json();

      if (!res.ok) throw new Error(hasil.pesan);

      setPesan(hasil.pesan);
      await ambilFilm();
    } catch (err) {
      setError(err.message);
    }
  }

  async function ubahRating(item) {
    const nilai = window.prompt(
      `Masukkan rating baru untuk ${item.judul} (0–10):`,
      String(item.rating)
    );

    if (nilai === null) return;

    const rating = Number(nilai);

    if (!Number.isFinite(rating)) {
      setError('Rating harus berupa angka.');
      return;
    }

    try {
      const res = await fetch(`/api/film/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating }),
      });

      const hasil = await res.json();

      if (!res.ok) throw new Error(hasil.pesan);

      setPesan(hasil.pesan);
      await ambilFilm();
    } catch (err) {
      setError(err.message);
    }
  }

  async function hapusFilm(item) {
    if (!window.confirm(`Hapus film "${item.judul}"?`)) return;

    try {
      const res = await fetch(`/api/film/${item.id}`, {
        method: 'DELETE',
      });

      const hasil = await res.json();

      if (!res.ok) throw new Error(hasil.pesan);

      setPesan(hasil.pesan);
      await ambilFilm();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-9 pb-8">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-7 text-white shadow-xl md:p-11">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest text-indigo-100">
            🎬 MY PERSONAL MOVIE COLLECTION
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            Semua Film Favorit,
            <span className="block text-violet-300">
              Dalam Satu Tempat.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
            Simpan film favoritmu, temukan tontonan berikutnya,
            dan buat daftar film yang ingin kamu nikmati.
          </p>

          <a
            href="#koleksi"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-950 transition hover:bg-indigo-100"
          >
            Lihat Koleksi Film
            <span>→</span>
          </a>
        </div>

        <div className="relative mt-9 flex items-center gap-3 border-t border-white/15 pt-6 md:absolute md:bottom-10 md:right-10 md:mt-0 md:border-0 md:pt-0">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl backdrop-blur">
            🍿
          </div>
          <div>
            <p className="text-sm font-bold">Your Movie Space</p>
            <p className="text-xs text-indigo-200">
              Watch, collect, and enjoy.
            </p>
          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Film Ditampilkan
            </span>
            <span className="text-2xl">🎞️</span>
          </div>
          <p className="mt-3 text-3xl font-black text-indigo-950">
            {film.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Jumlah hasil koleksi
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Sudah Ditonton
            </span>
            <span className="text-2xl">🍿</span>
          </div>
          <p className="mt-3 text-3xl font-black text-emerald-600">
            {totalDitonton}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Film yang sudah selesai ditonton
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Belum Ditonton
            </span>
            <span className="text-2xl">⏳</span>
          </div>
          <p className="mt-3 text-3xl font-black text-amber-500">
            {totalBelumDitonton}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Masuk daftar tontonan berikutnya
          </p>
        </div>
      </section>

      {/* FORM TAMBAH FILM */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
            ➕
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Tambahkan Film
            </h2>
            <p className="text-sm text-slate-500">
              Masukkan film yang ingin kamu simpan.
            </p>
          </div>
        </div>

        <form onSubmit={tambahFilm} className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Judul Film
            </label>
            <input
              required
              value={form.judul}
              onChange={(e) =>
                setForm({ ...form, judul: e.target.value })
              }
              placeholder="Contoh: Interstellar"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Genre
            </label>
            <select
              value={form.genre}
              onChange={(e) =>
                setForm({ ...form, genre: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500"
            >
              {pilihanGenre
                .filter((item) => item !== 'Semua')
                .map((item) => (
                  <option key={item}>{item}</option>
                ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Tahun Rilis
            </label>
            <input
              required
              type="number"
              min="1888"
              max={TAHUN_SEKARANG}
              value={form.tahun}
              onChange={(e) =>
                setForm({ ...form, tahun: e.target.value })
              }
              placeholder="Contoh: 2024"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Rating Film
            </label>
            <input
              required
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: e.target.value })
              }
              placeholder="Contoh: 8.5"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="mt-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-indigo-800 md:col-span-2"
          >
            + Simpan ke Koleksi
          </button>
        </form>
      </section>

      {/* DAFTAR KOLEKSI */}
      <section id="koleksi" className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-indigo-600">
              YOUR WATCHLIST
            </p>
            <h2 className="mt-1 text-2xl font-black text-slate-900">
              Koleksi Film Saya
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Kelola dan temukan film favoritmu.
            </p>
          </div>
          <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
            {film.length} Film
          </span>
        </div>

        {/* PENCARIAN */}
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
            🔍
          </span>
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari judul film..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm outline-none transition focus:border-indigo-400"
          />
        </div>

        {/* FILTER GENRE */}
        <div className="flex flex-wrap gap-2">
          {pilihanGenre.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGenre(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                genre === item
                  ? 'bg-indigo-700 text-white shadow-md'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PESAN */}
        {pesan && (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            ✓ {pesan}
          </p>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* KARTU FILM */}
        {sedangMemuat ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            Sedang memuat koleksi film...
          </div>
        ) : film.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white px-6 py-14 text-center">
            <div className="text-5xl">🎬</div>
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Film belum ditemukan
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Coba ubah pencarian atau tambahkan film baru ke koleksimu.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {film.map((item, index) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-violet-200">
                  <span className="text-6xl transition duration-300 group-hover:scale-110">
                    {['🎥', '🍿', '🎞️', '🎬', '🌟'][index % 5]}
                  </span>

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-indigo-800">
                    {item.genre}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-amber-600 shadow-sm">
                    ⭐ {Number(item.rating).toFixed(1)}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-black text-slate-900">
                    {item.judul}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Tahun {item.tahun}
                  </p>

                  <div className="mt-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                        item.status === 'Sudah Ditonton'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.status === 'Sudah Ditonton'
                        ? '✓ Sudah Ditonton'
                        : '◷ Belum Ditonton'}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                    <button
                      onClick={() => ubahStatus(item)}
                      className="rounded-lg bg-indigo-50 px-2 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      Status
                    </button>

                    <button
                      onClick={() => ubahRating(item)}
                      className="rounded-lg bg-amber-50 px-2 py-2.5 text-xs font-bold text-amber-700 transition hover:bg-amber-100"
                    >
                      Rating
                    </button>

                    <button
                      onClick={() => hapusFilm(item)}
                      className="rounded-lg bg-red-50 px-2 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER BERANDA */}
      <section className="rounded-3xl bg-indigo-950 px-6 py-8 text-center text-white">
        <div className="text-3xl">🍿</div>
        <h2 className="mt-3 text-xl font-black">
          Setiap Film Punya Cerita
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-indigo-200">
          Simpan film yang ingin kamu tonton dan nikmati
          pengalaman mengelola koleksi film bersama CineList.
        </p>
      </section>
    </div>
  );
}
