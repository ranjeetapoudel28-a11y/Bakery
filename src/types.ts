export type CategoryId =
  | 'all'
  | 'cakes'
  | 'pastries'
  | 'macarons'
  | 'cupcakes'
  | 'breads';

export type DietaryTag = 'Vegan' | 'Gluten-Free' | 'Nut-Free';

export interface ProductOption {
  label: string;
  priceDelta: number;
}

export interface BakeryProduct {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  rating: number;
  reviewsCount: number;
  badge?: 'Best Seller' | 'New' | 'Chef Pick' | 'Limited';
  dietary: DietaryTag[];
  allergens: string[];
  prepTime: string;
  options: ProductOption[];
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  image: string;
  optionLabel: string;
  unitPrice: number;
  quantity: number;
  giftNote?: string;
  isCustomCake?: boolean;
  customDetails?: {
    size: string;
    sponge: string;
    filling: string;
    dietary: string;
    inscription?: string;
  };
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
