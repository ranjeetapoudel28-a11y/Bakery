import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const FREE_DELIVERY_THRESHOLD = 45;

export function getDiscountRate(promoCode: string | null): number {
  if (!promoCode) return 0;
  const upper = promoCode.toUpperCase();
  if (upper === 'BLISS15') return 0.15;
  if (upper === 'WELCOME10') return 0.1;
  return 0;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  promoCode,
  onApplyPromo,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onProceedToCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountRate = getDiscountRate(promoCode);
  const discountAmount = subtotal * discountRate;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryFee = subtotal === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : 6;
  const total = afterDiscount + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - afterDiscount);
  const progressPct = Math.min(100, (afterDiscount / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === 'BLISS15' || cleaned === 'WELCOME10') {
      onApplyPromo(cleaned);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Try code BLISS15 (15% off) or WELCOME10 (10% off).');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A1C16]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl flex flex-col border-l border-[#E6DAD0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8DDD0] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C85A53]" />
            <h2 className="font-display text-xl font-semibold text-[#2A1C16]">
              Your Bakery Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 rounded-full hover:bg-[#F3EBE0] text-[#5E483E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F7F1E8] border-b border-[#E8DDD0]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4B372E] mb-2">
              <Truck className="w-4 h-4 text-[#C85A53] shrink-0" />
              {remainingForFreeDelivery === 0 ? (
                <span className="text-[#3F5E43] font-semibold">
                  You unlocked FREE chilled local delivery!
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#2A1C16]">${remainingForFreeDelivery.toFixed(2)}</strong> more for free local delivery
                </span>
              )}
            </div>
            <div className="h-2 rounded-full bg-[#E5D7C8] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C85A53] to-[#C98A3D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F2EAE0] flex items-center justify-center text-[#C85A53] mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-display text-xl font-semibold text-[#2A1C16]">Your bag is empty</p>
              <p className="text-sm text-[#6E564A] mt-1.5 max-w-xs">
                Fill your box with warm butter croissants, macarons, or design a custom celebration cake.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-[#2A1C16] hover:bg-[#C85A53] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Explore the Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartItemId}
                className="bg-white rounded-2xl p-3.5 border border-[#EAE0D5] flex gap-3.5 shadow-2xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#EDE3D8]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-sm text-[#2A1C16] leading-snug">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#9B8578] hover:text-[#C85A53] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[#7D6659] mt-0.5">{item.optionLabel}</p>

                  {item.customDetails && (
                    <div className="mt-1.5 text-[11px] text-[#5E483E] bg-[#FAF6F0] rounded-lg px-2.5 py-1.5 space-y-0.5 border border-[#EDE3D8]">
                      <p>Filling: {item.customDetails.filling}</p>
                      <p>Recipe: {item.customDetails.dietary}</p>
                      {item.customDetails.inscription && (
                        <p className="italic text-[#C85A53]">
                          Plaque: &ldquo;{item.customDetails.inscription}&rdquo;
                        </p>
                      )}
                    </div>
                  )}

                  {item.giftNote && (
                    <p className="mt-1.5 text-[11px] italic text-[#856B5D] bg-[#FAF6F0] px-2 py-1 rounded-md">
                      Note: &ldquo;{item.giftNote}&rdquo;
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#E2D5C8] rounded-lg bg-[#FDFBF7]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                        className="p-1.5 text-[#4B372E] hover:text-[#C85A53] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold text-[#2A1C16]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                        className="p-1.5 text-[#4B372E] hover:text-[#C85A53] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-semibold text-sm text-[#2A1C16]">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#E8DDD0] bg-white px-6 py-5 space-y-4">
            {/* Promo Code Form */}
            {promoCode ? (
              <div className="flex items-center justify-between bg-[#EBF2EC] text-[#3F5E43] px-3.5 py-2 rounded-xl text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  Code {promoCode} applied ({Math.round(discountRate * 100)}% off)
                </span>
                <button
                  type="button"
                  onClick={() => onApplyPromo(null)}
                  className="underline hover:text-[#2A1C16] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError('');
                    }}
                    placeholder="Promo code (e.g. BLISS15)"
                    aria-label="Promo code"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#E2D5C8] text-xs text-[#2A1C16] focus:outline-none focus:border-[#C85A53]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#F5EFE6] hover:bg-[#E9DDCF] text-[#2A1C16] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoError && <p className="text-[11px] text-[#C85A53] mt-1">{promoError}</p>}
              </div>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-sm text-[#5E483E]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#2A1C16]">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#3F5E43]">
                  <span>Discount ({promoCode})</span>
                  <span>−${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Local Courier Delivery</span>
                <span className="font-medium text-[#2A1C16]">
                  {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#F0E6DA] text-base font-bold text-[#2A1C16]">
                <span>Estimated Total</span>
                <span className="font-display text-xl">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C85A53] hover:bg-[#A9443E] text-white font-semibold py-3.5 rounded-full shadow-md shadow-[#C85A53]/20 transition-all cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
