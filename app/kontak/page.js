import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-10">
      {/* Header */}
      <section className="rounded-3xl bg-orange-100 px-6 py-12 text-center sm:px-10">
        <div className="text-6xl">💌</div>

        <h1 className="mt-5 text-3xl font-extrabold text-amber-950 sm:text-5xl">
          Hubungi DapurKita
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-amber-900/70">
          Ada pertanyaan, masukan, atau saran?
          Kami senang mendengar pendapat kamu.
        </p>
      </section>

      {/* Kontak */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-orange-100 bg-white p-6">
          <div className="text-4xl">📧</div>

          <h2 className="mt-4 text-xl font-bold text-amber-950">
            Email
          </h2>

          <p className="mt-2 text-stone-500">
            dapurkita@example.com
          </p>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6">
          <div className="text-4xl">📱</div>

          <h2 className="mt-4 text-xl font-bold text-amber-950">
            WhatsApp
          </h2>

          <p className="mt-2 text-stone-500">
            08xx-xxxx-xxxx
          </p>
        </div>
      </section>

      {/* Informasi */}
      <section className="rounded-3xl bg-orange-50 p-6 sm:p-10">
        <h2 className="text-2xl font-bold text-amber-950">
          Informasi
        </h2>

        <p className="mt-4 leading-relaxed text-stone-600">
          DapurKita merupakan katalog digital makanan dan
          minuman. Informasi kontak di halaman ini merupakan
          contoh yang dapat disesuaikan dengan kebutuhan.
        </p>
      </section>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/menu"
          className="inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-600"
        >
          Kembali ke Katalog
        </Link>
      </div>
    </div>
  );
}
