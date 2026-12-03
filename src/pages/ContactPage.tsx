import { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Instagram,
  MapPin,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { RESTYLE_CONTACT, buildWhatsAppInquiryUrl } from '../config/contact';

const INQUIRY_TOPICS = [
  'Sell Textile',
  'Request Pickup',
  'Buy Textile Materials',
  'Shop Products',
  'Custom Order',
  'Partnership Inquiry',
  'General Questions',
] as const;

export function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>('Sell Textile');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    whatsappOrEmail: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F4EE] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-[#EAE3D5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9484] font-semibold">
            Contact &amp; Operational Admin
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A362B]">
            Let&apos;s Connect with ReStyle.
          </h1>
          <p className="text-base sm:text-lg text-[#1C1E1D]/80 max-w-2xl leading-relaxed">
            &ldquo;Have textile materials to offer, looking for materials, or interested in our upcycled collection? Our operational team is ready to assist you.&rdquo;
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: ReStyle Operational Admin & Placeholders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#1A362B] text-[#F7F4EE] rounded-3xl p-7 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#7E9484] font-semibold">
                Primary Contact Person
              </span>
              <h2 className="font-editorial text-3xl font-semibold">
                {RESTYLE_CONTACT.adminName}
              </h2>
            </div>

            <p className="text-sm text-[#F7F4EE]/85 leading-relaxed">
              &ldquo;Contact our operational admin for material verification, supplier registration, pickup requests, marketplace transactions, order assistance, and general inquiries.&rdquo;
            </p>

            <a
              href={buildWhatsAppInquiryUrl(selectedTopic)}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#F7F4EE] hover:bg-[#EAE3D5] text-[#1A362B] py-4 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with ReStyle Admin</span>
            </a>

            <p className="text-[11px] text-[#DCE4DE]/75 text-center">
              {RESTYLE_CONTACT.whatsappDisplay}
            </p>
          </div>

          {/* Official Channel Placeholders */}
          <div className="bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-7 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1A362B]">
              Saluran Komunikasi &amp; Lokasi
            </h3>
            <p className="text-xs text-[#6E5442]">
              Kanal berikut masih menggunakan placeholder resmi hingga akun &amp; nomor operasional dipublikasikan.
            </p>

            <div className="space-y-3.5 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1A362B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1E1D]">
                    {RESTYLE_CONTACT.operationalRegion}
                  </p>
                  <p className="text-xs text-[#1C1E1D]/65">
                    {RESTYLE_CONTACT.operationalRegionNote} (Alamat fisik belum dipublikasikan)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#1A362B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1E1D]">Email</p>
                  <p className="text-xs text-[#1C1E1D]/70">{RESTYLE_CONTACT.emailDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#1A362B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1E1D]">Instagram</p>
                  <p className="text-xs text-[#1C1E1D]/70">
                    {RESTYLE_CONTACT.instagramHandle} (Placeholder)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-4 h-4 inline-flex items-center justify-center text-[10px] font-bold text-[#1A362B] border border-[#1A362B]/40 rounded mt-1">
                  T
                </span>
                <div>
                  <p className="font-semibold text-[#1C1E1D]">TikTok</p>
                  <p className="text-xs text-[#1C1E1D]/70">
                    {RESTYLE_CONTACT.tiktokHandle} (Placeholder)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE3D5] p-6 sm:p-10 space-y-6">
          <div className="space-y-2">
            <h2 className="font-editorial text-3xl font-semibold text-[#1A362B]">
              Pilih Kebutuhan &amp; Kirim Pesan
            </h2>
            <p className="text-sm text-[#1C1E1D]/75">
              Pilih topik yang paling sesuai agar admin operasional ReStyle dapat menindaklanjuti lebih cepat.
            </p>
          </div>

          {/* Topic Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {INQUIRY_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? 'bg-[#1A362B] text-[#F7F4EE]'
                    : 'bg-[#F7F4EE] text-[#1C1E1D] border border-[#EAE3D5] hover:border-[#1A362B]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="bg-[#F7F4EE] border border-[#7E9484]/50 rounded-2xl p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#DCE4DE] text-[#1A362B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-3xl font-semibold text-[#1A362B]">
                Pesan Terkirim (Simulasi Prototype)
              </h3>
              <p className="text-sm text-[#1C1E1D]/80 max-w-md mx-auto leading-relaxed">
                Terima kasih, <strong>{form.name}</strong>. Pesan Anda terkait topik{' '}
                <strong>{selectedTopic}</strong> telah dicatat. Untuk respon langsung saat live nanti, tombol WhatsApp dapat dihubungkan ke nomor admin resmi.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#1A362B] text-[#F7F4EE] text-xs font-semibold uppercase tracking-wider"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1C1E1D]">Topik Terpilih</label>
                <input
                  type="text"
                  readOnly
                  value={selectedTopic}
                  className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#EAE3D5]/40 text-sm font-medium text-[#1A362B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nama Anda atau Organisasi"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1C1E1D]">
                    WhatsApp atau Email *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nomor WA / alamat email aktif"
                    value={form.whatsappOrEmail}
                    onChange={(e) => setForm({ ...form, whatsappOrEmail: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1C1E1D]">Pesan Anda *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Ceritakan kebutuhan Anda (jenis kain, perkiraan berat, pertanyaan produk, atau peluang kolaborasi)..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#EAE3D5] bg-[#F7F4EE]/50 text-sm focus:outline-none focus:border-[#1A362B]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] py-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan ke ReStyle Admin</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
