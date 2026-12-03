import { Link } from 'react-router-dom';
import { Recycle, Truck, MapPin, ArrowRight, MessageCircle, Info } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../config/contact';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function SellTextilePage() {
  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-[#EAE3D5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Sell, Recycle &amp; Textile Collection
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B] leading-tight">
              Don&apos;t Throw It Away. <br />
              Give It Another Life.
            </h1>
            <p className="text-base sm:text-lg text-[#1C1E1D]/80 max-w-2xl leading-relaxed">
              &ldquo;From unused clothes to leftover production fabrics, ReStyle helps you explore ways to give textile materials a second life.&rdquo;
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAE3D5]">
              <ImageWithFallback
                src="/images/marketplace-mixed.jpg"
                alt="Kain sisa produksi yang siap dipilah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Service Options */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* A. Sell Your Textile */}
          <div className="bg-white rounded-3xl border border-[#EAE3D5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center">
                <Recycle className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#7E9484] font-semibold block">
                Opsi A — B2B Supplier
              </span>
              <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Sell Your Textile
              </h2>
              <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                Untuk pabrik garmen, konveksi, penjahit, maupun brand fashion yang ingin menawarkan sisa kain, deadstock gulungan, atau potongan pola bersih kepada pembeli melalui marketplace ReStyle.
              </p>
              <ul className="text-xs text-[#6E5442] space-y-1.5 list-disc list-inside">
                <li>Proses verifikasi awal kondisi &amp; jenis material</li>
                <li>Listing ditampilkan transparan kepada calon pembeli</li>
                <li>Koordinasi penawaran dibantu admin operasional</li>
              </ul>
            </div>

            <Link
              to="/marketplace"
              className="inline-flex items-center justify-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <span>Buka Form Pemasok</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* B. Textile Collection Request */}
          <div className="bg-white rounded-3xl border border-[#EAE3D5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EAE3D5] text-[#6E5442] flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#7E9484] font-semibold block">
                Opsi B — Penjemputan
              </span>
              <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Textile Collection Request
              </h2>
              <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                Untuk individu, komunitas, maupun pelaku usaha yang ingin mengajukan permintaan pengumpulan atau penjemputan material tekstil serta pakaian layak sortir.
              </p>
              <ul className="text-xs text-[#6E5442] space-y-1.5 list-disc list-inside">
                <li>Ketersediaan bergantung pada lokasi &amp; jenis material</li>
                <li>Fokus area awal operasional di Surabaya &amp; sekitarnya</li>
                <li>Jadwal penjemputan dikonfirmasi langsung oleh admin</li>
              </ul>
            </div>

            <Link
              to="/pickup"
              className="inline-flex items-center justify-center gap-2 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <span>Ajukan Pickup Request</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* C. Drop-Off Information */}
          <div className="bg-white rounded-3xl border border-[#EAE3D5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F4EE] border border-[#EAE3D5] text-[#1A362B] flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#7E9484] font-semibold block">
                Opsi C — Penyerahan Langsung
              </span>
              <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Drop-Off Information
              </h2>
              <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                Informasi prosedur penyerahan material secara langsung apabila titik lokasi atau fasilitas drop-off sedang tersedia dan beroperasi.
              </p>
              <div className="bg-[#F7F4EE] border border-[#EAE3D5] rounded-xl p-4 space-y-2 text-xs text-[#6E5442]">
                <p className="font-semibold text-[#1A362B] inline-flex items-center gap-1.5">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Konfirmasi Lokasi &amp; Ketersediaan</span>
                </p>
                <p className="leading-relaxed">
                  Titik drop-off aktif dan kelayakan penyerahan material dikonfirmasi terlebih dahulu oleh Admin Operasional ReStyle berdasarkan lokasi Anda (area awal: Surabaya), jenis tekstil, dan jumlah material.
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppInquiryUrl('Drop-Off Point Information')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#1A362B] text-[#1A362B] hover:bg-[#1A362B] hover:text-[#F7F4EE] py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Info Drop-Off ke Admin</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
