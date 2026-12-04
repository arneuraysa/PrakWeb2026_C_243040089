import Link from 'next/link';
import { notFound } from 'next/navigation';

function bersihkanRingkasan(html = '') {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}

export default async function DetailRekomendasiPage({ params }) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const res = await fetch(
    `https://api.tvmaze.com/shows/${id}`,
    { cache: 'no-store' }
  );

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail dari API TVMaze.');
  }

  const film = await res.json();

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <Link
        href="/rekomendasi"
        className="text-sm font-semibold text-indigo-700 underline"
      >
        ← Kembali ke Rekomendasi
      </Link>

      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="text-5xl">🎬</div>

        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-indigo-700">
          {film.genres?.join(' · ') || 'Film & Serial'}
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          {film.name}
        </h1>

        <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Tayang: {film.premiered || 'Tidak diketahui'}
          </span>

          <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
            ⭐ {film.rating?.average ?? 'Belum ada rating'}
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1">
            Durasi:{' '}
            {film.runtime ? `${film.runtime} menit` : 'Tidak diketahui'}
          </span>
        </div>

        <h2 className="mt-7 text-lg font-bold text-slate-900">
          Sinopsis
        </h2>

        <p className="mt-2 text-sm leading-7 text-slate-600">
          {bersihkanRingkasan(film.summary) ||
            'Sinopsis belum tersedia.'}
        </p>

        <p className="mt-6 text-xs text-slate-400">
          Data detail berasal dari TVMaze API.
        </p>
      </article>
    </section>
  );
}