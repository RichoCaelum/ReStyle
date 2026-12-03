import { Link } from 'react-router-dom';
import { X, User, Package, Recycle, MessageCircle } from 'lucide-react';
import { RESTYLE_CONTACT } from '../config/contact';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AccountModal({ isOpen, onClose }: AccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#1C1E1D]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md bg-[#F7F4EE] rounded-2xl border border-[#EAE3D5] shadow-2xl p-6 space-y-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#1A362B] text-[#F7F4EE] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#1C1E1D]">
                ReStyle Account Preview
              </h2>
              <p className="text-xs text-[#6E5442]">Mode Tamu • Prototype Frontend</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EAE3D5]"
            aria-label="Tutup modal akun"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#1C1E1D]/80 leading-relaxed">
          Sistem akun terpadu untuk pembeli produk, pembeli material B2B, dan pemasok tekstil saat ini ditampilkan sebagai{' '}
          <strong className="font-semibold">prototype interaktif</strong>. Anda dapat langsung menjelajah atau mengajukan permintaan melalui jalur di bawah ini:
        </p>

        <div className="space-y-2.5">
          <Link
            to="/sell"
            onClick={onClose}
            className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#EAE3D5] hover:border-[#1A362B] transition-colors"
          >
            <Recycle className="w-5 h-5 text-[#1A362B]" />
            <div>
              <p className="text-sm font-semibold text-[#1C1E1D]">Daftarkan Material / Pickup</p>
              <p className="text-xs text-[#1C1E1D]/65">Untuk pabrik, konveksi, dan individu</p>
            </div>
          </Link>

          <Link
            to="/marketplace"
            onClick={onClose}
            className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#EAE3D5] hover:border-[#1A362B] transition-colors"
          >
            <Package className="w-5 h-5 text-[#1A362B]" />
            <div>
              <p className="text-sm font-semibold text-[#1C1E1D]">Jelajahi Material B2B</p>
              <p className="text-xs text-[#1C1E1D]/65">Temukan batch kain sisa terverifikasi awal</p>
            </div>
          </Link>

          <a
            href={RESTYLE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3.5 bg-[#1A362B] text-[#F7F4EE] rounded-xl hover:bg-[#12261E] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <div>
              <p className="text-sm font-semibold">Hubungi ReStyle Operational Admin</p>
              <p className="text-xs text-[#DCE4DE]/80">WhatsApp Placeholder — Respon &amp; verifikasi manual</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
