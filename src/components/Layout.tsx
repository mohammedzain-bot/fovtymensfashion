import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Shirt, Heart, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  const isCheckout = location.pathname === '/checkout';

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0F2942] pr-6 sm:pr-7.5">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-6 sm:right-7.5 h-[2px] z-[99999] bg-[#E2E8F0]">
        <div
          className="h-full bg-[#0F2942] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Fixed Right Vertical Marquee Strip */}
      <aside
        aria-label="Editorial Brand Stream"
        className="fixed right-0 top-0 bottom-0 w-6 sm:w-7.5 bg-[#0A192F] text-white border-l border-[#1E3A5F] z-[60] overflow-hidden flex items-center justify-center"
      >
        <div className="h-[200%] flex flex-col items-center justify-around animate-marquee-vertical">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="text-[9px] sm:text-[10px] font-serif tracking-[0.3em] whitespace-nowrap uppercase text-white/90"
              style={{ writingMode: 'vertical-rl' }}
            >
              {BRAND.marqueeText}
            </span>
          ))}
        </div>
      </aside>

      <CartDrawer />

      {!isCheckout && <Header />}

      <main className="flex-1">{children}</main>

      {!isCheckout && <Footer />}

      {/* Mobile Bottom Navigation */}
      {!isCheckout && (
        <nav className="sm:hidden fixed bottom-0 left-0 right-6 bg-white/95 backdrop-blur-md border-t border-[#DCE5F0] h-14 grid grid-cols-4 z-40">
          <Link
            to="/"
            className={`flex flex-col items-center justify-center text-[10px] font-semibold ${
              location.pathname === '/' ? 'text-[#0F2942]' : 'text-[#64748B]'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span>Home</span>
          </Link>
          <Link
            to="/shop"
            className={`flex flex-col items-center justify-center text-[10px] font-semibold ${
              location.pathname === '/shop' ? 'text-[#0F2942]' : 'text-[#64748B]'
            }`}
          >
            <Shirt className="w-4 h-4 mb-0.5" />
            <span>Shop</span>
          </Link>
          <Link
            to="/shop"
            className="relative flex flex-col items-center justify-center text-[10px] font-semibold text-[#64748B]"
          >
            <Heart className="w-4 h-4 mb-0.5" />
            <span>Wishlist</span>
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-4 w-3.5 h-3.5 rounded-full bg-[#0F2942] text-white text-[8px] font-mono flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center justify-center text-[10px] font-semibold text-[#64748B] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 mb-0.5" />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-4 w-3.5 h-3.5 rounded-full bg-[#0F2942] text-white text-[8px] font-mono flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      )}
    </div>
  );
};
