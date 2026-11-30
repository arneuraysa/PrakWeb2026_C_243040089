import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarMenu, formatHarga } from '@/data/menu';
import TombolFavorit from '@/components/TombolFavorit';

export function generateStaticParams() {
  return daftarMenu.map((menu) => ({
    id: menu.id,
  }));
}

export default async function DetailMenu({ params }) {
  const { id } = await params;
  const menu = daftarMenu.find((item) => item.id === id);

  if (!menu) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-10">
      {/* Tombol Kembali */}
      <Link
        href="/menu"
        className="inline-flex items-center gap-2 font-semibold text-orange-600 transition hover:text-orange-700"
      >
        ← Kembali ke Katalog
      </Link>

      {/* Detail Menu */}
      <section className="overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-sm">
        {/* Emoji */}
        <div className="flex min-h-72 items-center justify-center bg-orange-50 text-[150px] sm:min-h-96 sm:text-[200px]">
          {menu.icon}
        </div>

        {/* Informasi */}
        <div className="space-y-6 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
              {menu.kategori}
            </span>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              {menu.status}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold text-amber-950 sm:text-5xl">
              {menu.judul}
            </h1>

            <p className="text-2xl font-bold text-orange-600">
              {formatHarga(menu.harga)}
            </p>
          </div>

          <div className="border-t border-orange-100 pt-6">
            <h2 className="mb-3 text-lg font-bold text-amber-950">
              Deskripsi Menu
            </h2>

            <p className="leading-relaxed text-stone-600">
              {menu.deskripsi}
            </p>
          </div>

          {/* Favorit */}
          <div className="border-t border-orange-100 pt-6">
            <TombolFavorit judul={menu.judul} />
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="rounded-3xl bg-orange-100 p-6 text-center">
        <p className="text-lg font-bold text-amber-950">
          Temukan menu lainnya di DapurKita! 😋
        </p>

        <Link
          href="/menu"
          className="mt-4 inline-block rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Jelajahi Menu Lainnya
        </Link>
      </section>
    </div>
  );
}
