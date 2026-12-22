import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { HERO_SLIDES, CURATED_CATEGORIES } from '../data/brand';
import { useStore } from '../context/StoreContext';

export const AdminPage: React.FC = () => {
  const { formatPrice } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE5F0]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#71717A]">
            ATELIER MANAGEMENT
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#0F2942] mt-1">
            Catalog &amp; Photo Slot Registry
          </h1>
          <p className="text-xs text-[#71717A] mt-1">
            All image slots are currently clean placeholders ready for your photography assets.
          </p>
        </div>
        <Link
          to="/shop"
          className="px-5 py-2.5 bg-[#0F2942] text-white font-serif text-xs font-bold uppercase tracking-widest w-fit"
        >
          VIEW STOREFRONT
        </Link>
      </div>

      {/* Product Inventory Table */}
      <div className="border border-[#DCE5F0] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F4F7FB] border-b border-[#DCE5F0] font-mono uppercase text-[10px] text-[#71717A]">
            <tr>
              <th className="p-3.5">ID</th>
              <th className="p-3.5">Garment Name</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Price</th>
              <th className="p-3.5">Photo Slot Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="hover:bg-[#F4F7FB]">
                <td className="p-3.5 font-mono text-[#71717A]">{p.id}</td>
                <td className="p-3.5 font-serif font-bold text-[#0F2942]">{p.name}</td>
                <td className="p-3.5 text-[#64748B]">{p.category}</td>
                <td className="p-3.5 font-mono font-bold">{formatPrice(p.priceInr)}</td>
                <td className="p-3.5 font-mono text-[11px]">
                  {p.images.length > 0 ? (
                    <span className="text-emerald-600">{p.images.length} photos</span>
                  ) : (
                    <span className="text-amber-600">Awaiting Photo ({p.slotLabel})</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hero & Category Slots */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-[#DCE5F0] p-5">
          <h2 className="font-serif text-sm font-bold uppercase tracking-widest mb-3">
            Hero Carousel Slots ({HERO_SLIDES.length})
          </h2>
          <ul className="space-y-1.5 text-xs text-[#64748B] font-mono">
            {HERO_SLIDES.map((s) => (
              <li key={s.id}>• {s.slotLabel}</li>
            ))}
          </ul>
        </div>
        <div className="border border-[#DCE5F0] p-5">
          <h2 className="font-serif text-sm font-bold uppercase tracking-widest mb-3">
            Category Card Slots ({CURATED_CATEGORIES.length})
          </h2>
          <ul className="space-y-1.5 text-xs text-[#64748B] font-mono">
            {CURATED_CATEGORIES.map((c) => (
              <li key={c.id}>• {c.slotLabel}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
