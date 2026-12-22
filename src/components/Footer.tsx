import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/brand';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#F4F7FB] text-[#71717A] border-t border-[#DCE5F0] pt-16 pb-20 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* VIP Newsletter Box */}
        <div className="bg-white p-8 sm:p-10 border border-[#DCE5F0] mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#71717A] font-semibold">
                {BRAND.name} PRIVÉ
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2942] mt-1.5">
                Receive Private Collection Previews
              </h3>
              <p className="text-xs sm:text-sm text-[#71717A] mt-2 leading-relaxed">
                Priority access to numbered men&apos;s selvedge denim runs, tailored shirts, and seasonal jacket drops across India.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center space-x-2.5 p-4 bg-[#F4F7FB] border border-[#DCE5F0] text-xs text-[#0F2942] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Welcome to {BRAND.name} Privé. Your invitation has been registered.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your VIP email address..."
                    className="flex-1 bg-[#F4F7FB] border border-[#C5D3E3] px-4 py-3 text-xs text-[#0F2942] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#0F2942]"
                  />
                  <button
                    type="submit"
                    className="bg-[#0F2942] hover:bg-[#1E3A8A] text-white px-6 py-3 font-serif text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center space-x-2 transition-colors cursor-pointer shrink-0"
                  >
                    <span>JOIN PRIVÉ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#DCE5F0]">
          <div className="lg:col-span-2 space-y-3">
            <div>
              <p className="font-serif text-xl font-extrabold tracking-[0.2em] text-[#0F2942]">
                {BRAND.name}
              </p>
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#777777] mt-1 font-semibold">
                {BRAND.subtitle}
              </p>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              Dedicated men&apos;s clothing house specializing exclusively in shirts, pants, t-shirts, and jackets crafted from Japanese selvedge denim, Giza cotton, and Belgian linen.
            </p>
            <div className="pt-2 space-y-1 text-xs">
              <p className="text-[#0F2942] font-medium">
                WhatsApp Concierge: {BRAND.conciergePhone}
              </p>
              <p>Atelier &amp; Dispatch: {BRAND.locations}</p>
              <p>{BRAND.email}</p>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-[#0F2942] mb-4">
              COLLECTIONS
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/shop?category=Shirt" className="hover:text-[#0F2942]">
                  Shirt
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Pants" className="hover:text-[#0F2942]">
                  Pants
                </Link>
              </li>
              <li>
                <Link to="/shop?category=T-Shirt" className="hover:text-[#0F2942]">
                  T-Shirt
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Jacket" className="hover:text-[#0F2942]">
                  Jacket
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-[#0F2942] mb-4">
              ATELIER CRAFT
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>14oz Japanese Selvedge</li>
              <li>Union Special Chain-Stitch</li>
              <li>Giza Egyptian Poplin</li>
              <li>Belgian Flax Linen</li>
              <li>280GSM Supima Jersey</li>
              <li>Natural Horn &amp; Brass Hardware</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-[#0F2942] mb-4">
              ASSURANCE
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>100% Atelier Authenticated</li>
              <li>Complimentary Hemming</li>
              <li>Pan-India Insured Delivery</li>
              <li>7-Day Exchange Guarantee</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <div className="flex items-center space-x-3 text-[#0F2942] font-medium">
            <span>India 🇮🇳 (INR ₹)</span>
            <span className="text-neutral-300">·</span>
            <a
              href={`https://wa.me/${BRAND.conciergeWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              WhatsApp Direct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
