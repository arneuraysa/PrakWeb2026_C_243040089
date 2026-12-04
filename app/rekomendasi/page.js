
function bersihkanSinopsis(teks) {
  if (!teks) return 'Belum ada sinopsis untuk tontonan ini.';

  return teks
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'");
}

function pilihEmoji(genres = []) {
  if (genres.includes('Drama')) return '🎭';
  if (genres.includes('Science-Fiction')) return '🚀';
  if (genres.includes('Action')) return '⚔️';
  if (genres.includes('Comedy')) return '😂';
  if (genres.includes('Horror')) return '👻';
  if (genres.includes('Fantasy')) return '🪄';
  return '🎬';
}

export default async function RekomendasiPage() {
  const response = await fetch(
    'https://api.tvmaze.com/shows?page=0',
    { cache: 'no-store' }
  );

  if (!response.ok) {
    throw new Error('Gagal mengambil data dari API TVmaze.');
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Data rekomendasi tidak tersedia.');
  }

  const daftarRekomendasi = data.slice(0, 10);

  const unggulan = daftarRekomendasi[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-indigo-900 to-violet-800 p-7 text-white shadow-lg md:p-10">
        <p className="text-sm font-bold tracking-widest text-indigo-200">
          ✨ CINELIST RECOMMENDATION
        </p>

        <h1 className="mt-3 text-3xl font-black md:text-4xl">
          Temukan Tontonan Terbaik
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-indigo-100">
          Temukan berbagai rekomendasi serial dari berbagai genre
          melalui data API publik TVmaze.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
            🎬 10 Rekomendasi
          </span>
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
            ⭐ Rating API
          </span>
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
            🍿 Berbagai Genre
          </span>
        </div>
      </section>

      {/* Tontonan Unggulan */}
      <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-200 text-7xl md:w-48">
            {pilihEmoji(unggulan.genres)}
          </div>

          <div className="flex-1">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
              TONTONAN UNGGULAN
            </span>

            <h2 className="mt-3 text-2xl font-black text-slate-900">
              {unggulan.name}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {unggulan.premiered?.slice(0, 4) || 'Tahun tidak tersedia'}
              {' · '}
              {unggulan.genres?.join(', ') || 'Genre tidak tersedia'}
              {' · ⭐ '}
              {unggulan.rating?.average ?? 'Belum ada rating'}
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {bersihkanSinopsis(unggulan.summary)}
            </p>
          </div>
        </div>
      </section>

      {/* Daftar Rekomendasi */}
      <section>
        <div className="mb-5">
          <h2 className="text-2xl font-black text-slate-900">
            🏆 Rekomendasi Tontonan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Data diambil langsung dari API publik TVmaze.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftarRekomendasi.map((item, index) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-violet-200">
                <span className="text-7xl transition group-hover:scale-110">
                  {pilihEmoji(item.genres)}
                </span>

                <span className="absolute left-4 top-4 rounded-full bg-indigo-950 px-3 py-1 text-xs font-bold text-white">
                  #{index + 1}
                </span>

                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-amber-600 shadow-sm">
                  ⭐ {item.rating?.average ?? '-'}
                </span>
              </div>

              <div className="p-5">
                <h3 className="min-h-12 text-lg font-bold text-slate-900">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {item.premiered?.slice(0, 4) || 'Tahun tidak tersedia'}
                  {' · '}
                  {item.genres?.join(', ') || 'Genre tidak tersedia'}
                </p>

                <details className="mt-4 border-t border-slate-100 pt-3">
                  <summary className="cursor-pointer text-sm font-bold text-indigo-700 hover:text-indigo-900">
                    Lihat Detail
                  </summary>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {bersihkanSinopsis(item.summary)}
                  </p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Penutup */}
      <section className="rounded-2xl bg-indigo-50 p-6 text-center">
        <h2 className="text-lg font-bold text-indigo-950">
          Sudah Menemukan Tontonan Favoritmu?
        </h2>

        <p className="mt-2 text-sm text-indigo-800">
          Jangan lupa tambahkan pilihanmu ke halaman Koleksi Film!
        </p>
      </section>
    </div>
  );
}
