import type { DishCategory, OasisDish } from './oasisData';

export type FullMenuSectionName =
  | 'Chef Signatures'
  | 'Coffee & Cold Brews'
  | 'Shakes'
  | 'Ice Tea'
  | 'Mojito & Coolers'
  | 'Soups'
  | 'Tandoori Starters - Veg'
  | 'Tandoori Starters - Non-Veg'
  | 'Chinese Starters - Veg'
  | 'Chinese Starters - Non-Veg'
  | 'Fish & Prawns'
  | 'Burgers & Fries'
  | 'Sandwiches & Garlic Bread'
  | 'Pasta & Maggi'
  | 'Rice & Noodles'
  | 'Main Course - Veg'
  | 'Main Course - Non-Veg'
  | 'Rice & Biryani'
  | 'South Indian'
  | 'Roti & Indian Breads'
  | 'Local Favorites'
  | 'Desserts'
  | 'Sides & Accompaniments';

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
  'Chef Signatures',
  'Coffee & Cold Brews',
  'Shakes',
  'Ice Tea',
  'Mojito & Coolers',
  'Soups',
  'Tandoori Starters - Veg',
  'Tandoori Starters - Non-Veg',
  'Chinese Starters - Veg',
  'Chinese Starters - Non-Veg',
  'Fish & Prawns',
  'Burgers & Fries',
  'Sandwiches & Garlic Bread',
  'Pasta & Maggi',
  'Rice & Noodles',
  'Main Course - Veg',
  'Main Course - Non-Veg',
  'Rice & Biryani',
  'South Indian',
  'Roti & Indian Breads',
  'Local Favorites',
  'Desserts',
  'Sides & Accompaniments',
];

interface RawMenuRow {
  id?: string;
  name: string;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  description?: string;
  prepTime?: string;
  badge?: string;
}

function slugify(section: string, name: string): string {
  return `${section}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const SECTION_META: Record<
  FullMenuSectionName,
  {
    category: DishCategory;
    prepTime: string;
    difficulty: string;
    bgHex: string;
    cardBgHex: string;
    defaultDesc: string;
  }
> = {
  'Chef Signatures': {
    category: 'Veg',
    prepTime: '15 min',
    difficulty: 'Chef Signature',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Freshly prepared signature from our Boring Road Chauraha kitchen.',
  },
  'Coffee & Cold Brews': {
    category: 'Cafe & Sweets',
    prepTime: '6 min',
    difficulty: 'Coffee Bar',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    defaultDesc: 'Freshly poured cafe coffee & chilled brews.',
  },
  Shakes: {
    category: 'Cafe & Sweets',
    prepTime: '7 min',
    difficulty: 'Cold Bar',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    defaultDesc: 'Thick creamy cafe milkshake blended fresh to order.',
  },
  'Ice Tea': {
    category: 'Cafe & Sweets',
    prepTime: '5 min',
    difficulty: 'Chilled',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Crisp house-brewed chilled iced tea over crystal ice.',
  },
  'Mojito & Coolers': {
    category: 'Cafe & Sweets',
    prepTime: '6 min',
    difficulty: 'Refreshers',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    defaultDesc: 'Muddled fresh mint cooler crafted to refresh.',
  },
  Soups: {
    category: 'Veg',
    prepTime: '10 min',
    difficulty: 'Hot Bowl',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Steaming hot chef-simmered soup served fresh.',
  },
  'Tandoori Starters - Veg': {
    category: 'Veg',
    prepTime: '16 min',
    difficulty: 'Clay Tandoor',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    defaultDesc: 'Char-grilled in our clay tandoor, served with mint chutney.',
  },
  'Tandoori Starters - Non-Veg': {
    category: 'Non-Veg',
    prepTime: '18 min',
    difficulty: 'Clay Tandoor',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    defaultDesc: 'Succulent spice-marinated kebabs roasted smoky in our tandoor.',
  },
  'Chinese Starters - Veg': {
    category: 'Veg',
    prepTime: '14 min',
    difficulty: 'Wok Tossed',
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    defaultDesc: 'High-flame Indo-Chinese wok starter tossed crisp to order.',
  },
  'Chinese Starters - Non-Veg': {
    category: 'Non-Veg',
    prepTime: '15 min',
    difficulty: 'Wok Tossed',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    defaultDesc: 'Fiery wok-tossed chicken starter bursting with umami & spice.',
  },
  'Fish & Prawns': {
    category: 'Non-Veg',
    prepTime: '16 min',
    difficulty: 'Seafood',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    defaultDesc: 'Fresh seafood starter seared crisp with coastal spices.',
  },
  'Burgers & Fries': {
    category: 'Cafe & Sweets',
    prepTime: '12 min',
    difficulty: 'Cafe Grill',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    defaultDesc: 'Toasted cafe burger or crisp seasoned fries served piping hot.',
  },
  'Sandwiches & Garlic Bread': {
    category: 'Cafe & Sweets',
    prepTime: '10 min',
    difficulty: 'Cafe Grill',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    defaultDesc: 'Golden toasted cafe favorite filled fresh to order.',
  },
  'Pasta & Maggi': {
    category: 'Cafe & Sweets',
    prepTime: '13 min',
    difficulty: 'Cafe Kitchen',
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    defaultDesc: 'Rich saucy cafe pasta & comforting Patna Maggi bowls.',
  },
  'Rice & Noodles': {
    category: 'Veg',
    prepTime: '14 min',
    difficulty: 'Wok Classics',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Smoky street-style hakka noodles & aromatic wok-fried rice.',
  },
  'Main Course - Veg': {
    category: 'Veg',
    prepTime: '18 min',
    difficulty: 'North Indian',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    defaultDesc: 'Slow-simmered Indian gravy crafted with fresh spices & cream.',
  },
  'Main Course - Non-Veg': {
    category: 'Non-Veg',
    prepTime: '20 min',
    difficulty: 'North Indian',
    bgHex: '#F7DBB8',
    cardBgHex: '#F0CFA3',
    defaultDesc: 'Rich homestyle & royal non-veg curries cooked fresh on order.',
  },
  'Rice & Biryani': {
    category: 'Veg',
    prepTime: '18 min',
    difficulty: 'Dum Kitchen',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Fragrant long-grain basmati rice & aromatic dum biryanis.',
  },
  'South Indian': {
    category: 'Veg',
    prepTime: '12 min',
    difficulty: 'Tawa Fresh',
    bgHex: '#EFE3CE',
    cardBgHex: '#E5D3B3',
    defaultDesc: 'Crisp golden dosas & classics served with hot sambhar & chutney.',
  },
  'Roti & Indian Breads': {
    category: 'Veg',
    prepTime: '8 min',
    difficulty: 'Clay Tandoor',
    bgHex: '#F3DFC2',
    cardBgHex: '#ECC898',
    defaultDesc: 'Freshly blistered tandoori rotis, butter naans & kulchas.',
  },
  'Local Favorites': {
    category: 'Veg',
    prepTime: '12 min',
    difficulty: 'Patna Classic',
    bgHex: '#F2CE9D',
    cardBgHex: '#E5B278',
    defaultDesc: 'Beloved North Indian street-style comfort plates done right.',
  },
  Desserts: {
    category: 'Cafe & Sweets',
    prepTime: '8 min',
    difficulty: 'Sweet Bar',
    bgHex: '#EBB97E',
    cardBgHex: '#E2A968',
    defaultDesc: 'Warm Indian sweets, brownies & chilled ice cream treats.',
  },
  'Sides & Accompaniments': {
    category: 'Veg',
    prepTime: '5 min',
    difficulty: 'Fresh Sides',
    bgHex: '#F6EBDC',
    cardBgHex: '#E8C59E',
    defaultDesc: 'Fresh salads, chilled raitas & crisp roasted or fried papad.',
  },
};

const RAW_CATALOG: Record<Exclude<FullMenuSectionName, 'Chef Signatures'>, RawMenuRow[]> = {
  'Coffee & Cold Brews': [
    { name: 'Mineral Water (MRP)', price: 20, isVeg: true, description: 'Chilled sealed drinking water bottle.' },
    { name: 'Soft Drink (Glass)', price: 89, isVeg: true, description: 'Chilled aerated soft drink served over ice.' },
    { name: 'Hot Coffee', price: 79, isVeg: true, description: 'Classic frothy cafe hot coffee brewed fresh.' },
    { name: 'Chocolate Coffee', price: 119, isVeg: true, description: 'Rich cocoa swirled with hot brewed espresso milk.' },
    { name: 'Cold Coffee', price: 99, isVeg: true, isBestseller: true, description: 'Creamy chilled cafe cold coffee whipped frothy.' },
    { name: 'KitKat Cold Coffee', price: 149, isVeg: true, isBestseller: true, description: 'Chilled cold coffee blended with crunchy KitKat.' },
    { name: 'Brownie Coffee', price: 209, isVeg: true, isBestseller: true, description: 'Decadent cold coffee blended with fudgy chocolate brownie.' },
  ],
  Shakes: [
    { name: 'Vanilla Shake', price: 149, isVeg: true },
    { name: 'Oreo Shake', price: 149, isVeg: true, isBestseller: true },
    { name: 'Butterscotch Shake', price: 159, isVeg: true },
    { name: 'KitKat Shake', price: 169, isVeg: true, isBestseller: true },
    { name: 'Strawberry Shake', price: 159, isVeg: true },
    { name: 'Chocolate Shake', price: 159, isVeg: true },
    { name: 'Mango Shake', price: 169, isVeg: true },
  ],
  'Ice Tea': [
    { name: 'Lemon Ice Tea', price: 149, isVeg: true },
    { name: 'Peach Ice Tea', price: 159, isVeg: true, isBestseller: true },
  ],
  'Mojito & Coolers': [
    { name: 'Classic Mojito', price: 179, isVeg: true, isBestseller: true },
    { name: 'Watermelon Mojito', price: 179, isVeg: true },
    { name: 'Bubble Gum Mojito', price: 179, isVeg: true },
    { name: 'Guava Mojito', price: 179, isVeg: true },
    { name: 'Strawberry Mojito', price: 179, isVeg: true },
    { name: 'Green Apple Mojito', price: 179, isVeg: true },
    { name: 'Black Currant Mojito', price: 179, isVeg: true },
    { name: 'Blue Lagoon', price: 179, isVeg: true, isBestseller: true },
    { name: 'Orange Mojito', price: 179, isVeg: true },
    { name: 'Mango Mojito', price: 179, isVeg: true },
    { name: 'Fresh Lime Soda (Mix / Salted)', price: 139, isVeg: true },
    { name: 'Lassi (Sweet & Salted)', price: 99, isVeg: true },
    { name: 'Masala Chaas', price: 129, isVeg: true },
  ],
  Soups: [
    { name: 'Cream of Broccoli', price: 159, isVeg: true },
    { name: 'Tomato Soup', price: 159, isVeg: true },
    { name: 'Veg Manchow Soup', price: 159, isVeg: true, isBestseller: true },
    { name: 'Chicken Manchow Soup', price: 179, isVeg: false, isBestseller: true },
    { name: 'Veg Sweet Corn Soup', price: 159, isVeg: true },
    { name: 'Chicken Sweet Corn Soup', price: 179, isVeg: false },
    { name: 'Veg Lemon Coriander Soup', price: 159, isVeg: true },
    { name: 'Chicken Lemon Coriander Soup', price: 179, isVeg: false },
    { name: 'Veg Hot & Sour Soup', price: 159, isVeg: true },
    { name: 'Chicken Hot & Sour Soup', price: 179, isVeg: false },
  ],
  'Tandoori Starters - Veg': [
    { name: 'Paneer Pahari Tikka', price: 269, isVeg: true },
    { name: 'Paneer Banjara Tikka', price: 239, isVeg: true },
    { name: 'Paneer Malai Tikka', price: 249, isVeg: true, isBestseller: true },
    { name: 'Paneer Lahsuni Tikka', price: 229, isVeg: true },
    { name: 'Paneer Achari Tikka', price: 219, isVeg: true },
    { name: 'Veg Seekh Kabab', price: 279, isVeg: true },
    { name: 'Hara Bhara Kabab', price: 199, isVeg: true },
    { name: 'Mushroom Tikka', price: 259, isVeg: true },
    { name: 'Mushroom Multani Tikka', price: 279, isVeg: true },
    { name: 'Mushroom Stuff Tikka', price: 269, isVeg: true },
    { name: 'Paneer Hill Top Tikka', price: 289, isVeg: true },
    { name: 'Tandoori Soya Chaap Tikka', price: 249, isVeg: true },
    { name: 'Malai Soya Chaap Tikka', price: 249, isVeg: true, isBestseller: true },
  ],
  'Tandoori Starters - Non-Veg': [
    { name: 'Tandoori Chicken (Half)', price: 349, isVeg: false, isBestseller: true },
    { name: 'Tandoori Chicken (Full)', price: 479, isVeg: false },
    { name: 'Afghani Chicken (Half)', price: 349, isVeg: false },
    { name: 'Afghani Chicken (Full)', price: 479, isVeg: false },
    { name: 'Chicken Banjara Tikka', price: 289, isVeg: false },
    { name: 'Chicken Pahari Tikka', price: 299, isVeg: false },
    { name: 'Chicken Reshmi Kabab', price: 299, isVeg: false },
    { name: 'Chicken Malai Tikka', price: 289, isVeg: false, isBestseller: true },
    { name: 'Chicken Lahsuni Tikka', price: 279, isVeg: false },
    { name: 'Chicken Cheese Chilli Kabab', price: 319, isVeg: false },
    { name: 'Chicken Kalimirch Tikka', price: 249, isVeg: false },
    { name: 'Chicken Hariyali Tikka', price: 249, isVeg: false },
    { name: 'Chicken Seekh Kabab', price: 299, isVeg: false },
    { name: 'Chicken Angara Tikka', price: 269, isVeg: false },
    { name: 'Tangri Kebab', price: 319, isVeg: false },
    { name: 'Chicken Tikka', price: 299, isVeg: false, isBestseller: true },
    { name: 'Oasis Platter', price: 699, isVeg: false, isBestseller: true, description: 'Grand chef assortment of smoky tandoori kebabs & tikkas.' },
  ],
  'Chinese Starters - Veg': [
    { name: 'Paneer Chilli (Dry)', price: 279, isVeg: true, isBestseller: true },
    { name: 'Paneer Chilli (Gravy)', price: 289, isVeg: true },
    { name: 'Paneer Crispy', price: 239, isVeg: true },
    { name: 'Veg Crispy', price: 209, isVeg: true },
    { name: 'Paneer Satay', price: 259, isVeg: true },
    { name: 'Paneer 65', price: 279, isVeg: true },
    { name: 'Veg 65', price: 269, isVeg: true },
    { name: 'Veg Manchurian (Dry)', price: 229, isVeg: true, isBestseller: true },
    { name: 'Veg Manchurian (Gravy)', price: 239, isVeg: true },
    { name: 'Honey Chilli Potato', price: 219, isVeg: true, isBestseller: true },
    { name: 'Paneer Schezwan Dry', price: 249, isVeg: true },
    { name: 'Paneer Double Tikka', price: 279, isVeg: true },
    { name: 'Cheese Corn Ball', price: 229, isVeg: true },
    { name: 'Baby Corn Chilli', price: 269, isVeg: true },
    { name: 'Mushroom Chilli (Dry)', price: 239, isVeg: true },
    { name: 'Mushroom Chilli (Gravy)', price: 249, isVeg: true },
    { name: 'Veg Spring Roll', price: 269, isVeg: true },
    { name: 'Corn Salt & Pepper', price: 229, isVeg: true },
    { name: 'Crispy Corn', price: 219, isVeg: true, isBestseller: true },
  ],
  'Chinese Starters - Non-Veg': [
    { name: 'Chicken Wings Chilli', price: 249, isVeg: false },
    { name: 'Chicken Chilli (Dry)', price: 239, isVeg: false, isBestseller: true },
    { name: 'Chicken Chilli (Gravy)', price: 249, isVeg: false },
    { name: 'Chicken Crispy', price: 229, isVeg: false },
    { name: 'Chicken Popcorn', price: 209, isVeg: false },
    { name: 'Chicken Lollipop', price: 229, isVeg: false, isBestseller: true },
    { name: 'Chicken Salt & Pepper', price: 219, isVeg: false },
    { name: 'Chicken Manchurian (Dry)', price: 249, isVeg: false },
    { name: 'Chicken Manchurian (Gravy)', price: 259, isVeg: false },
    { name: 'Chicken Lamba', price: 289, isVeg: false },
    { name: 'Chicken 65', price: 269, isVeg: false },
    { name: 'Chicken BBQ', price: 279, isVeg: false },
  ],
  'Fish & Prawns': [
    { name: 'Tandoori Fish Tikka', price: 239, isVeg: false },
    { name: 'Chilli Fish Dry', price: 219, isVeg: false },
    { name: 'Fish Fry Boneless', price: 199, isVeg: false },
    { name: 'Fish Pakoda', price: 209, isVeg: false },
    { name: 'Golden Fried Prawns', price: 199, isVeg: false },
    { name: 'Chilli Garlic Prawns', price: 229, isVeg: false, isBestseller: true },
    { name: 'Tandoori Prawns', price: 249, isVeg: false },
    { name: 'Prawn Tawa', price: 229, isVeg: false },
  ],
  'Burgers & Fries': [
    { name: 'Aloo Tikki Burger (Without Cheese)', price: 99, isVeg: true },
    { name: 'Aloo Tikki Burger (With Cheese)', price: 109, isVeg: true },
    { name: 'Veg Burger', price: 99, isVeg: true },
    { name: 'Hot & Spicy Burger', price: 139, isVeg: true },
    { name: 'Veg Paneer Burger (With Cheese)', price: 149, isVeg: true },
    { name: 'Veg Paneer Burger (Without Cheese)', price: 159, isVeg: true },
    { name: 'Chicken Tikka Burger', price: 179, isVeg: false, isBestseller: true },
    { name: 'French Fries', price: 109, isVeg: true },
    { name: 'Masala Fries', price: 129, isVeg: true },
    { name: 'Peri Peri Fries', price: 149, isVeg: true, isBestseller: true },
  ],
  'Sandwiches & Garlic Bread': [
    { name: 'Corn Masala Sandwich', price: 129, isVeg: true },
    { name: 'Paneer Tikka Sandwich', price: 169, isVeg: true, isBestseller: true },
    { name: 'Veg Grill Sandwich', price: 149, isVeg: true },
    { name: 'Chicken Grilled Sandwich', price: 189, isVeg: false },
    { name: 'Cheese Garlic Bread', price: 129, isVeg: true, isBestseller: true },
    { name: 'Chilli Cheese Garlic Bread', price: 149, isVeg: true },
  ],
  'Pasta & Maggi': [
    { name: 'White Sauce Pasta', price: 249, isVeg: true, isBestseller: true },
    { name: 'Chicken White Sauce Pasta', price: 299, isVeg: false },
    { name: 'Red Sauce Pasta', price: 259, isVeg: true },
    { name: 'Chicken Red Sauce Pasta', price: 299, isVeg: false },
    { name: 'Chicken Mix Sauce Pasta', price: 309, isVeg: false, isBestseller: true },
    { name: 'Vegetable Maggi', price: 99, isVeg: true },
    { name: 'Paneer Maggi', price: 119, isVeg: true },
    { name: 'Cheese Masala Maggi', price: 139, isVeg: true, isBestseller: true },
    { name: 'Chicken Maggi', price: 159, isVeg: false },
    { name: 'Cheese Chicken Maggi', price: 189, isVeg: false },
  ],
  'Rice & Noodles': [
    { name: 'Veg Hakka Noodles', price: 199, isVeg: true, isBestseller: true },
    { name: 'Veg Chilli Garlic Noodles', price: 209, isVeg: true },
    { name: 'Veg Fried Rice', price: 199, isVeg: true },
    { name: 'Chicken Schezwan Rice', price: 249, isVeg: false },
    { name: 'Chicken Chilli Garlic Fried Rice', price: 259, isVeg: false },
    { name: 'Chicken Hakka Noodles', price: 249, isVeg: false, isBestseller: true },
    { name: 'Chicken Schezwan Noodles', price: 259, isVeg: false },
    { name: 'Chicken Chilli Garlic Noodles', price: 259, isVeg: false },
    { name: 'Paneer Schezwan Noodles', price: 249, isVeg: true },
    { name: 'Paneer Schezwan Fried Rice', price: 259, isVeg: true },
  ],
  'Main Course - Veg': [
    { name: 'Paneer Tikka Masala', price: 279, isVeg: true, isBestseller: true },
    { name: 'Matar Paneer', price: 279, isVeg: true },
    { name: 'Shahi Paneer', price: 299, isVeg: true },
    { name: 'Paneer Do Pyaza', price: 279, isVeg: true },
    { name: 'Paneer Lababdar', price: 289, isVeg: true, isBestseller: true },
    { name: 'Paneer Butter Masala', price: 299, isVeg: true, isBestseller: true },
    { name: 'Palak Paneer', price: 279, isVeg: true },
    { name: 'Mushroom Masala', price: 289, isVeg: true },
    { name: 'Kaju Korma', price: 299, isVeg: true },
    { name: 'Dal Tadka', price: 169, isVeg: true },
    { name: 'Dal Makhani', price: 199, isVeg: true, isBestseller: true },
    { name: 'Mix Veg', price: 209, isVeg: true },
    { name: 'Aloo Do Pyaza', price: 189, isVeg: true },
    { name: 'Aloo Mutter', price: 189, isVeg: true },
    { name: 'Veg Jalfrezi', price: 259, isVeg: true },
    { name: 'Malai Kofta', price: 299, isVeg: true },
    { name: 'Kadhai Mushroom', price: 289, isVeg: true },
    { name: 'Kadhai Paneer', price: 299, isVeg: true, isBestseller: true },
    { name: 'Veg Kofta', price: 279, isVeg: true },
    { name: 'Soya Chaap Masala', price: 299, isVeg: true },
    { name: 'Oasis Special Veg', price: 329, isVeg: true, isBestseller: true, description: 'Chef’s house special signature veg preparation.' },
  ],
  'Main Course - Non-Veg': [
    { name: 'Chicken Tikka Masala', price: 309, isVeg: false },
    { name: 'Chicken Kolhapuri', price: 319, isVeg: false },
    { name: 'Chicken Handi', price: 309, isVeg: false, isBestseller: true },
    { name: 'Chicken Lababdar (Bone)', price: 309, isVeg: false },
    { name: 'Chicken Lababdar (Boneless)', price: 309, isVeg: false },
    { name: 'Chicken Do Pyaza', price: 309, isVeg: false },
    { name: 'Chicken Kadhai', price: 329, isVeg: false, isBestseller: true },
    { name: 'Chicken Stew', price: 319, isVeg: false },
    { name: 'Chicken Curry', price: 299, isVeg: false },
    { name: 'Murg Musallam', price: 349, isVeg: false },
    { name: 'Chicken Patiala', price: 399, isVeg: false },
    { name: 'Dehati Chicken', price: 329, isVeg: false, isBestseller: true },
    { name: 'Mutton Rogan Josh', price: 429, isVeg: false, isBestseller: true },
    { name: 'Fish Curry', price: 379, isVeg: false },
    { name: 'Fish Tikka Masala', price: 369, isVeg: false },
    { name: 'Mutton Bhuna', price: 439, isVeg: false },
    { name: 'Mutton Rara', price: 449, isVeg: false },
    { name: 'Oasis Special Chicken', price: 549, isVeg: false, isBestseller: true, description: 'Royal house-special Oasis signature chicken feast.' },
    { name: 'Egg Curry', price: 249, isVeg: false },
    { name: 'Egg Masala', price: 239, isVeg: false },
  ],
  'Rice & Biryani': [
    { name: 'Plain Rice', price: 129, isVeg: true },
    { name: 'Jeera Rice', price: 139, isVeg: true },
    { name: 'Ghee Rice', price: 159, isVeg: true },
    { name: 'Veg Pulao', price: 189, isVeg: true },
    { name: 'Paneer Pulao', price: 169, isVeg: true },
    { name: 'Navratan Pulao', price: 199, isVeg: true },
    { name: 'Veg Dum Biryani', price: 209, isVeg: true },
    { name: 'Veg Hyderabadi Biryani', price: 259, isVeg: true },
    { name: 'Chicken Dum Biryani', price: 259, isVeg: false, isBestseller: true },
    { name: 'Mutton Dum Biryani', price: 369, isVeg: false, isBestseller: true },
    { name: 'Egg Biryani', price: 189, isVeg: false },
  ],
  'South Indian': [
    { name: 'Masala Dosa', price: 99, isVeg: true, isBestseller: true },
    { name: 'Plain Dosa', price: 139, isVeg: true },
    { name: 'Butter Masala Dosa', price: 149, isVeg: true },
    { name: 'Cheese Masala Dosa', price: 159, isVeg: true },
    { name: 'Cheese Plain Dosa', price: 149, isVeg: true },
    { name: 'Onion Plain Dosa', price: 169, isVeg: true },
    { name: 'Onion Masala Dosa', price: 179, isVeg: true },
    { name: 'Butter Onion Masala Dosa', price: 179, isVeg: true },
    { name: 'Paper Plain Dosa', price: 169, isVeg: true },
    { name: 'Paper Masala Dosa', price: 179, isVeg: true },
    { name: 'Butter Paper Masala Dosa', price: 189, isVeg: true },
    { name: 'Paneer Dosa', price: 189, isVeg: true },
    { name: 'Paneer Masala Dosa', price: 199, isVeg: true },
    { name: 'Onion Rava Plain Dosa', price: 199, isVeg: true },
    { name: 'Onion Rava Masala Dosa', price: 209, isVeg: true },
    { name: 'Butter Onion Rava Plain Dosa', price: 219, isVeg: true },
    { name: 'Butter Onion Rava Masala Dosa', price: 299, isVeg: true },
    { name: 'Paneer Onion Rava Plain Dosa', price: 299, isVeg: true },
    { name: 'Paneer Onion Rava Masala Dosa', price: 239, isVeg: true },
    { name: 'Oasis Special Masala Dosa', price: 249, isVeg: true, isBestseller: true },
    { name: 'Idli Sambhar', price: 169, isVeg: true },
    { name: 'Idli Vada Mix Sambhar', price: 179, isVeg: true },
    { name: 'Dahi Vada', price: 169, isVeg: true },
    { name: 'Upma', price: 169, isVeg: true },
    { name: 'Vada Sambhar', price: 159, isVeg: true },
    { name: 'Extra Cheese', price: 39, isVeg: true },
    { name: 'Extra Butter', price: 39, isVeg: true },
  ],
  'Roti & Indian Breads': [
    { name: 'Tandoori Plain Roti', price: 29, isVeg: true },
    { name: 'Tandoori Butter Roti', price: 39, isVeg: true },
    { name: 'Plain Naan', price: 49, isVeg: true },
    { name: 'Missi Roti', price: 59, isVeg: true },
    { name: 'Butter Naan', price: 69, isVeg: true, isBestseller: true },
    { name: 'Garlic Naan', price: 89, isVeg: true, isBestseller: true },
    { name: 'Lachha Paratha', price: 89, isVeg: true },
    { name: 'Veg Kulcha', price: 99, isVeg: true },
    { name: 'Onion Kulcha', price: 89, isVeg: true },
  ],
  'Local Favorites': [
    { name: 'Pav Bhaji', price: 149, isVeg: true, isBestseller: true },
    { name: 'Chole Bhature', price: 159, isVeg: true, isBestseller: true },
  ],
  Desserts: [
    { name: 'White Sponge', price: 99, isVeg: true },
    { name: 'Hot Gulab Jamun', price: 99, isVeg: true },
    { name: 'Gulab Jamun with Ice Cream', price: 139, isVeg: true, isBestseller: true },
    { name: 'Ice Cream (Vanilla / Butterscotch)', price: 179, isVeg: true },
    { name: 'Moong Dal Halwa', price: 299, isVeg: true },
    { name: 'Chocolate Brownie', price: 169, isVeg: true },
    { name: 'Chocolate Sundae', price: 99, isVeg: true },
    { name: 'Flavored Ice Cream', price: 129, isVeg: true },
    { name: 'Tutti Frutti (Small / Big)', price: 159, isVeg: true },
  ],
  'Sides & Accompaniments': [
    { name: 'Green Salad / Onion Salad', price: 99, isVeg: true },
    { name: 'Curd', price: 89, isVeg: true },
    { name: 'Mix Raita', price: 109, isVeg: true },
    { name: 'Boondi Raita', price: 119, isVeg: true },
    { name: 'Pineapple Raita', price: 139, isVeg: true },
    { name: 'Papad Roasted', price: 89, isVeg: true },
    { name: 'Papad Fry (2 Pc.)', price: 89, isVeg: true },
  ],
};

export function buildFullMenuItems(heroDishes: OasisDish[]): FullMenuItem[] {
  const heroItems: FullMenuItem[] = heroDishes.map((dish, idx) => ({
    ...dish,
    menuSection: 'Chef Signatures',
    isVeg: dish.category !== 'Non-Veg',
    isBestseller: true,
    rating: idx % 2 === 0 ? 4.9 : 4.8,
    ratingCount: 160 + idx * 31,
  }));

  const catalogItems: FullMenuItem[] = [];
  const sectionNames = Object.keys(RAW_CATALOG) as Array<
    Exclude<FullMenuSectionName, 'Chef Signatures'>
  >;

  sectionNames.forEach((sectionName) => {
    const meta = SECTION_META[sectionName];
    const rows = RAW_CATALOG[sectionName];
    rows.forEach((row, idx) => {
      const category: DishCategory =
        meta.category === 'Cafe & Sweets'
          ? 'Cafe & Sweets'
          : row.isVeg
            ? 'Veg'
            : 'Non-Veg';

      catalogItems.push({
        id: row.id ?? slugify(sectionName, row.name),
        name: row.name,
        tagline: row.description ?? meta.defaultDesc,
        category,
        menuSection: sectionName,
        isVeg: row.isVeg,
        isBestseller: row.isBestseller ?? false,
        price: row.price,
        prepTime: row.prepTime ?? meta.prepTime,
        difficulty: meta.difficulty,
        rating: row.isBestseller ? 4.9 : 4.7 + ((idx % 2) * 0.1),
        ratingCount: row.isBestseller ? 140 + idx * 13 : 48 + idx * 9,
        bgHex: meta.bgHex,
        cardBgHex: meta.cardBgHex,
        accentHex: '#4B2800',
        image: '',
        badge: row.badge ?? (row.isBestseller ? 'Bestseller' : sectionName),
        description: row.description ?? meta.defaultDesc,
      });
    });
  });

  return [...heroItems, ...catalogItems];
}
