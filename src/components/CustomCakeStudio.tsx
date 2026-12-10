import React, { useMemo, useState } from 'react';
import { Cake, Check, Sparkles } from 'lucide-react';
import { CUSTOM_CAKE_CONFIG } from '../data/bakeryData';
import { CartItem } from '../types';

interface CustomCakeStudioProps {
  onAddCustomCake: (item: CartItem) => void;
}

export const CustomCakeStudio: React.FC<CustomCakeStudioProps> = ({ onAddCustomCake }) => {
  const [sizeId, setSizeId] = useState(CUSTOM_CAKE_CONFIG.sizes[1].id);
  const [spongeId, setSpongeId] = useState(CUSTOM_CAKE_CONFIG.sponges[0].id);
  const [fillingId, setFillingId] = useState(CUSTOM_CAKE_CONFIG.fillings[1].id);
  const [dietaryId, setDietaryId] = useState(CUSTOM_CAKE_CONFIG.dietary[0].id);
  const [inscription, setInscription] = useState('Happy Birthday!');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize =
    CUSTOM_CAKE_CONFIG.sizes.find((s) => s.id === sizeId) ?? CUSTOM_CAKE_CONFIG.sizes[0];
  const selectedSponge =
    CUSTOM_CAKE_CONFIG.sponges.find((s) => s.id === spongeId) ?? CUSTOM_CAKE_CONFIG.sponges[0];
  const selectedFilling =
    CUSTOM_CAKE_CONFIG.fillings.find((f) => f.id === fillingId) ?? CUSTOM_CAKE_CONFIG.fillings[0];
  const selectedDietary =
    CUSTOM_CAKE_CONFIG.dietary.find((d) => d.id === dietaryId) ?? CUSTOM_CAKE_CONFIG.dietary[0];

  const totalPrice = useMemo(
    () =>
      selectedSize.price +
      selectedSponge.price +
      selectedFilling.price +
      selectedDietary.price,
    [selectedSize, selectedSponge, selectedFilling, selectedDietary]
  );

  const isTwoTier = selectedSize.id === '2-tier';

  const handleAddCustomCake = () => {
    const cleanInscription = inscription.trim();
    const customItem: CartItem = {
      cartItemId: `custom-cake-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: 'custom-celebration-cake',
      name: `Custom ${selectedSponge.label} Cake`,
      image: '/images/berry-cake.jpg',
      optionLabel: `${selectedSize.label} (${selectedSize.serves})`,
      unitPrice: totalPrice,
      quantity: 1,
      isCustomCake: true,
      customDetails: {
        size: selectedSize.label,
        sponge: selectedSponge.label,
        filling: selectedFilling.label,
        dietary: selectedDietary.label,
        inscription: cleanInscription || undefined,
      },
    };
    onAddCustomCake(customItem);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section id="custom-cake" className="py-16 sm:py-24 bg-[#F5EFE6] border-y border-[#E6DAD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-[#C85A53]">
            <Sparkles className="w-3.5 h-3.5" />
            Bespoke Cake Studio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1C16] mt-2">
            Design Your Celebration Cake
          </h2>
          <p className="text-[#5E483E] mt-2 text-sm sm:text-base">
            Pick your tiers, sponge, and artisanal filling—preview your custom creation live before adding it to your bag.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E5D9CC] shadow-xl shadow-[#2A1C16]/6 overflow-hidden grid lg:grid-cols-12">
          {/* Left Live Preview Panel */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#FAF6F0] to-[#EFE5D8] p-8 flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-[#E8DDD0]">
            <div className="w-full flex items-center justify-between text-xs text-[#6E564A]">
              <span className="font-semibold uppercase tracking-wider">Live Cake Preview</span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-[#E2D5C8] font-medium text-[#2A1C16]">
                {selectedSize.serves}
              </span>
            </div>

            {/* Interactive SVG Cake Visualization */}
            <div className="w-full max-w-[300px] my-6">
              <svg viewBox="0 0 320 300" className="w-full h-auto drop-shadow-lg" aria-hidden="true">
                {/* Pedestal Stand */}
                <path d="M126 244 L194 244 L208 274 C180 284 140 284 112 274 Z" fill="#E6DCD0" />
                <ellipse cx="160" cy="242" rx="116" ry="22" fill="#FBF8F3" stroke="#D7C9BA" strokeWidth="2" />

                {/* Bottom Tier */}
                <path
                  d="M66 146 L66 228 C66 244 254 244 254 228 L254 146 Z"
                  fill={selectedFilling.frostColor}
                  stroke="#DFD2C4"
                  strokeWidth="1.5"
                />
                {/* Semi-naked sponge peek stripes */}
                <path
                  d="M66 172 Q160 185 254 172"
                  stroke={selectedSponge.color}
                  strokeWidth="7"
                  fill="none"
                  opacity="0.88"
                />
                <path
                  d="M66 202 Q160 215 254 202"
                  stroke={selectedSponge.color}
                  strokeWidth="7"
                  fill="none"
                  opacity="0.88"
                />
                <ellipse cx="160" cy="146" rx="94" ry="18" fill={selectedFilling.frostColor} stroke="#DFD2C4" strokeWidth="1.5" />

                {/* Optional Second Tier */}
                {isTwoTier && (
                  <g>
                    <path
                      d="M98 82 L98 140 C98 152 222 152 222 140 L222 82 Z"
                      fill={selectedFilling.frostColor}
                      stroke="#DFD2C4"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M98 112 Q160 122 222 112"
                      stroke={selectedSponge.color}
                      strokeWidth="5.5"
                      fill="none"
                      opacity="0.88"
                    />
                    <ellipse cx="160" cy="82" rx="62" ry="13" fill={selectedFilling.frostColor} stroke="#DFD2C4" strokeWidth="1.5" />
                  </g>
                )}

                {/* Fresh Berries & Rose Crown */}
                <g transform={isTwoTier ? 'translate(0, -64)' : 'translate(0, 0)'}>
                  <circle cx="132" cy="140" r="10" fill="#C83E4D" />
                  <circle cx="148" cy="134" r="11" fill="#B52B3C" />
                  <circle cx="164" cy="141" r="10" fill="#D44C5B" />
                  <circle cx="182" cy="136" r="10" fill="#B52B3C" />
                  <circle cx="158" cy="127" r="9" fill="#C83E4D" />
                  {/* Mint leaves */}
                  <path d="M116 142 Q122 126 136 135 Q125 144 116 142 Z" fill="#527356" />
                  <path d="M188 140 Q198 124 204 138 Q194 146 188 140 Z" fill="#527356" />
                </g>

                {/* Chocolate Plaque with Live Inscription */}
                <rect x="92" y="182" width="136" height="32" rx="8" fill="#2A1C16" opacity="0.92" />
                <text
                  x="160"
                  y="202"
                  textAnchor="middle"
                  fill="#F7E4CA"
                  fontSize="11"
                  fontFamily="Fraunces, Georgia, serif"
                  fontStyle="italic"
                >
                  {(inscription.trim() || 'Sugar Bliss').slice(0, 24)}
                </text>
              </svg>
            </div>

            {/* Live Config Summary */}
            <div className="w-full bg-white/90 rounded-2xl p-4 border border-[#E5D9CC] space-y-1.5 text-xs text-[#5E483E]">
              <div className="flex justify-between">
                <span>Sponge:</span>
                <span className="font-semibold text-[#2A1C16]">{selectedSponge.label}</span>
              </div>
              <div className="flex justify-between">
                <span>Filling &amp; Frosting:</span>
                <span className="font-semibold text-[#2A1C16]">{selectedFilling.label}</span>
              </div>
              <div className="flex justify-between">
                <span>Recipe:</span>
                <span className="font-semibold text-[#2A1C16]">{selectedDietary.label}</span>
              </div>
            </div>
          </div>

          {/* Right Configurator Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            {/* Step 1: Size */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2.5">
                1. Choose Size &amp; Tiers
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CUSTOM_CAKE_CONFIG.sizes.map((size) => {
                  const active = size.id === sizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2A1C16] text-white border-[#2A1C16] shadow-sm'
                          : 'bg-[#FDFBF7] text-[#2A1C16] border-[#E5D9CC] hover:border-[#C85A53]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{size.label}</span>
                      <span className={`block text-[11px] mt-0.5 ${active ? 'text-[#E8D7C5]' : 'text-[#7D6659]'}`}>
                        {size.serves}
                      </span>
                      <span className={`block text-xs font-bold mt-1.5 ${active ? 'text-[#F4D9B6]' : 'text-[#C85A53]'}`}>
                        ${size.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Sponge */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2.5">
                2. Select Sponge Flavor
              </h3>
              <div className="flex flex-wrap gap-2">
                {CUSTOM_CAKE_CONFIG.sponges.map((sponge) => {
                  const active = sponge.id === spongeId;
                  return (
                    <button
                      key={sponge.id}
                      type="button"
                      onClick={() => setSpongeId(sponge.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2A1C16] text-white border-[#2A1C16]'
                          : 'bg-white text-[#2A1C16] border-[#E2D5C8] hover:border-[#C85A53]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: sponge.color }}
                      />
                      <span>{sponge.label}</span>
                      {sponge.price > 0 && (
                        <span className={active ? 'text-[#F4D9B6]' : 'text-[#856B5D]'}>
                          +${sponge.price}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Filling */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2.5">
                3. Pick Filling &amp; Frosting
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {CUSTOM_CAKE_CONFIG.fillings.map((filling) => {
                  const active = filling.id === fillingId;
                  return (
                    <button
                      key={filling.id}
                      type="button"
                      onClick={() => setFillingId(filling.id)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C85A53] text-white border-[#C85A53]'
                          : 'bg-white text-[#2A1C16] border-[#E2D5C8] hover:border-[#C85A53]'
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: filling.frostColor }}
                        />
                        {filling.label}
                      </span>
                      <span className="text-xs font-semibold">
                        {filling.price > 0 ? `+$${filling.price}` : 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Dietary + Inscription */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2">
                  4. Dietary Preference
                </h3>
                <select
                  value={dietaryId}
                  onChange={(e) => setDietaryId(e.target.value)}
                  aria-label="Dietary preference for custom cake"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm font-medium text-[#2A1C16] focus:outline-none focus:border-[#C85A53] cursor-pointer"
                >
                  {CUSTOM_CAKE_CONFIG.dietary.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label} {d.price > 0 ? `(+$${d.price})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="cake-inscription"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5E483E] mb-2"
                >
                  5. Chocolate Plaque Inscription
                </label>
                <input
                  id="cake-inscription"
                  type="text"
                  maxLength={24}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="Happy Birthday Maya!"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D5C8] text-sm text-[#2A1C16] focus:outline-none focus:border-[#C85A53]"
                />
              </div>
            </div>

            {/* Price & Add CTA */}
            <div className="pt-4 border-t border-[#EDE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#7D6659] block">Custom Cake Total</span>
                <span className="font-display text-3xl font-semibold text-[#2A1C16]">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomCake}
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white shadow-md transition-all cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#527356]'
                    : 'bg-[#2A1C16] hover:bg-[#C85A53]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added Custom Cake to Bag!
                  </>
                ) : (
                  <>
                    <Cake className="w-4 h-4" />
                    Add Custom Cake to Bag
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
