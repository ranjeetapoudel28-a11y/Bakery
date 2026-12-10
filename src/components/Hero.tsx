import React from 'react';
import { ArrowRight, Clock, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { BakeryProduct } from '../types';

interface HeroProps {
  featuredProduct: BakeryProduct;
  onQuickAddFeatured: (product: BakeryProduct) => void;
}

export const Hero: React.FC<HeroProps> = ({ featuredProduct, onQuickAddFeatured }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F0E6] via-[#FAF6F0] to-[#FDFBF7] pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Subtle decorative radial glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C85A53]/8 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-[#C98A3D]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6 animate-fade-slide-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E6DAD0] shadow-xs text-xs sm:text-sm font-medium text-[#5E483E]">
              <span className="flex items-center gap-0.5 text-[#C98A3D]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span>4.9/5 Rating across 1,400+ local celebrations</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#2A1C16] leading-[1.08]">
              Handcrafted Daily.{' '}
              <span className="italic font-normal text-[#C85A53]">Sweetened with Bliss.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E483E] max-w-xl leading-relaxed">
              Small-batch French pastries, celebration layer cakes, and naturally leavened sourdough
              baked before sunrise with grass-fed Normandy butter and organic seasonal berries.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-[#C85A53] hover:bg-[#A9443E] text-white font-semibold px-6 py-3.5 rounded-full shadow-md shadow-[#C85A53]/20 transition-all hover:-translate-y-0.5"
              >
                Shop Today&apos;s Bake
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#custom-cake"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F5EFE6] text-[#2A1C16] font-semibold px-6 py-3.5 rounded-full border border-[#DECFC0] transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#C98A3D]" />
                Design a Custom Cake
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E6DAD0]">
              <div className="flex items-center gap-2.5 text-sm text-[#4B372E]">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E8DDD0] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-[#C85A53]" />
                </span>
                <div>
                  <p className="font-semibold text-[#2A1C16] leading-tight">Same-Day Delivery</p>
                  <p className="text-xs text-[#7D6659]">Chilled local courier</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#4B372E]">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E8DDD0] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#C98A3D]" />
                </span>
                <div>
                  <p className="font-semibold text-[#2A1C16] leading-tight">5:00 AM Ovens</p>
                  <p className="text-xs text-[#7D6659]">Never frozen or shipped</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#4B372E]">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E8DDD0] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#527356]" />
                </span>
                <div>
                  <p className="font-semibold text-[#2A1C16] leading-tight">Real Ingredients</p>
                  <p className="text-xs text-[#7D6659]">Vegan &amp; GF options</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#2A1C16]/12 border-4 border-white aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4]">
              <img
                src="/images/hero-bakery.jpg"
                alt="Sugar Bliss morning bakery spread featuring raspberry vanilla bean cake, butter croissants, macarons, and berry tartlet"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1C16]/35 via-transparent to-transparent" />

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 bg-[#FDFBF7]/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#2A1C16] shadow-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#527356] animate-pulse" />
                Morning Batch Live Now
              </div>
            </div>

            {/* Floating Quick-Add Spotlight Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 lg:left-6 lg:right-auto lg:w-88 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-[#EDE2D6] flex items-center gap-3.5 animate-float-slow">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E8DDD0]"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#C85A53]">
                  Baker&apos;s Spotlight
                </span>
                <p className="font-display font-semibold text-sm text-[#2A1C16] truncate">
                  {featuredProduct.name}
                </p>
                <p className="text-xs text-[#6E564A]">
                  From <span className="font-semibold text-[#2A1C16]">${featuredProduct.price}</span> •{' '}
                  {featuredProduct.rating} ★
                </p>
              </div>
              <button
                type="button"
                onClick={() => onQuickAddFeatured(featuredProduct)}
                className="shrink-0 bg-[#2A1C16] hover:bg-[#C85A53] text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                + Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
