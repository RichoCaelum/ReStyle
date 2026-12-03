import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  Check,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { buildWhatsAppInquiryUrl } from '../config/contact';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToBag, setIsBagOpen } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleBuyNow = () => {
    addToBag(product, quantity);
    setIsBagOpen(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 text-xs text-[#1C1E1D]/70">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 hover:text-[#1A362B] font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog</span>
          </button>
          <div className="flex items-center gap-2">
            <Link to="/shop" className="hover:underline">
              Shop
            </Link>
            <span>/</span>
            <span className="text-[#1A362B] font-medium">{product.name}</span>
          </div>
        </div>

        {/* Product Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-[#EAE3D5]">
              <ImageWithFallback
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-[#1A362B] opacity-100'
                        : 'border-[#EAE3D5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} detail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 border-b border-[#EAE3D5] pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#1A362B] text-[#F7F4EE] text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full font-medium">
                  {product.badge}
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                  {product.category}
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B] leading-tight">
                {product.name}
              </h1>

              <p className="text-xl font-semibold text-[#1C1E1D]">{product.priceLabel}</p>

              <p className="text-xs text-[#6E5442] bg-[#EAE3D5]/70 inline-block px-3 py-1.5 rounded-lg">
                Status Ketersediaan: {product.availability}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#1C1E1D]/85 leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Materials Specific to This Product */}
            <div className="bg-white rounded-2xl border border-[#EAE3D5] p-5 space-y-3">
              <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#1A362B]">
                Material yang Digunakan
              </h2>
              <ul className="space-y-2 text-sm text-[#1C1E1D]/80">
                {product.materialsUsed.map((mat) => (
                  <li key={mat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#7E9484] shrink-0 mt-0.5" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-white rounded-2xl border border-[#EAE3D5] p-5">
              <div>
                <p className="text-[#6E5442] uppercase tracking-wider text-[10px] font-semibold">
                  Dimensi
                </p>
                <p className="text-[#1C1E1D] font-medium mt-0.5">{product.specs.dimensions}</p>
              </div>
              <div>
                <p className="text-[#6E5442] uppercase tracking-wider text-[10px] font-semibold">
                  Estimasi Berat
                </p>
                <p className="text-[#1C1E1D] font-medium mt-0.5">{product.specs.weight}</p>
              </div>
              <div>
                <p className="text-[#6E5442] uppercase tracking-wider text-[10px] font-semibold">
                  Perawatan
                </p>
                <p className="text-[#1C1E1D] font-medium mt-0.5">{product.specs.care}</p>
              </div>
              <div>
                <p className="text-[#6E5442] uppercase tracking-wider text-[10px] font-semibold">
                  Batch
                </p>
                <p className="text-[#1C1E1D] font-medium mt-0.5">{product.specs.productionBatch}</p>
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1C1E1D]/70">
                  Jumlah
                </span>
                <div className="inline-flex items-center border border-[#EAE3D5] bg-white rounded-full">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#1C1E1D] hover:text-[#1A362B]"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 text-[#1C1E1D] hover:text-[#1A362B]"
                    aria-label="Tambah jumlah"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => addToBag(product, quantity)}
                  className="inline-flex items-center justify-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-4 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="inline-flex items-center justify-center gap-2 border border-[#1A362B] text-[#1A362B] hover:bg-[#1A362B] hover:text-[#F7F4EE] py-4 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Buy Now (Demo Bag)</span>
                </button>
              </div>

              <a
                href={buildWhatsAppInquiryUrl('Product Inquiry', `${product.name} (${quantity} pcs)`)}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 text-xs text-[#6E5442] hover:text-[#1A362B] py-2 underline underline-offset-4"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Tanyakan Ketersediaan Batch via Admin ReStyle (WhatsApp Placeholder)</span>
              </a>
            </div>
          </div>
        </div>

        {/* The Story Behind the Material */}
        <section className="bg-white rounded-3xl border border-[#EAE3D5] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#7E9484] font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Material Provenance &amp; Craft</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A362B]">
              The Story Behind the Material
            </h2>
            <p className="text-sm sm:text-base text-[#1C1E1D]/85 leading-relaxed">
              {product.upcyclingStory}
            </p>
            <p className="text-xs text-[#6E5442] leading-relaxed">
              Setiap produk ReStyle dikembangkan dari material tekstil yang masih layak dimanfaatkan dan diproses melalui kegiatan upcycling bersama pengrajin, desainer, atau mitra UMKM—sehingga detail tekstur maupun kombinasi warna dapat sedikit berbeda di setiap batch.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/11] rounded-2xl overflow-hidden border border-[#EAE3D5]">
              <ImageWithFallback
                src="/images/story-workshop.jpg"
                alt="Proses upcycling material tekstil"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="space-y-6">
          <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
            Koleksi Upcycling Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
