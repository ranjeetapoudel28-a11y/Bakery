import { BakeryProduct, CategoryId } from '../types';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Treats' },
  { id: 'cakes', label: 'Signature Cakes' },
  { id: 'pastries', label: 'Pastries & Tarts' },
  { id: 'macarons', label: 'Macarons' },
  { id: 'cupcakes', label: 'Cupcakes' },
  { id: 'breads', label: 'Artisan Bread' },
];

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  {
    id: 'raspberry-vanilla-cake',
    name: 'Raspberry Rose & Vanilla Bean Cake',
    category: 'cakes',
    price: 58,
    image: '/images/berry-cake.jpg',
    shortDescription:
      'Three velvet vanilla bean sponge layers filled with tart raspberry rose compote and whipped Swiss meringue buttercream.',
    fullDescription:
      'Our flagship celebration cake is baked each morning using organic Madagascar vanilla beans, cultured European butter, and local late-harvest raspberries folded into delicate rosewater compote. Finished in airy Swiss meringue buttercream and crowned with fresh berries.',
    rating: 4.9,
    reviewsCount: 184,
    badge: 'Best Seller',
    dietary: ['Nut-Free'],
    allergens: ['Wheat', 'Eggs', 'Dairy'],
    prepTime: 'Same-day pickup or delivery',
    options: [
      { label: '6" Petite (Serves 8)', priceDelta: 0 },
      { label: '8" Classic (Serves 14)', priceDelta: 18 },
      { label: '10" Celebration (Serves 24)', priceDelta: 38 },
    ],
  },
  {
    id: 'butter-croissants-box',
    name: 'Normandy Butter Croissants',
    category: 'pastries',
    price: 22,
    image: '/images/butter-croissants.jpg',
    shortDescription:
      '27 honeycomb-flaky layers laminated over 72 hours with grass-fed cultured Normandy butter.',
    fullDescription:
      'Cold-fermented for three full days and laminated with high-butterfat cultured butter for a shatteringly crisp golden crust and tender, aromatic crumb. Baked in small batches every two hours from dawn.',
    rating: 4.9,
    reviewsCount: 241,
    badge: 'Best Seller',
    dietary: ['Nut-Free'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    prepTime: 'Baked fresh at 5:30 AM',
    options: [
      { label: 'Box of 4', priceDelta: 0 },
      { label: 'Box of 8', priceDelta: 18 },
      { label: 'Brunch Box of 12', priceDelta: 34 },
    ],
  },
  {
    id: 'paris-macaron-coffret',
    name: 'Parisian Macaron Coffret',
    category: 'macarons',
    price: 28,
    image: '/images/macarons.jpg',
    shortDescription:
      'Hand-piped almond meringue shells in Pistachio, Salted Caramel, Raspberry Rose, and Tahitian Vanilla.',
    fullDescription:
      'Crisp, glossy shells with delicate ruffled feet and silky ganache centers. Naturally gluten-free and presented in our signature cream-and-rose keepsake ribbon box.',
    rating: 4.8,
    reviewsCount: 159,
    badge: 'Chef Pick',
    dietary: ['Gluten-Free'],
    allergens: ['Tree Nuts (Almond, Pistachio)', 'Eggs', 'Dairy'],
    prepTime: 'Ready for same-day gift delivery',
    options: [
      { label: 'Box of 8', priceDelta: 0 },
      { label: 'Box of 16', priceDelta: 24 },
      { label: 'Grand Box of 24', priceDelta: 44 },
    ],
  },
  {
    id: 'wild-berry-custard-tart',
    name: 'Wild Berry Crème Pâtissière Tart',
    category: 'pastries',
    price: 16,
    image: '/images/berry-tart.jpg',
    shortDescription:
      'Crisp sweet pâte sucrée shell filled with Madagascar vanilla pastry cream and glazed blackberries & raspberries.',
    fullDescription:
      'A classic French patisserie jewel: toasted almond-butter tart shell brushed with white chocolate to keep every bite crisp, layered with silky vanilla custard and hand-placed seasonal berries dusted in snow sugar.',
    rating: 4.9,
    reviewsCount: 112,
    badge: 'New',
    dietary: [],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Almonds'],
    prepTime: 'Ready today',
    options: [
      { label: 'Individual Tartlet Pair (2)', priceDelta: 0 },
      { label: 'Box of 4 Tartlets', priceDelta: 14 },
      { label: '9" Whole Sharing Tart', priceDelta: 28 },
    ],
  },
  {
    id: 'pain-au-chocolat-duo',
    name: 'Valrhona Pain au Chocolat Box',
    category: 'pastries',
    price: 26,
    image: '/images/pain-au-chocolat.jpg',
    shortDescription:
      'Flaky croissant pastry wrapped around dual batons of 70% dark Valrhona chocolate and dusted with sugar.',
    fullDescription:
      'Pairing our signature 72-hour laminated dough with rich single-origin dark chocolate batons that stay glossy and bittersweet inside a golden, buttery shell.',
    rating: 4.8,
    reviewsCount: 134,
    dietary: ['Nut-Free'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Soy'],
    prepTime: 'Warm out of the oven until 2 PM',
    options: [
      { label: 'Box of 4 (2 Croissants + 2 Pain au Chocolat)', priceDelta: 0 },
      { label: 'All Pain au Chocolat (Box of 4)', priceDelta: 2 },
      { label: 'Box of 8 Assorted', priceDelta: 22 },
    ],
  },
  {
    id: 'rose-lychee-macarons',
    name: 'Blush Rose & Vanilla Macarons',
    category: 'macarons',
    price: 24,
    image: '/images/rose-macarons.jpg',
    shortDescription:
      'Romantic limited-edition assortment featuring Damask rosewater lychee and double vanilla bean buttercream.',
    fullDescription:
      'Crafted for celebrations, showers, and thoughtful gifting. Each macaron is balanced with bright fruit acidity and floral lightness—never overly sweet.',
    rating: 4.7,
    reviewsCount: 89,
    badge: 'Limited',
    dietary: ['Gluten-Free'],
    allergens: ['Tree Nuts (Almond)', 'Eggs', 'Dairy'],
    prepTime: 'Same-day pickup or courier',
    options: [
      { label: 'Box of 6', priceDelta: 0 },
      { label: 'Box of 12', priceDelta: 20 },
    ],
  },
  {
    id: 'valrhona-hazelnut-cake',
    name: 'Dark Chocolate Hazelnut Torte',
    category: 'cakes',
    price: 64,
    image: '/images/choco-ganache-cake.svg',
    shortDescription:
      'Flourless Belgian 72% dark chocolate sponge drenched in silky espresso ganache, roasted hazelnuts, and gold leaf.',
    fullDescription:
      'Intensely fudgy yet remarkably light. Made with cold-pressed Piedmont hazelnuts, dark Dutch cocoa, and single-origin espresso ganache—naturally wheat-free and unforgettable for chocolate purists.',
    rating: 5.0,
    reviewsCount: 97,
    badge: 'Chef Pick',
    dietary: ['Gluten-Free'],
    allergens: ['Tree Nuts (Hazelnut)', 'Eggs', 'Dairy'],
    prepTime: 'Requires 4 hours notice',
    options: [
      { label: '6" Petite (Serves 8)', priceDelta: 0 },
      { label: '8" Classic (Serves 14)', priceDelta: 20 },
    ],
  },
  {
    id: 'cardamom-cinnamon-rolls',
    name: 'Brown-Butter Cardamom Brioche Rolls',
    category: 'pastries',
    price: 24,
    image: '/images/cinnamon-brioche.svg',
    shortDescription:
      'Pillow-soft brioche spirals baked with freshly ground green cardamom, Ceylon cinnamon, and vanilla bean glaze.',
    fullDescription:
      'Our weekend morning obsession—tender enriched brioche rolled with toasted brown butter, aromatic cardamom, and muscovado sugar, finished warm with whipped vanilla cream glaze.',
    rating: 4.9,
    reviewsCount: 176,
    badge: 'Best Seller',
    dietary: ['Nut-Free'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    prepTime: 'Served warm daily',
    options: [
      { label: 'Pan of 4', priceDelta: 0 },
      { label: 'Pan of 8', priceDelta: 20 },
    ],
  },
  {
    id: 'strawberry-champagne-cupcakes',
    name: 'Strawberry Rosewater Cupcake Flight',
    category: 'cupcakes',
    price: 28,
    image: '/images/strawberry-cupcakes.svg',
    shortDescription:
      'Plant-based almond-oat sponge filled with strawberry jam and swirled with velvety whipped botanical frosting.',
    fullDescription:
      '100% vegan and delightfully plush! Baked with cold-pressed coconut cream, fresh strawberry reduction, and crowned with fresh berries and natural berry-tinted buttercream.',
    rating: 4.8,
    reviewsCount: 108,
    badge: 'New',
    dietary: ['Vegan', 'Nut-Free'],
    allergens: ['Wheat'],
    prepTime: 'Same-day pickup or delivery',
    options: [
      { label: 'Box of 6', priceDelta: 0 },
      { label: 'Party Box of 12', priceDelta: 24 },
    ],
  },
  {
    id: 'heritage-country-sourdough',
    name: 'Heritage Stone-Milled Sourdough Boule',
    category: 'breads',
    price: 12,
    image: '/images/country-sourdough.svg',
    shortDescription:
      '36-hour naturally leavened country loaf with blistered caramelized crust and open, tangy crumb.',
    fullDescription:
      'Fermented slowly with our 12-year-old wild starter using organic stone-ground heirloom wheat, sea salt, and filtered water. Zero commercial yeast, naturally vegan, and deeply flavorful.',
    rating: 4.9,
    reviewsCount: 203,
    dietary: ['Vegan', 'Nut-Free'],
    allergens: ['Wheat'],
    prepTime: 'Loaves out at 7:00 AM & 1:00 PM',
    options: [
      { label: 'Whole Boule (900g)', priceDelta: 0 },
      { label: 'Pre-Sliced Boule', priceDelta: 1 },
      { label: 'Two-Loaf Baker Bundle', priceDelta: 10 },
    ],
  },
];

export const CUSTOM_CAKE_CONFIG = {
  sizes: [
    { id: '6-inch', label: '6" Petite', serves: 'Serves 6–8', price: 48 },
    { id: '8-inch', label: '8" Classic', serves: 'Serves 12–14', price: 68 },
    { id: '10-inch', label: '10" Celebration', serves: 'Serves 20–24', price: 94 },
    { id: '2-tier', label: '2-Tier Grand', serves: 'Serves 32–40', price: 148 },
  ],
  sponges: [
    { id: 'vanilla', label: 'Madagascar Vanilla Bean', color: '#F6E7C8', price: 0 },
    { id: 'chocolate', label: 'Valrhona Dark Chocolate', color: '#4A2C22', price: 4 },
    { id: 'strawberry', label: 'Strawberry Shortcake', color: '#F2B8C0', price: 4 },
    { id: 'lemon', label: 'Lemon Elderflower', color: '#F7E396', price: 2 },
    { id: 'red-velvet', label: 'Classic Red Velvet', color: '#9E323B', price: 4 },
  ],
  fillings: [
    { id: 'swiss', label: 'Swiss Meringue Buttercream', frostColor: '#FAF4EB', price: 0 },
    { id: 'raspberry', label: 'Raspberry Rose Compote', frostColor: '#F5D4D8', price: 6 },
    { id: 'caramel', label: 'Salted Caramel Mascarpone', frostColor: '#EBD3B3', price: 6 },
    { id: 'pistachio', label: 'Roasted Pistachio Crème', frostColor: '#DCE6CE', price: 8 },
  ],
  dietary: [
    { id: 'standard', label: 'Classic Bakery Recipe', price: 0 },
    { id: 'gluten-free', label: 'Gluten-Free Almond Flour', price: 8 },
    { id: 'vegan', label: '100% Plant-Based Vegan', price: 8 },
  ],
};

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Elena Rostova',
    occasion: 'Birthday Celebration',
    quote:
      'The Raspberry Rose cake was the centerpiece of my sister’s 30th. Light, fragrant, not overly sweet, and delivered chilled right on time.',
    rating: 5,
    item: 'Raspberry Rose & Vanilla Bean Cake',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    occasion: 'Sunday Morning Ritual',
    quote:
      'Finally croissants outside Paris that actually shatter into golden flakes! The cardamom brown-butter rolls are dangerously good too.',
    rating: 5,
    item: 'Normandy Butter Croissants',
  },
  {
    id: 3,
    name: 'Priya Nair',
    occasion: 'Client Gifting',
    quote:
      'Ordered 6 macaron coffrets with custom gift notes for our design studio clients. Gorgeous packaging and every single macaron arrived intact.',
    rating: 5,
    item: 'Parisian Macaron Coffret',
  },
];
