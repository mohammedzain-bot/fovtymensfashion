import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus, Minus, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotalInr,
    updateQuantity,
    removeFromCart,
    formatPrice,
  } = useStore();
  const [voucher, setVoucher] = useState('');
  const [discountPct, setDiscountPct] = useState(0);
  const [voucherMsg, setVoucherMsg] = useState('');

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (voucher.trim().toUpperCase() === 'FOVTY10') {
      setDiscountPct(10);
      setVoucherMsg('10% Atelier Privilege applied.');
    } else {
      setDiscountPct(0);
      setVoucherMsg('Invalid voucher code. Try FOVTY10.');
    }
  };

  const discountInr = Math.round((cartSubtotalInr * discountPct) / 100);
  const shippingInr = cartSubtotalInr >= 2999 || cartSubtotalInr === 0 ? 0 : 250;
  const totalInr = cartSubtotalInr - discountInr + shippingInr;

  const whatsappMessage = encodeURIComponent(
    `Hello ${BRAND.name}, I would like to place an order:\n` +
      cart
        .map(
          (i) =>
            `• ${i.product.name} (Size: ${i.size}, Finish: ${i.color}) x${i.quantity} - ${formatPrice(
              i.product.priceInr * i.quantity
            )}`
        )
        .join('\n') +
      `\nTotal: ${formatPrice(totalInr)}`
  );

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#F4F7FB] border-b border-[#DCE5F0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-[11px] text-[#71717A] mb-2">
            <Link to="/" className="hover:text-[#0F2942]">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0F2942] font-medium">
              Garment Bag ({cartCount} items)
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942]">
            Your Garment Bag
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {cart.length === 0 ? (
          <div className="border border-[#DCE5F0] p-12 text-center bg-[#F4F7FB]">
            <p className="font-serif text-xl font-bold text-[#0F2942]">
              Your Garment Bag is Empty
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-block bg-[#0F2942] text-white px-7 py-3.5 font-serif text-xs font-bold uppercase tracking-widest"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="p-4 sm:p-5 border border-[#DCE5F0] flex space-x-4"
                >
                  <div className="w-24 h-32 shrink-0 border border-[#DCE5F0] overflow-hidden">
                    <ImagePlaceholder
                      src={item.product.images[0]}
                      alt={item.product.name}
                      compact
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          to={`/products/${item.product.id}`}
                          className="font-serif text-sm sm:text-base font-bold text-[#0F2942] hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#71717A] mt-1">
                          Size: <span className="font-mono text-[#0F2942]">{item.size}</span> · Finish:{' '}
                          <span className="text-[#0F2942]">{item.color}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.size, item.color)
                        }
                        className="text-xs text-[#71717A] hover:text-red-600 inline-flex items-center space-x-1 h-fit cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-[#C5D3E3]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, -1)
                          }
                          className="p-2 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-mono text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, 1)
                          }
                          className="p-2 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#0F2942]">
                        {formatPrice(item.product.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 border border-[#DCE5F0] bg-[#F4F7FB] p-6 h-fit space-y-5">
              <h2 className="font-serif text-lg font-bold text-[#0F2942] pb-3 border-b border-[#DCE5F0]">
                Summary
              </h2>

              <form onSubmit={handleApplyVoucher} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={voucher}
                    onChange={(e) => setVoucher(e.target.value)}
                    placeholder="Voucher Code (try FOVTY10)"
                    className="flex-1 bg-white border border-[#C5D3E3] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0F2942] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {voucherMsg && (
                  <p className="text-[11px] text-[#71717A]">{voucherMsg}</p>
                )}
              </form>

              <div className="space-y-2 text-xs pt-2 border-t border-[#DCE5F0]">
                <div className="flex justify-between">
                  <span className="text-[#71717A]">Subtotal</span>
                  <span className="font-mono font-bold">
                    {formatPrice(cartSubtotalInr)}
                  </span>
                </div>
                {discountInr > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Privilege Discount</span>
                    <span className="font-mono">-{formatPrice(discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#71717A]">Shipping</span>
                  <span className="font-mono text-emerald-600 font-semibold">
                    {shippingInr === 0 ? 'COMPLIMENTARY' : formatPrice(shippingInr)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#DCE5F0] text-sm font-bold text-[#0F2942]">
                  <span>Total Payable</span>
                  <span className="font-mono">{formatPrice(totalInr)}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${BRAND.conciergeWhatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-serif text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>ORDER ON WHATSAPP</span>
              </a>

              <Link
                to="/checkout"
                className="w-full py-3.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white font-serif text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2"
              >
                <span>ONLINE CHECKOUT FORM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
