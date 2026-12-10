import React, { useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldAlert, Star, X } from 'lucide-react';
import { BakeryProduct } from '../types';

interface ProductModalProps {
  product: BakeryProduct;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (
    product: BakeryProduct,
    optionIndex: number,
    quantity: number,
    giftNote?: string
  ) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
}) => {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');

  const selectedOption = product.options[selectedOptionIdx] ?? product.options[0];
  const unitPrice = product.price + (selectedOption?.priceDelta ?? 0);
  const lineTotal = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(product, selectedOptionIdx, quantity, giftNote.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A1C16]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FDFBF7] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E6DAD0] grid md:grid-cols-2 animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Image */}
        <div className="relative bg-[#F3EBE0] aspect-square md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-[#2A1C16] text-[#F4D9B6] text-xs font-bold px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label="Toggle favorite"
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-colors ${
              isWishlisted ? 'bg-[#C85A53] text-white' : 'bg-white text-[#2A1C16]'
            }`}
          >
            <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Right Details */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C98A3D] mb-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-[#2A1C16]">{product.rating}</span>
                  <span className="text-[#7D6659] font-normal">({product.reviewsCount} reviews)</span>
                </div>
                <h2 id="product-modal-title" className="font-display text-2xl font-semibold text-[#2A1C16]">
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product modal"
                className="p-2 rounded-full hover:bg-[#EFE5D8] text-[#5E483E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#5E483E] leading-relaxed mt-3">{product.fullDescription}</p>

            {/* Dietary & Allergens */}
            <div className="mt-4 space-y-2">
              {product.dietary.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {product.dietary.map((d) => (
                    <span
                      key={d}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EBF2EC] text-[#3F5E43] text-xs font-semibold"
                    >
                      <Check className="w-3 h-3" />
                      {d}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-[#7D6659] flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#C98A3D] shrink-0" />
                Contains: {product.allergens.join(', ')}
              </p>
            </div>

            {/* Option Selector */}
            <div className="mt-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2">
                Select Size / Box Pack
              </label>
              <div className="space-y-2">
                {product.options.map((opt, idx) => {
                  const optPrice = product.price + opt.priceDelta;
                  const active = idx === selectedOptionIdx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedOptionIdx(idx)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2A1C16] text-white border-[#2A1C16]'
                          : 'bg-white text-[#2A1C16] border-[#E2D5C8] hover:border-[#C85A53]'
                      }`}
                    >
                      <span className="font-medium">{opt.label}</span>
                      <span className="font-semibold">${optPrice.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Gift Note */}
            <div className="mt-4">
              <label htmlFor="gift-note" className="block text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-1.5">
                Handwritten Gift Note (Optional)
              </label>
              <input
                id="gift-note"
                type="text"
                maxLength={90}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="e.g., Happy Birthday! Wishing you the sweetest day."
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E2D5C8] text-sm text-[#2A1C16] placeholder:text-[#A38D80] focus:outline-none focus:border-[#C85A53]"
              />
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="pt-4 border-t border-[#E8DDD0] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#DFD1C2] rounded-xl bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-[#4B372E] hover:text-[#C85A53] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold text-[#2A1C16]">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2.5 text-[#4B372E] hover:text-[#C85A53] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 bg-[#C85A53] hover:bg-[#A9443E] text-white font-semibold py-3 px-5 rounded-xl shadow-md shadow-[#C85A53]/20 transition-all cursor-pointer"
            >
              Add to Bag — ${lineTotal.toFixed(2)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
