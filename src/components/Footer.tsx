import React from 'react';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F140F] text-[#E6D9CC] pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#C85A53] text-white flex items-center justify-center font-display font-bold">
                S
              </span>
              <span className="font-display text-2xl font-semibold text-white">Sugar Bliss</span>
            </div>
            <p className="text-xs sm:text-sm text-[#BBA999] leading-relaxed">
              Small-batch patisserie, celebration cakes, and heritage sourdough crafted fresh before sunrise every day.
            </p>
          </div>

          {/* Visit Us */}
          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-white">Flagship Bakery</h3>
            <p className="flex items-start gap-2 text-xs sm:text-sm text-[#BBA999]">
              <MapPin className="w-4 h-4 text-[#C85A53] shrink-0 mt-0.5" />
              214 Rosewater Lane, Suite 102
            </p>
            <p className="flex items-start gap-2 text-xs sm:text-sm text-[#BBA999]">
              <Clock className="w-4 h-4 text-[#C85A53] shrink-0 mt-0.5" />
              Tue–Sun: 7:00 AM – 6:30 PM
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-white">Catering &amp; Custom Cakes</h3>
            <p className="flex items-center gap-2 text-xs sm:text-sm text-[#BBA999]">
              <Phone className="w-4 h-4 text-[#C85A53] shrink-0" />
              (555) 392-8840
            </p>
            <p className="flex items-center gap-2 text-xs sm:text-sm text-[#BBA999]">
              <Mail className="w-4 h-4 text-[#C85A53] shrink-0" />
              hello@sugarblissbakery.com
            </p>
          </div>

          {/* Quick Nav */}
          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-white">Explore</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#BBA999]">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Today&apos;s Menu
                </a>
              </li>
              <li>
                <a href="#custom-cake" className="hover:text-white transition-colors">
                  Custom Cake Studio
                </a>
              </li>
              <li>
                <a href="#craft" className="hover:text-white transition-colors">
                  Ingredients &amp; Craft
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Customer Love
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9C8979]">
          <p>© {new Date().getFullYear()} Sugar Bliss Artisanal Bakery. All rights reserved.</p>
          <span className="inline-flex items-center gap-1.5 text-[#BBA999]">
            <Instagram className="w-3.5 h-3.5 text-[#C85A53]" />
            @sugarbliss.patisserie
          </span>
        </div>
      </div>
    </footer>
  );
};
