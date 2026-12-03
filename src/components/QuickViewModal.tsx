import { Link } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './ImageWithFallback';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToBag } = useCart();

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#1C1E1D]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-3xl bg-[#F7F4EE] rounded-2xl border border-[#EAE3D5] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-[#1C1E1D] shadow-sm"
          aria-label="Tutup Quick View"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/5] bg-[#EAE3D5]/40">
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-white">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-[#1A362B] text-[#F7F4EE] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full">
                {product.badge}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#7E9484] font-medium">
                {product.category}
              </span>
            </div>

            <h2 className="font-editorial text-3xl font-semibold text-[#1C1E1D] leading-tight">
              {product.name}
            </h2>

            <p className="text-base font-semibold text-[#1A362B]">{product.priceLabel}</p>

            <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
              {product.fullDescription}
            </p>

            <div className="bg-[#F7F4EE] rounded-xl p-3.5 border border-[#EAE3D5] space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E5442] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Material yang Digunakan</span>
              </p>
              <ul className="text-xs text-[#1C1E1D]/80 space-y-1 list-disc list-inside">
                {product.materialsUsed.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                addToBag(product, 1);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag</span>
            </button>

            <Link
              to={`/shop/${product.id}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#1A362B]/30 hover:border-[#1A362B] text-[#1C1E1D] py-3 rounded-full text-xs font-medium uppercase tracking-[0.1em] transition-colors"
            >
              <span>Lihat Detail Lengkap &amp; Cerita Material</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
