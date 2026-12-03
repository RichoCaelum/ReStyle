import { useState } from 'react';
import { Upload, CheckCircle2, Sparkles, Info } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';

const CUSTOM_EXAMPLES = [
  {
    title: 'Corporate Tote Bags',
    desc: 'Tas harian berbahan deadstock kanvas atau denim sisa garmen untuk seminar dan corporate gifting.',
    image: '/images/product-tote.jpg',
  },
  {
    title: 'Custom Pouches',
    desc: 'Pouch serbaguna dari potongan kain tenun atau katun dengan sentuhan branding minimalis.',
    image: '/images/product-pouch.jpg',
  },
  {
    title: 'Event Merchandise & Textile Accessories',
    desc: 'Lanyard kain, card sleeve, coaster, maupun aksesori acara berkarakter berkelanjutan.',
    image: '/images/product-accessories.jpg',
  },
  {
    title: 'Custom Home & Living Products',
    desc: 'Table runner, sarung bantal, dan dekorasi ruang untuk kebutuhan hospitality maupun proyek interior.',
    image: '/images/product-runner.jpg',
  },
];

export function CustomOrderPage() {
  const [submitted, setSubmitted] = useState(false);
  const [refFileName, setRefFileName] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: '',
    contactPerson: '',
    email: '',
    whatsapp: '',
    productType: 'Corporate Tote Bags',
    estimatedQty: '',
    designNeeds: '',
    deadline: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-[#EAE3D5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Custom Order &amp; Corporate Merchandise
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B] leading-tight">
              Create Something Meaningful.
            </h1>
            <p className="text-base sm:text-lg text-[#1C1E1D]/80 max-w-2xl leading-relaxed">
              &ldquo;Turn your creative ideas and textile materials into meaningful products through ReStyle&apos;s custom upcycling collection.&rdquo;
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAE3D5]">
              <ImageWithFallback
                src="/images/story-workshop.jpg"
                alt="Kolaborasi produksi custom upcycling"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-16">
        {/* Sample Custom Product Categories */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#7E9484] font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contoh Kategori Custom</span>
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A362B]">
              Produk yang Dapat Dikembangkan Bersama ReStyle
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CUSTOM_EXAMPLES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#EAE3D5] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EAE3D5]/40">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#1C1E1D]/75 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Custom Quote Form */}
        <section className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-10 space-y-6">
          <div className="space-y-2 border-b border-[#EAE3D5] pb-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A362B]">
              Request a Custom Quote
            </h2>
            <p className="text-sm text-[#1C1E1D]/75">
              Lengkapi rincian kebutuhan pesanan Anda. Harga dan estimasi waktu pengerjaan akan dikonfirmasi setelah kebutuhan pesanan serta ketersediaan material sisa ditinjau oleh tim ReStyle dan mitra pengrajin.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#F7F4EE] border border-[#7E9484]/50 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Permintaan Penawaran Custom Diterima (Prototype)
              </h3>
              <p className="text-sm text-[#1C1E1D]/80 max-w-lg mx-auto leading-relaxed">
                Terima kasih, <strong>{form.contactPerson || 'Mitra'}</strong> dari{' '}
                <strong>{form.company || 'Perusahaan Anda'}</strong>. Ringkasan kebutuhan untuk{' '}
                <strong>{form.productType}</strong> telah tercatat dalam prototype ini. Harga dan waktu pengerjaan aktual akan dikonfirmasi setelah tinjauan tim operasional ReStyle.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#1A362B] text-[#F7F4EE] text-xs font-semibold uppercase tracking-wider"
              >
                Kirim Permintaan Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">
                    Nama Perusahaan / Komunitas / Brand *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama organisasi Anda"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Contact Person *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nama penanggung jawab"
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="nama@organisasi.id"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Nomor WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="08xx-xxxx-xxxx"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Jenis Produk *</label>
                  <select
                    value={form.productType}
                    onChange={(e) => setForm({ ...form, productType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  >
                    <option>Corporate Tote Bags</option>
                    <option>Custom Pouches</option>
                    <option>Event Merchandise</option>
                    <option>Textile Accessories</option>
                    <option>Custom Home &amp; Living Products</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">
                    Estimasi Jumlah Pesanan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: 50 – 150 pcs"
                    value={form.estimatedQty}
                    onChange={(e) => setForm({ ...form, estimatedQty: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Target Deadline</label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Kebutuhan Desain</label>
                  <input
                    type="text"
                    placeholder="Misal: Patch logo bordir, label tenun, warna sage/ivory"
                    value={form.designNeeds}
                    onChange={(e) => setForm({ ...form, designNeeds: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Upload Referensi</label>
                  <label className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-dashed border-[#7E9484] bg-[#F7F4EE]/40 cursor-pointer hover:bg-[#F7F4EE] text-xs text-[#1C1E1D]/75">
                    <Upload className="w-4 h-4 text-[#1A362B] shrink-0" />
                    <span className="truncate">
                      {refFileName ? refFileName : 'Pilih file moodboard / logo / sketsa'}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        setRefFileName(f ? f.name : null);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1C1E1D]">Catatan Tambahan</label>
                <textarea
                  rows={3}
                  placeholder="Informasikan apakah Anda juga menyediakan sisa kain sendiri atau membutuhkan sourcing material melalui ReStyle..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                />
              </div>

              <div className="bg-[#EAE3D5]/60 rounded-xl p-4 flex items-start gap-3 text-xs text-[#6E5442]">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#1A362B]" />
                <p>
                  Harga, ketersediaan jenis kain sisa, serta estimasi waktu pengerjaan akan dikonfirmasi setelah kebutuhan pesanan ditinjau.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Request a Custom Quote
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
