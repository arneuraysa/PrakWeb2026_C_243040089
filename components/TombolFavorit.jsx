'use client';

import { useState } from 'react';

export default function TombolFavorit({ judul }) {
  const [disimpan, setDisimpan] = useState(false);

  return (
    <button
      onClick={() => setDisimpan(!disimpan)}
      className={`rounded-2xl px-5 py-3 font-semibold transition ${
        disimpan
          ? 'bg-red-100 text-red-600'
          : 'bg-orange-500 text-white hover:bg-orange-600'
      }`}
    >
      {disimpan ? '❤️ Favorit' : '♡ Tambahkan ke Favorit'}
      <span className="ml-2">{judul}</span>
    </button>
  );
}
