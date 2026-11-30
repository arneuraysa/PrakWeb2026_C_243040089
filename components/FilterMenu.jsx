'use client';

import { useState } from 'react';
import Link from 'next/link';
import { daftarMenu, formatHarga } from '@/data/menu';

const kategoriMenu = ['Semua', 'Makanan', 'Minuman', 'Camilan'];

export default function FilterMenu() {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const menuTerfilter =
    kategoriAktif === 'Semua'
      ? daftarMenu
      : daftarMenu.filter((menu) => menu.kategori === kategoriAktif);

  return (
    <section className="space-y-8">
      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-3">
        {kategoriMenu.map((kategori) => (
          <button
            key={kategori}
            onClick={() => setKategoriAktif(kategori)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              kategoriAktif === kategori
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-white text-orange-900 hover:bg-orange-100'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      {/* Daftar Menu */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menuTerfilter.map((menu) => (
          <Link
            key={menu.id}
            href={`/menu/${menu.id}`}
            className="group rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100"
          >
            {/* Emoji Menu */}
            <div className="flex h-40 items-center justify-center rounded-2xl bg-orange-50 text-7xl transition group-hover:bg-orange-100">
              {menu.icon}
            </div>

            {/* Informasi Menu */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {menu.kategori}
                </span>

                <span className="text-xs text-green-600">
                  {menu.status}
                </span>
              </div>

              <h2 className="text-xl font-bold text-amber-950">
                {menu.judul}
              </h2>

              <p className="line-clamp-2 text-sm leading-relaxed text-stone-500">
                {menu.deskripsi}
              </p>

              <div className="flex items-center justify-between border-t border-orange-100 pt-4">
                <span className="text-lg font-bold text-orange-600">
                  {formatHarga(menu.harga)}
                </span>

                <span className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-orange-600">
                  Lihat Menu
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {menuTerfilter.length === 0 && (
        <p className="py-10 text-center text-stone-500">
          Menu belum tersedia.
        </p>
      )}
    </section>
  );
}
