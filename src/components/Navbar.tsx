import React, { useState } from 'react';
import { Heart, Menu, ShoppingBag, Sparkles, X, Check } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  showWishlistOnly: boolean;
  onToggleWishlistFilter: () => void;
  onOpenCart: () => void;
  onNotify: (msg: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartSubtotal,
  wishlistCount,
  showWishlistOnly,
  onToggleWishlistFilter,
  onOpenCart,
  onNotify,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText('BLISS15').catch(() => {});
    setCopiedCode(true);
    onNotify('Promo code BLISS15 copied! Apply at checkout for 15% off.');
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Custom Cake', href: '#custom-cake' },
    { label: 'Our Craft', href: '#craft' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement Bar */}
      <div className="bg-[#2A1C16] text-[#FDFBF7] text-xs sm:text-sm py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[#F4D9B6]">
            <Sparkles className="w-3.5 h-3.5" />
            Baked fresh at 5:00 AM daily
          </span>
          <span className="hidden sm:inline text-[#8D7466]">•</span>
          <span>Free local courier delivery over $45</span>
          <span className="hidden sm:inline text-[#8D7466]">•</span>
          <button
            type="button"
            onClick={handleCopyPromo}
            className="inline-flex items-center gap-1 font-semibold underline decoration-[#C85A53] underline-offset-4 hover:text-[#F4D9B6] transition-colors cursor-pointer"
          >
            {copiedCode ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#88C091]" />
                Code BLISS15 copied
              </>
            ) : (
              'Use code BLISS15 for 15% off'
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-[#FDFBF7]/92 backdrop-blur-md border-b border-[#E8DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 -ml-2 rounded-full text-[#2A1C16] hover:bg-[#F2EAE0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-full bg-[#C85A53] text-[#FDFBF7] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Z" />
                <path d="M5 14c0-3 2.5-5 7-5s7 2 7 5" />
                <path d="M12 5c1.2-1.5 2.5-1.5 2.5-.2 0 1.4-1.5 2.2-2.5 3.2-1-1-2.5-1.8-2.5-3.2C9.5 3.5 10.8 3.5 12 5Z" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <div className="leading-none">
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#2A1C16]">
                Sugar Bliss
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#856B5D] font-medium mt-0.5">
                Artisanal Patisserie
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4B372E] hover:text-[#C85A53] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#C85A53] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                onToggleWishlistFilter();
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              aria-label="Filter saved favorites"
              title={showWishlistOnly ? 'Showing saved favorites' : 'View saved favorites'}
              className={`relative p-2.5 rounded-full border transition-all cursor-pointer ${
                showWishlistOnly
                  ? 'bg-[#C85A53] text-white border-[#C85A53]'
                  : 'border-[#E6DAD0] text-[#4B372E] hover:border-[#C85A53] hover:text-[#C85A53] bg-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${showWishlistOnly ? 'fill-current' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#2A1C16] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2.5 bg-[#2A1C16] hover:bg-[#3F2B22] text-[#FDFBF7] px-3.5 sm:px-4 py-2.5 rounded-full text-sm font-medium shadow-sm transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4D9B6]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#C85A53] text-white text-xs font-bold">
                {cartCount}
              </span>
              {cartSubtotal > 0 && (
                <span className="hidden lg:inline text-xs text-[#E8D7C5] border-l border-white/20 pl-2">
                  ${cartSubtotal.toFixed(2)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E8DDD0] bg-[#FDFBF7] px-4 py-4 space-y-2 animate-fade-slide-up">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-[#2A1C16] hover:bg-[#F2EAE0] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
