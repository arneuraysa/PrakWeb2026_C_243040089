import Link from 'next/link';
import { daftarMenu, formatHarga } from '@/data/menu';

export default function Home() {
  const menuUnggulan = daftarMenu.slice(0, 3);

  return (
    <div className="space-y-20 pb-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2rem] bg-orange-500 px-6 py-16 text-white sm:px-12 sm:py-20">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-orange-400/50" />
        <div className="absolute -bottom-20 -right-5 h-64 w-64 rounded-full bg-orange-600/40" />

        <div className="relative z-10 grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              🍴 Selamat datang di DapurKita
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Temukan Rasa,
              <br />
              Temukan Favoritmu!
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-orange-50 sm:text-lg">
              Jelajahi berbagai pilihan makanan dan minuman
              lezat yang siap menemani hari kamu.
            </p>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-orange-600 shadow-lg transition hover:bg-orange-50"
            >
              Jelajahi Menu
              <span>→</span>
            </Link>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex h-72 w-72 items-center justify-center rounded-full bg-orange-100/20 text-[150px] backdrop-blur-sm sm:h-80 sm:w-80 sm:text-[180px]">
              🍜
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Singkat */}
      <section className="mx-auto max-w-3xl space-y-4 text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
          Tentang DapurKita
        </span>

        <h2 className="text-3xl font-extrabold text-amber-950 sm:text-4xl">
          Satu tempat untuk berbagai pilihan rasa
        </h2>

        <p className="leading-relaxed text-stone-600">
          DapurKita hadir untuk membantu kamu menemukan pilihan
          makanan, minuman, dan camilan dengan mudah.
          Lihat menu, kenali pilihan favoritmu, dan temukan
          sesuatu yang menggugah selera.
        </p>
      </section>

      {/* Menu Unggulan */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Pilihan Kami
            </span>

            <h2 className="text-3xl font-extrabold text-amber-950">
              Menu Unggulan
            </h2>

            <p className="text-stone-500">
              Beberapa pilihan menu yang bisa kamu temukan.
            </p>
          </div>

          <Link
            href="/menu"
            className="font-semibold text-orange-600 transition hover:text-orange-700"
          >
            Lihat Semua Menu →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuUnggulan.map((menu) => (
            <Link
              key={menu.id}
              href={`/menu/${menu.id}`}
              className="group rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100"
            >
              <div className="flex h-48 items-center justify-center rounded-2xl bg-orange-50 text-8xl transition group-hover:bg-orange-100">
                {menu.icon}
              </div>

              <div className="mt-5 space-y-3">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {menu.kategori}
                </span>

                <h3 className="text-xl font-bold text-amber-950">
                  {menu.judul}
                </h3>

                <p className="line-clamp-2 text-sm leading-relaxed text-stone-500">
                  {menu.deskripsi}
                </p>

                <p className="border-t border-orange-100 pt-4 text-lg font-bold text-orange-600">
                  {formatHarga(menu.harga)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Penutup */}
      <section className="rounded-3xl bg-amber-950 px-6 py-12 text-center text-white sm:px-12">
        <div className="space-y-4">
          <div className="text-5xl">😋</div>

          <h2 className="text-3xl font-extrabold">
            Sudah menemukan menu favoritmu?
          </h2>

          <p className="mx-auto max-w-xl text-amber-100">
            Jelajahi semua pilihan menu yang tersedia
            dan temukan makanan atau minuman yang kamu suka.
          </p>

          <Link
            href="/menu"
            className="inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Lihat Katalog Menu
          </Link>
        </div>
      </section>
    </div>
  );
}
