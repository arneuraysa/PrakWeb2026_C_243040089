'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuNavigasi = [
  { nama: 'Beranda', href: '/' },
  { nama: 'Menu', href: '/menu' },
  { nama: 'Tentang', href: '/tentang' },
  { nama: 'Kontak', href: '/kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-orange-50/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-sm">
            🍴
          </span>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-amber-950">
              DapurKita
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-orange-600">
              FOOD & DRINK
            </p>
          </div>
        </Link>

        {/* Navigasi */}
        <div className="flex items-center gap-1 sm:gap-3">
          {menuNavigasi.map((menu) => {
            const aktif =
              menu.href === '/'
                ? pathname === '/'
                : pathname === menu.href ||
                  pathname.startsWith(`${menu.href}/`);

            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  aktif
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-amber-900 hover:bg-orange-100'
                }`}
              >
                {menu.nama}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
