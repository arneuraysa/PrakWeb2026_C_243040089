import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-10">
      {/* Header */}
      <section className="rounded-3xl bg-orange-100 px-6 py-12 text-center sm:px-10">
        <div className="text-6xl">🍴</div>

        <h1 className="mt-5 text-3xl font-extrabold text-amber-950 sm:text-5xl">
          Tentang DapurKita
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-amber-900/70">
          Kenali lebih dekat katalog makanan dan minuman
          yang dirancang untuk memudahkan kamu menemukan
          pilihan menu favorit.
        </p>
      </section>

      {/* Deskripsi */}
      <section className="rounded-3xl border border-orange-100 bg-white p-6 sm:p-10">
        <h2 className="text-2xl font-bold text-amber-950">
          Cerita DapurKita
        </h2>

        <p className="mt-4 leading-relaxed text-stone-600">
          DapurKita merupakan website katalog makanan dan
          minuman yang menyediakan informasi mengenai
          berbagai pilihan menu. Website ini dirancang agar
          pengunjung dapat melihat kategori, harga, dan
          deskripsi menu dengan mudah melalui tampilan
          yang sederhana, nyaman, dan menarik.
        </p>

        <p className="mt-4 leading-relaxed text-stone-600">
          Dengan tampilan yang praktis dan penggunaan emoji
          sebagai visual menu, DapurKita memberikan pengalaman
          menjelajahi katalog yang ringan dan mudah digunakan.
        </p>
      </section>

      {/* Keunggulan */}
      <section className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-3xl bg-orange-50 p-6 text-center">
          <div className="text-4xl">🍜</div>
          <h3 className="mt-3 font-bold text-amber-950">
            Beragam Menu
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Pilihan makanan, minuman, dan camilan.
          </p>
        </div>

        <div className="rounded-3xl bg-orange-50 p-6 text-center">
          <div className="text-4xl">🔎</div>
          <h3 className="mt-3 font-bold text-amber-950">
            Mudah Dijelajahi
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Menu dikelompokkan berdasarkan kategori.
          </p>
        </div>

        <div className="rounded-3xl bg-orange-50 p-6 text-center">
          <div className="text-4xl">❤️</div>
          <h3 className="mt-3 font-bold text-amber-950">
            Menu Favorit
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Tandai menu yang kamu sukai.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-amber-950 p-8 text-center text-white">
        <h2 className="text-2xl font-bold">
          Yuk, Jelajahi Menu Kami!
        </h2>

        <p className="mt-3 text-amber-100">
          Temukan pilihan yang menggugah selera.
        </p>

        <Link
          href="/menu"
          className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-600"
        >
          Lihat Katalog
        </Link>
      </section>
    </div>
  );
}
