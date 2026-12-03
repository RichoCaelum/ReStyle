import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { MaterialDetailPage } from './pages/MaterialDetailPage';
import { SellTextilePage } from './pages/SellTextilePage';
import { PickupRequestPage } from './pages/PickupRequestPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { CustomOrderPage } from './pages/CustomOrderPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1E1D]">
          <Navbar
            onOpenSearch={() => setSearchOpen(true)}
            onOpenAccount={() => setAccountOpen(true)}
          />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:id" element={<ProductDetailPage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/marketplace/:id" element={<MaterialDetailPage />} />
              <Route path="/sell" element={<SellTextilePage />} />
              <Route path="/pickup" element={<PickupRequestPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/custom-order" element={<CustomOrderPage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />

          <ShoppingBagDrawer />
          <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
          <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
        </div>
      </HashRouter>
    </CartProvider>
  );
}

export default App;
