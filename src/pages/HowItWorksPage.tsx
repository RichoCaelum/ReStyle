import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import {
  HOW_IT_WORKS_SUPPLIER,
  HOW_IT_WORKS_BUYER,
  HOW_IT_WORKS_CUSTOMER,
  FAQ_ITEMS,
} from '../data/content';
import { FaqAccordion } from '../components/FaqAccordion';

type JourneyTab = 'supplier' | 'buyer' | 'customer';

export function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('supplier');

  const currentSteps =
    activeTab === 'supplier'
      ? HOW_IT_WORKS_SUPPLIER
      : activeTab === 'buyer'
      ? HOW_IT_WORKS_BUYER
      : HOW_IT_WORKS_CUSTOMER;

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-[#EAE3D5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
            Customer &amp; Partner Journey
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B]">
            How ReStyle Works
          </h1>
          <p className="text-sm sm:text-base text-[#1C1E1D]/75 max-w-2xl mx-auto leading-relaxed">
            Alur sederhana yang dirancang agar pemasok tekstil, pembeli material, dan pelanggan produk upcycling dapat berkolaborasi secara terstruktur dan transparan.
          </p>

          {/* Journey Switcher */}
          <div className="pt-4 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('supplier')}
              className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'supplier'
                  ? 'bg-[#1A362B] text-[#F7F4EE]'
                  : 'bg-[#F7F4EE] text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
              }`}
            >
              Untuk Pemasok Tekstil
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('buyer')}
              className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'buyer'
                  ? 'bg-[#1A362B] text-[#F7F4EE]'
                  : 'bg-[#F7F4EE] text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
              }`}
            >
              Untuk Pembeli Material
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'customer'
                  ? 'bg-[#1A362B] text-[#F7F4EE]'
                  : 'bg-[#F7F4EE] text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
              }`}
            >
              Untuk Pelanggan Produk Upcycling
            </button>
          </div>
        </div>
      </section>

      {/* Steps Diagram */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl border border-[#EAE3D5] p-6 sm:p-7 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="inline-block font-editorial text-4xl font-semibold text-[#7E9484]">
                  {item.step}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A362B]">
                  {item.title}
                </h2>
                <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#EAE3D5]/70 text-[11px] uppercase tracking-[0.14em] text-[#6E5442]">
                Step {item.step}
              </div>
            </div>
          ))}
        </div>

        {/* Transparency Note */}
        <div className="bg-[#EAE3D5]/70 border border-[#6E5442]/20 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1A362B] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#1C1E1D]/85 leading-relaxed max-w-3xl">
              <strong>Koordinasi Terverifikasi:</strong> Proses verifikasi material, pencocokan pemasok-pembeli, serta konfirmasi jadwal pengiriman dikoordinasikan bersama Admin Operasional ReStyle (bukan sistem transaksi otomatis real-time tanpa pemeriksaan awal).
            </p>
          </div>
          <Link
            to={
              activeTab === 'supplier'
                ? '/sell'
                : activeTab === 'buyer'
                ? '/marketplace'
                : '/shop'
            }
            className="shrink-0 inline-flex items-center gap-2 bg-[#1A362B] text-[#F7F4EE] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#12261E] transition-colors"
          >
            <span>
              {activeTab === 'supplier'
                ? 'Mulai Jual / Serahkan Tekstil'
                : activeTab === 'buyer'
                ? 'Jelajahi Marketplace'
                : 'Belanja Koleksi'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="pt-8 max-w-4xl mx-auto space-y-6">
          <div className="space-y-2 text-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
              Frequently Asked Questions
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1A362B]">
              Pertanyaan Umum Seputar ReStyle
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-[#EAE3D5] px-6 sm:px-10 py-4">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
    </div>
  );
}
