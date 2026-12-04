import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'CineList - Katalog Film',
  description: 'Aplikasi katalog dan koleksi film menggunakan Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center">
            <Link href="/" className="text-xl font-black text-indigo-700">
              🎬 CineList
            </Link>

            <div className="flex gap-5 text-sm font-semibold text-slate-700">
              <Link href="/" className="hover:text-indigo-700">
                Koleksi Film
              </Link>

              <Link href="/rekomendasi" className="hover:text-indigo-700">
                Rekomendasi
              </Link>

              <Link
                href="/api/film"
                target="_blank"
                className="hover:text-indigo-700"
              >
                JSON API
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-6 py-8">
          {children}
        </main>

        <footer className="mt-12 border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          CineList · Modul 4 Praktikum Web · Next.js 16
        </footer>
      </body>
    </html>
  );
}