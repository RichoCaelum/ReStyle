# ReStyle — Circular Fashion & B2B Textile Marketplace

> **Tagline:** Waste into New Value.  
> **Positioning:** Turning textile waste into new possibilities.

Prototype web interaktif untuk **ReStyle**, platform circular fashion dan marketplace tekstil B2B yang menghubungkan pemasok sisa tekstil, pembeli material, mitra pengolahan (UMKM, pengrajin, desainer, mitra maklon), serta konsumen produk upcycling.

---

## Fitur & Halaman Utama

1. **Homepage** — Hero editorial, Brand Introduction, Featured Collection dengan filter kategori, Textile Marketplace Highlight, Sustainable Impact (*Illustrative Data*), Potential Ecosystem & Collaboration Network, serta Final CTA.
2. **Shop / Product Catalog** — Katalog produk upcycling dengan sidebar kategori, filter batas harga demo, pencarian, sorting, Quick View modal, dan Shopping Bag interaktif.
3. **Product Detail** — Galeri foto, spesifikasi, material spesifik per produk, *The Story Behind the Material*, pemilih jumlah, Add to Cart, dan Buy Now.
4. **Textile Marketplace (B2B)** — Halaman terpisah dengan **Buyer Section** (filter jenis kain, warna, kondisi, estimasi berat, lokasi, metode penawaran) dan **Supplier Section** (*List Your Textile* form).
5. **Material Detail** — Detail material tekstil, status verifikasi awal, asal material, info pemasok sesuai izin publikasi, dan form *Request Material*.
6. **Sell / Recycle Your Textile** — Tiga jalur layanan (*Sell Your Textile*, *Textile Collection Request*, dan *Drop-Off Information*).
7. **Pickup Request** — Formulir permintaan penjemputan material dengan pilihan tanggal, upload foto, serta catatan operasional.
8. **How It Works** — Alur langkah untuk Pemasok Tekstil, Pembeli Material, dan Pelanggan Produk Upcycling, lengkap dengan FAQ Accordion.
9. **Custom Order & Corporate Merchandise** — Katalog kategori custom dan formulir *Request a Custom Quote*.
10. **Our Story** — Kisah brand, misi sirkular, dan pilar *Connect – Transform – Empower*.
11. **Contact & Operational Admin** — Pilihan topik kebutuhan, kartu kontak *ReStyle Operational Admin* dengan tautan WhatsApp placeholder, dan formulir pesan.

---

## Teknologi

- **React 19 + TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router DOM v7** (`HashRouter` agar kompatibel langsung dengan GitHub Pages & static hosting)
- **Lucide React** (ikon minimalis)

---

## Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk produksi
npm run build

# 4. Preview hasil build
npm run preview
```

---

## Kustomisasi Data & Kontak Resmi

- **Kontak & WhatsApp Admin:** Edit `src/config/contact.ts` untuk mengganti placeholder nomor WhatsApp, email, serta akun Instagram/TikTok resmi ReStyle.
- **Katalog Produk Demo:** Edit `src/data/products.ts`.
- **Listing Material B2B Demo:** Edit `src/data/materials.ts`.
- **Metrik Ilustratif, Ekosistem & FAQ:** Edit `src/data/content.ts`.

---

## Upload ke GitHub & Deploy

```bash
git init
git add .
git commit -m "Initial commit: ReStyle circular fashion & textile marketplace prototype"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

Anda dapat langsung men-deploy folder hasil `npm run build` (`dist/`) ke **GitHub Pages**, **Vercel**, atau **Netlify** (konfigurasi `base: './'` dan `HashRouter` sudah siap untuk static hosting).

---

© 2026 ReStyle. All Rights Reserved.
