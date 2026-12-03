import { useState } from 'react';
import { Upload, CheckCircle2, Calendar, AlertCircle } from 'lucide-react';

export function PickupRequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    whatsapp: '',
    pickupAddress: '',
    textileType: 'Sisa Kain Produksi / Konveksi',
    estimatedWeight: '',
    preferredDate: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3 text-center">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
            Textile Collection Service
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A362B]">
            Pickup Request Form
          </h1>
          <p className="text-sm sm:text-base text-[#1C1E1D]/75 max-w-xl mx-auto leading-relaxed">
            Ajukan permohonan penjemputan material tekstil atau pakaian tidak terpakai yang bersih dan kering untuk ditinjau kelayakannya oleh tim ReStyle.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-10 shadow-xs">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Permintaan Penjemputan Terkirim (Prototype)
              </h2>
              <p className="text-sm sm:text-base text-[#1C1E1D]/85 max-w-lg mx-auto leading-relaxed">
                &ldquo;Permintaan Anda berhasil dikirim. Admin operasional ReStyle akan menghubungi Anda untuk mengonfirmasi lokasi, jenis material, dan jadwal penjemputan.&rdquo;
              </p>
              <div className="bg-[#F7F4EE] border border-[#EAE3D5] rounded-xl p-4 text-xs text-[#6E5442] max-w-md mx-auto">
                Pickup availability depends on location, material condition, and operational capacity.
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#1A362B] text-[#F7F4EE] text-xs font-semibold uppercase tracking-wider"
              >
                Buat Permintaan Baru
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nama lengkap Anda"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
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

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1C1E1D]">
                  Alamat atau Lokasi Penjemputan *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Tuliskan kecamatan, kota (misal: Surabaya Timur / Gubeng), serta patokan lokasi..."
                  value={form.pickupAddress}
                  onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Jenis Tekstil *</label>
                  <select
                    value={form.textileType}
                    onChange={(e) => setForm({ ...form, textileType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  >
                    <option>Sisa Kain Produksi / Konveksi</option>
                    <option>Deadstock Kain Gulungan</option>
                    <option>Pakaian Tidak Terpakai (Bersih &amp; Layak Sortir)</option>
                    <option>Kain Denim / Kanvas / Linen</option>
                    <option>Campuran Material Tekstil Lainnya</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">
                    Perkiraan Berat atau Jumlah *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: ± 15 kg atau 2 karung sedang"
                    value={form.estimatedWeight}
                    onChange={(e) => setForm({ ...form, estimatedWeight: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D] inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#6E5442]" />
                    <span>Pilihan Tanggal yang Diinginkan *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">
                    Foto Material
                  </label>
                  <label className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-dashed border-[#7E9484] bg-[#F7F4EE]/40 cursor-pointer hover:bg-[#F7F4EE] text-xs text-[#1C1E1D]/75">
                    <Upload className="w-4 h-4 text-[#1A362B] shrink-0" />
                    <span className="truncate">
                      {photoName ? photoName : 'Unggah foto kondisi material'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        setPhotoName(f ? f.name : null);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1C1E1D]">Catatan Tambahan</label>
                <textarea
                  rows={3}
                  placeholder="Informasikan apakah material sudah dipilah, bebas noda basah/oli, atau jam operasional penjemputan..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                />
              </div>

              <div className="bg-[#EAE3D5]/60 rounded-xl p-4 flex items-start gap-3 text-xs text-[#6E5442]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#1A362B]" />
                <p>
                  <strong>Catatan Ketersediaan:</strong> Pickup availability depends on location, material condition, and operational capacity.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Submit Pickup Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
