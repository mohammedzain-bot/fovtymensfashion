import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CRAFT_LINES, PRODUCTS, SIZE_FILTERS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

type SortOption =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'popularity'
  | 'rating';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { formatPrice } = useStore();

  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [maxPriceInr, setMaxPriceInr] = useState(25000);
  const [selectedCraftLines, setSelectedCraftLines] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const toggleCraftLine = (line: string) => {
    setSelectedCraftLines((prev) =>
      prev.includes(line) ? prev.filter((l) => l !== line) : [...prev, line]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    list = list.filter((p) => p.priceInr <= maxPriceInr);

    if (selectedCraftLines.length > 0) {
      list = list.filter((p) => selectedCraftLines.includes(p.craftLine));
    }

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((sz) => selectedSizes.includes(sz))
      );
    }

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case 'price-desc':
        list.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'popularity':
        list.sort((a, b) => b.ratingsCount - a.ratingsCount);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [
    selectedCategory,
    maxPriceInr,
    selectedCraftLines,
    selectedSizes,
    inStockOnly,
    sortBy,
  ]);

  const clearAllFilters = () => {
    handleCategoryChange('All');
    setMaxPriceInr(25000);
    setSelectedCraftLines([]);
    setSelectedSizes([]);
    setInStockOnly(false);
  };

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#DCE5F0]">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0F2942]">
          REFINE · {filteredProducts.length} pieces
        </span>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A] hover:text-[#0F2942] underline cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* Category */}
      <div>
        <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#0F2942] mb-3">
          Category
        </h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`w-full text-left px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0F2942] text-white font-semibold'
                  : 'text-[#64748B] hover:text-[#0F2942] hover:bg-[#F4F7FB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-[#DCE5F0]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#0F2942]">
            Max Price
          </h3>
          <span className="font-mono text-xs font-bold text-[#0F2942]">
            {formatPrice(maxPriceInr)}
          </span>
        </div>
        <input
          type="range"
          min={1500}
          max={25000}
          step={500}
          value={maxPriceInr}
          onChange={(e) => setMaxPriceInr(Number(e.target.value))}
          className="w-full accent-[#0F2942] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-[#71717A] mt-1">
          <span>{formatPrice(1500)}</span>
          <span>{formatPrice(25000)}</span>
        </div>
      </div>

      {/* Fabric & Craftsmanship */}
      <div className="pt-4 border-t border-[#DCE5F0]">
        <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#0F2942] mb-3">
          Fabric &amp; Craftsmanship
        </h3>
        <div className="space-y-2">
          {CRAFT_LINES.map((line) => (
            <label
              key={line}
              className="flex items-center space-x-2.5 text-xs text-[#64748B] hover:text-[#0F2942] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCraftLines.includes(line)}
                onChange={() => toggleCraftLine(line)}
                className="accent-[#0F2942]"
              />
              <span>{line}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="pt-4 border-t border-[#DCE5F0]">
        <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-[#0F2942] mb-3">
          Size / Waist
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_FILTERS.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`px-2.5 py-1 text-[11px] font-mono font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-[#0F2942] border-[#C5D3E3] hover:border-[#0F2942]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* In Stock */}
      <div className="pt-4 border-t border-[#DCE5F0]">
        <label className="flex items-center space-x-2.5 text-xs font-medium text-[#0F2942] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#0F2942]"
          />
          <span>In Stock &amp; Ready for Dispatch</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb & Header */}
      <div className="bg-[#F4F7FB] border-b border-[#DCE5F0] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-[11px] text-[#71717A] mb-3">
            <Link to="/" className="hover:text-[#0F2942]">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0F2942] font-medium">Clothing Vault</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#0F2942]">
                {selectedCategory === 'All'
                  ? "Men's Clothing Vault"
                  : `Men's ${selectedCategory}`}
              </h1>
              <p className="text-xs sm:text-sm text-[#71717A] mt-1.5">
                Displaying {filteredProducts.length} authenticated men&apos;s garments
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center space-x-2 px-3.5 py-2 border border-[#C5D3E3] bg-white text-xs font-semibold"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#C5D3E3] px-3 py-2 text-xs font-semibold text-[#0F2942] focus:outline-none focus:border-[#0F2942] cursor-pointer"
              >
                <option value="relevance">Sort: Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
                <option value="popularity">Popularity</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 border border-[#DCE5F0] p-5 h-fit bg-white">
            {sidebarContent}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="border border-[#DCE5F0] p-12 text-center bg-[#F4F7FB]">
                <p className="font-serif text-lg font-bold text-[#0F2942]">
                  No Garments Match Your Filters
                </p>
                <p className="text-xs text-[#71717A] mt-1.5">
                  Try clearing some fabric or size filters to view the full collection.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-5 bg-[#0F2942] text-white px-6 py-2.5 font-serif text-xs font-bold uppercase tracking-widest cursor-pointer"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[999] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full bg-white h-full overflow-y-auto p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="font-serif text-sm font-bold uppercase tracking-widest">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  );
};
