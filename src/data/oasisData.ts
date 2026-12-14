import {
  buildFullMenuItems,
  FULL_MENU_SECTIONS,
  type FullMenuItem,
  type FullMenuSectionName,
  type MenuAddOn,
} from './oasisMenuCatalog';

export {
  FULL_MENU_SECTIONS,
  type FullMenuItem,
  type FullMenuSectionName,
  type MenuAddOn,
};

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

export interface OasisOffer {
  id: string;
  badge: string;
  discount: string;
  discountPercent: number;
  title: string;
  subtitle: string;
  note: string;
}

export const OASIS_HOURS = {
  daysLabel: 'Mon – Sun',
  openLabel: '10:30 AM',
  closeLabel: '11:30 PM',
  rangeLabel: '10:30 AM – 11:30 PM',
  lastOrderLabel: '11:00 PM',
  openMinutes: 10 * 60 + 30,
  closeMinutes: 23 * 60 + 30,
} as const;

export function isOasisOpenNow(): boolean {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= OASIS_HOURS.openMinutes && mins < OASIS_HOURS.closeMinutes;
}

export const OASIS_LOCATION = {
  brandName: 'Oasis Cafe & Restro',
  shortName: 'Oasis',
  street: 'Jagdish Complex, Above Fashion Camp, Boring Road Chauraha',
  shortStreet: 'Boring Road Chauraha',
  cityLine: 'Patna, Bihar 800023',
  fullAddress:
    'Jagdish Complex, Above Fashion Camp, Boring Road Chauraha, Patna, Bihar 800023',
  phones: ['9631433477', '7070095467'] as const,
  whatsappNumber: '917070095467',
  coordinates: {
    lat: 25.6141129,
    lng: 85.1168213,
    dms: '25°36\'50.8"N 85°07\'00.6"E',
  },
  mapsUrl: 'https://maps.app.goo.gl/Tatjyie5FPosLow18',
  hours: `${OASIS_HOURS.daysLabel} · ${OASIS_HOURS.rangeLabel}`,
  avgGuestSpend: 350,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${OASIS_LOCATION.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const OASIS_OFFERS: OasisOffer[] = [
  {
    id: 'opening-discount',
    badge: 'Grand Launch Offer',
    discount: '10% OFF',
    discountPercent: 10,
    title: 'Opening Discount',
    subtitle:
      'Celebrate with us on Boring Road Chauraha and enjoy flat 10% off your dine-in order.',
    note: 'Valid on dine-in orders · Mention at billing',
  },
  {
    id: 'student-id-discount',
    badge: 'Student Exclusive',
    discount: '10% OFF',
    discountPercent: 10,
    title: 'Student ID Discount',
    subtitle:
      'College or school student? Flash your valid Student ID card for an instant 10% off.',
    note: 'Valid Student ID required at counter',
  },
  {
    id: 'birthday-kitty-discount',
    badge: 'Celebration Special',
    discount: '15% OFF',
    discountPercent: 15,
    title: 'Birthday & Kitty Party',
    subtitle:
      'Host birthdays, reunions & kitty parties at Oasis with flat 15% off group dining.',
    note: 'Available on birthday & kitty party bookings',
  },
];

export const HERO_DISHES: OasisDish[] = [
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    tagline: 'Char-grilled clay tandoor paneer, roasted peppers & mint chutney',
    category: 'Veg',
    price: 249,
    prepTime: '16 min',
    difficulty: 'Clay Tandoor',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-paneer-tikka.png',
    badge: 'Tandoor Signature',
    description:
      'Soft malai paneer cubes marinated in roasted spices and hung curd, blistered smoky in our clay tandoor with bell peppers and house mint chutney.',
  },
  {
    id: 'chicken-hyderabadi-biryani',
    name: 'Chicken Hyderabadi Biryani',
    tagline: 'Saffron basmati layered with spiced chicken, caramelized onions & mint',
    category: 'Non-Veg',
    price: 329,
    prepTime: '18 min',
    difficulty: 'Dum Kitchen',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-hyderabadi-biryani.png',
    badge: 'Patna Favorite',
    description:
      'Aromatic long-grain basmati rice slow-cooked on dum with tender spice-roasted chicken, saffron threads, crispy birista onions, and fresh mint.',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    tagline: 'Charred tandoori chicken simmered in velvety tomato-butter makhani',
    category: 'Non-Veg',
    price: 329,
    prepTime: '18 min',
    difficulty: 'Chef Signature',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-butter-chicken.png',
    badge: 'Best Seller',
    description:
      'Succulent tandoor-kissed chicken folded into slow-simmered velvety tomato makhani gravy with butter, kasuri methi, and a swirl of cream.',
  },
  {
    id: 'veg-mix-sauce-pasta',
    name: 'Veg Mix Sauce Pasta',
    tagline: 'Creamy pink tomato & cheese sauce with peppers, olives & corn',
    category: 'Veg',
    price: 299,
    prepTime: '14 min',
    difficulty: 'Cafe Classic',
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-mix-sauce-pasta.png',
    badge: 'Crowd Pleaser',
    description:
      'Al dente penne pasta tossed in our luscious signature pink sauce with sautéed bell peppers, sweet corn, black olives, broccoli, and parmesan.',
  },
  {
    id: 'sizzling-brownie-ice-cream',
    name: 'Sizzling Brownie with Ice Cream',
    tagline: 'Warm walnut chocolate brownie, vanilla scoop & hot fudge drizzle',
    category: 'Cafe & Sweets',
    price: 199,
    prepTime: '8 min',
    difficulty: 'Sweet Bar',
    bgHex: '#EBB97E',
    cardBgHex: '#E2A968',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-sizzling-brownie.png',
    badge: 'Sweet Indulgence',
    description:
      'Rich fudgy dark chocolate walnut brownie served warm with a melting scoop of vanilla ice cream and glossy dark chocolate fudge sauce.',
  },
  {
    id: 'oasis-loaded-fries',
    name: 'Oasis Loaded Fries',
    tagline: 'Peri-peri crisp fries drizzled with melted cheddar, chipotle & jalapeños',
    category: 'Cafe & Sweets',
    price: 179,
    prepTime: '10 min',
    difficulty: 'Cafe Favorite',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    accentHex: '#4B2800',
    image: 'images/dishes/plate-loaded-fries.png',
    badge: 'House Special',
    description:
      'Golden skin-on French fries dusted with zesty peri-peri masala, layered with warm cheddar cheese sauce, chipotle crema, jalapeños, and herbs.',
  },
];

export const FULL_MENU_ITEMS: FullMenuItem[] = buildFullMenuItems(HERO_DISHES);

export const MARQUEE_ITEMS: string[] = [
  'Opening Discount · 10% OFF',
  'Student ID Discount · 10% OFF',
  'Birthday & Kitty Party · 15% OFF',
  '240+ Dishes & Craft Drinks',
  'Boring Road Chauraha, Patna',
  'Tandoor · Chinese · Cafe · South Indian',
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
    target: 240,
    suffix: '+',
    decimals: 0,
    label: 'Fresh dishes, mocktails & coffees',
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
      'Explore 240+ freshly grilled tandoori starters, dum biryanis, pastas, dosas, shakes & cold coffees all day.',
    image: 'images/dishes/step-empty-plate.png',
  },
  {
    stepNumber: '02',
    title: 'Fired from scratch',
    description:
      'Every tandoor skewer, wok toss, gravy, and cold coffee is prepared fresh to order—zero shortcuts, zero heat lamps.',
    image: 'images/dishes/step-raw-ingredients.png',
  },
  {
    stepNumber: '03',
    title: 'Served piping hot',
    description:
      'Straight from our Boring Road Chauraha pass to your table—crafted for unhurried Patna conversations.',
    image: 'images/dishes/plate-mix-sauce-pasta.png',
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
    orderSummary: 'Chicken Hyderabadi Biryani & Butter Naan',
    rating: 5,
    quote:
      '“That Hyderabadi biryani hit the table steaming and fragrant in fifteen minutes flat. Easily our new Friday ritual on Boring Road.”',
    footerMeta: 'Dine-in · Main Lounge',
    tiltDeg: -2.2,
  },
  {
    ticketId: 'TABLE #14',
    timestamp: 'WED 17:40',
    guestName: 'Ananya M.',
    orderSummary: 'KitKat Cold Coffee & Sizzling Brownie',
    rating: 5,
    quote:
      '“Dropped in after college with our student IDs for 10% off—ended up staying three hours over cold coffee, loaded fries, and sizzling brownie.”',
    footerMeta: 'Student Hangout · Window Booth',
    tiltDeg: 1.6,
  },
  {
    ticketId: 'TABLE #03',
    timestamp: 'THU 21:05',
    guestName: 'Rohan V.',
    orderSummary: 'Paneer Tikka & Veg Mix Sauce Pasta',
    rating: 5,
    quote:
      '“Smoky tandoor paneer tikka with crisp edges and creamy mix sauce pasta—we ordered a second round before finishing the first.”',
    footerMeta: 'Walk-in · Cafe Lounge',
    tiltDeg: -1.4,
  },
  {
    ticketId: 'TABLE #11',
    timestamp: 'SUN 19:30',
    guestName: 'Meera & Family',
    orderSummary: 'Butter Chicken, Oasis Platter & Mojitos',
    rating: 5,
    quote:
      '“Hosted a birthday dinner here with the 15% party discount. Warm ambiance, huge menu variety, and zero wait time at Jagdish Complex.”',
    footerMeta: 'Birthday Celebration · Reserved',
    tiltDeg: 2.1,
  },
];
