import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Recycle, Sparkles, Users, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  IMPACT_METRICS,
  POTENTIAL_ECOSYSTEM_REFS,
  ECOSYSTEM_CATEGORIES,
} from '../data/content';
import type { HomeCollectionFilter, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { ImageWithFallback } from '../components/ImageWithFallback';

const HOME_FILTERS: HomeCollectionFilter[] = [
  'All',
  'Accessories',
  'Everyday Essentials',
  'Home & Living',
  'Custom Collection',
];

export function HomePage() {
  const [activeGroup, setActiveGroup] = useState<HomeCollectionFilter>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const featuredProducts =
    activeGroup === 'All'
      ? PRODUCTS.filter((p) => p.isFeatured)
      : PRODUCTS.filter((p) => p.homeGroup === activeGroup);

  return (
    <div className="bg-[#F7F4EE]">
      {/* A. HERO SECTION — Editorial Asymmetry */}
      <section className="relative border-b border-[#EAE3D5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 lg:pr-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE3D5]/80 border border-[#6E5442]/15 text-[11px] uppercase tracking-[0.18em] text-[#6E5442] font-medium">
                <span>Circular Fashion &amp; B2B Textile Marketplace</span>
              </div>

              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-[0.98] text-[#1A362B]">
                WASTE INTO <br />
                <span className="italic font-normal text-[#6E5442]">NEW VALUE.</span>
              </h1>

              <div className="space-y-3 max-w-xl">
                <p className="text-base sm:text-lg text-[#1C1E1D] leading-relaxed font-medium">
                  &ldquo;Giving textile waste a second life through circular fashion, creative design, and responsible innovation.&rdquo;
                </p>
                <p className="text-sm sm:text-base text-[#1C1E1D]/75 leading-relaxed">
                  Mengubah sisa tekstil menjadi peluang baru melalui fashion, kreativitas, dan pemanfaatan material yang lebih bertanggung jawab.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] px-7 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all shadow-sm"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sell"
                  className="inline-flex items-center gap-2 border border-[#1A362B] text-[#1A362B] hover:bg-[#1A362B] hover:text-[#F7F4EE] px-7 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all"
                >
                  <span>Sell Your Textile</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#EAE3D5] grid grid-cols-3 gap-4 max-w-lg text-xs">
                <div>
                  <p className="font-semibold text-[#1A362B]">Textile Exchange</p>
                  <p className="text-[#1C1E1D]/65 mt-0.5">Hub pemasok &amp; pembeli</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1A362B]">Upcycled Goods</p>
                  <p className="text-[#1C1E1D]/65 mt-0.5">Fashion &amp; lifestyle</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1A362B]">Craft Ecosystem</p>
                  <p className="text-[#1C1E1D]/65 mt-0.5">UMKM &amp; mitra maklon</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[3/4] max-w-xl mx-auto rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(26,54,43,0.12)] border border-[#EAE3D5]">
                <ImageWithFallback
                  src="/images/hero-editorial.jpg"
                  alt="Model mengenakan outer dan tas upcycling ReStyle"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-[#F7F4EE]/92 backdrop-blur-md rounded-2xl p-4 border border-[#EAE3D5] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#6E5442] font-semibold">
                      Editorial Lookbook • Prototype
                    </p>
                    <p className="font-editorial text-xl font-semibold text-[#1A362B]">
                      Turning textile waste into new possibilities.
                    </p>
                  </div>
                  <Link
                    to="/marketplace"
                    className="shrink-0 w-10 h-10 rounded-full bg-[#1A362B] text-[#F7F4EE] flex items-center justify-center hover:bg-[#12261E] transition-colors"
                    aria-label="Jelajahi Textile Marketplace"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. BRAND INTRODUCTION — Fashion Has a Second Life */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
                Brand Introduction
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B] leading-tight">
                Fashion Has a Second Life.
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm sm:text-base text-[#1C1E1D]/80 leading-relaxed">
                ReStyle hadir untuk menghubungkan material tekstil yang tidak lagi dimanfaatkan dengan peluang baru. Melalui marketplace tekstil dan koleksi produk upcycling, kami membantu menciptakan ekosistem yang memberikan nilai baru bagi setiap material.
              </p>
              <p className="text-xs text-[#6E5442]">
                ReStyle berperan sebagai penghubung antara pemasok dan pembeli material, bekerja bersama UMKM, pengrajin, desainer, serta mitra maklon.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Link
              to="/marketplace"
              className="group relative rounded-2xl overflow-hidden border border-[#EAE3D5] bg-[#F7F4EE]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="/images/marketplace-cotton.jpg"
                  alt="Textile Marketplace"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                  <Recycle className="w-4 h-4" />
                  <span>01 — B2B Platform</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                  Textile Marketplace
                </h3>
                <p className="text-sm text-[#1C1E1D]/75 leading-relaxed">
                  Menghubungkan pihak yang memiliki sisa kain atau deadstock dengan pembeli, studio fashion, dan pengrajin yang membutuhkan material.
                </p>
              </div>
            </Link>

            <Link
              to="/shop"
              className="group relative rounded-2xl overflow-hidden border border-[#EAE3D5] bg-[#F7F4EE]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="/images/product-tote.jpg"
                  alt="Upcycled Products"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>02 — Curated Goods</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                  Upcycled Products
                </h3>
                <p className="text-sm text-[#1C1E1D]/75 leading-relaxed">
                  Mengembangkan produk fashion, aksesori, dan home living bernilai estetika modern dari material tekstil yang masih layak dimanfaatkan.
                </p>
              </div>
            </Link>

            <Link
              to="/our-story"
              className="group relative rounded-2xl overflow-hidden border border-[#EAE3D5] bg-[#F7F4EE]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="/images/story-workshop.jpg"
                  alt="Circular Fashion Community"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                  <Users className="w-4 h-4" />
                  <span>03 — Collaboration</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                  Circular Fashion Community
                </h3>
                <p className="text-sm text-[#1C1E1D]/75 leading-relaxed">
                  Kolaborasi terbuka bersama UMKM, penjahit, desainer independen, dan mitra pengolahan tekstil untuk memperpanjang usia pakai kain.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* C. FEATURED COLLECTION */}
      <section className="py-20 sm:py-24 bg-[#F7F4EE] border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
                Featured Collection
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B]">
                Discover the ReStyle Collection
              </h2>
              <p className="text-xs sm:text-sm text-[#6E5442]">
                Data &amp; harga katalog berikut bersifat demo placeholder dan tidak merepresentasikan stok aktual real-time.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A362B] border-b border-[#1A362B] pb-1 self-start md:self-auto hover:text-[#6E5442] hover:border-[#6E5442] transition-colors"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {HOME_FILTERS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeGroup === group
                    ? 'bg-[#1A362B] text-[#F7F4EE]'
                    : 'bg-white text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. TEXTILE MARKETPLACE HIGHLIGHT */}
      <section className="py-20 sm:py-24 bg-[#1A362B] text-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
                B2B Textile Exchange
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#F7F4EE]">
                Your Unused Textile Can Become Something More.
              </h2>
              <p className="text-sm sm:text-base text-[#F7F4EE]/80 leading-relaxed">
                Memiliki sisa kain dari produksi, konveksi, atau aktivitas fashion? ReStyle membantu menghubungkan material tersebut dengan pihak yang berpotensi memanfaatkannya kembali.
              </p>

              <div className="space-y-3 pt-2 text-sm text-[#DCE4DE]">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border border-[#7E9484] flex items-center justify-center text-[11px]">
                    1
                  </span>
                  <span>Pemasok mendata tumpukan sisa kain atau deadstock</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border border-[#7E9484] flex items-center justify-center text-[11px]">
                    2
                  </span>
                  <span>Proses klasifikasi jenis, warna, dan kondisi material</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border border-[#7E9484] flex items-center justify-center text-[11px]">
                    3
                  </span>
                  <span>Terhubung ke pembeli material, brand, maupun pengrajin</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-2 bg-[#F7F4EE] hover:bg-[#EAE3D5] text-[#1A362B] px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Explore Textile Marketplace</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#F7F4EE]/15">
                  <ImageWithFallback
                    src="/images/marketplace-denim.jpg"
                    alt="Tumpukan material tekstil terpilah"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#1C1E1D]/80 text-[#F7F4EE] text-[11px] px-3 py-1 rounded-full">
                    Curated Fabric Offcuts
                  </span>
                </div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#F7F4EE]/15">
                  <ImageWithFallback
                    src="/images/marketplace-mixed.jpg"
                    alt="Proses klasifikasi kain"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#1C1E1D]/80 text-[#F7F4EE] text-[11px] px-3 py-1 rounded-full">
                    Klasifikasi &amp; Sortir Kain
                  </span>
                </div>
              </div>
              <div className="space-y-4 pt-6 sm:pt-10">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#F7F4EE]/15">
                  <ImageWithFallback
                    src="/images/marketplace-linen.jpg"
                    alt="Material siap ditawarkan di marketplace"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#1C1E1D]/80 text-[#F7F4EE] text-[11px] px-3 py-1 rounded-full">
                    Ready-to-Offer Batches
                  </span>
                </div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#F7F4EE]/15">
                  <ImageWithFallback
                    src="/images/story-workshop.jpg"
                    alt="Pengrajin memanfaatkan material"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#1C1E1D]/80 text-[#F7F4EE] text-[11px] px-3 py-1 rounded-full">
                    Craftspeople &amp; Makers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. SUSTAINABLE IMPACT — Illustrative Data Only */}
      <section className="py-20 sm:py-24 bg-[#EAE3D5]/55 border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6E5442] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#1A362B]" />
                <span>Illustrative Data / Contoh Tampilan Impact Tracking</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B]">
                Small Materials. Meaningful Impact.
              </h2>
            </div>
            <p className="text-xs text-[#6E5442] max-w-md bg-white/80 px-4 py-2.5 rounded-xl border border-[#EAE3D5]">
              *Seluruh angka di bawah ini adalah <strong>contoh tampilan (Illustrative Data)</strong> untuk simulasi interface, bukan klaim pencapaian aktual yang telah tercapai.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE3D5] flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                    {metric.unit}
                  </span>
                  <p className="font-editorial text-4xl sm:text-[42px] font-semibold text-[#1A362B] mt-1">
                    {metric.value}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1E1D]">{metric.label}</h3>
                  <p className="text-[11px] text-[#1C1E1D]/65 mt-1 leading-relaxed">
                    {metric.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. POTENTIAL ECOSYSTEM & COLLABORATION NETWORK */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Potential Ecosystem &amp; Collaboration Network
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B]">
              Growing Through Collaboration.
            </h2>
            <p className="text-sm sm:text-base text-[#1C1E1D]/75 leading-relaxed">
              ReStyle dirancang tumbuh bersama jaringan pelaku tekstil sirkular. Pihak yang tercantum di bawah ini merupakan referensi ekosistem yang sedang dipertimbangkan dalam penjajakan kolaborasi (bukan klaim mitra resmi atau kontrak aktif).
            </p>
          </div>

          {/* Considered Ecosystem Entities (Typography-based, no fabricated partner logos) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {POTENTIAL_ECOSYSTEM_REFS.map((org) => (
              <div
                key={org.name}
                className="rounded-2xl p-6 bg-[#F7F4EE] border border-[#EAE3D5] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-2xl font-semibold text-[#1A362B]">
                    {org.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white border border-[#EAE3D5] text-[#6E5442]">
                    Ecosystem Reference
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#1C1E1D]">{org.roleFocus}</p>
                <p className="text-xs text-[#1C1E1D]/70 leading-relaxed">{org.note}</p>
              </div>
            ))}
          </div>

          {/* 5 Ecosystem Categories */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-[0.18em] text-[#6E5442] font-semibold mb-5">
              Kategori Pelaku dalam Ekosistem ReStyle
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ECOSYSTEM_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="p-5 rounded-xl border border-[#EAE3D5] bg-white hover:border-[#7E9484] transition-colors space-y-2"
                >
                  <h4 className="font-editorial text-xl font-semibold text-[#1A362B]">
                    {cat.title}
                  </h4>
                  <p className="text-xs text-[#1C1E1D]/70 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. FINAL HOMEPAGE CTA */}
      <section className="py-20 sm:py-28 bg-[#F7F4EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
            Join the Circular Movement
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B] leading-tight">
            Let&apos;s Give Textile a New Beginning.
          </h2>
          <p className="text-base sm:text-lg text-[#1C1E1D]/80 max-w-2xl mx-auto leading-relaxed">
            &ldquo;Whether you have unused fabric, need textile materials, or want to discover upcycled products, there is a place for you at ReStyle.&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              to="/sell"
              className="inline-flex items-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>Start Selling Textile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border border-[#1A362B] text-[#1A362B] hover:bg-[#1A362B] hover:text-[#F7F4EE] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>Shop ReStyle</span>
            </Link>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
