import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { type Product } from '../data/products';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { ImagePlaceholder } from './ImagePlaceholder';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatPrice, wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const whatsappUrl = `https://wa.me/${BRAND.conciergeWhatsapp}?text=${encodeURIComponent(
    `Hello ${BRAND.name}, I would like to enquire about ${product.name} (${formatPrice(
      product.priceInr
    )}).`
  )}`;

  return (
    <article className="border border-[#DCE5F0] bg-white group flex flex-col shadow-xs">
      {/* Media Area */}
      <div className="aspect-[4/5] overflow-hidden bg-[#F7FAFC] relative">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
            <ImagePlaceholder
              src={product.images[0]}
              alt={product.name}
              label={product.slotLabel}
            />
          </div>
        </Link>

        {/* Top-left badge */}
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 text-[8px] font-bold px-2 py-0.5 uppercase tracking-[0.2em] font-mono bg-[#0F2942] text-white">
            {product.badge}
          </span>
        )}

        {/* Top-right wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 border border-[#DCE5F0] text-[#0F2942] hover:border-[#0F2942] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isWishlisted ? 'fill-[#0F2942] text-[#0F2942]' : ''
            }`}
          />
        </button>
      </div>

      {/* Details Body */}
      <div className="p-3.5 sm:p-4.5 border-t border-[#E8EEF6] flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.2em] text-[#71717A]">
            <span className="font-semibold">{product.brandLine}</span>
            <span className="font-mono text-[8px] truncate">{product.craftLine}</span>
          </div>

          <Link to={`/products/${product.id}`}>
            <h3 className="font-serif text-xs sm:text-sm font-bold text-[#0F2942] line-clamp-1 mt-1.5 hover:underline">
              {product.name}
            </h3>
          </Link>

          {/* Color swatches */}
          <div className="flex items-center space-x-1.5 mt-2.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-2.5 h-2.5 rounded-full border border-[#C5D3E3] transition-transform hover:scale-125"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Price + Action Row */}
        <div className="mt-3 pt-2.5 border-t border-[#E8EEF6] space-y-2.5">
          <div className="flex items-baseline space-x-2">
            <span className="text-xs sm:text-sm font-bold font-mono text-[#0F2942]">
              {formatPrice(product.priceInr)}
            </span>
            {product.compareAtInr > product.priceInr && (
              <span className="text-[9px] text-[#A1A1AA] line-through font-mono">
                {formatPrice(product.compareAtInr)}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1.5 w-full">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Enquiry"
              className="p-2 border border-[#DCE5F0] hover:border-emerald-600 text-emerald-600 shrink-0 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
            <Link
              to={`/products/${product.id}`}
              className="flex-1 bg-[#0F2942] hover:bg-[#1E3A8A] text-white py-2 px-3 font-serif text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center space-x-1.5 transition-colors"
            >
              <span>VIEW</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
