import { Geist, Geist_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'DapurKita | Katalog Makanan & Minuman',
  description:
    'Jelajahi berbagai pilihan makanan, minuman, dan camilan di DapurKita.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geist.variable} ${geistMono.variable} flex min-h-screen flex-col`}
      >
        <Navbar />

        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:py-12">
          {children}
        </main>

        <footer className="border-t border-orange-100 bg-orange-50 px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <h2 className="font-extrabold text-amber-950">
                🍴 DapurKita
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Katalog makanan dan minuman.
              </p>
            </div>

            <p className="text-center text-sm text-stone-500">
              © {new Date().getFullYear()} DapurKita.
              Dibuat dengan penuh rasa.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
