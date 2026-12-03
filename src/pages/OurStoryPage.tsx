import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Connect',
    subtitle: 'Menghubungkan Pemasok & Pembeli Material',
    description:
      'Menjembatani pelaku produksi garmen, konveksi, dan studio yang memiliki sisa kain layak guna dengan pembeli material maupun brand yang membutuhkannya.',
  },
  {
    number: '02',
    title: 'Transform',
    subtitle: 'Mendorong Pengolahan & Upcycling',
    description:
      'Mengubah material tekstil tersisa menjadi produk fashion, aksesori, dan home living berestetika modern melalui kurasi desain serta pengerjaan yang teliti.',
  },
  {
    number: '03',
    title: 'Empower',
    subtitle: 'Mendukung UMKM, Pengrajin & Komunitas',
    description:
      'Berkolaborasi bersama penjahit lokal, pengrajin, desainer independen, dan mitra maklon agar perputaran nilai ekonomi sirkular dirasakan langsung oleh komunitas kreatif.',
  },
];

const STORY_GOALS = [
  'Menghubungkan penghasil dan pengguna kembali material tekstil dalam satu ekosistem terstruktur.',
  'Membantu meningkatkan pemanfaatan sisa kain yang masih memiliki potensi fungsi dan estetika.',
  'Membuka peluang ekonomi baru bagi pelaku kreatif, penjahit, dan UMKM lokal.',
  'Mengembangkan produk upcycling yang memiliki nilai guna harian sekaligus nilai jual komersial.',
  'Mendorong ekosistem fashion Indonesia yang lebih sadar material dan bertanggung jawab.',
];

export function OurStoryPage() {
  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Editorial Hero */}
      <section className="bg-white border-b border-[#EAE3D5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Our Story — About ReStyle
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B] leading-[1.06]">
              A New Perspective on Textile Waste.
            </h1>
            <p className="text-base sm:text-lg text-[#1C1E1D]/85 leading-relaxed">
              &ldquo;ReStyle believes that textile waste should not be the end of a material&apos;s journey. Every leftover fabric holds the possibility of becoming something useful, beautiful, and valuable.&rdquo;
            </p>
            <p className="text-sm text-[#6E5442] leading-relaxed">
              Kami tidak memposisikan ReStyle sebagai pemilik tunggal seluruh limbah atau produsen tunggal seluruh barang—melainkan sebagai platform penghubung yang menggerakkan kolaborasi antara pemasok kain, pembeli material, dan mitra pengolahan kreatif.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#EAE3D5]">
              <ImageWithFallback
                src="/images/story-workshop.jpg"
                alt="Aktivitas pengolahan tekstil dan pengrajin ReStyle"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#EAE3D5] mt-8">
              <ImageWithFallback
                src="/images/product-decor.jpg"
                alt="Produk lifestyle hasil upcycling"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why ReStyle Exists */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#7E9484] font-semibold">
              Purpose &amp; Direction
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A362B]">
              Mengapa ReStyle Dibangun
            </h2>
            <p className="text-sm text-[#1C1E1D]/75 leading-relaxed">
              Setiap tahap produksi fashion menghasilkan potongan sisa dan kelebihan gulungan kain yang sering kali masih berkualitas baik namun belum terhubung ke pihak yang membutuhkannya.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-8 space-y-4">
            {STORY_GOALS.map((goal) => (
              <div key={goal} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <p className="text-sm sm:text-base text-[#1C1E1D]/85 leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach — 3 Pillars */}
      <section className="py-16 sm:py-24 bg-[#1A362B] text-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Our Approach
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold">
              Tiga Pilar Sirkular ReStyle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {APPROACH_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#F7F4EE]/15 bg-[#12261E]/60 p-7 space-y-3"
              >
                <span className="font-editorial text-3xl text-[#7E9484]">{pillar.number}</span>
                <h3 className="font-editorial text-3xl font-semibold text-[#F7F4EE]">
                  {pillar.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-[#DCE4DE]/80 font-medium">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-[#F7F4EE]/80 leading-relaxed pt-1">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 bg-[#F7F4EE] text-[#1A362B] px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EAE3D5] transition-colors"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#F7F4EE]/40 text-[#F7F4EE] px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F7F4EE]/10 transition-colors"
            >
              <span>Connect with ReStyle</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
