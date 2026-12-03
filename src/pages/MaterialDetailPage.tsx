import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Scale,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { TEXTILE_MATERIALS } from '../data/materials';
import { buildWhatsAppInquiryUrl } from '../config/contact';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function MaterialDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const material = TEXTILE_MATERIALS.find((m) => m.id === id) || TEXTILE_MATERIALS[0];
  const [selectedImg, setSelectedImg] = useState(0);
  const [requestSent, setRequestSent] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [requestedQty, setRequestedQty] = useState('');

  useEffect(() => {
    setSelectedImg(0);
    setRequestSent(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleRequestMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center justify-between text-xs text-[#1C1E1D]/70">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 hover:text-[#1A362B] font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Textile Marketplace</span>
          </button>
          <Link to="/marketplace" className="hover:underline">
            Marketplace / {material.fabricType}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Material Photos */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#EAE3D5]">
              <ImageWithFallback
                src={material.images[selectedImg] || material.images[0]}
                alt={material.name}
                className="w-full h-full object-cover"
              />
            </div>
            {material.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {material.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border-2 ${
                      selectedImg === i ? 'border-[#1A362B]' : 'border-[#EAE3D5] opacity-75'
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${material.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Material Specs & Transparency */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 border-b border-[#EAE3D5] pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#1A362B] text-[#F7F4EE] text-[11px] px-3 py-1 rounded-full font-medium">
                  {material.status}
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#7E9484] font-semibold">
                  {material.fabricType}
                </span>
                <span className="text-[11px] bg-[#EAE3D5] text-[#6E5442] px-2.5 py-0.5 rounded-full">
                  Sample Listing (Data Demo)
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1A362B] leading-tight">
                {material.name}
              </h1>

              <p className="text-sm sm:text-base text-[#1C1E1D]/80 leading-relaxed">
                {material.description}
              </p>
            </div>

            {/* Key Attributes */}
            <div className="grid grid-cols-2 gap-4 bg-white rounded-2xl border border-[#EAE3D5] p-5 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#6E5442] font-semibold">
                  Kondisi Material
                </p>
                <p className="font-medium text-[#1C1E1D] mt-0.5">{material.condition}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#6E5442] font-semibold">
                  Warna
                </p>
                <p className="font-medium text-[#1C1E1D] mt-0.5 inline-flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[#1C1E1D]/20"
                    style={{ backgroundColor: material.colorHex }}
                  />
                  {material.color}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#6E5442] font-semibold">
                  Berat / Jumlah Estimasi
                </p>
                <p className="font-medium text-[#1C1E1D] mt-0.5 inline-flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#7E9484]" />
                  {material.weightLabel}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#6E5442] font-semibold">
                  Lokasi Asal
                </p>
                <p className="font-medium text-[#1C1E1D] mt-0.5 inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#7E9484]" />
                  {material.location}
                </p>
              </div>
            </div>

            {/* Verification & Origin Transparency */}
            <div className="bg-[#DCE4DE]/45 border border-[#7E9484]/40 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A362B]">
                <ShieldCheck className="w-4 h-4" />
                <span>Status Verifikasi &amp; Asal Material</span>
              </div>
              <p className="text-xs text-[#1C1E1D]/85 leading-relaxed">
                <strong>Verifikasi:</strong> {material.verificationNote}
              </p>
              <p className="text-xs text-[#1C1E1D]/85 leading-relaxed">
                <strong>Asal Material:</strong> {material.originStory}
              </p>
              <p className="text-xs text-[#6E5442]">
                <strong>Info Pemasok (sesuai izin publikasi):</strong> {material.supplierDisplay}
              </p>
              <p className="text-xs text-[#6E5442]">
                <strong>Catatan Order:</strong> {material.minOrderNote}
              </p>
            </div>

            {/* Request Material Interactive Box */}
            <div className="bg-white rounded-2xl border border-[#EAE3D5] p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                Request Material
              </h2>

              {requestSent ? (
                <div className="bg-[#F7F4EE] border border-[#7E9484]/40 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#1A362B] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Permintaan Material Tercatat (Prototype)</span>
                  </div>
                  <p className="text-xs text-[#1C1E1D]/80 leading-relaxed">
                    Permintaan Anda untuk <strong>{material.name}</strong> telah dicatat sebagai simulasi prototype. Untuk konfirmasi stok aktual &amp; koordinasi transaksi, hubungi Admin Operasional ReStyle.
                  </p>
                  <a
                    href={buildWhatsAppInquiryUrl(
                      'Request Material B2B',
                      `${material.name} (${requestedQty || material.weightLabel}) - ${buyerName}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1A362B] text-[#F7F4EE] px-5 py-2.5 rounded-full text-xs font-medium"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Lanjutkan via WhatsApp Admin</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleRequestMaterial} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Nama Anda / Nama Brand / UMKM"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-xs focus:outline-none focus:border-[#1A362B]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Nomor WhatsApp Aktif"
                      value={buyerContact}
                      onChange={(e) => setBuyerContact(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-xs focus:outline-none focus:border-[#1A362B]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Estimasi jumlah yang dibutuhkan (misal: 25 kg / 2 roll)"
                    value={requestedQty}
                    onChange={(e) => setRequestedQty(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-xs focus:outline-none focus:border-[#1A362B]"
                  />
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      Request Material
                    </button>
                    <a
                      href={buildWhatsAppInquiryUrl('Material Inquiry', material.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#1A362B] text-[#1A362B] px-5 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#EAE3D5]/40 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Tanya Admin</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
