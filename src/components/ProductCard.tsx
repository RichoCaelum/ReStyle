import { Link } from 'react-router-dom';
import { Eye, ShoppingBag } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToBag } = useCart();

  return (
    <article className="group bg-white rounded-2xl border border-[#EAE3D5]/90 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_36px_rgba(26,54,43,0.08)] hover:-translate-y-0.5">
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-[#EAE3D5]/40 overflow-hidden">
        <Link to={`/shop/${product.id}`} className="block w-full h-full">
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-[#1A362B] text-[#F7F4EE] text-[10px] font-medium uppercase tracking-[0.14em] px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
          <span className="bg-[#F7F4EE]/95 backdrop-blur-xs text-[#6E5442] text-[10px] font-medium uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border border-[#EAE3D5]">
            Demo
          </span>
        </div>

        {/* Hover Quick View Button */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 right-3 bg-[#F7F4EE]/95 hover:bg-[#1A362B] text-[#1C1E1D] hover:text-[#F7F4EE] text-[11px] font-medium px-3 py-1.5 rounded-full shadow-sm inline-flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#7E9484] font-medium">
            {product.category}
          </p>
          <Link to={`/shop/${product.id}`} className="block">
            <h3 className="font-editorial text-xl sm:text-[22px] font-semibold text-[#1C1E1D] group-hover:text-[#1A362B] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs sm:text-[13px] text-[#1C1E1D]/70 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#EAE3D5]/70">
          <p className="text-sm font-semibold text-[#1A362B]">{product.priceLabel}</p>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/shop/${product.id}`}
              className="text-center py-2.5 px-3 rounded-full border border-[#1A362B]/25 hover:border-[#1A362B] text-[#1C1E1D] text-xs font-medium transition-colors"
            >
              View Product
            </Link>
            <button
              type="button"
              onClick={() => addToBag(product, 1)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] text-xs font-medium transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
