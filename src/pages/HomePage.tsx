import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Scissors,
  Sparkles,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { BRAND, CURATED_CATEGORIES, HERO_SLIDES } from '../data/brand';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

const VALUE_PROPS = [
  {
    icon: Scissors,
    title: '14OZ JAPANESE SELVEDGE',
    subtitle: 'Shuttle-loom woven & chain-stitched',
  },
  {
    icon: Sparkles,
    title: 'NATURAL FIBRES',
    subtitle: 'Belgian flax, Giza cotton & wool',
  },
  {
    icon: ShieldCheck,
    title: 'ATELIER CERTIFIED',
    subtitle: 'Numbered batch & custom hemming',
  },
  {
    icon: Truck,
    title: 'PAN-INDIA CARGO',
    subtitle: 'Direct insured delivery across India',
  },
];

const TESTIMONIALS = [
  {
    name: 'Arjun Menon',
    location: 'Panampilly Nagar, Kochi',
    quote:
      'The 14oz raw selvedge jeans have an unmatched taper and weight. The chain-stitched hem and oxidized copper rivets feel genuinely bespoke.',
  },
  {
    name: 'Rohan Nair',
    location: 'Indiranagar, Bengaluru',
    quote:
      'Ordered the Egyptian Poplin Shirt and Navy Pleated Chinos. Delivered within 48 hours with crisp tailoring and zero alterations needed.',
  },
  {
    name: 'Vikramaditya S.',
    location: 'Bandra West, Mumbai',
    quote:
      'Seamless WhatsApp Concierge sizing advice. The Supima boxy t-shirt and Type-III denim jacket have become staples in my weekly rotation.',
  },
];

export const HomePage: React.FC = () => {
  const { formatPrice } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  const scrollCategories = (dir: 'left' | 'right') => {
    if (!categoryScrollRef.current) return;
    categoryScrollRef.current.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* SECTION 1: Full-Bleed Hero Showcase Carousel */}
      <section className="relative h-[78vh] sm:h-[85vh] lg:h-[88vh] bg-white border-b border-[#DCE5F0] overflow-hidden">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-10">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 z-10 space-y-4 sm:space-y-5">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold text-[#0F2942]">
                {String(activeSlide + 1).padStart(2, '0')} /{' '}
                {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <span className="h-[1px] w-8 bg-neutral-300" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#71717A] font-semibold">
                {currentSlide.eyebrow}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#71717A] font-medium">
              {currentSlide.subtitle}
            </p>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#0F2942] tracking-tight leading-[1.08]">
              {currentSlide.title}
            </h1>

            <div className="flex items-center space-x-5 pt-2">
              <span className="font-mono text-lg sm:text-xl font-bold text-[#0F2942]">
                {formatPrice(currentSlide.priceInr)}
              </span>
              <Link
                to={`/products/${currentSlide.productId}`}
                className="bg-[#0F2942] hover:bg-[#1E3A8A] text-white px-6 py-3.5 font-serif text-xs font-bold uppercase tracking-widest inline-flex items-center space-x-2 transition-colors"
              >
                <span>VIEW PIECE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Hero Photo Slot */}
          <div className="lg:col-span-6 h-[38vh] sm:h-[50vh] lg:h-[68vh] relative">
            <ImagePlaceholder
              alt={currentSlide.title}
              label={currentSlide.slotLabel}
            />
          </div>
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 border border-[#DCE5F0] hover:border-[#0F2942] text-[#0F2942] transition-colors cursor-pointer z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 border border-[#DCE5F0] hover:border-[#0F2942] text-[#0F2942] transition-colors cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* 7 Bar Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-20">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-[3px] transition-all cursor-pointer ${
                idx === activeSlide
                  ? 'w-10 bg-[#0F2942]'
                  : 'w-5 bg-neutral-300 hover:bg-neutral-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 2: 4-Column Value Proposition Strip */}
      <section className="bg-[#F4F7FB] py-6 border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PROPS.map((prop) => {
            const Icon = prop.icon;
            return (
              <div key={prop.title} className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[#DCE5F0] flex items-center justify-center shrink-0 text-[#0F2942]">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2942]">
                    {prop.title}
                  </p>
                  <p className="text-[11px] text-[#71717A] mt-0.5">{prop.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Curated Clothing Categories Carousel */}
      <section className="py-12 sm:py-24 bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
                THE 2026 REPERTOIRE
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1.5">
                Men&apos;s Essentials
              </h2>
              <p className="text-xs sm:text-sm text-[#71717A] mt-2 max-w-xl">
                Four focused men&apos;s collections: Shirt, Pants, T-Shirt, and Jacket—tailored in Japanese selvedge, Giza cotton, and Belgian linen.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={() => scrollCategories('left')}
                  aria-label="Scroll categories left"
                  className="p-2 border border-[#DCE5F0] hover:border-[#0F2942] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCategories('right')}
                  aria-label="Scroll categories right"
                  className="p-2 border border-[#DCE5F0] hover:border-[#0F2942] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <Link
                to="/shop"
                className="text-xs font-bold uppercase tracking-widest text-[#0F2942] hover:underline whitespace-nowrap"
              >
                EXPLORE ALL CLOTHING &gt;
              </Link>
            </div>
          </div>

          <div
            ref={categoryScrollRef}
            className="flex space-x-5 overflow-x-auto no-scrollbar pb-2"
          >
            {CURATED_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${encodeURIComponent(cat.filterCategory)}`}
                className="w-72 sm:w-80 shrink-0 border border-[#DCE5F0] bg-white group hover:border-[#0F2942] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F7FAFC]">
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                    <ImagePlaceholder alt={cat.title} label={cat.slotLabel} />
                  </div>
                </div>
                <div className="p-5 border-t border-[#E8EEF6] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#71717A] font-semibold">
                      {cat.eyebrow}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#0F2942] mt-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#71717A] mt-0.5 line-clamp-1">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-[#DCE5F0] group-hover:bg-[#0F2942] group-hover:text-white group-hover:border-[#0F2942] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Featured Pieces (4-Col Grid) */}
      <section className="py-16 sm:py-20 bg-[#F4F7FB] border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
                CURATED SELECTION
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1.5">
                Featured Garments
              </h2>
              <p className="text-xs sm:text-sm text-[#71717A] mt-2 max-w-xl">
                Hand-selected pieces showcasing extraordinary fabric weight, rope-dyed indigo depth, and architectural tailoring.
              </p>
            </div>
            <Link
              to="/shop"
              className="text-xs font-bold uppercase tracking-widest text-[#0F2942] hover:underline whitespace-nowrap"
            >
              EXPLORE COLLECTION &gt;
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: New Arrivals (4-Col Grid) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
                LATEST RELEASES
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1.5">
                New Arrivals
              </h2>
              <p className="text-xs sm:text-sm text-[#71717A] mt-2 max-w-xl">
                Recently tailored pieces featuring our newest Japanese selvedge weaves, Belgian flax linens, and heavyweight cottons.
              </p>
            </div>
            <Link
              to="/shop?category=New%20Arrivals"
              className="text-xs font-bold uppercase tracking-widest text-[#0F2942] hover:underline whitespace-nowrap"
            >
              VIEW ALL RELEASES &gt;
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Atelier Craftsmanship Editorial Split Banner */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden shadow-md">
              <ImagePlaceholder
                alt="FOVTY Workshop"
                label="Editorial Banner — Denim & Tailoring Atelier"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 bg-white/95 backdrop-blur-md border border-[#DCE5F0] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#71717A] font-semibold">
                ATELIER WORKSHOP • KOCHI
              </p>
              <p className="font-serif text-sm font-bold text-[#0F2942] mt-0.5">
                Union Special Chain-Stitching &amp; Custom Bespoke Tailoring
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
              MANUFACTURE DISCIPLINE
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] leading-tight">
              Engineering Drape &amp; Indigo Depth at 14 Ounces.
            </h2>
            <p className="text-xs sm:text-sm text-[#71717A] leading-relaxed">
              Every garment in the {BRAND.name} vault is cut in small numbered runs from shuttle-loom Japanese selvedge denim, 2-ply Giza Egyptian cotton, and breathable Belgian linen—tailored for men across India.
            </p>

            <div className="grid grid-cols-2 gap-6 py-4 border-y border-[#DCE5F0]">
              <div>
                <p className="font-mono text-2xl font-bold text-[#0F2942]">14 OZ</p>
                <p className="text-xs text-[#71717A] mt-1">
                  Rope-Dyed Shuttle-Loom Selvedge
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#0F2942]">480 GSM</p>
                <p className="text-xs text-[#71717A] mt-1">
                  Combed Loopback French Terry
                </p>
              </div>
            </div>

            <Link
              to="/shop?category=Jacket"
              className="inline-flex items-center space-x-2.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white px-7 py-4 font-serif text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <span>EXPLORE JACKETS &amp; DENIM</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: Best Sellers (4-Col Grid) */}
      <section className="py-16 sm:py-20 bg-[#F4F7FB] border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
                PATRON FAVORITES
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1.5">
                Best Sellers
              </h2>
              <p className="text-xs sm:text-sm text-[#71717A] mt-2 max-w-xl">
                Our most sought-after men&apos;s shirts, pants, t-shirts, and jackets loved across India.
              </p>
            </div>
            <Link
              to="/shop"
              className="text-xs font-bold uppercase tracking-widest text-[#0F2942] hover:underline whitespace-nowrap"
            >
              SHOP ALL BEST SELLERS &gt;
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Patron Verifications / Testimonials */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
              PATRON VERIFICATIONS
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942] mt-1.5">
              Customer Experiences Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-6 bg-[#F4F7FB] border border-[#DCE5F0] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-1 text-amber-500 mb-4">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm italic text-[#0F2942] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE5F0] flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xs font-bold text-[#0F2942]">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-[#71717A]">{t.location}</p>
                  </div>
                  <span className="inline-flex items-center space-x-1 text-[10px] font-semibold text-emerald-600">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Private Concierge CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
            {BRAND.name} CONCIERGE
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942]">
            Private Styling &amp; Custom Hemming
          </h2>
          <div className="w-12 h-[2px] bg-[#0F2942] mx-auto" />
          <p className="text-xs sm:text-sm text-[#71717A] max-w-xl mx-auto leading-relaxed">
            Require bespoke sizing guidance, Union Special chain-stitch hemming, or wardrobe advice? Connect directly with our Kochi atelier stylists.
          </p>
          <div className="pt-2">
            <a
              href={`https://wa.me/${BRAND.conciergeWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white px-8 py-4 font-serif text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WHATSAPP CONCIERGE ({BRAND.conciergePhone})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
