import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Shield,
  MessageCircle,
  Sparkles,
  Shirt,
  Layers,
  Scissors,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ImagePlaceholder } from './ImagePlaceholder';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'ALL', to: '/shop' },
  { label: 'SHIRT', to: '/shop?category=Shirt' },
  { label: 'PANTS', to: '/shop?category=Pants' },
  { label: 'T-SHIRT', to: '/shop?category=T-Shirt' },
  { label: 'JACKET', to: '/shop?category=Jacket' },
];

const CATEGORY_PILLS = [
  { label: 'ALL', category: 'All', icon: Sparkles },
  { label: 'SHIRT', category: 'Shirt', icon: Shirt },
  { label: 'PANTS', category: 'Pants', icon: Scissors },
  { label: 'T-SHIRT', category: 'T-Shirt', icon: Layers },
  { label: 'JACKET', category: 'Jacket', icon: Shield },
];

const QUICK_SEARCH_TAGS = [
  'Shirt',
  'Pants',
  'T-Shirt',
  'Jacket',
  'Selvedge',
  'Linen',
  'Poplin',
];

export const Header: React.FC = () => {
  const {
    cartCount,
    setIsCartOpen,
    wishlist,
    isSearchOpen,
    setIsSearchOpen,
    formatPrice,
  } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentSearchParams = new URLSearchParams(location.search);
  const activeCategory = currentSearchParams.get('category') || 'All';

  const matchingProducts = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.craftLine.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleCategoryClick = (category: string) => {
    if (category === 'All') {
      navigate('/shop');
    } else {
      navigate(`/shop?category=${encodeURIComponent(category)}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE5F0]">
        {/* Top Utility Bar */}
        <div className="bg-[#F4F7FB] border-b border-[#DCE5F0] text-[11px] text-[#64748B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-2">
            <div className="flex items-center space-x-2 truncate">
              <span className="truncate font-medium">{BRAND.utilityTagline}</span>
              <span className="hidden md:inline text-neutral-300">•</span>
              <a
                href={`https://wa.me/${BRAND.conciergeWhatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="hidden md:inline-flex items-center space-x-1 text-[#0F2942] hover:underline font-medium"
              >
                <MessageCircle className="w-3 h-3 text-emerald-600" />
                <span>Concierge: {BRAND.conciergePhone}</span>
              </a>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <span className="text-[10px] font-mono font-semibold text-[#0F2942]">
                🇮🇳 INDIA (INR ₹)
              </span>

              <Link
                to="/admin"
                className="inline-flex items-center space-x-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] hover:text-[#0F2942] transition-colors"
              >
                <Shield className="w-3 h-3" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3.5 sm:py-4 flex items-center justify-between gap-4">
            {/* Left: Hamburger + Brand */}
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-1.5 text-[#0F2942] hover:bg-neutral-100"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link to="/" className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-[0.2em] text-[#0F2942] leading-none">
                  {BRAND.name}
                </span>
                <span className="text-[8px] tracking-[0.3em] uppercase text-[#777777] mt-1 font-semibold">
                  {BRAND.subtitle}
                </span>
              </Link>
            </div>

            {/* Center: Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-7">
              {NAV_LINKS.map((link) => {
                const isHome = link.to === '/' && location.pathname === '/';
                const isShopMatch =
                  link.to !== '/' &&
                  location.pathname === '/shop' &&
                  (link.to === '/shop'
                    ? activeCategory === 'All' && link.label === 'ALL'
                    : link.to === `/shop?category=${activeCategory}`);
                const active = isHome || isShopMatch;

                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`relative py-1 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                      active ? 'text-[#0F2942]' : 'text-[#64748B] hover:text-[#0F2942]'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0F2942]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search, Wishlist, Bag */}
            <div className="flex items-center space-x-2.5 sm:space-x-3.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search men's clothing"
                className="p-2 text-[#0F2942] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              >
                {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              <Link
                to="/shop"
                aria-label="Wishlist"
                className="relative p-2 text-[#0F2942] hover:bg-neutral-100 rounded-full transition-colors"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#0F2942] text-white text-[9px] font-mono font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center space-x-2 bg-[#0F2942] hover:bg-[#1E3A8A] text-white px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                aria-label="Open shopping bag"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="font-mono text-xs font-bold">{cartCount}</span>
              </button>
            </div>
          </div>

          {/* Inline Search Dropdown */}
          {isSearchOpen && (
            <div className="pb-4 pt-2 border-t border-[#E8EEF6]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search men's shirts, pants, t-shirts, jackets..."
                  className="w-full bg-[#F4F7FB] border border-[#C5D3E3] pl-10 pr-4 py-2.5 text-xs text-[#0F2942] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#0F2942]"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717A]">
                  Popular:
                </span>
                {QUICK_SEARCH_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider border border-[#DCE5F0] bg-white hover:border-[#0F2942] text-[#0F2942] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {searchQuery.trim() && (
                <div className="mt-4 border-t border-[#E8EEF6] pt-3">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#71717A] mb-2.5">
                    Matching Pieces ({matchingProducts.length})
                  </p>
                  {matchingProducts.length === 0 ? (
                    <p className="text-xs text-[#71717A] py-2">
                      No garments found matching &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto">
                      {matchingProducts.map((item) => (
                        <Link
                          key={item.id}
                          to={`/products/${item.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center space-x-3 p-2 border border-[#DCE5F0] hover:border-[#0F2942] bg-white transition-colors"
                        >
                          <div className="w-12 h-14 shrink-0 overflow-hidden">
                            <ImagePlaceholder
                              src={item.images[0]}
                              alt={item.name}
                              compact
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-xs font-bold text-[#0F2942] truncate">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-[#71717A] uppercase tracking-wider">
                              {item.category}
                            </p>
                            <p className="font-mono text-xs font-bold text-[#0F2942] mt-0.5">
                              {formatPrice(item.priceInr)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#DCE5F0] bg-white px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0F2942] border-b border-[#E8EEF6]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Sticky Category Pill Bar */}
      <div className="sticky top-[93px] sm:top-[101px] z-30 bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-2 min-w-max">
            {CATEGORY_PILLS.map((pill) => {
              const Icon = pill.icon;
              const isSelected =
                location.pathname === '/shop'
                  ? activeCategory === pill.category
                  : pill.category === 'All' && location.pathname === '/';

              return (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => handleCategoryClick(pill.category)}
                  className={`inline-flex items-center space-x-1.5 py-1.5 px-3.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F2942] text-white'
                      : 'bg-[#F4F7FB] text-[#0F2942] border border-[#DCE5F0] hover:border-[#0F2942]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
