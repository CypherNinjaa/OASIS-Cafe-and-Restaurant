export type DishCategory = 'Veg' | 'Non-Veg' | 'Cafe & Sweets';

export interface OasisDish {
  id: string;
  name: string;
  tagline: string;
  category: DishCategory;
  price: number;
  prepTime: string;
  difficulty: string;
  bgHex: string;
  cardBgHex: string;
  accentHex: string;
  image: string;
  badge: string;
  description: string;
}

export interface CraftStep {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface PassReview {
  ticketId: string;
  timestamp: string;
  guestName: string;
  orderSummary: string;
  rating: number;
  quote: string;
  footerMeta: string;
  tiltDeg: number;
}

export const OASIS_LOCATION = {
  brandName: 'Oasis Cafe & Restro',
  shortName: 'Oasis',
  street: 'Boring Road',
  cityLine: 'Patna, Bihar 800023',
  fullAddress: 'Boring Road, Patna, Bihar 800023',
  coordinates: {
    lat: 25.6141129,
    lng: 85.1168213,
    dms: '25°36\'50.8"N 85°07\'00.6"E',
  },
  mapsUrl: 'https://maps.app.goo.gl/Tatjyie5FPosLow18',
  hours: 'Open Daily · 11:00 AM – 11:00 PM',
  avgGuestSpend: 450,
} as const;

export const HERO_DISHES: OasisDish[] = [
  {
    id: 'truffle-risotto',
    name: 'Truffle Wild Mushroom Risotto',
    tagline: 'Arborio slow-simmered in porcini stock & aged parmesan',
    category: 'Veg',
    price: 460,
    prepTime: '18 min',
    difficulty: 'House Classic',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-risotto.png',
    badge: 'Chef Signature',
    description:
      'Creamy carnaroli-style risotto finished with seared chestnut mushrooms, black truffle butter, and fresh thyme.',
  },
  {
    id: 'paneer-tikka-flatbread',
    name: 'Charred Paneer Tikka Flatbread',
    tagline: '48-hour fermented sourdough topped with tandoor paneer',
    category: 'Veg',
    price: 390,
    prepTime: '14 min',
    difficulty: 'Brick Oven',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tikka-flatbread.png',
    badge: 'Patna Favorite',
    description:
      'Smoky marinated paneer, pickled red onion rings, roasted bell peppers, and cool house mint crema on crisp sourdough.',
  },
  {
    id: 'saffron-chicken-couscous',
    name: 'Herb-Grilled Chicken & Saffron Couscous',
    tagline: 'Charred zucchini, blistered tomatoes & toasted pine nuts',
    category: 'Non-Veg',
    price: 490,
    prepTime: '16 min',
    difficulty: 'Light & Bright',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-chicken-bowl.png',
    badge: 'High Protein',
    description:
      'Rosemary-seared chicken breast sliced warm over aromatic saffron herbed couscous with garlic-roasted vegetables.',
  },
  {
    id: 'kashmiri-burrata-rigatoni',
    name: 'Kashmiri Chilli & Burrata Rigatoni',
    tagline: 'Bronze-die rigatoni folded in spiced tomato cream & burrata',
    category: 'Veg',
    price: 440,
    prepTime: '15 min',
    difficulty: 'Crowd Pleaser',
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-rigatoni.png',
    badge: 'Best Seller',
    description:
      'Slow-roasted San Marzano tomato sauce kissed with mild Kashmiri chilli warmth, crowned with cold torn burrata and basil.',
  },
  {
    id: 'espresso-biscoff-tiramisu',
    name: 'Artisanal Espresso Biscoff Tiramisu',
    tagline: 'Double-shot single-origin espresso & whipped mascarpone',
    category: 'Cafe & Sweets',
    price: 340,
    prepTime: '8 min',
    difficulty: 'Roastery Craft',
    bgHex: '#EBB97E',
    cardBgHex: '#E2A968',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tiramisu-coffee.png',
    badge: 'Barista Pick',
    description:
      'Savoiardi soaked in Oasis house espresso roast, layered with mascarpone clouds, dark Dutch cocoa, and spiced Biscoff crunch.',
  },
  {
    id: 'poached-egg-brioche',
    name: 'Poached Eggs, Avocado & Za’atar Brioche',
    tagline: 'Charred asparagus spears & toasted butter brioche',
    category: 'Cafe & Sweets',
    price: 360,
    prepTime: '12 min',
    difficulty: 'All-Day Brunch',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-avocado-brioche.png',
    badge: 'Morning Hero',
    description:
      'Two velvety poached eggs over warm toasted brioche, fanned avocado, charred green asparagus, and roasted vine tomatoes.',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Freshly roasted daily',
  'Chef-crafted plates',
  'Boring Road, Patna',
  'Artisanal cafe & restro',
  'Cooked to order',
  'Walk-ins & table bookings',
];

export const PROMISE_STATS = [
  {
    id: 'stat-time',
    target: 15,
    suffix: ' min',
    decimals: 0,
    label: 'Average fire-to-table time',
  },
  {
    id: 'stat-dishes',
    target: 40,
    suffix: '+',
    decimals: 0,
    label: 'Fresh plates & craft brews daily',
  },
  {
    id: 'stat-rating',
    target: 4.9,
    suffix: '',
    decimals: 1,
    label: 'Guest rating on Boring Road',
  },
] as const;

export const CRAFT_STEPS: CraftStep[] = [
  {
    stepNumber: '01',
    title: 'Pick your plate',
    description:
      'Explore 40+ freshly brewed pours, sourdough flatbreads, and soulful comfort plates made throughout the day.',
    image: 'images/dishes/step-empty-plate.png',
  },
  {
    stepNumber: '02',
    title: 'Fired from scratch',
    description:
      'Every sauce is simmered to order and every shot pulled fresh—zero batch shortcuts, zero heat lamps.',
    image: 'images/dishes/step-raw-ingredients.png',
  },
  {
    stepNumber: '03',
    title: 'Served piping hot',
    description:
      'Stoneware straight from our Boring Road pass to your table—crafted for unhurried Patna conversations.',
    image: 'images/dishes/plate-rigatoni.png',
  },
];

export const GUEST_OPTIONS = [1, 2, 4, 6, 8] as const;

export const TABLE_SLOTS = [
  { id: 'lunch', label: 'Lunch', time: '1:00 PM' },
  { id: 'cafe', label: 'Cafe Hour', time: '5:00 PM' },
  { id: 'dinner', label: 'Dinner', time: '7:30 PM' },
  { id: 'late', label: 'Late', time: '9:30 PM' },
] as const;

export const PASS_REVIEWS: PassReview[] = [
  {
    ticketId: 'TABLE #08',
    timestamp: 'FRI 20:15',
    guestName: 'Aarav S.',
    orderSummary: '2x Kashmiri Burrata Rigatoni',
    rating: 5,
    quote:
      '“That burrata rigatoni hit the table steaming in fifteen minutes flat. Easily our new Friday ritual on Boring Road.”',
    footerMeta: 'Dine-in · Patio Corner',
    tiltDeg: -2.2,
  },
  {
    ticketId: 'TABLE #14',
    timestamp: 'WED 17:40',
    guestName: 'Ananya M.',
    orderSummary: '2x Espresso Biscoff Tiramisu',
    rating: 5,
    quote:
      '“Came in for one iced pour-over and ended up staying three hours over tiramisu and sourdough flatbreads.”',
    footerMeta: 'Cafe Booth · Window',
    tiltDeg: 1.6,
  },
  {
    ticketId: 'TABLE #03',
    timestamp: 'THU 21:05',
    guestName: 'Rohan V.',
    orderSummary: '1x Charred Paneer Tikka Flatbread',
    rating: 5,
    quote:
      '“Dangerous. Crisp tandoor edges, smoky paneer, and cool mint crema—we ordered a second flatbread before finishing the first.”',
    footerMeta: 'Walk-in · Main Lounge',
    tiltDeg: -1.4,
  },
  {
    ticketId: 'TABLE #11',
    timestamp: 'SUN 12:30',
    guestName: 'Meera & Dev',
    orderSummary: '2x Poached Eggs & Truffle Risotto',
    rating: 5,
    quote:
      '“Warm espresso tones, calm acoustic playlist, and Sunday poached eggs done properly. Patna needed a cafe like Oasis.”',
    footerMeta: 'Brunch · Reserved Table',
    tiltDeg: 2.1,
  },
];

export type FullMenuSectionName =
  | 'Recommended'
  | 'Small Plates & Flatbreads'
  | 'Artisan Mains & Pasta'
  | 'Specialty Coffee & Brews'
  | 'Handcrafted Desserts';

export interface MenuAddOn {
  id: string;
  label: string;
  price: number;
}

export interface FullMenuItem extends OasisDish {
  menuSection: FullMenuSectionName;
  isVeg: boolean;
  isBestseller?: boolean;
  rating: number;
  ratingCount: number;
  addOns?: MenuAddOn[];
}

export const FULL_MENU_SECTIONS: FullMenuSectionName[] = [
  'Recommended',
  'Small Plates & Flatbreads',
  'Artisan Mains & Pasta',
  'Specialty Coffee & Brews',
  'Handcrafted Desserts',
];

export const FULL_MENU_ITEMS: FullMenuItem[] = [
  // Recommended (our 6 core hero signatures, shared IDs for unified tray sync)
  {
    ...HERO_DISHES[0],
    menuSection: 'Recommended',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
    ratingCount: 214,
    addOns: [
      { id: 'truffle-oil', label: 'Extra Black Truffle Oil Drizzle', price: 70 },
      { id: 'parmesan', label: 'Shaved 24-Month Parmesan', price: 65 },
    ],
  },
  {
    ...HERO_DISHES[1],
    menuSection: 'Recommended',
    isVeg: true,
    isBestseller: true,
    rating: 4.8,
    ratingCount: 318,
    addOns: [
      { id: 'extra-paneer', label: 'Extra Tandoor Paneer Cubes', price: 85 },
      { id: 'mint-dip', label: 'House Mint Crema Side', price: 45 },
    ],
  },
  {
    ...HERO_DISHES[2],
    menuSection: 'Recommended',
    isVeg: false,
    isBestseller: true,
    rating: 4.9,
    ratingCount: 186,
    addOns: [
      { id: 'extra-chicken', label: 'Double Herb-Grilled Chicken', price: 120 },
      { id: 'garlic-jus', label: 'Roasted Garlic Herb Jus', price: 50 },
    ],
  },
  {
    ...HERO_DISHES[3],
    menuSection: 'Recommended',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
    ratingCount: 295,
    addOns: [
      { id: 'extra-burrata', label: 'Extra Fresh Burrata Ball', price: 110 },
      { id: 'garlic-bread', label: '2x Sourdough Garlic Toast', price: 75 },
    ],
  },
  {
    ...HERO_DISHES[4],
    menuSection: 'Recommended',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
    ratingCount: 267,
    addOns: [
      { id: 'espresso-shot', label: 'Warm Espresso Affogato Pour', price: 60 },
      { id: 'biscoff', label: 'Extra Caramelized Biscoff Crumble', price: 45 },
    ],
  },
  {
    ...HERO_DISHES[5],
    menuSection: 'Recommended',
    isVeg: false,
    isBestseller: false,
    rating: 4.8,
    ratingCount: 142,
    addOns: [
      { id: 'extra-avo', label: 'Extra Sliced Hass Avocado', price: 90 },
      { id: 'extra-egg', label: 'Add Soft-Poached Egg', price: 45 },
    ],
  },

  // Small Plates & Flatbreads
  {
    id: 'smoked-burrata-bruschetta',
    name: 'Heirloom Tomato & Whipped Feta Sourdough',
    tagline: 'Charred country loaf with basil oil & roasted cherry tomatoes',
    category: 'Veg',
    menuSection: 'Small Plates & Flatbreads',
    isVeg: true,
    isBestseller: false,
    price: 310,
    prepTime: '11 min',
    difficulty: 'Small Plate',
    rating: 4.7,
    ratingCount: 96,
    bgHex: '#F3DFC2',
    cardBgHex: '#ECD0AA',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tikka-flatbread.png',
    badge: 'Light Bite',
    description:
      'Crisp olive-oil brushed sourdough layered with whipped lemon feta, blistered vine tomatoes, and cold-pressed basil oil.',
    addOns: [
      { id: 'balsamic', label: 'Aged Modena Balsamic Glaze', price: 40 },
    ],
  },
  {
    id: 'truffle-parmesan-arancini',
    name: 'Truffle Mushroom Crisp Arancini',
    tagline: 'Golden saffron risotto bites with roasted garlic aioli',
    category: 'Veg',
    menuSection: 'Small Plates & Flatbreads',
    isVeg: true,
    isBestseller: true,
    price: 350,
    prepTime: '13 min',
    difficulty: 'Shareable',
    rating: 4.8,
    ratingCount: 128,
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-risotto.png',
    badge: 'Bestseller',
    description:
      'Hand-rolled wild mushroom arborio croquettes fried crisp to order, served over roasted garlic crema and shaved parmesan.',
  },
  {
    id: 'peri-peri-chicken-flatbread',
    name: 'Smoked Harissa Chicken Sourdough Flatbread',
    tagline: 'Charred chicken strips, caramelised onions & herb labneh',
    category: 'Non-Veg',
    menuSection: 'Small Plates & Flatbreads',
    isVeg: false,
    isBestseller: false,
    price: 420,
    prepTime: '15 min',
    difficulty: 'Brick Oven',
    rating: 4.8,
    ratingCount: 112,
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tikka-flatbread.png',
    badge: 'Spicy Kick',
    description:
      'House-fermented sourdough blistered in our stone oven with smoky harissa chicken, pickled onions, and cool za’atar labneh.',
  },

  // Artisan Mains & Pasta
  {
    id: 'pesto-burrata-penne',
    name: 'Genovese Basil Pesto & Pine Nut Pasta',
    tagline: 'Mortar-crushed sweet basil pesto with roasted cherry tomatoes',
    category: 'Veg',
    menuSection: 'Artisan Mains & Pasta',
    isVeg: true,
    isBestseller: false,
    price: 410,
    prepTime: '14 min',
    difficulty: 'House Classic',
    rating: 4.7,
    ratingCount: 89,
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-rigatoni.png',
    badge: 'Fresh Herb',
    description:
      'Al dente artisan pasta emulsified in fresh sweet basil pesto, toasted pine nuts, blistered tomatoes, and aged parmesan.',
  },
  {
    id: 'rosemary-chicken-risotto',
    name: 'Pan-Seared Rosemary Chicken & Herb Rice Bowl',
    tagline: 'Charred seasonal greens, buttered herb rice & pan jus',
    category: 'Non-Veg',
    menuSection: 'Artisan Mains & Pasta',
    isVeg: false,
    isBestseller: true,
    price: 510,
    prepTime: '18 min',
    difficulty: 'Chef Main',
    rating: 4.9,
    ratingCount: 164,
    bgHex: '#F7DBB8',
    cardBgHex: '#EBC89B',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-chicken-bowl.png',
    badge: 'Chef Main',
    description:
      'Juicy skin-seared rosemary chicken breast resting over fragrant saffron-garlic rice with charred zucchini and roasted tomatoes.',
  },
  {
    id: 'smoked-tomato-crema-risotto',
    name: 'Roasted Tomato & Mascarpone Risotto',
    tagline: 'Slow-cooked arborio folded with charred tomato confit',
    category: 'Veg',
    menuSection: 'Artisan Mains & Pasta',
    isVeg: true,
    isBestseller: false,
    price: 430,
    prepTime: '17 min',
    difficulty: 'Comfort Bowl',
    rating: 4.8,
    ratingCount: 103,
    bgHex: '#F6EBDC',
    cardBgHex: '#E7C39A',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-risotto.png',
    badge: 'Comfort',
    description:
      'Velvety Italian risotto finished with roasted cherry tomato confit, whipped mascarpone, cracked black pepper, and fresh basil.',
  },

  // Specialty Coffee & Brews
  {
    id: 'oasis-signature-espresso-tonic',
    name: 'Oasis House Caramel Velvet Latte',
    tagline: 'Double-shot Chikmagalur Arabica & house salted caramel',
    category: 'Cafe & Sweets',
    menuSection: 'Specialty Coffee & Brews',
    isVeg: true,
    isBestseller: true,
    price: 240,
    prepTime: '6 min',
    difficulty: 'Roastery',
    rating: 4.9,
    ratingCount: 340,
    bgHex: '#EBB97E',
    cardBgHex: '#DFAA6E',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tiramisu-coffee.png',
    badge: 'Barista Hit',
    description:
      'Silky micro-foamed milk poured over our medium-dark single-estate espresso roast and house-burnt salted caramel reduction.',
    addOns: [
      { id: 'oat-milk', label: 'Switch to Barista Oat Milk', price: 60 },
      { id: 'extra-shot', label: 'Add Double Espresso Shot', price: 50 },
    ],
  },
  {
    id: 'vietnamese-iced-brew',
    name: '18-Hour Cold Brew & Hazelnut Cream',
    tagline: 'Slow-steeped estate cold brew crowned with roasted hazelnut foam',
    category: 'Cafe & Sweets',
    menuSection: 'Specialty Coffee & Brews',
    isVeg: true,
    isBestseller: true,
    price: 260,
    prepTime: '5 min',
    difficulty: 'Cold Bar',
    rating: 4.8,
    ratingCount: 210,
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tiramisu-coffee.png',
    badge: 'Iced Favorite',
    description:
      'Smooth chocolatey cold brew steeped 18 hours in-house, served over crystal ice with a silky roasted hazelnut sweet cream cap.',
  },
  {
    id: 'classic-pour-over',
    name: 'Single-Origin V60 Pour Over & Almond Biscotti',
    tagline: 'Clean floral pour-over brewed tableside with crisp biscotti',
    category: 'Cafe & Sweets',
    menuSection: 'Specialty Coffee & Brews',
    isVeg: true,
    isBestseller: false,
    price: 230,
    prepTime: '7 min',
    difficulty: 'Manual Brew',
    rating: 4.8,
    ratingCount: 84,
    bgHex: '#F3DFC2',
    cardBgHex: '#E8C59E',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-avocado-brioche.png',
    badge: 'Purist',
    description:
      'Hand-poured light-medium roast estate beans highlighting toasted almond and orange zest notes, paired with warm biscotti.',
  },

  // Handcrafted Desserts
  {
    id: 'burnt-basque-cheesecake',
    name: 'Caramelized Burnt Basque Cheesecake',
    tagline: 'Custardy cream-cheese center with espresso-caramel glaze',
    category: 'Cafe & Sweets',
    menuSection: 'Handcrafted Desserts',
    isVeg: true,
    isBestseller: true,
    price: 360,
    prepTime: '7 min',
    difficulty: 'Patisserie',
    rating: 4.9,
    ratingCount: 238,
    bgHex: '#EBB97E',
    cardBgHex: '#E2A968',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tiramisu-coffee.png',
    badge: 'Must Try',
    description:
      'Baked hot for a deeply caramelized crust and molten creamy heart, finished with warm Oasis espresso-salted caramel.',
  },
  {
    id: 'dark-cocoa-hazelnut-tart',
    name: '70% Dark Chocolate & Roasted Hazelnut Tart',
    tagline: 'Crisp cocoa pastry shell with silky ganache & sea salt',
    category: 'Cafe & Sweets',
    menuSection: 'Handcrafted Desserts',
    isVeg: true,
    isBestseller: false,
    price: 330,
    prepTime: '7 min',
    difficulty: 'Patisserie',
    rating: 4.8,
    ratingCount: 119,
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-tiramisu-coffee.png',
    badge: 'Rich Cocoa',
    description:
      'Single-origin dark chocolate ganache poured into a toasted butter-cocoa crust, topped with crushed hazelnuts and Maldon salt.',
  },
  {
    id: 'brioche-french-toast',
    name: 'Cinnamon Brioche Toast & Whipped Mascarpone',
    tagline: 'Caramelized butter brioche with honey figs & espresso syrup',
    category: 'Cafe & Sweets',
    menuSection: 'Handcrafted Desserts',
    isVeg: false,
    isBestseller: false,
    price: 345,
    prepTime: '11 min',
    difficulty: 'All-Day Sweet',
    rating: 4.8,
    ratingCount: 134,
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-avocado-brioche.png',
    badge: 'Brunch Sweet',
    description:
      'Thick-cut house brioche pan-toasted in browned butter until golden crisp, topped with whipped mascarpone and spiced maple.',
  },
];

