import { useState, useMemo } from 'react';
import {
  Search,
  CheckCircle2,
  Upload,
  Filter,
  Building2,
  PackageSearch,
  MessageCircle,
} from 'lucide-react';
import { TEXTILE_MATERIALS, MATERIAL_CATEGORIES } from '../data/materials';
import { MaterialCard } from '../components/MaterialCard';
import { buildWhatsAppInquiryUrl } from '../config/contact';

export function MarketplacePage() {
  const [activeTab, setActiveTab] = useState<'buyer' | 'supplier'>('buyer');

  // Buyer filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [minWeight, setMinWeight] = useState<number>(0);
  const [selectedOffer, setSelectedOffer] = useState<string>('All');

  // Supplier form state
  const [supplierSubmitted, setSupplierSubmitted] = useState(false);
  const [photoPreviewName, setPhotoPreviewName] = useState<string | null>(null);
  const [supplierForm, setSupplierForm] = useState({
    companyName: '',
    contactPerson: '',
    whatsapp: '',
    location: '',
    materialType: 'Cotton Fabric',
    estimatedWeight: '',
    condition: 'Clean Cuttings',
    notes: '',
  });

  const uniqueColors = useMemo(
    () => ['All', ...Array.from(new Set(TEXTILE_MATERIALS.map((m) => m.color)))],
    []
  );
  const uniqueConditions = useMemo(
    () => ['All', ...Array.from(new Set(TEXTILE_MATERIALS.map((m) => m.condition)))],
    []
  );
  const uniqueLocations = useMemo(
    () => ['All', ...Array.from(new Set(TEXTILE_MATERIALS.map((m) => m.location)))],
    []
  );
  const uniqueOffers = useMemo(
    () => ['All', ...Array.from(new Set(TEXTILE_MATERIALS.map((m) => m.priceOfferMethod)))],
    []
  );

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEXTILE_MATERIALS.filter((m) => {
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.fabricType.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q);
      const matchType = selectedType === 'All' || m.fabricType === selectedType;
      const matchColor = selectedColor === 'All' || m.color === selectedColor;
      const matchCond = selectedCondition === 'All' || m.condition === selectedCondition;
      const matchLoc = selectedLocation === 'All' || m.location === selectedLocation;
      const matchWeight = m.estimatedWeightKg >= minWeight;
      const matchOffer = selectedOffer === 'All' || m.priceOfferMethod === selectedOffer;
      return (
        matchQuery &&
        matchType &&
        matchColor &&
        matchCond &&
        matchLoc &&
        matchWeight &&
        matchOffer
      );
    });
  }, [
    searchQuery,
    selectedType,
    selectedColor,
    selectedCondition,
    selectedLocation,
    minWeight,
    selectedOffer,
  ]);

  const handleSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSupplierSubmitted(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Distinct B2B Editorial Header */}
      <section className="bg-[#1A362B] text-[#F7F4EE] py-14 sm:py-20 border-b border-[#12261E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
                B2B Textile Material Exchange
              </span>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-tight">
                Find the Value in Every Fabric.
              </h1>
              <p className="text-base sm:text-lg text-[#F7F4EE]/85 max-w-2xl leading-relaxed">
                &ldquo;Discover textile materials, connect with suppliers, and give unused fabric a new purpose.&rdquo;
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('buyer')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === 'buyer'
                    ? 'bg-[#F7F4EE] text-[#1A362B]'
                    : 'border border-[#F7F4EE]/35 text-[#F7F4EE] hover:bg-[#F7F4EE]/10'
                }`}
              >
                <PackageSearch className="w-4 h-4" />
                <span>Browse Materials</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('supplier')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === 'supplier'
                    ? 'bg-[#F7F4EE] text-[#1A362B]'
                    : 'border border-[#F7F4EE]/35 text-[#F7F4EE] hover:bg-[#F7F4EE]/10'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>List Your Textile</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {activeTab === 'buyer' ? (
          <section className="space-y-8" aria-label="Buyer Section">
            {/* Buyer Filter Panel */}
            <div className="bg-white rounded-2xl border border-[#EAE3D5] p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAE3D5] pb-4">
                <div>
                  <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                    Browse Available Materials
                  </h2>
                  <p className="text-xs text-[#6E5442] mt-1">
                    Kategori &amp; listing di bawah merupakan contoh awal (data demo) yang dapat disesuaikan dengan material aktual yang diterima ReStyle.
                  </p>
                </div>
                <a
                  href={buildWhatsAppInquiryUrl('Material Sourcing B2B')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A362B] border border-[#1A362B] px-4 py-2.5 rounded-full hover:bg-[#1A362B] hover:text-[#F7F4EE] transition-colors self-start"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact Supplier via ReStyle Admin</span>
                </a>
              </div>

              {/* Material Category Pills */}
              <div className="flex flex-wrap gap-2">
                {MATERIAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedType(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                      selectedType === cat
                        ? 'bg-[#1A362B] text-[#F7F4EE]'
                        : 'bg-[#F7F4EE] text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search & Multi-Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="sm:col-span-2 relative">
                  <Search className="w-4 h-4 text-[#1C1E1D]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by material type or keyword..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F4EE]/70 border border-[#EAE3D5] text-xs focus:outline-none focus:border-[#1A362B]"
                  />
                </div>

                <select
                  aria-label="Filter by Color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#F7F4EE]/70 border border-[#EAE3D5] text-xs focus:outline-none focus:border-[#1A362B]"
                >
                  {uniqueColors.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'Semua Warna' : c}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Condition"
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#F7F4EE]/70 border border-[#EAE3D5] text-xs focus:outline-none focus:border-[#1A362B]"
                >
                  {uniqueConditions.map((cond) => (
                    <option key={cond} value={cond}>
                      {cond === 'All' ? 'Semua Kondisi' : cond}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#F7F4EE]/70 border border-[#EAE3D5] text-xs focus:outline-none focus:border-[#1A362B]"
                >
                  {uniqueLocations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === 'All' ? 'Semua Lokasi' : loc}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Price or Offer Method"
                  value={selectedOffer}
                  onChange={(e) => setSelectedOffer(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#F7F4EE]/70 border border-[#EAE3D5] text-xs focus:outline-none focus:border-[#1A362B]"
                >
                  {uniqueOffers.map((off) => (
                    <option key={off} value={off}>
                      {off === 'All' ? 'Metode Penawaran' : off}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#1C1E1D]/75 pt-1">
                <div className="flex items-center gap-3">
                  <Filter className="w-3.5 h-3.5 text-[#6E5442]" />
                  <span>Minimum Estimasi Berat:</span>
                  <select
                    aria-label="Filter by Minimum Quantity"
                    value={minWeight}
                    onChange={(e) => setMinWeight(Number(e.target.value))}
                    className="bg-[#F7F4EE] border border-[#EAE3D5] rounded-lg px-2.5 py-1 text-xs"
                  >
                    <option value={0}>Semua Berat</option>
                    <option value={40}>&ge; 40 kg</option>
                    <option value={60}>&ge; 60 kg</option>
                    <option value={90}>&ge; 90 kg</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedType('All');
                    setSelectedColor('All');
                    setSelectedCondition('All');
                    setSelectedLocation('All');
                    setSelectedOffer('All');
                    setMinWeight(0);
                  }}
                  className="text-xs text-[#6E5442] underline underline-offset-4 hover:text-[#1A362B]"
                >
                  Reset Filter Material
                </button>
              </div>
            </div>

            {/* Listing Grid */}
            {filteredMaterials.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAE3D5] p-12 text-center space-y-3">
                <h3 className="font-editorial text-2xl text-[#1A362B]">
                  Belum ada material contoh yang sesuai filter
                </h3>
                <p className="text-sm text-[#1C1E1D]/70">
                  Anda dapat mereset filter atau menghubungi ReStyle Operational Admin untuk kebutuhan spesifikasi khusus.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMaterials.map((material) => (
                  <MaterialCard key={material.id} material={material} />
                ))}
              </div>
            )}

            {/* Banner switching to Supplier */}
            <div className="bg-[#EAE3D5]/75 border border-[#6E5442]/20 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A362B]">
                  Have Textile Waste? Turn It Into an Opportunity.
                </h3>
                <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
                  Jangan biarkan sisa kain dari proses produksi kehilangan nilainya. Daftarkan material Anda dan biarkan ReStyle membantu menghubungkannya dengan pihak yang membutuhkan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('supplier')}
                className="shrink-0 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                List Your Textile
              </button>
            </div>
          </section>
        ) : (
          /* SUPPLIER SECTION */
          <section className="max-w-4xl mx-auto space-y-8" aria-label="Supplier Section">
            <div className="bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-10 space-y-6">
              <div className="space-y-3 border-b border-[#EAE3D5] pb-6">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
                  Supplier Submission Portal
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1A362B]">
                  Have Textile Waste? Turn It Into an Opportunity.
                </h2>
                <p className="text-sm sm:text-base text-[#1C1E1D]/75 leading-relaxed">
                  Jangan biarkan sisa kain dari proses produksi kehilangan nilainya. Daftarkan material Anda dan biarkan ReStyle membantu menghubungkannya dengan pihak yang membutuhkan.
                </p>
              </div>

              {supplierSubmitted ? (
                <div className="bg-[#F7F4EE] border border-[#7E9484]/50 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                    Informasi Material Diterima (Prototype)
                  </h3>
                  <p className="text-sm sm:text-base text-[#1C1E1D]/85 max-w-xl mx-auto leading-relaxed">
                    &ldquo;Terima kasih! Informasi material Anda telah diterima. Admin operasional ReStyle akan menghubungi Anda untuk proses verifikasi dan tindak lanjut.&rdquo;
                  </p>
                  <p className="text-xs text-[#6E5442]">
                    Catatan: Semua pengajuan melalui tahap verifikasi kondisi, jenis serat, dan volume terlebih dahulu sebelum ditampilkan di marketplace. (Mode prototype frontend).
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSupplierSubmitted(false)}
                      className="px-6 py-3 rounded-full border border-[#1A362B] text-[#1A362B] text-xs font-semibold uppercase tracking-wider"
                    >
                      Daftarkan Material Lain
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('buyer')}
                      className="px-6 py-3 rounded-full bg-[#1A362B] text-[#F7F4EE] text-xs font-semibold uppercase tracking-wider"
                    >
                      Lihat Daftar Marketplace
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSupplierSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Nama Perusahaan atau Pemasok *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Konveksi Karya Mandiri / Studio Jahit"
                        value={supplierForm.companyName}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, companyName: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Nama Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nama lengkap penanggung jawab"
                        value={supplierForm.contactPerson}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, contactPerson: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="08xx-xxxx-xxxx"
                        value={supplierForm.whatsapp}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, whatsapp: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Lokasi Material (Kota / Wilayah) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Surabaya, Sidoarjo, Bandung"
                        value={supplierForm.location}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, location: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Jenis Material *
                      </label>
                      <select
                        value={supplierForm.materialType}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, materialType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      >
                        {MATERIAL_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Perkiraan Jumlah / Berat *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Misal: ± 50 kg atau 4 roll"
                        value={supplierForm.estimatedWeight}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, estimatedWeight: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#1C1E1D]">
                        Kondisi Material *
                      </label>
                      <select
                        value={supplierForm.condition}
                        onChange={(e) =>
                          setSupplierForm({ ...supplierForm, condition: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                      >
                        <option value="Deadstock Roll">Deadstock Roll (Gulungan Utuh/Parsial)</option>
                        <option value="Clean Cuttings">Clean Cuttings (Potongan Meja Bersih)</option>
                        <option value="Sorted Scraps">Sorted Scraps (Perca Terpilah)</option>
                        <option value="Grade A Leftover">Grade A Leftover (Lembaran Sisa)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#1C1E1D]">
                      Foto Material (Opsional untuk simulasi)
                    </label>
                    <label className="flex items-center justify-center gap-3 w-full px-4 py-5 rounded-xl border border-dashed border-[#7E9484] bg-[#F7F4EE]/40 cursor-pointer hover:bg-[#F7F4EE] transition-colors">
                      <Upload className="w-4 h-4 text-[#1A362B]" />
                      <span className="text-xs text-[#1C1E1D]/75">
                        {photoPreviewName
                          ? `File dipilih: ${photoPreviewName}`
                          : 'Pilih foto tumpukan kain / gulungan material'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setPhotoPreviewName(file ? file.name : null);
                        }}
                      />
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#1C1E1D]">
                      Keterangan Tambahan
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tuliskan warna dominan, ukuran potongan rata-rata, atau catatan penyimpanan..."
                      value={supplierForm.notes}
                      onChange={(e) =>
                        setSupplierForm({ ...supplierForm, notes: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6E5442]">
                      Material akan melewati tahap verifikasi awal oleh admin ReStyle sebelum ditayangkan.
                    </p>
                    <button
                      type="submit"
                      className="bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
                    >
                      List Your Textile
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
