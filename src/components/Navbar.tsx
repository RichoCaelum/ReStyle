import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Textile Marketplace', to: '/marketplace' },
  { label: 'Sell / Recycle Your Textile', to: '/sell' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenSearch, onOpenAccount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setIsBagOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#EAE3D5] shadow-[0_4px_24px_rgba(26,54,43,0.04)]'
          : 'bg-[#F7F4EE]/90 backdrop-blur-sm border-b border-[#EAE3D5]/70'
      }`}
    >
      {/* Top editorial announcement strip */}
      <div className="bg-[#1A362B] text-[#F7F4EE] text-[11px] tracking-[0.14em] uppercase py-2 px-4 text-center">
        <span>Circular Fashion &amp; B2B Textile Exchange • Prototype Showcase (Surabaya Operational Plan)</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-4">
          {/* Mobile menu toggle + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 -ml-2 text-[#1C1E1D] hover:text-[#1A362B] transition-colors"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              className="group flex flex-col leading-none focus:outline-none"
              aria-label="ReStyle Home"
            >
              <span className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[#1A362B]">
                ReStyle
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#6E5442] mt-0.5">
                Waste into New Value
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] tracking-[0.02em] transition-colors whitespace-nowrap py-1 border-b ${
                    isActive
                      ? 'text-[#1A362B] font-semibold border-[#1A362B]'
                      : 'text-[#1C1E1D]/80 hover:text-[#1A362B] border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility Icons & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2 text-[#1C1E1D] hover:text-[#1A362B] hover:bg-[#EAE3D5]/60 rounded-full transition-colors"
              aria-label="Cari produk atau material"
              title="Search Products & Materials"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              className="p-2 text-[#1C1E1D] hover:text-[#1A362B] hover:bg-[#EAE3D5]/60 rounded-full transition-colors"
              aria-label="Akun & Riwayat Demo"
              title="Account (Prototype)"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="relative p-2 text-[#1C1E1D] hover:text-[#1A362B] hover:bg-[#EAE3D5]/60 rounded-full transition-colors"
              aria-label="Buka Shopping Bag"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1A362B] text-[#F7F4EE] text-[10px] font-semibold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] text-xs font-medium tracking-[0.06em] uppercase px-4 py-2.5 rounded-full transition-all"
            >
              <span>Shop Collection</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F4EE] border-t border-[#EAE3D5] px-5 py-6 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block py-3 px-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[#1A362B] text-[#F7F4EE] font-medium'
                    : 'text-[#1C1E1D] hover:bg-[#EAE3D5]/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-4 mt-3 border-t border-[#EAE3D5] grid grid-cols-2 gap-2.5">
            <Link
              to="/custom-order"
              className="text-center py-2.5 px-3 border border-[#1A362B] text-[#1A362B] rounded-full text-xs font-medium uppercase tracking-wider"
            >
              Custom Order
            </Link>
            <Link
              to="/pickup"
              className="text-center py-2.5 px-3 bg-[#1A362B] text-[#F7F4EE] rounded-full text-xs font-medium uppercase tracking-wider"
            >
              Pickup Request
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
