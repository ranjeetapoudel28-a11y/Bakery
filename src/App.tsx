import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BAKERY_PRODUCTS } from './data/bakeryData';
import { BakeryProduct, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { ProductModal } from './components/ProductModal';
import { CustomCakeStudio } from './components/CustomCakeStudio';
import { BrandStoryAndReviews } from './components/BrandStoryAndReviews';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

const STORAGE_CART_KEY = 'sugar_bliss_cart_v1';
const STORAGE_WISHLIST_KEY = 'sugar_bliss_wishlist_v1';

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [activeProduct, setActiveProduct] = useState<BakeryProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const showNotification = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2800);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: BakeryProduct,
    optionIndex = 0,
    quantity = 1,
    giftNote?: string
  ) => {
    const option = product.options[optionIndex] ?? product.options[0];
    const unitPrice = product.price + (option?.priceDelta ?? 0);
    const key = `${product.id}__${option.label}__${giftNote ?? ''}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartItemId === key);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId: key,
          productId: product.id,
          name: product.name,
          image: product.image,
          optionLabel: option.label,
          unitPrice,
          quantity,
          giftNote,
        },
      ];
    });
    showNotification(`Added ${product.name} to your bag.`);
  };

  const handleAddCustomCake = (customItem: CartItem) => {
    setCart((prev) => [...prev, customItem]);
    showNotification(`Added your custom ${customItem.optionLabel} cake to the bag!`);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#2A1C16]">
      <Navbar
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        wishlistCount={wishlist.length}
        showWishlistOnly={showWishlistOnly}
        onToggleWishlistFilter={() => setShowWishlistOnly((p) => !p)}
        onOpenCart={() => setIsCartOpen(true)}
        onNotify={showNotification}
      />

      <main className="flex-1">
        <Hero
          featuredProduct={BAKERY_PRODUCTS[0]}
          onQuickAddFeatured={(product) => handleAddToCart(product, 0, 1)}
        />

        <CatalogSection
          wishlist={wishlist}
          showWishlistOnly={showWishlistOnly}
          onToggleWishlistFilter={() => setShowWishlistOnly((p) => !p)}
          onToggleWishlist={toggleWishlist}
          onQuickAdd={(product) => handleAddToCart(product, 0, 1)}
          onOpenProduct={(product) => setActiveProduct(product)}
        />

        <CustomCakeStudio onAddCustomCake={handleAddCustomCake} />

        <BrandStoryAndReviews />
      </main>

      <Footer />

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          isWishlisted={wishlist.includes(activeProduct.id)}
          onToggleWishlist={toggleWishlist}
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {isCheckoutOpen && (
        <CheckoutModal
          items={cart}
          promoCode={promoCode}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderComplete={() => {
            setCart([]);
            setPromoCode(null);
          }}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#2A1C16] text-white px-5 py-3 rounded-full shadow-xl border border-white/15 flex items-center gap-2 text-sm font-medium animate-fade-slide-up"
        >
          <span className="w-5 h-5 rounded-full bg-[#527356] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
