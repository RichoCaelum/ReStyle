import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { TEXTILE_MATERIALS } from '../data/materials';
import { ImageWithFallback } from './ImageWithFallback';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const { matchedProducts, matchedMaterials } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedProducts: PRODUCTS.slice(0, 3),
        matchedMaterials: TEXTILE_MATERIALS.slice(0, 3),
      };
    }
    return {
      matchedProducts: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      ),
      matchedMaterials: TEXTILE_MATERIALS.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.fabricType.toLowerCase().includes(q) ||
          m.color.toLowerCase().includes(q) ||
          m.location.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-[#1C1E1D]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#F7F4EE] rounded-2xl shadow-2xl border border-[#EAE3D5] overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EAE3D5]">
          <Search className="w-5 h-5 text-[#1A362B]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari produk upcycled, jenis kain (denim, linen, cotton), atau lokasi..."
            className="flex-1 text-sm bg-transparent text-[#1C1E1D] placeholder:text-[#1C1E1D]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EAE3D5]/70 text-[#1C1E1D]"
            aria-label="Tutup pencarian"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#6E5442]">
                Upcycled Collection ({matchedProducts.length})
              </h3>
              <Link
                to="/shop"
                onClick={onClose}
                className="text-xs text-[#1A362B] hover:underline inline-flex items-center gap-1"
              >
                <span>Lihat Semua Shop</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {matchedProducts.length === 0 ? (
              <p className="text-xs text-[#1C1E1D]/60">Tidak ada produk yang cocok.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/shop/${p.id}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-[#EAE3D5] hover:border-[#1A362B] transition-colors"
                  >
                    <ImageWithFallback
                      src={p.images[0]}
                      alt={p.name}
                      className="w-14 h-16 object-cover rounded-lg bg-[#EAE3D5]"
                    />
                    <div className="min-w-0">
                      <p className="font-editorial text-base font-semibold text-[#1C1E1D] truncate">
                        {p.name}
                      </p>
                      <p className="text-[11px] text-[#7E9484]">{p.category}</p>
                      <p className="text-xs font-medium text-[#1A362B] mt-0.5">{p.priceLabel}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#6E5442]">
                Textile Marketplace B2B ({matchedMaterials.length})
              </h3>
              <Link
                to="/marketplace"
                onClick={onClose}
                className="text-xs text-[#1A362B] hover:underline inline-flex items-center gap-1"
              >
                <span>Lihat Marketplace</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {matchedMaterials.length === 0 ? (
              <p className="text-xs text-[#1C1E1D]/60">Tidak ada material yang cocok.</p>
            ) : (
              <div className="space-y-2.5">
                {matchedMaterials.map((m) => (
                  <Link
                    key={m.id}
                    to={`/marketplace/${m.id}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 bg-white rounded-xl border border-[#EAE3D5] hover:border-[#1A362B] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ImageWithFallback
                        src={m.images[0]}
                        alt={m.name}
                        className="w-12 h-12 object-cover rounded-lg bg-[#EAE3D5]"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1C1E1D] truncate">{m.name}</p>
                        <p className="text-xs text-[#1C1E1D]/65">
                          {m.fabricType} • {m.location} • {m.weightLabel}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-[#DCE4DE] text-[#1A362B] font-medium">
                      {m.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
