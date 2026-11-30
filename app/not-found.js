import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <div className="text-8xl">🍽️</div>

      <h1 className="mt-6 text-5xl font-extrabold text-amber-950">
        404
      </h1>

      <h2 className="mt-3 text-2xl font-bold text-orange-600">
        Menu Tidak Ditemukan
      </h2>

      <p className="mt-4 max-w-md leading-relaxed text-stone-500">
        Sepertinya menu yang kamu cari belum tersedia
        atau halaman tersebut tidak ditemukan.
      </p>

      <Link
        href="/menu"
        className="mt-8 rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-600"
      >
        Kembali ke Katalog
      </Link>
    </div>
  );
}
