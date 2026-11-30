export const daftarMenu = [
  {
    id: 'nasi-goreng',
    judul: 'Nasi Goreng Spesial',
    kategori: 'Makanan',
    harga: 18000,
    status: 'Tersedia',
    icon: '🍛',
    deskripsi: 'Nasi goreng dengan telur, ayam, dan bumbu khas yang gurih.',
  },
  {
    id: 'mie-ayam',
    judul: 'Mie Ayam',
    kategori: 'Makanan',
    harga: 15000,
    status: 'Tersedia',
    icon: '🍜',
    deskripsi: 'Mie lembut dengan topping ayam berbumbu, sayuran, dan pangsit.',
  },
  {
    id: 'burger',
    judul: 'Burger Beef',
    kategori: 'Makanan',
    harga: 22000,
    status: 'Tersedia',
    icon: '🍔',
    deskripsi: 'Burger dengan daging sapi, selada, tomat, dan saus spesial.',
  },
  {
    id: 'kentang-goreng',
    judul: 'Kentang Goreng',
    kategori: 'Camilan',
    harga: 12000,
    status: 'Tersedia',
    icon: '🍟',
    deskripsi: 'Kentang goreng renyah dengan rasa gurih.',
  },
  {
    id: 'es-teh',
    judul: 'Es Teh Manis',
    kategori: 'Minuman',
    harga: 5000,
    status: 'Tersedia',
    icon: '🧋',
    deskripsi: 'Teh manis dingin yang menyegarkan.',
  },
  {
    id: 'kopi-susu',
    judul: 'Kopi Susu',
    kategori: 'Minuman',
    harga: 12000,
    status: 'Tersedia',
    icon: '☕',
    deskripsi: 'Kombinasi kopi dan susu dengan rasa creamy.',
  },
];

export function formatHarga(harga) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(harga);
}
