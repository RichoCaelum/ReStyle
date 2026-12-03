import type { TextileMaterial } from '../types';

/**
 * DEMO / ILLUSTRATIVE TEXTILE MARKETPLACE LISTINGS
 * All listings, weights, locations, and verification statuses below are sample data
 * to illustrate how ReStyle connects textile suppliers and material buyers.
 */
export const TEXTILE_MATERIALS: TextileMaterial[] = [
  {
    id: 'mat-cotton-ivory-roll',
    slug: 'deadstock-combed-cotton-ivory',
    name: 'Deadstock Combed Cotton 24s — Warm Ivory',
    fabricType: 'Cotton Fabric',
    color: 'Warm Ivory',
    colorHex: '#EFECE4',
    condition: 'Deadstock Roll',
    estimatedWeightKg: 85,
    weightLabel: '± 85 kg (6 gulungan contoh)',
    location: 'Surabaya, Jawa Timur',
    priceOfferMethod: 'Negotiable / Batch Quote (Data Demo)',
    status: 'Available',
    verificationNote: 'Contoh listing terverifikasi awal secara visual & berat estimasi.',
    supplierDisplay: 'Konveksi Skala Menengah — Surabaya (Identitas detail via Admin ReStyle)',
    description:
      'Sisa gulungan kain katun combed 24s dalam kondisi bersih dan masih terbungkus plastik pelindung. Cocok untuk produksi apparel kasual, lining tas, maupun merchandise.',
    originStory:
      'Berasal dari kelebihan pengadaan kain setelah target produksi batch musiman konveksi terpenuhi. Tersimpan di ruang penyimpanan kering dan terhindar dari lembap.',
    images: ['/images/marketplace-cotton.jpg', '/images/story-workshop.jpg'],
    minOrderNote: 'Pengambilan minimum per 1 gulungan atau seluruh batch (sesuai kesepakatan).',
  },
  {
    id: 'mat-denim-selvedge-offcuts',
    slug: 'indigo-denim-cutting-leftovers',
    name: 'Indigo Denim 12oz Cutting Leftovers',
    fabricType: 'Denim',
    color: 'Deep Indigo',
    colorHex: '#28384D',
    condition: 'Clean Cuttings',
    estimatedWeightKg: 120,
    weightLabel: '± 120 kg (dikemas dalam karung terpilah)',
    location: 'Sidoarjo, Jawa Timur',
    priceOfferMethod: 'Open Offer / Per Kg (Data Demo)',
    status: 'Available',
    verificationNote: 'Contoh listing — potongan bersih bebas kontaminasi oli/limbah basah.',
    supplierDisplay: 'Pabrik Garmen Denim Mitra Potensial (Detail via Admin)',
    description:
      'Potongan sisa pola celana dan jaket denim 12oz berukuran lebar rata-rata 20–45 cm. Sangat ideal untuk tas patchwork, apron, aksesori, dan produk home living berstruktur.',
    originStory:
      'Dikumpulkan langsung dari meja potong utama pabrik garmen sebelum bercampur dengan sampah non-tekstil. Telah dipilah berdasarkan ketebalan.',
    images: ['/images/marketplace-denim.jpg', '/images/product-tote.jpg'],
    minOrderNote: 'Tersedia untuk pengambilan batch uji coba mulai 15 kg.',
  },
  {
    id: 'mat-linen-earth-remnants',
    slug: 'natural-linen-blend-remnants',
    name: 'Natural Linen-Cotton Blend Remnants',
    fabricType: 'Linen',
    color: 'Earth Brown & Oatmeal',
    colorHex: '#8C705C',
    condition: 'Grade A Leftover',
    estimatedWeightKg: 42,
    weightLabel: '± 42 kg (lembaran 0.8 – 2.5 meter)',
    location: 'Bandung, Jawa Barat',
    priceOfferMethod: 'Fixed Batch Estimate (Data Demo)',
    status: 'Available',
    verificationNote: 'Contoh status terverifikasi — material siap koordinasi pengiriman.',
    supplierDisplay: 'Studio Apparel Lokal (Dipublikasikan secara anonim atas izin pemasok)',
    description:
      'Sisa kain linen-katun bertekstur alami dengan panjang potongan antara 80 cm hingga 2.5 meter. Cocok untuk brand fashion indie, pengrajin pouch, dan dekorasi meja.',
    originStory:
      'Merupakan sisa akhir gulungan (end-of-roll) dari koleksi busana resort yang tidak cukup untuk produksi seri penuh.',
    images: ['/images/marketplace-linen.jpg', '/images/product-runner.jpg'],
    minOrderNote: 'Dapat diminta sebagai satu lot lengkap atau separuh lot.',
  },
  {
    id: 'mat-poly-twill-sage',
    slug: 'polyester-twill-muted-sage',
    name: 'Polyester Twill Water-Repellent — Muted Sage',
    fabricType: 'Polyester Fabric',
    color: 'Muted Sage',
    colorHex: '#7E9484',
    condition: 'Deadstock Roll',
    estimatedWeightKg: 65,
    weightLabel: '± 65 kg (4 roll parsial)',
    location: 'Gresik, Jawa Timur',
    priceOfferMethod: 'Negotiable via Admin (Data Demo)',
    status: 'Under Verification',
    verificationNote: 'Sedang dalam proses pengecekan fisik dan konfirmasi spesifikasi oleh Admin ReStyle.',
    supplierDisplay: 'Pemasok Tekstil Teknis — Wilayah Jawa Timur',
    description:
      'Kain polyester twill dengan lapisan tahan percikan air ringan. Berpotensi dimanfaatkan untuk tas harian, organizer, lapisan luar jaket ringan, atau pelindung barang.',
    originStory:
      'Kelebihan material dari pesanan seragam luar ruang yang mengalami perubahan spesifikasi warna dari klien awal.',
    images: ['/images/marketplace-mixed.jpg', '/images/product-pouch.jpg'],
    minOrderNote: 'Menunggu penyelesaian verifikasi awal sebelum reservasi pembeli.',
  },
  {
    id: 'mat-mixed-scraps-earth',
    slug: 'sorted-earth-tone-fabric-scraps',
    name: 'Sorted Earth-Tone Fabric Scraps',
    fabricType: 'Fabric Scraps',
    color: 'Mixed Earth & Sage',
    colorHex: '#6E5442',
    condition: 'Sorted Scraps',
    estimatedWeightKg: 55,
    weightLabel: '± 55 kg (terpilah berdasarkan palet)',
    location: 'Surabaya, Jawa Timur',
    priceOfferMethod: 'Community / UMKM Rate (Data Demo)',
    status: 'Reserved',
    verificationNote: 'Contoh status Reserved — sedang dalam koordinasi transaksi dengan pengrajin.',
    supplierDisplay: 'Konsolidasi Penjahit & Rumah Jahit Lokal',
    description:
      'Kumpulan kain perca bersih campuran katun, linen, dan twill dalam nuansa warna hangat (ivory, beige, earth brown, sage). Ideal untuk coaster, isi bantal, atau kerajinan patchwork.',
    originStory:
      'Dikumpulkan dari beberapa workshop jahit di Surabaya dan disortir ulang berdasarkan ukuran serta palet warna agar mudah diolah kembali.',
    images: ['/images/product-coaster.jpg', '/images/marketplace-mixed.jpg'],
    minOrderNote: 'Contoh listing yang sedang dalam tahap reservasi pembeli.',
  },
  {
    id: 'mat-garment-leftover-charcoal',
    slug: 'charcoal-french-terry-leftovers',
    name: 'Charcoal French Terry Production Leftovers',
    fabricType: 'Production Leftovers',
    color: 'Charcoal Black',
    colorHex: '#2B2E2C',
    condition: 'Grade A Leftover',
    estimatedWeightKg: 95,
    weightLabel: '± 95 kg',
    location: 'Semarang, Jawa Tengah',
    priceOfferMethod: 'Batch Quote (Data Demo)',
    status: 'Sold',
    verificationNote: 'Contoh status Sold — ilustrasi material yang telah selesai ditransaksikan.',
    supplierDisplay: 'Pabrik Garment Ekspor (Anonim)',
    description:
      'Sisa produksi kain French Terry katun berwarna charcoal dengan ketebalan medium-heavy. Sebelumnya dimanfaatkan oleh brand lokal untuk produk loungewear dan tas lembut.',
    originStory:
      'Sisa gulungan produksi ekspor yang tidak memenuhi minimum panjang pemotongan pabrik besar, namun sangat bernilai untuk produksi skala kecil-menengah.',
    images: ['/images/marketplace-mixed.jpg', '/images/marketplace-cotton.jpg'],
    minOrderNote: 'Batch contoh ini telah berstatus Sold.',
  },
];

export const MATERIAL_CATEGORIES = [
  'All',
  'Cotton Fabric',
  'Polyester Fabric',
  'Denim',
  'Linen',
  'Mixed Textile',
  'Fabric Scraps',
  'Production Leftovers',
] as const;
