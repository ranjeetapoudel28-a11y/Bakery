import React, { useState } from 'react';
import { Award, Check, Flame, Quote, Sparkles, Star, Wheat } from 'lucide-react';
import { TESTIMONIALS } from '../data/bakeryData';

export const BrandStoryAndReviews: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Craft & Ingredients Section */}
      <section id="craft" className="py-16 sm:py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/4]">
                <img
                  src="/images/croissants.jpg"
                  alt="Golden laminated croissants and pain au chocolat on ceramic plate"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#2A1C16]/90 backdrop-blur-sm text-[#FDFBF7] p-4 rounded-2xl">
                  <p className="font-display text-lg font-medium">
                    &ldquo;Patience is our secret ingredient.&rdquo;
                  </p>
                  <p className="text-xs text-[#DFCBBB] mt-1">
                    — Camille Laurent, Head Pastry Chef at Sugar Bliss
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C85A53]">
                  The Sugar Bliss Standard
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1C16] mt-1">
                  Why Every Crumb Tastes Different
                </h2>
                <p className="text-[#5E483E] mt-3 leading-relaxed">
                  We bake the slow, honest way—no frozen doughs, artificial flavorings, or shortening.
                  Every morning batch begins three days prior with wild fermentation and cold butter lamination.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#F7F1E8] rounded-2xl p-5 border border-[#EAE0D3]">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#C85A53] flex items-center justify-center shadow-xs mb-3">
                    <Wheat className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#2A1C16]">
                    Stone-Milled Flour
                  </h3>
                  <p className="text-xs text-[#5E483E] mt-1.5 leading-relaxed">
                    Organic regional grains milled fresh for deep nutty aroma and delicate structure.
                  </p>
                </div>

                <div className="bg-[#F7F1E8] rounded-2xl p-5 border border-[#EAE0D3]">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#C98A3D] flex items-center justify-center shadow-xs mb-3">
                    <Flame className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#2A1C16]">
                    Small-Batch Ovens
                  </h3>
                  <p className="text-xs text-[#5E483E] mt-1.5 leading-relaxed">
                    Baked in stone deck ovens starting at 5:00 AM for blistered crusts and tender crumb.
                  </p>
                </div>

                <div className="bg-[#F7F1E8] rounded-2xl p-5 border border-[#EAE0D3]">
                  <span className="w-10 h-10 rounded-xl bg-white text-[#527356] flex items-center justify-center shadow-xs mb-3">
                    <Award className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#2A1C16]">
                    Cultured Butter
                  </h3>
                  <p className="text-xs text-[#5E483E] mt-1.5 leading-relaxed">
                    84% butterfat European-style Normandy butter folded into every croissant and tart.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="py-16 sm:py-20 bg-[#2A1C16] text-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F4D9B6]">
                Sweet Words
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
                Loved by Neighborhood Sweet Tooths
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
              <Star className="w-4 h-4 text-[#F4D9B6] fill-current" />
              <span className="font-semibold">4.9 Average</span>
              <span className="text-[#D4C3B6]">• 1,400+ Verified Orders</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="bg-white/7 border border-white/12 rounded-3xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1 text-[#F4D9B6]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-white/25" />
                  </div>
                  <p className="text-sm sm:text-base text-[#F7EFE6] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="font-semibold text-sm text-white">{review.name}</p>
                  <p className="text-xs text-[#D4C3B6]">
                    {review.occasion} • Ordered {review.item}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Promo Banner */}
          <div className="mt-14 bg-gradient-to-r from-[#C85A53] to-[#B04842] rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#FDE5D9]">
                <Sparkles className="w-3.5 h-3.5" />
                Join the Morning Bake Club
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
                Get 10% off your first box &amp; early seasonal drop access
              </h3>
            </div>

            {subscribed ? (
              <div className="bg-white/18 backdrop-blur-sm border border-white/30 rounded-2xl px-5 py-4 text-white flex items-center gap-3">
                <Check className="w-5 h-5 text-[#BCE3C0] shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold">You&apos;re in the Bake Club!</p>
                  <p className="text-white/90">
                    Use code <span className="font-bold underline">WELCOME10</span> in your bag.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  aria-label="Email address for Sugar Bliss newsletter"
                  className="px-4 py-3 rounded-full bg-white text-[#2A1C16] placeholder:text-[#8D7466] text-sm w-full sm:w-64 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#2A1C16] hover:bg-[#1D120E] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  Unlock 10% Off
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
