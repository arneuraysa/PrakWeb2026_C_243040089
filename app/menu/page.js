import FilterMenu from '@/components/FilterMenu';

export default function MenuPage() {
  return (
    <div className="space-y-10 pb-10">
      {/* Header Katalog */}
      <section className="rounded-3xl bg-orange-100 px-6 py-10 sm:px-10">
        <div className="space-y-4">
          <span className="inline-block rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
            🍴 Katalog DapurKita
          </span>

          <h1 className="text-3xl font-extrabold text-amber-950 sm:text-5xl">
            Jelajahi Menu Kami
          </h1>

          <p className="max-w-2xl leading-relaxed text-amber-900/70">
            Temukan berbagai pilihan makanan, minuman, dan camilan
            yang siap menemani waktu santai maupun aktivitasmu.
          </p>
        </div>
      </section>

      {/* Katalog */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-amber-950">
            Semua Menu
          </h2>

          <p className="mt-2 text-stone-500">
            Pilih kategori untuk menemukan menu favoritmu.
          </p>
        </div>

        <FilterMenu />
      </section>
    </div>
  );
}
