import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotalInr, formatPrice } = useStore();
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [stateName, setStateName] = useState('Kerala');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [notes, setNotes] = useState('');

  const shippingInr = cartSubtotalInr >= 2999 || cartSubtotalInr === 0 ? 0 : 250;
  const totalInr = cartSubtotalInr + shippingInr;

  const handleOrderOnWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `*NEW ORDER ENQUIRY — ${BRAND.name} INDIA*`,
      `Name: ${fullName || 'Guest'}`,
      `Phone: +91 ${phone}`,
      `Address: ${address}, ${city}, ${stateName} - ${pinCode}`,
      notes ? `Notes / Hemming: ${notes}` : '',
      '',
      '*Items:*',
      ...cart.map(
        (i) =>
          `• ${i.product.name} (${i.size}, ${i.color}) x${i.quantity} — ${formatPrice(
            i.product.priceInr * i.quantity
          )}`
      ),
      '',
      `*Total Payable:* ${formatPrice(totalInr)}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${BRAND.conciergeWhatsapp}?text=${encodeURIComponent(lines)}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-28">
      {/* Minimal Header */}
      <header className="bg-white border-b border-[#DCE5F0] sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to="/cart" className="p-2 hover:bg-neutral-100 text-[#0F2942]">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <p className="font-serif text-sm font-extrabold tracking-[0.2em] text-[#0F2942]">
                {BRAND.name}
              </p>
              <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#71717A]">
                INDIA SHIPPING &amp; ORDER ENQUIRY
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 bg-[#0F2942] text-white text-[10px] font-mono font-bold">
            🇮🇳 INR ₹
          </span>
        </div>
      </header>

      <form onSubmit={handleOrderOnWhatsApp} className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        {/* Collapsible Order Summary */}
        <div className="bg-white border border-[#DCE5F0]">
          <button
            type="button"
            onClick={() => setSummaryOpen((v) => !v)}
            className="w-full p-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <span>Order Summary ({cart.length} items)</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm">{formatPrice(totalInr)}</span>
              {summaryOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </button>
          {summaryOpen && (
            <div className="px-4 pb-4 border-t border-[#E8EEF6] divide-y divide-[#E8EEF6]">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="py-3 flex justify-between text-xs"
                >
                  <div>
                    <p className="font-serif font-bold text-[#0F2942]">
                      {item.product.name}
                    </p>
                    <p className="text-[#71717A] text-[11px]">
                      Size: {item.size} · {item.color} · Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono font-bold">
                    {formatPrice(item.product.priceInr * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 1. Contact Details */}
        <div className="bg-white border border-[#DCE5F0] p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-sm font-bold uppercase tracking-widest text-[#0F2942]">
            1. Contact Details
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                WhatsApp Mobile Number *
              </label>
              <div className="flex">
                <span className="px-3 py-2.5 bg-[#F4F7FB] border border-r-0 border-[#C5D3E3] font-mono text-xs text-[#71717A]">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98470 00000"
                  className="flex-1 border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Delivery Location */}
        <div className="bg-white border border-[#DCE5F0] p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-sm font-bold uppercase tracking-widest text-[#0F2942]">
            2. Delivery Location (India)
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                Address Details *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Flat No., Street, Locality"
                className="w-full border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                  State *
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full bg-white border border-[#C5D3E3] px-3 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
                >
                  <option value="Kerala">Kerala</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Gujarat">Gujarat</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kochi"
                  className="w-full border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="682001"
                  className="w-full border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#0F2942] mb-1">
                Landmark or Custom Hemming Instructions (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Chain-stitch hem to 30-inch inseam"
                className="w-full border border-[#C5D3E3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0F2942]"
              />
            </div>
          </div>
        </div>

        {/* Sticky Footer Bar */}
        <div className="fixed bottom-0 left-0 right-6 sm:right-7.5 bg-white border-t border-[#DCE5F0] p-4 z-40">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-mono uppercase text-[#71717A]">
                Total Payable
              </p>
              <p className="font-mono text-lg font-bold text-[#0F2942]">
                {formatPrice(totalInr)}
              </p>
            </div>
            <button
              type="submit"
              className="px-6 sm:px-8 py-3.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white font-serif text-xs font-bold uppercase tracking-widest inline-flex items-center space-x-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>ORDER ON WHATSAPP</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
