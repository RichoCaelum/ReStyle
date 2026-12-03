import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(600000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchPrice = p.price <= maxPrice;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materialsUsed.some((m) => m.toLowerCase().includes(q));
      return matchCat && matchPrice && matchQuery;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name-asc':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [selectedCategory, searchQuery, maxPrice, sortBy]);

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Page Editorial Banner */}
      <section className="bg-white border-b border-[#EAE3D5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Upcycled Product Collection
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B]">
              Shop ReStyle
            </h1>
            <p className="text-sm sm:text-base text-[#1C1E1D]/75 leading-relaxed">
              Koleksi aksesori, tas, serta perlengkapan home &amp; living yang dikembangkan bersama pengrajin lokal dari material tekstil sisa yang masih layak dimanfaatkan.
            </p>
          </div>
          <div className="bg-[#F7F4EE] border border-[#EAE3D5] rounded-xl px-4 py-3 text-xs text-[#6E5442] max-w-xs">
            <strong>Katalog Prototype:</strong> Harga &amp; stok produk merupakan data demo yang dapat diperbarui sesuai batch produksi aktual.
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Search & Sorting Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#1C1E1D]/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk atau material (mis. denim, linen, tote)..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#EAE3D5] text-sm focus:outline-none focus:border-[#1A362B]"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAE3D5] text-xs font-medium"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="text-xs text-[#1C1E1D]/65">
                Urutkan:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#EAE3D5] rounded-full px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#1A362B]"
              >
                <option value="featured">Featured Collection</option>
                <option value="price-asc">Harga: Terendah - Tertinggi</option>
                <option value="price-desc">Harga: Tertinggi - Terendah</option>
                <option value="name-asc">Nama: A - Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar & Mobile Collapsible Filter */}
          <aside
            className={`lg:col-span-3 space-y-6 ${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="bg-white rounded-2xl border border-[#EAE3D5] p-6 space-y-6 sticky top-28">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                  Kategori Produk
                </h2>
                {mobileFilterOpen && (
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="lg:hidden p-1"
                    aria-label="Tutup filter"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                {PRODUCT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between ${
                      selectedCategory === category
                        ? 'bg-[#1A362B] text-[#F7F4EE] font-medium'
                        : 'text-[#1C1E1D]/80 hover:bg-[#F7F4EE]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="text-xs opacity-70">
                      {category === 'All'
                        ? PRODUCTS.length
                        : PRODUCTS.filter((p) => p.category === category).length}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#EAE3D5] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1C1E1D]">Batas Harga Demo</span>
                  <span className="text-[#1A362B] font-semibold">
                    &le; Rp {maxPrice.toLocaleString('id-ID')}
                  </span>
                </div>
                <input
                  type="range"
                  min={100000}
                  max={600000}
                  step={25000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#1A362B]"
                />
              </div>

              {(selectedCategory !== 'All' || searchQuery || maxPrice < 600000) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setMaxPrice(600000);
                  }}
                  className="w-full py-2.5 rounded-full border border-[#EAE3D5] text-xs font-medium text-[#6E5442] hover:border-[#1A362B]"
                >
                  Reset Filter
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid: 2 cols mobile, 3 cols desktop */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5 text-xs text-[#1C1E1D]/70">
              <span>Menampilkan {filteredProducts.length} produk contoh</span>
              <span>Kategori: {selectedCategory}</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAE3D5] p-12 text-center space-y-3">
                <h3 className="font-editorial text-2xl text-[#1A362B]">
                  Produk tidak ditemukan
                </h3>
                <p className="text-sm text-[#1C1E1D]/70">
                  Coba ubah kata kunci pencarian atau reset filter kategori Anda.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
