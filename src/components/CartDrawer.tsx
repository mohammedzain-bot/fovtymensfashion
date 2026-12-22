import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, MessageCircle, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';
import { ImagePlaceholder } from './ImagePlaceholder';

const FREE_SHIPPING_THRESHOLD_INR = 2999;

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartCount,
    cartSubtotalInr,
    formatPrice,
  } = useStore();

  if (!isCartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - cartSubtotalInr);
  const progress = Math.min(100, (cartSubtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100);

  const whatsappMessage = encodeURIComponent(
    `Hello ${BRAND.name}, I would like to order:\n` +
      cart
        .map(
          (i) =>
            `• ${i.product.name} (Size: ${i.size}, Finish: ${i.color}) x${i.quantity} - ${formatPrice(
              i.product.priceInr * i.quantity
            )}`
        )
        .join('\n') +
      `\nSubtotal: ${formatPrice(cartSubtotalInr)}`
  );

  return (
    <div className="fixed inset-0 z-[999] flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#DCE5F0] shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-[#DCE5F0] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.2em] text-[#0F2942]">
              SHOPPING BAG <span className="font-mono">[{cartCount}]</span>
            </h2>
            <div className="flex items-center space-x-2 mt-1 text-[10px] text-[#71717A]">
              <span>Concierge: {BRAND.conciergePhone}</span>
              <span className="px-1.5 py-0.5 bg-[#F4F7FB] border border-[#DCE5F0] font-mono font-bold text-[#0F2942]">
                IN INDIA
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-neutral-100 text-[#0F2942] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shipping Progress */}
        <div className="px-5 py-3 bg-[#F4F7FB] border-b border-[#DCE5F0]">
          <p className="text-[11px] font-medium text-[#0F2942] mb-1.5">
            {remaining === 0
              ? 'Complimentary Express Delivery Unlocked'
              : `Add ${formatPrice(remaining)} more for Complimentary Express Shipping`}
          </p>
          <div className="w-full h-1 bg-neutral-200 overflow-hidden">
            <div
              className="h-full bg-[#0F2942] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#F4F7FB] border border-[#DCE5F0] flex items-center justify-center mb-4 text-[#71717A]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <p className="font-serif text-base font-bold text-[#0F2942]">
                Your Shopping Bag is Empty
              </p>
              <p className="text-xs text-[#71717A] mt-1.5 max-w-xs">
                Explore our men&apos;s shirts, pants, t-shirts, and jackets.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 bg-[#0F2942] text-white px-6 py-3 font-serif text-xs font-bold uppercase tracking-widest hover:bg-[#1E3A8A]"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="flex space-x-3.5 pb-4 border-b border-[#E8EEF6]"
              >
                <div className="w-20 h-24 shrink-0 overflow-hidden border border-[#DCE5F0]">
                  <ImagePlaceholder
                    src={item.product.images[0]}
                    alt={item.product.name}
                    compact
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        to={`/products/${item.product.id}`}
                        onClick={() => setIsCartOpen(false)}
                        className="font-serif text-xs font-bold text-[#0F2942] line-clamp-2 hover:underline"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.size, item.color)
                        }
                        className="text-[#71717A] hover:text-red-600 p-0.5 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <span className="px-2 py-0.5 bg-[#F4F7FB] border border-[#DCE5F0] text-[10px] font-mono text-[#0F2942]">
                        Size: {item.size}
                      </span>
                      <span className="px-2 py-0.5 bg-[#F4F7FB] border border-[#DCE5F0] text-[10px] text-[#71717A]">
                        {item.color}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#C5D3E3]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.color, -1)
                        }
                        className="p-1.5 hover:bg-neutral-100 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-mono font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.color, 1)
                        }
                        className="p-1.5 hover:bg-neutral-100 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#0F2942]">
                      {formatPrice(item.product.priceInr * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#DCE5F0] bg-[#F4F7FB] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#71717A]">
                <span>Bag Subtotal</span>
                <span className="font-mono font-bold text-[#0F2942]">
                  {formatPrice(cartSubtotalInr)}
                </span>
              </div>
              <div className="flex justify-between text-[#71717A]">
                <span>Shipping</span>
                <span className="font-mono text-emerald-600 font-semibold">
                  {remaining === 0 ? 'COMPLIMENTARY' : formatPrice(250)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#DCE5F0] font-bold text-sm text-[#0F2942]">
                <span>Total Amount</span>
                <span className="font-mono">
                  {formatPrice(cartSubtotalInr + (remaining === 0 ? 0 : 250))}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/${BRAND.conciergeWhatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-serif text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WHATSAPP CONCIERGE ({BRAND.conciergePhone})</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="py-3 border border-[#C5D3E3] bg-white hover:border-[#0F2942] text-[#0F2942] font-serif text-xs font-bold uppercase tracking-widest text-center transition-colors"
              >
                VIEW BAG
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="py-3 bg-[#0F2942] hover:bg-[#1E3A8A] text-white font-serif text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-colors"
              >
                <span>CHECKOUT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
