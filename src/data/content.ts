export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  note: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'collected',
    label: 'Textile Collected',
    value: '1.250+',
    unit: 'kg (Illustrative Data)',
    note: 'Contoh tampilan volume pengumpulan material tekstil.',
  },
  {
    id: 'listed',
    label: 'Textile Listed',
    value: '48',
    unit: 'batches (Contoh Tampilan)',
    note: 'Ilustrasi jumlah batch material yang didaftarkan pemasok.',
  },
  {
    id: 'transacted',
    label: 'Textile Transacted',
    value: '780',
    unit: 'kg (Illustrative Data)',
    note: 'Contoh metrik material yang terhubung dengan pembeli.',
  },
  {
    id: 'reused',
    label: 'Textile Reused',
    value: '640',
    unit: 'kg (Contoh Tampilan)',
    note: 'Ilustrasi material yang dimanfaatkan kembali untuk produksi.',
  },
  {
    id: 'created',
    label: 'Upcycled Products Created',
    value: '320+',
    unit: 'items (Illustrative Data)',
    note: 'Contoh tampilan produk hasil kolaborasi upcycling.',
  },
];

export interface EcosystemReference {
  name: string;
  roleFocus: string;
  note: string;
}

/**
 * IMPORTANT:
 * These organizations represent potential ecosystem references being considered
 * in ReStyle's circular textile landscape—NOT confirmed official partners or contracted entities.
 */
export const POTENTIAL_ECOSYSTEM_REFS: EcosystemReference[] = [
  {
    name: 'Waste4Change',
    roleFocus: 'Ekosistem Pengelolaan Material & Edukasi Sirkular',
    note: 'Referensi pihak ekosistem yang dipertimbangkan dalam lanskap pengelolaan limbah bertanggung jawab.',
  },
  {
    name: 'Kain-ku',
    roleFocus: 'Pemanfaatan & Sirkulasi Material Kain',
    note: 'Referensi pihak ekosistem tekstil yang dipertimbangkan dalam penjajakan kolaborasi.',
  },
  {
    name: 'Pable',
    roleFocus: 'Pengolahan Ulang & Tekstil Sirkular',
    note: 'Referensi pelaku industri tekstil sirkular yang dipertimbangkan dalam jaringan ekosistem.',
  },
];

export const ECOSYSTEM_CATEGORIES = [
  {
    title: 'Garment & Textile Suppliers',
    description:
      'Pabrik garmen, konveksi, dan rumah produksi yang memiliki sisa potongan kain atau deadstock terpilah.',
  },
  {
    title: 'Local Fashion Brands',
    description:
      'Brand fashion lokal yang ingin menyalurkan kelebihan material atau mencari kain berkelanjutan.',
  },
  {
    title: 'Creative UMKM',
    description:
      'Pelaku usaha kecil-menengah yang mengolah material tekstil menjadi produk fungsional bernilai tambah.',
  },
  {
    title: 'Designers & Craftspeople',
    description:
      'Desainer independen dan pengrajin tekstil yang mengeksplorasi teknik upcycling dan patchwork modern.',
  },
  {
    title: 'Textile Processing Partners',
    description:
      'Mitra penyortiran, pencucian, serta mitra maklon yang mendukung kesiapan material sebelum diproduksi ulang.',
  },
];

export const HOW_IT_WORKS_SUPPLIER = [
  {
    step: '01',
    title: 'Register Your Textile',
    description:
      'Pemasok mengisi informasi material yang dimiliki melalui formulir marketplace, termasuk jenis kain, perkiraan berat, kondisi, dan foto.',
  },
  {
    step: '02',
    title: 'Material Verification',
    description:
      'Admin operasional ReStyle melakukan pemeriksaan awal berdasarkan jenis, kondisi kebersihan, serta jumlah material sebelum dipublikasikan.',
  },
  {
    step: '03',
    title: 'Material Listing',
    description:
      'Material yang memenuhi kriteria ditampilkan di halaman Textile Marketplace lengkap dengan status ketersediaan yang transparan.',
  },
  {
    step: '04',
    title: 'Buyer Matching',
    description:
      'ReStyle membantu menghubungkan material dengan pembeli potensial, pengrajin, atau brand yang membutuhkan spesifikasi kain tersebut.',
  },
  {
    step: '05',
    title: 'Transaction & Fulfillment',
    description:
      'Proses transaksi, pengambilan, dan penyelesaian pesanan dikoordinasikan bersama admin ReStyle sesuai kesepakatan kedua pihak.',
  },
];

export const HOW_IT_WORKS_BUYER = [
  {
    step: '01',
    title: 'Explore Materials',
    description:
      'Telusuri katalog Textile Marketplace berdasarkan jenis kain, warna, kondisi material, perkiraan berat, dan lokasi.',
  },
  {
    step: '02',
    title: 'Select Suitable Textile',
    description:
      'Pelajari detail batch kain, asal material, dan status verifikasi pada halaman Material Detail.',
  },
  {
    step: '03',
    title: 'Submit Material Request',
    description:
      'Ajukan permintaan material atau pertanyaan penawaran melalui formulir request atau WhatsApp admin operasional.',
  },
  {
    step: '04',
    title: 'Confirmation by ReStyle',
    description:
      'Admin operasional ReStyle memverifikasi kesiapan stok aktual dari pemasok dan mengonfirmasi detail penawaran.',
  },
  {
    step: '05',
    title: 'Transaction & Delivery',
    description:
      'Setelah disepakati, proses pembayaran dan pengiriman material dikoordinasikan hingga diterima pembeli.',
  },
];

export const HOW_IT_WORKS_CUSTOMER = [
  {
    step: '01',
    title: 'Explore Collection',
    description:
      'Jelajahi koleksi aksesori, tas, hingga produk home & living hasil upcycling di halaman Shop.',
  },
  {
    step: '02',
    title: 'Select Product',
    description:
      'Lihat detail desain, spesifikasi ukuran, komposisi kain sisa, dan cerita di balik proses pembuatannya.',
  },
  {
    step: '03',
    title: 'Add to Bag',
    description:
      'Tambahkan produk pilihan ke Shopping Bag untuk meninjau ringkasan pesanan dan estimasi harga.',
  },
  {
    step: '04',
    title: 'Checkout',
    description:
      'Ajukan ringkasan pesanan melalui alur konfirmasi prototype atau lanjutkan koordinasi ke admin operasional.',
  },
  {
    step: '05',
    title: 'Order Confirmation',
    description:
      'Admin ReStyle mengonfirmasi ketersediaan batch produk upcycling (karena sifat material yang terbatas) dan detail pengiriman.',
  },
  {
    step: '06',
    title: 'Delivery',
    description:
      'Produk dikemas secara bertanggung jawab dan dikirimkan ke alamat Anda.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apakah ReStyle memiliki dan memproduksi sendiri seluruh limbah dan produk tekstil?',
    answer:
      'Tidak. ReStyle berperan sebagai platform penghubung antara pemasok material tekstil, pembeli material, serta mitra pengolahan (UMKM, pengrajin, desainer, dan mitra maklon) untuk menciptakan ekosistem ekonomi sirkular.',
  },
  {
    question: 'Apakah semua jenis limbah tekstil atau pakaian bekas otomatis diterima?',
    answer:
      'Tidak semua limbah tekstil otomatis dapat diolah atau dipasarkan kembali. Material yang didaftarkan akan melalui tahap verifikasi awal oleh admin operasional ReStyle berdasarkan kondisi kebersihan, jenis serat, kelayakan guna, serta kapasitas operasional.',
  },
  {
    question: 'Bagaimana sistem penjemputan (Pickup Request) bekerja?',
    answer:
      'Anda dapat mengajukan permintaan penjemputan melalui formulir Pickup Request. Ketersediaan layanan penjemputan bergantung pada lokasi (dengan fokus awal di area Surabaya dan sekitarnya), kondisi material, jumlah/berat, serta jadwal tim operasional.',
  },
  {
    question: 'Apakah harga dan stok di website ini sudah bersifat real-time?',
    answer:
      'Website ini merupakan prototype interaktif. Harga, stok produk, dan metrik dampak yang tampil saat ini menggunakan data contoh (demo/illustrative data). Konfirmasi stok aktual, transaksi B2B, dan pemesanan dikoordinasikan melalui Admin Operasional ReStyle.',
  },
  {
    question: 'Bisakah perusahaan memesan merchandise custom dalam jumlah tertentu?',
    answer:
      'Ya, melalui halaman Custom Order. Tim ReStyle akan meninjau kebutuhan desain, estimasi jumlah, dan tenggat waktu terlebih dahulu untuk mencocokkannya dengan ketersediaan material tekstil sisa sebelum mengonfirmasi harga dan waktu pengerjaan.',
  },
];
