import React, { useState } from 'react';
import { Calendar, CheckCircle2, CreditCard, MapPin, Store, Truck, X } from 'lucide-react';
import { CartItem } from '../types';
import { FREE_DELIVERY_THRESHOLD, getDiscountRate } from './CartDrawer';

interface CheckoutModalProps {
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  items,
  promoCode,
  onClose,
  onOrderComplete,
}) => {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [timeSlot, setTimeSlot] = useState('Today, 2:00 PM – 5:00 PM');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple-pay' | 'pickup-pay'>('card');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
  } | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = subtotal * getDiscountRate(promoCode);
  const afterDiscount = Math.max(0, subtotal - discount);
  const deliveryFee =
    fulfillment === 'pickup' || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : 6;
  const total = afterDiscount + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `SB-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    setConfirmedOrder({ orderNumber, total, itemCount });
    onOrderComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A1C16]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E6DAD0] animate-fade-slide-up">
        {confirmedOrder ? (
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#EBF2EC] text-[#527356] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C85A53]">
                Order Confirmed
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#2A1C16] mt-1">
                Thank You, {fullName || 'Sweet Friend'}!
              </h2>
              <p className="text-sm text-[#5E483E] mt-2">
                Our bakers have received order{' '}
                <span className="font-bold text-[#2A1C16]">#{confirmedOrder.orderNumber}</span>.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#EAE0D5] text-left text-sm space-y-2.5 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-[#7D6659]">Fulfillment:</span>
                <span className="font-semibold text-[#2A1C16]">
                  {fulfillment === 'delivery' ? 'Chilled Local Delivery' : 'Bakery Pickup'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D6659]">Scheduled Window:</span>
                <span className="font-semibold text-[#2A1C16]">{timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D6659]">
                  {fulfillment === 'delivery' ? 'Destination:' : 'Pickup Location:'}
                </span>
                <span className="font-semibold text-[#2A1C16] text-right">
                  {fulfillment === 'delivery' ? address : '214 Rosewater Lane'}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#F0E6DA]">
                <span className="text-[#7D6659]">
                  Total Paid ({confirmedOrder.itemCount} items):
                </span>
                <span className="font-display text-lg font-bold text-[#C85A53]">
                  ${confirmedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#856B5D]">
              A confirmation receipt has been prepared for {email || 'your email'} (demo storefront preview).
            </p>

            <button
              type="button"
              onClick={onClose}
              className="bg-[#2A1C16] hover:bg-[#C85A53] text-white font-semibold px-8 py-3 rounded-full transition-colors cursor-pointer"
            >
              Back to Sugar Bliss
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8DDD0]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#2A1C16]">
                  Complete Your Bakery Order
                </h2>
                <p className="text-xs text-[#7D6659] mt-0.5">
                  Demo checkout — no real charge will be made.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close checkout"
                className="p-2 rounded-full hover:bg-[#EFE5D8] text-[#5E483E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Fulfillment Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  fulfillment === 'delivery'
                    ? 'bg-[#2A1C16] text-white border-[#2A1C16]'
                    : 'bg-white text-[#2A1C16] border-[#E2D5C8]'
                }`}
              >
                <Truck className="w-5 h-5 text-[#C85A53] shrink-0" />
                <div>
                  <span className="block text-sm font-semibold">Local Delivery</span>
                  <span className={`text-xs ${fulfillment === 'delivery' ? 'text-[#DFCBBB]' : 'text-[#7D6659]'}`}>
                    {afterDiscount >= FREE_DELIVERY_THRESHOLD ? 'Free over $45' : '$6.00 courier'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  fulfillment === 'pickup'
                    ? 'bg-[#2A1C16] text-white border-[#2A1C16]'
                    : 'bg-white text-[#2A1C16] border-[#E2D5C8]'
                }`}
              >
                <Store className="w-5 h-5 text-[#F4D9B6] shrink-0" />
                <div>
                  <span className="block text-sm font-semibold">Bakery Pickup</span>
                  <span className={`text-xs ${fulfillment === 'pickup' ? 'text-[#DFCBBB]' : 'text-[#7D6659]'}`}>
                    Free • 214 Rosewater Ln
                  </span>
                </div>
              </button>
            </div>

            {/* Time Slot */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#C85A53]" />
                {fulfillment === 'delivery' ? 'Delivery Window' : 'Pickup Window'}
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm font-medium text-[#2A1C16] focus:outline-none focus:border-[#C85A53]"
              >
                <option>Today, 2:00 PM – 5:00 PM</option>
                <option>Tomorrow Morning, 8:00 AM – 11:00 AM</option>
                <option>Tomorrow Afternoon, 12:00 PM – 3:00 PM</option>
                <option>Weekend Brunch Batch, 8:30 AM – 11:30 AM</option>
              </select>
            </div>

            {/* Customer Details */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#5E483E] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya Lin"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm focus:outline-none focus:border-[#C85A53]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E483E] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm focus:outline-none focus:border-[#C85A53]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E483E] mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 234-5678"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm focus:outline-none focus:border-[#C85A53]"
                />
              </div>

              {fulfillment === 'delivery' ? (
                <div>
                  <label className="block text-xs font-semibold text-[#5E483E] mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="742 Magnolia Ave, Apt 4B"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm focus:outline-none focus:border-[#C85A53]"
                  />
                </div>
              ) : (
                <div className="bg-[#F5EFE6] rounded-xl px-3.5 py-2.5 border border-[#E5D9CC] flex items-center gap-2 text-xs text-[#4B372E]">
                  <MapPin className="w-4 h-4 text-[#C85A53] shrink-0" />
                  <span>Pickup at 214 Rosewater Lane (Counter Express)</span>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2">
                <CreditCard className="w-3.5 h-3.5 text-[#C85A53]" />
                Payment Method (Demo Preview)
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'card', label: 'Credit Card' },
                  { id: 'apple-pay', label: 'Apple Pay' },
                  { id: 'pickup-pay', label: 'Pay at Door' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as 'card' | 'apple-pay' | 'pickup-pay')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      paymentMethod === pm.id
                        ? 'bg-[#C85A53] text-white border-[#C85A53]'
                        : 'bg-white text-[#2A1C16] border-[#E2D5C8]'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="bg-[#F7F1E8] rounded-2xl p-4 border border-[#E8DDD0] space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5E483E]">
                <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#3F5E43]">
                  <span>Promo ({promoCode})</span>
                  <span>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5E483E]">
                <span>{fulfillment === 'delivery' ? 'Courier Delivery' : 'Bakery Pickup'}</span>
                <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E2D5C8] font-bold text-[#2A1C16] text-base">
                <span>Order Total</span>
                <span className="font-display text-xl">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#2A1C16] hover:bg-[#C85A53] text-white font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
            >
              Place Order — ${total.toFixed(2)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
