import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Star,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  RefreshCw,
  Truck,
  Ruler,
  X,
  Plus,
  Minus,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const { formatPrice, addToCart, wishlist, toggleWishlist, reviewsByProduct, addReview } =
    useStore();

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Default');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeTab, setActiveTab] = useState<'craft' | 'specs' | 'reviews'>('craft');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Delivery availability checker
  const [pinInput, setPinInput] = useState('');
  const [pinStatus, setPinStatus] = useState<string | null>(null);

  // Review form
  const [revRating, setRevRating] = useState(5);
  const [revName, setRevName] = useState('');
  const [revHeadline, setRevHeadline] = useState('');
  const [revComment, setRevComment] = useState('');

  const isWishlisted = wishlist.includes(product.id);
  const discountPct = Math.round(
    ((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100
  );
  const reviews = reviewsByProduct[product.id] || [];
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!cleaned) return;
    if (cleaned.startsWith('682')) {
      setPinStatus(
        'Same-Day Atelier Handover in Kochi, Kerala • Cash on Delivery & Free Hemming Available'
      );
    } else if (/^\d{6}$/.test(cleaned)) {
      setPinStatus(
        `Express Pan-India Cargo to PIN ${cleaned} • Timeline: 2–4 Business Days • COD Available`
      );
    } else {
      setPinStatus('Please enter a valid 6-digit Indian PIN code (e.g. 682001).');
    }
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, qty);
    navigate('/checkout');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview(product.id, {
      author: revName.trim(),
      location: 'Verified Patron',
      rating: revRating,
      headline: revHeadline.trim() || 'Atelier Garment Review',
      comment: revComment.trim(),
    });
    setRevName('');
    setRevHeadline('');
    setRevComment('');
  };

  const whatsappUrl = `https://wa.me/${BRAND.conciergeWhatsapp}?text=${encodeURIComponent(
    `Hello ${BRAND.name}, I would like to enquire about ${product.name} (Size: ${selectedSize}, Color: ${selectedColor}, Qty: ${qty}).`
  )}`;

  const thumbSlots = [
    `${product.slotLabel} (Front)`,
    `${product.slotLabel} (Detail)`,
    `${product.slotLabel} (Back)`,
    `${product.slotLabel} (Texture)`,
  ];

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#F4F7FB] border-b border-[#DCE5F0] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2 text-[11px] text-[#71717A]">
          <Link to="/" className="hover:text-[#0F2942]">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#0F2942]"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#0F2942] font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="p-5 sm:p-8 border border-[#DCE5F0] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Thumbnails + Main Image Placeholder */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:w-20 shrink-0">
              {thumbSlots.map((slot, idx) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setActiveThumb(idx)}
                  className={`w-16 sm:w-20 aspect-[3/4] shrink-0 border transition-colors cursor-pointer overflow-hidden ${
                    activeThumb === idx ? 'border-[#0F2942]' : 'border-[#DCE5F0]'
                  }`}
                >
                  <ImagePlaceholder
                    src={product.images[idx]}
                    alt={slot}
                    compact
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 aspect-[3/4] relative overflow-hidden bg-[#F7FAFC]">
              <ImagePlaceholder
                src={product.images[activeThumb]}
                alt={product.name}
                label={thumbSlots[activeThumb]}
              />

              <div className="absolute top-3 left-3 flex items-center space-x-2">
                {product.badge && (
                  <span className="px-2.5 py-1 bg-[#0F2942] text-white font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
                    {product.badge}
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="px-2.5 py-1 bg-white border border-[#DCE5F0] text-[#0F2942] font-mono text-[9px] font-bold uppercase">
                    {discountPct}% OFF
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 border border-[#DCE5F0] hover:border-[#0F2942] cursor-pointer"
                aria-label="Toggle wishlist"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#0F2942] text-[#0F2942]' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#71717A] font-semibold">
                {product.brandLine} • {product.craftLine}
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1.5">
                {product.name}
              </h1>
              <div className="flex items-center space-x-2 mt-2 text-xs">
                <div className="flex items-center space-x-0.5 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span className="font-mono font-bold text-[#0F2942] ml-1">
                    {product.rating}
                  </span>
                </div>
                <span className="text-[#71717A]">
                  · {product.ratingsCount.toLocaleString()} Patron Ratings &amp;{' '}
                  {product.reviewsCount} Reviews
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3 pb-4 border-b border-[#DCE5F0]">
              <span className="font-mono text-2xl font-bold text-[#0F2942]">
                {formatPrice(product.priceInr)}
              </span>
              {product.compareAtInr > product.priceInr && (
                <span className="font-mono text-sm text-[#A1A1AA] line-through">
                  {formatPrice(product.compareAtInr)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="px-2 py-0.5 bg-[#F4F7FB] border border-[#DCE5F0] font-mono text-[10px] font-bold text-emerald-700">
                  SAVE {discountPct}%
                </span>
              )}
            </div>

            {/* Quick Specs */}
            <ul className="space-y-1.5 text-xs text-[#64748B]">
              {product.quickSpecs.map((spec) => (
                <li key={spec} className="flex items-center space-x-2">
                  <span className="w-1 h-1 rounded-full bg-[#0F2942]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            {/* Colorway Swatches */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F2942] mb-2">
                Available Finishes:{' '}
                <span className="font-normal text-[#71717A]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center space-x-2 px-3 py-1.5 border text-xs transition-colors cursor-pointer ${
                      selectedColor === c.name
                        ? 'border-[#0F2942] bg-[#F4F7FB] font-semibold'
                        : 'border-[#DCE5F0] hover:border-neutral-400'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-[#C5D3E3]"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F2942]">
                  Garment Size
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center space-x-1 text-[11px] font-semibold text-[#0F2942] underline cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size &amp; Fit Guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[46px] px-3 py-2 border font-mono text-xs font-bold transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#0F2942] text-white border-[#0F2942]'
                        : 'bg-white text-[#0F2942] border-[#C5D3E3] hover:border-[#0F2942]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + Stock */}
            <div className="flex items-center space-x-4">
              <div className="inline-flex items-center border border-[#C5D3E3]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 font-mono text-xs font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2.5 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>In Stock (Ships in 24 Hours)</span>
              </span>
            </div>

            {/* 4 Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => addToCart(product, selectedSize, selectedColor, qty)}
                className="py-3.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white font-serif text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
              >
                ADD TO BAG
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3.5 border border-[#0F2942] bg-white hover:bg-[#F4F7FB] text-[#0F2942] font-serif text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
              >
                BUY NOW
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="py-3 border border-[#C5D3E3] hover:border-[#0F2942] text-[#0F2942] text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    isWishlisted ? 'fill-[#0F2942]' : ''
                  }`}
                />
                <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="py-3 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Delivery Availability Checker */}
            <div className="p-4 bg-[#F4F7FB] border border-[#DCE5F0] space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2942]">
                Pan-India Delivery Availability
              </p>
              <form onSubmit={handleCheckPin} className="flex gap-2">
                <input
                  type="text"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 6-digit India PIN Code (e.g. 682001)"
                  className="flex-1 bg-white border border-[#C5D3E3] px-3 py-2 text-xs focus:outline-none focus:border-[#0F2942]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0F2942] text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  Check
                </button>
              </form>
              {pinStatus && (
                <p className="text-xs text-emerald-700 font-medium">{pinStatus}</p>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#DCE5F0] text-center">
              <div className="flex flex-col items-center space-y-1">
                <ShieldCheck className="w-4 h-4 text-[#0F2942]" />
                <span className="text-[10px] font-semibold text-[#64748B]">
                  100% Certified
                </span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <RefreshCw className="w-4 h-4 text-[#0F2942]" />
                <span className="text-[10px] font-semibold text-[#64748B]">
                  7-Day Exchange
                </span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <Truck className="w-4 h-4 text-[#0F2942]" />
                <span className="text-[10px] font-semibold text-[#64748B]">
                  Insured Cargo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Tab Details Section */}
        <div className="mt-12 border border-[#DCE5F0]">
          <div className="flex border-b border-[#DCE5F0] bg-[#F4F7FB] overflow-x-auto">
            {[
              { id: 'craft', label: 'Fabric & Craftsmanship' },
              { id: 'specs', label: 'Atelier Specifications' },
              { id: 'reviews', label: `Patron Reviews (${reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'craft' | 'specs' | 'reviews')}
                className={`px-6 py-4 text-xs font-serif font-bold uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#0F2942] text-[#0F2942] bg-white'
                    : 'border-transparent text-[#71717A] hover:text-[#0F2942]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'craft' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#0F2942]">
                    Atelier Construction &amp; Drape
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-[#F4F7FB] p-5 border border-[#DCE5F0]">
                  <div>
                    <p className="text-[10px] font-mono uppercase text-[#71717A]">Fabric</p>
                    <p className="text-xs font-bold text-[#0F2942] mt-1">
                      {product.specs.fabric}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-[#71717A]">Weight</p>
                    <p className="text-xs font-bold text-[#0F2942] mt-1">
                      {product.specs.weight}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-[#71717A]">Fit</p>
                    <p className="text-xs font-bold text-[#0F2942] mt-1">
                      {product.specs.fit}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-[#71717A]">Care</p>
                    <p className="text-xs font-bold text-[#0F2942] mt-1">
                      {product.specs.care}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between py-2.5 border-b border-[#E8EEF6]"
                  >
                    <span className="uppercase font-mono text-[#71717A]">{k}</span>
                    <span className="font-semibold text-[#0F2942] text-right">{v}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-xs text-[#71717A]">
                      No patron reviews yet for this piece. Be the first to share your experience.
                    </p>
                  ) : (
                    reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-5 bg-[#F4F7FB] border border-[#DCE5F0] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1 text-amber-500">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star key={idx} className="w-3.5 h-3.5 fill-amber-500" />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-[#71717A]">
                            {rev.date}
                          </span>
                        </div>
                        <p className="font-serif text-sm font-bold text-[#0F2942]">
                          {rev.headline}
                        </p>
                        <p className="text-xs text-[#64748B] leading-relaxed">
                          {rev.comment}
                        </p>
                        <p className="text-[11px] font-semibold text-[#0F2942] pt-1">
                          {rev.author} ·{' '}
                          <span className="text-emerald-600 font-normal">
                            {rev.location}
                          </span>
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Write Review Form */}
                <form
                  onSubmit={handleSubmitReview}
                  className="lg:col-span-5 p-5 border border-[#DCE5F0] bg-[#F4F7FB] space-y-3"
                >
                  <h4 className="font-serif text-sm font-bold text-[#0F2942]">
                    Write a Patron Review
                  </h4>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRevRating(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            s <= revRating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-neutral-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-white border border-[#C5D3E3] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={revHeadline}
                    onChange={(e) => setRevHeadline(e.target.value)}
                    placeholder="Review Headline"
                    className="w-full bg-white border border-[#C5D3E3] px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={3}
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Share your thoughts on fit, fabric, and finish..."
                    className="w-full bg-white border border-[#C5D3E3] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0F2942] text-white font-serif text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    SUBMIT REVIEW
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="font-serif text-2xl font-bold text-[#0F2942] mb-6">
            Patrons Also Curated
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Dark-Mode Size & Fit Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0A192F] border border-[#1E3A5F] text-white max-w-lg w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E3A5F]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#60A5FA]">
                  ATELIER TAILORING STANDARD
                </p>
                <h3 className="font-serif text-xl font-bold mt-1">
                  Garment Size &amp; Fit Dimensions Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1E3A5F] text-[#60A5FA] font-mono uppercase">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest (in)</th>
                    <th className="py-2">Waist (in)</th>
                    <th className="py-2">Shoulder (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E3A5F]/60 font-mono">
                  <tr>
                    <td className="py-2.5 font-bold">S / 28-30</td>
                    <td>38&quot;</td>
                    <td>29–30&quot;</td>
                    <td>17.5&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">M / 32</td>
                    <td>40&quot;</td>
                    <td>31–32&quot;</td>
                    <td>18.2&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">L / 34</td>
                    <td>42&quot;</td>
                    <td>33–34&quot;</td>
                    <td>19.0&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">XL / 36</td>
                    <td>44&quot;</td>
                    <td>35–36&quot;</td>
                    <td>19.8&quot;</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 p-3.5 bg-white/5 border border-[#1E3A5F] text-[11px] text-neutral-300 leading-relaxed">
              <span className="text-[#60A5FA] font-bold">Atelier Fit Tip:</span> Our 14oz raw selvedge denim stretches ~0.5 inches at the waist after 10 wears. Take your true waist size for a tailored taper.
            </div>

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="mt-6 w-full py-3 bg-[#60A5FA] hover:bg-[#3B82F6] text-[#0A192F] font-serif text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              UNDERSTOOD
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
