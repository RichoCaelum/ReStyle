import type { Product } from '../types';

/**
 * DEMO / ILLUSTRATIVE PRODUCT CATALOG
 * All prices, descriptions, and availability states are prototype placeholders
 * designed to showcase the ReStyle upcycled product experience.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'prod-patchwork-tote',
    slug: 'patchwork-tote-bag',
    name: 'Selvedge Patchwork Tote Bag',
    category: 'Bags & Pouches',
    homeGroup: 'Everyday Essentials',
    price: 285000,
    priceLabel: 'Rp 285.000 (Harga Demo)',
    shortDescription:
      'Structured everyday tote crafted from curated denim offcuts and heavy natural canvas remnants.',
    fullDescription:
      'Tas jinjing harian dengan siluet arsitektural yang memadukan potongan denim sisa produksi dan kanvas katun natural. Dirancang untuk membawa laptop 14 inci dan kebutuhan harian dengan karakter visual yang unik di setiap batch.',
    materialsUsed: [
      'Potongan denim 12 oz sisa garmen (outer panel)',
      'Kanvas katun natural deadstock (lining)',
      'Benang jahit polyester daur ulang berkualitas tinggi',
    ],
    upcyclingStory:
      'Dikembangkan dari sisa potongan pola celana denim yang tidak terpakai dari konveksi skala menengah. Setiap panel disortir berdasarkan gradasi warna, disatukan melalui teknik patchwork presisi bersama pengrajin tas lokal.',
    specs: {
      dimensions: '38 cm × 34 cm × 12 cm',
      weight: '± 420 gram',
      care: 'Spot clean dengan air dingin, keringkan di tempat teduh.',
      productionBatch: 'Small-batch (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-tote.jpg',
      '/images/marketplace-denim.jpg',
      '/images/story-workshop.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-fabric-pouch',
    slug: 'fabric-pouch',
    name: 'Sage Woven Fabric Pouch',
    category: 'Bags & Pouches',
    homeGroup: 'Everyday Essentials',
    price: 135000,
    priceLabel: 'Rp 135.000 (Harga Demo)',
    shortDescription:
      'Minimalist multi-purpose pouch dari sisa kain tenun katun sage dan linen earth-brown.',
    fullDescription:
      'Pouch ringkas untuk menyimpan kosmetik, kabel, atau perlengkapan esensial harian. Menggabungkan tekstur katun tenun berwarna sage dengan trim linen earth-brown yang hangat.',
    materialsUsed: [
      'Sisa kain katun tenun sage (exterior)',
      'Linen earth-brown sisa produksi apparel (trim & interior)',
      'Resleting logam matte brass',
    ],
    upcyclingStory:
      'Potongan kain berukuran 30–50 cm yang biasanya tersisa dari meja potong studio fashion dikumpulkan, distabilkan dengan pelapis katun ringan, dan dijahit menjadi pouch fungsional oleh mitra UMKM penjahit.',
    specs: {
      dimensions: '22 cm × 14 cm × 6 cm',
      weight: '± 140 gram',
      care: 'Cuci lembut dengan tangan menggunakan deterjen ringan.',
      productionBatch: 'Small-batch (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-pouch.jpg',
      '/images/marketplace-linen.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-upcycled-coaster',
    slug: 'upcycled-coaster',
    name: 'Sashiko Upcycled Coaster (Set of 4)',
    category: 'Home & Living',
    homeGroup: 'Home & Living',
    price: 95000,
    priceLabel: 'Rp 95.000 (Harga Demo)',
    shortDescription:
      'Set tatakan gelas geometris dari perca linen dan chambray dengan detail jahitan tangan.',
    fullDescription:
      'Satu set berisi empat tatakan gelas berkarakter tactile yang menghadirkan kehangatan material tekstil ke meja makan atau ruang kerja Anda. Setiap coaster memiliki kombinasi motif kain sisa yang berbeda.',
    materialsUsed: [
      'Perca linen oatmeal & chambray katun',
      'Lapisan dalam kain flanel sisa konveksi sebagai peredam panas',
      'Benang katun tebal untuk aksen jahit sashiko',
    ],
    upcyclingStory:
      'Memanfaatkan potongan kain berukuran kecil (small scraps) yang tidak lagi cukup untuk produk apparel maupun tas. Potongan kecil ini dilapis tiga dan diselesaikan dengan jahitan dekoratif oleh komunitas pengrajin.',
    specs: {
      dimensions: '10.5 cm × 10.5 cm (per buah)',
      weight: '± 110 gram (set isi 4)',
      care: 'Cuci tangan lembut, setrika suhu sedang saat setengah kering.',
      productionBatch: 'Artisan Scrap Series (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-coaster.jpg',
      '/images/marketplace-cotton.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-table-runner',
    slug: 'table-runner',
    name: 'Earth Patch Table Runner',
    category: 'Home & Living',
    homeGroup: 'Home & Living',
    price: 245000,
    priceLabel: 'Rp 245.000 (Harga Demo)',
    shortDescription:
      'Taplak memanjang bergaya editorial dari kombinasi linen gading, earth brown, dan katun sage.',
    fullDescription:
      'Menghadirkan sentuhan sustainable luxury pada meja makan atau konsol ruang tamu. Komposisi warna netral bumi dipadukan secara asimetris dengan jahitan sambungan yang bersih dan kokoh.',
    materialsUsed: [
      'Linen deadstock ivory & earth brown',
      'Katun twill sage sisa produksi kemeja',
    ],
    upcyclingStory:
      'Panel kain sisa roll dari beberapa batch produksi lokal disatukan dalam palet warna senada, meminimalkan limbah potongan akhir sekaligus menciptakan tekstil rumah tangga berestetika modern.',
    specs: {
      dimensions: '180 cm × 36 cm',
      weight: '± 380 gram',
      care: 'Cuci mesin mode gentle atau hand wash, hindari pemutih.',
      productionBatch: 'Curated Home Series (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-runner.jpg',
      '/images/marketplace-linen.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-textile-accessories',
    slug: 'textile-accessories',
    name: 'Botanical Textile Accessory Set',
    category: 'Accessories',
    homeGroup: 'Accessories',
    price: 115000,
    priceLabel: 'Rp 115.000 (Harga Demo)',
    shortDescription:
      'Paket aksesori harian terdiri dari knotted headband, scrunchie bertekstur, dan card sleeve.',
    fullDescription:
      'Aksesori fashion fungsional dengan palet warna Deep Forest Green, Muted Sage, dan Warm Ivory. Lembut di rambut dan ringkas dibawa sehari-hari.',
    materialsUsed: [
      'Sisa kain rayon-linen & katun poplin grade A',
      'Elastik berkualitas tinggi untuk daya tahan pakai',
    ],
    upcyclingStory:
      'Terbuat dari sisa kain berkualitas halus yang tersisa dari produksi dress dan blus brand lokal. Material yang terlalu sempit untuk pola pakaian diubah menjadi aksesori berdaya pakai tinggi.',
    specs: {
      dimensions: 'Card sleeve: 10 × 7 cm | Scrunchie & Headband: All size',
      weight: '± 95 gram',
      care: 'Cuci tangan dengan air dingin, keringkan secara alami.',
      productionBatch: 'Small-batch (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-accessories.jpg',
      '/images/marketplace-cotton.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-home-decor',
    slug: 'upcycled-home-decor',
    name: 'Loom Cushion Cover & Textile Accent',
    category: 'Home & Living',
    homeGroup: 'Home & Living',
    price: 210000,
    priceLabel: 'Rp 210.000 (Harga Demo)',
    shortDescription:
      'Sarung bantal sofa bertekstur patchwork tenun dengan nuansa warm ivory dan forest green.',
    fullDescription:
      'Dirancang untuk ruang hidup modern yang menghargai keunikan material. Permukaan bertekstur memadukan sisa kain tenun kasar dan katun halus dengan penutup flap tersembunyi di bagian belakang.',
    materialsUsed: [
      'Sisa kain tenun upholstery & katun kanvas',
      'Kancing batok kelapa / penutup overlap tanpa plastik berlebih',
    ],
    upcyclingStory:
      'Mengolah kembali sisa kain interior dan garmen menjadi elemen dekorasi ruang yang tenang dan berkarakter. Dikerjakan melalui kolaborasi bersama penjahit rumahan.',
    specs: {
      dimensions: '45 cm × 45 cm (sarung bantal saja)',
      weight: '± 290 gram',
      care: 'Lepas isi bantal, cuci lembut dengan air dingin.',
      productionBatch: 'Limited Interior Batch (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Konfirmasi ketersediaan batch melalui Admin ReStyle',
    images: [
      '/images/product-decor.jpg',
      '/images/marketplace-mixed.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: true,
  },
  {
    id: 'prod-corporate-tote',
    slug: 'corporate-custom-tote',
    name: 'Custom Heritage Event Tote (Sample)',
    category: 'Custom Merchandise',
    homeGroup: 'Custom Collection',
    price: 165000,
    priceLabel: 'Rp 165.000 / unit (Estimasi Demo)',
    shortDescription:
      'Contoh model tote bag custom berbahan deadstock canvas untuk korporasi, seminar, dan brand.',
    fullDescription:
      'Prototipe produk custom untuk kebutuhan corporate gifting maupun merchandise acara. Dapat disesuaikan dengan palet warna kain sisa yang tersedia, label tenun, atau bordir minimalis.',
    materialsUsed: [
      'Kanvas katun deadstock 10 oz (varian warna natural/forest/charcoal)',
      'Webbing katun sisa atau strap kain lipat ganda',
    ],
    upcyclingStory:
      'Setiap pesanan custom dimulai dari audit ketersediaan material tekstil sisa agar jumlah produksi selaras dengan stok kain yang ada, bukan memesan kain baru secara berlebih.',
    specs: {
      dimensions: '36 cm × 40 cm × 10 cm (dapat disesuaikan)',
      weight: '± 310 gram',
      care: 'Cuci lembut atau spot clean.',
      productionBatch: 'Made-to-Order Custom (Contoh Data Prototype)',
    },
    availability: 'Custom Order — Harga & estimasi waktu dikonfirmasi setelah tinjauan kebutuhan',
    images: [
      '/images/product-tote.jpg',
      '/images/story-workshop.jpg',
    ],
    badge: 'Upcycled',
    isFeatured: false,
  },
  {
    id: 'prod-overshirt-limited',
    slug: 'atelier-linen-overshirt',
    name: 'Atelier Reworked Linen-Denim Overshirt',
    category: 'Limited Collection',
    homeGroup: 'Custom Collection',
    price: 540000,
    priceLabel: 'Rp 540.000 (Harga Demo)',
    shortDescription:
      'Outerwear edisi terbatas dari kombinasi deadstock linen sage dan panel denim ringan.',
    fullDescription:
      'Karya outerwear bergaya editorial dengan potongan relaxed fit. Memadukan dua karakter material sisa yang kontras namun harmonis: kelenturan linen dan ketegasan denim ringan.',
    materialsUsed: [
      'Linen deadstock sage green (body utama)',
      'Chambray / denim ringan sisa garmen (saku & manset)',
      'Kancing corozo natural',
    ],
    upcyclingStory:
      'Diproduksi dalam jumlah sangat terbatas mengikuti panjang gulungan kain deadstock yang berhasil dikurasi. Dikerjakan oleh penjahit tailor berpengalaman untuk hasil akhir sekelas butik.',
    specs: {
      dimensions: 'All-Size Relaxed Fit (Lingkar dada 116 cm, Panjang 72 cm)',
      weight: '± 490 gram',
      care: 'Dry clean atau cuci tangan air dingin, jangan diperas kuat.',
      productionBatch: 'Limited Edition Archive (Contoh Data Prototype)',
    },
    availability: 'Demo Catalog — Edisi Terbatas Contoh Tampilan',
    images: [
      '/images/hero-editorial.jpg',
      '/images/marketplace-linen.jpg',
    ],
    badge: 'Limited Upcycled',
    isFeatured: false,
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  'Accessories',
  'Bags & Pouches',
  'Home & Living',
  'Custom Merchandise',
  'Limited Collection',
] as const;
