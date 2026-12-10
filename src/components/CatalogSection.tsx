import React, { useMemo, useState } from 'react';
import { Check, Eye, Heart, Plus, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { BAKERY_PRODUCTS, CATEGORIES } from '../data/bakeryData';
import { BakeryProduct, CategoryId, DietaryTag, SortOption } from '../types';

interface CatalogSectionProps {
  wishlist: string[];
  showWishlistOnly: boolean;
  onToggleWishlistFilter: () => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: BakeryProduct) => void;
  onOpenProduct: (product: BakeryProduct) => void;
}

const DIETARY_FILTERS: DietaryTag[] = ['Vegan', 'Gluten-Free', 'Nut-Free'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  wishlist,
  showWishlistOnly,
  onToggleWishlistFilter,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const toggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: BAKERY_PRODUCTS.length };
    for (const p of BAKERY_PRODUCTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = BAKERY_PRODUCTS.filter((product) => {
      if (showWishlistOnly && !wishlist.includes(product.id)) return false;
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedDietary.length > 0 && !selectedDietary.every((tag) => product.dietary.includes(tag))) {
        return false;
      }
      if (q) {
        const hay = `${product.name} ${product.shortDescription} ${product.category} ${product.dietary.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedCategory, selectedDietary, searchQuery, sortBy, showWishlistOnly, wishlist]);

  const handleQuickAddClick = (product: BakeryProduct) => {
    onQuickAdd(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedDietary([]);
    setSearchQuery('');
    setSortBy('featured');
    if (showWishlistOnly) onToggleWishlistFilter();
  };

  return (
    <section id="menu" className="py-16 sm:py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C85A53]">
              Fresh From Our Ovens
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1C16] mt-1">
              Artisanal Patisserie Menu
            </h2>
            <p className="text-[#5E483E] mt-2 max-w-2xl text-sm sm:text-base">
              Choose a size or gift box for any treat, add a handwritten note, or filter by dietary preference.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#856B5D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, croissants..."
                aria-label="Search bakery treats"
                className="w-full sm:w-64 pl-10 pr-8 py-2.5 rounded-full bg-white border border-[#E2D5C8] text-sm text-[#2A1C16] placeholder:text-[#9B8578] focus:outline-none focus:border-[#C85A53] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#856B5D] hover:text-[#2A1C16] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-[#856B5D] absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort menu items"
                className="pl-9 pr-8 py-2.5 rounded-full bg-white border border-[#E2D5C8] text-sm font-medium text-[#2A1C16] focus:outline-none focus:border-[#C85A53] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2A1C16] text-[#FDFBF7] shadow-sm'
                    : 'bg-[#F5EFE6] text-[#4B372E] hover:bg-[#EBDFCF]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-white/80 text-[#7D6659]'
                  }`}
                >
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dietary & Wishlist Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-[#EDE3D8]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#856B5D] mr-1">
              Dietary:
            </span>
            {DIETARY_FILTERS.map((tag) => {
              const active = selectedDietary.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleDietary(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#527356] border-[#527356] text-white'
                      : 'bg-white border-[#E2D5C8] text-[#5E483E] hover:border-[#527356]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}

            {showWishlistOnly && (
              <button
                type="button"
                onClick={onToggleWishlistFilter}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#C85A53] text-white cursor-pointer"
              >
                <Heart className="w-3 h-3 fill-current" />
                Saved Favorites
                <X className="w-3 h-3 ml-0.5" />
              </button>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#7D6659]">
            Showing <span className="font-semibold text-[#2A1C16]">{filteredProducts.length}</span> of{' '}
            {BAKERY_PRODUCTS.length} handcrafted treats
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#F7F1E8] rounded-3xl p-12 text-center border border-[#E6DAD0]">
            <p className="font-display text-2xl font-semibold text-[#2A1C16]">
              No treats match those filters
            </p>
            <p className="text-sm text-[#5E483E] mt-2 mb-5">
              Try clearing your search or dietary filters to see everything fresh in the kitchen today.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="bg-[#2A1C16] hover:bg-[#C85A53] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-3xl border border-[#ECE1D5] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#2A1C16]/8 transition-all duration-300 flex flex-col"
                >
                  {/* Image Header */}
                  <div className="relative aspect-square bg-[#F4ECE1] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onClick={() => onOpenProduct(product)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      {product.badge && (
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-xs ${
                            product.badge === 'Best Seller'
                              ? 'bg-[#2A1C16] text-[#F4D9B6]'
                              : product.badge === 'New'
                              ? 'bg-[#C85A53] text-white'
                              : product.badge === 'Chef Pick'
                              ? 'bg-[#C98A3D] text-white'
                              : 'bg-white text-[#2A1C16]'
                          }`}
                        >
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`
                      }
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all cursor-pointer ${
                        isWishlisted
                          ? 'bg-[#C85A53] text-white'
                          : 'bg-white/90 text-[#4B372E] hover:bg-white hover:text-[#C85A53]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick View Pill on Hover */}
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="absolute bottom-3.5 left-1/2 -translate-x-1/2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#2A1C16] text-xs font-semibold px-4 py-2 rounded-full shadow-md hover:bg-[#2A1C16] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Quick View &amp; Options
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7D6659] mb-1.5">
                      <div className="flex items-center gap-1 font-semibold text-[#2A1C16]">
                        <Star className="w-3.5 h-3.5 text-[#C98A3D] fill-current" />
                        <span>{product.rating.toFixed(1)}</span>
                        <span className="font-normal text-[#856B5D]">({product.reviewsCount})</span>
                      </div>
                      <span className="text-[11px] font-medium text-[#527356]">{product.prepTime}</span>
                    </div>

                    <h3
                      onClick={() => onOpenProduct(product)}
                      className="font-display text-xl font-semibold text-[#2A1C16] leading-snug hover:text-[#C85A53] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    <p className="text-sm text-[#5E483E] mt-2 line-clamp-2 leading-relaxed flex-1">
                      {product.shortDescription}
                    </p>

                    {/* Dietary Pills */}
                    {product.dietary.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {product.dietary.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-[#F4EFE7] text-[#527356] text-[11px] font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Price & Add CTA */}
                    <div className="mt-5 pt-4 border-t border-[#F0E6DA] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#856B5D] block">
                          {product.options[0]?.label}
                        </span>
                        <span className="font-display text-2xl font-semibold text-[#2A1C16]">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="px-3.5 py-2.5 rounded-xl border border-[#DFD1C2] text-xs font-semibold text-[#4B372E] hover:border-[#2A1C16] hover:text-[#2A1C16] transition-colors cursor-pointer"
                        >
                          Options
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAddClick(product)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer ${
                            isAdded
                              ? 'bg-[#527356]'
                              : 'bg-[#2A1C16] hover:bg-[#C85A53]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
