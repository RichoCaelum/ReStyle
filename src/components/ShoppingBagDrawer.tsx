import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildWhatsAppInquiryUrl } from '../config/contact';
import { ImageWithFallback } from './ImageWithFallback';

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ShoppingBagDrawer() {
  const {
    items,
    isBagOpen,
    setIsBagOpen,
    updateQuantity,
    removeFromBag,
    clearBag,
    subtotal,
    totalItems,
  } = useCart();

  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsApp, setCustomerWhatsApp] = useState('');

  if (!isBagOpen) return null;

  const summaryText = items
    .map((i) => `${i.product.name} (${i.quantity}x)`)
    .join(', ');

  const handleDemoCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutSubmitted(true);
    clearBag();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#1C1E1D]/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => {
          setIsBagOpen(false);
          setCheckoutSubmitted(false);
        }}
      />

      <aside
        className="relative w-full max-w-md bg-[#F7F4EE] h-full shadow-2xl flex flex-col z-10 border-l border-[#EAE3D5]"
        aria-label="Shopping Bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EAE3D5] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1A362B]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1E1D]">
              Shopping Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsBagOpen(false);
              setCheckoutSubmitted(false);
            }}
            className="p-2 rounded-full hover:bg-[#EAE3D5]/70 text-[#1C1E1D]"
            aria-label="Tutup Shopping Bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {checkoutSubmitted ? (
            <div className="bg-white border border-[#7E9484]/40 rounded-2xl p-6 space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                Ringkasan Pesanan Demo Tercatat
              </h3>
              <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                Terima kasih{customerName ? `, ${customerName}` : ''}! Karena website ini masih berupa{' '}
                <strong className="font-semibold">prototype interaktif</strong>, pesanan belum terkirim ke sistem pembayaran produksi. Untuk konfirmasi stok aktual dan pemesanan nyata, silakan lanjutkan melalui{' '}
                <strong className="font-semibold">ReStyle Operational Admin</strong>.
              </p>
              <a
                href={buildWhatsAppInquiryUrl('Order Upcycled Product', `Nama: ${customerName || '-'}, WA: ${customerWhatsApp || '-'}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3 px-5 rounded-full text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Koordinasi via WhatsApp Admin (Placeholder)</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCheckoutSubmitted(false);
                  setIsBagOpen(false);
                }}
                className="text-xs text-[#6E5442] underline underline-offset-4"
              >
                Kembali Menjelajah Katalog
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EAE3D5] text-[#6E5442] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl text-[#1C1E1D]">
                Shopping Bag Masih Kosong
              </h3>
              <p className="text-sm text-[#1C1E1D]/70 max-w-xs mx-auto">
                Jelajahi koleksi produk upcycling kami yang dikurasi dari material tekstil pilihan.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsBagOpen(false)}
                className="inline-block bg-[#1A362B] text-[#F7F4EE] text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[#12261E] transition-colors"
              >
                Explore Shop Collection
              </Link>
            </div>
          ) : (
            <>
              <div className="bg-[#EAE3D5]/65 border border-[#EAE3D5] rounded-xl px-4 py-3 text-xs text-[#6E5442]">
                <strong>Catatan Prototype:</strong> Harga &amp; ketersediaan bersifat contoh tampilan (demo). Konfirmasi batch dilakukan bersama admin operasional.
              </div>

              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 bg-white p-3.5 rounded-xl border border-[#EAE3D5]"
                  >
                    <ImageWithFallback
                      src={product.images[0]}
                      alt={product.name}
                      className="w-20 h-24 object-cover rounded-lg bg-[#EAE3D5]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/shop/${product.id}`}
                            onClick={() => setIsBagOpen(false)}
                            className="font-editorial text-lg font-semibold text-[#1C1E1D] hover:text-[#1A362B] leading-snug truncate"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromBag(product.id)}
                            className="text-[#1C1E1D]/45 hover:text-red-700 p-1"
                            aria-label={`Hapus ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] uppercase tracking-wider text-[#7E9484] mt-0.5">
                          {product.category}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#EAE3D5] rounded-full bg-[#F7F4EE]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="p-1.5 text-[#1C1E1D] hover:text-[#1A362B]"
                            aria-label="Kurangi jumlah"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="p-1.5 text-[#1C1E1D] hover:text-[#1A362B]"
                            aria-label="Tambah jumlah"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#1A362B]">
                          {formatIDR(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Demo Checkout Inquiry Form */}
              <form
                id="bag-demo-checkout"
                onSubmit={handleDemoCheckout}
                className="bg-white border border-[#EAE3D5] rounded-xl p-4 space-y-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1A362B]">
                  Simulasi Konfirmasi Pesanan (Demo)
                </p>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anda"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE3D5] bg-[#F7F4EE]/60 focus:outline-none focus:border-[#1A362B]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Nomor WhatsApp Aktif"
                  value={customerWhatsApp}
                  onChange={(e) => setCustomerWhatsApp(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE3D5] bg-[#F7F4EE]/60 focus:outline-none focus:border-[#1A362B]"
                />
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkoutSubmitted && (
          <div className="p-6 bg-white border-t border-[#EAE3D5] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1C1E1D]/75">Estimasi Total (Demo)</span>
              <span className="font-editorial text-2xl font-semibold text-[#1A362B]">
                {formatIDR(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="submit"
                form="bag-demo-checkout"
                className="w-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Submit Demo Order Request
              </button>
              <a
                href={buildWhatsAppInquiryUrl('Shopping Bag Inquiry', summaryText)}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#1A362B] text-[#1A362B] hover:bg-[#EAE3D5]/50 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Admin via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
