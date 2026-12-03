import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import { RESTYLE_CONTACT } from '../config/contact';

export function Footer() {
  return (
    <footer className="bg-[#1A362B] text-[#F7F4EE] border-t border-[#12261E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#F7F4EE]">
                ReStyle
              </h2>
              <p className="text-xs uppercase tracking-[0.2em] text-[#DCE4DE]/80 mt-1">
                Waste into New Value.
              </p>
            </div>
            <p className="text-sm text-[#F7F4EE]/80 leading-relaxed max-w-sm">
              Platform circular fashion dan marketplace tekstil B2B yang menghubungkan pemasok sisa kain, pembeli material, UMKM pengrajin, serta konsumen produk upcycling.
            </p>
            <div className="flex items-start gap-2 text-xs text-[#DCE4DE]/85 pt-1">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#7E9484]" />
              <span>
                {RESTYLE_CONTACT.operationalRegion} —{' '}
                <span className="italic">{RESTYLE_CONTACT.operationalRegionNote}</span>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-sans uppercase tracking-[0.18em] text-[#DCE4DE]/70 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-white transition-colors">
                  Textile Marketplace
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-white transition-colors">
                  Sell Your Textile
                </Link>
              </li>
              <li>
                <Link to="/custom-order" className="hover:text-white transition-colors">
                  Custom Order
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-sans uppercase tracking-[0.18em] text-[#DCE4DE]/70 font-semibold">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/85">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Admin
                </Link>
              </li>
              <li>
                <a
                  href={RESTYLE_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#7E9484]" />
                  <span>Order Assistance (WhatsApp Placeholder)</span>
                </a>
              </li>
              <li>
                <Link to="/pickup" className="hover:text-white transition-colors">
                  Pickup Request
                </Link>
              </li>
              <li>
                <Link to="/how-it-works#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-sans uppercase tracking-[0.18em] text-[#DCE4DE]/70 font-semibold">
              Social Media
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/85">
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#7E9484]" />
                  <span>Instagram</span>
                </Link>
                <p className="text-[11px] text-[#DCE4DE]/60 pl-6">
                  {RESTYLE_CONTACT.instagramHandle}
                </p>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span className="w-4 h-4 inline-flex items-center justify-center text-[11px] font-bold text-[#7E9484] border border-[#7E9484]/50 rounded">
                    T
                  </span>
                  <span>TikTok</span>
                </Link>
                <p className="text-[11px] text-[#DCE4DE]/60 pl-6">
                  {RESTYLE_CONTACT.tiktokHandle}
                </p>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#7E9484]" />
                  <span>Email</span>
                </Link>
                <p className="text-[11px] text-[#DCE4DE]/60 pl-6 break-all">
                  {RESTYLE_CONTACT.emailDisplay}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F7F4EE]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DCE4DE]/70">
          <p>&copy; 2026 ReStyle. All Rights Reserved.</p>
          <p>
            Interactive Prototype — Data katalog, harga, stok, dan metrik bersifat contoh tampilan (demo).
          </p>
        </div>
      </div>
    </footer>
  );
}
