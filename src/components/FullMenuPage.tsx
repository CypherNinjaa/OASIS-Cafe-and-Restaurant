import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Search,
  X,
  Star,
  Clock,
  ChevronDown,
  Plus,
  Minus,
  ShoppingBag,
  MapPin,
  Sparkles,
  GraduationCap,
  PartyPopper,
  Phone,
  Flame,
  Coffee,
  UtensilsCrossed,
  SlidersHorizontal,
  BookOpen,
  Navigation,
  Info,
  Check,
  Tag,
} from 'lucide-react';
import {
  FULL_MENU_ITEMS,
  FULL_MENU_SECTIONS,
  OASIS_LOCATION,
  OASIS_OFFERS,
  type FullMenuItem,
  type FullMenuSectionName,
  type OasisDish,
} from '../data/oasisData';

interface FullMenuPageProps {
  quantities: Record<string, number>;
  cartCount: number;
  onAddDish: (dish: OasisDish) => void;
  onDecrementDish: (dishId: string) => void;
  onOpenCart: () => void;
  onBackHome: () => void;
  onOpenLegal: () => void;
}

type SortOption = 'recommended' | 'price-asc' | 'price-desc';

function DietaryMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border-[1.5px] shrink-0 bg-white ${
        isVeg ? 'border-[#1E7E34]' : 'border-[#B83227]'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? 'bg-[#1E7E34]' : 'bg-[#B83227]'
        }`}
      />
    </span>
  );
}

function getSectionIcon(section: FullMenuSectionName) {
  if (
    section === 'Coffee & Cold Brews' ||
    section === 'Shakes' ||
    section === 'Ice Tea' ||
    section === 'Mojito & Coolers'
  ) {
    return Coffee;
  }
  if (
    section === 'Tandoori Starters - Veg' ||
    section === 'Tandoori Starters - Non-Veg' ||
    section === 'Chinese Starters - Veg' ||
    section === 'Chinese Starters - Non-Veg'
  ) {
    return Flame;
  }
  if (section === 'Chef Signatures') {
    return Sparkles;
  }
  return UtensilsCrossed;
}

function getIsOpenNow(): boolean {
  const hour = new Date().getHours();
  return hour >= 11 && hour < 23;
}

function AnimatedAddControl({
  item,
  qty,
  onAdd,
  onDecrement,
  elevated = false,
}: {
  item: FullMenuItem;
  qty: number;
  onAdd: (dish: OasisDish) => void;
  onDecrement: (id: string) => void;
  elevated?: boolean;
}) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {qty === 0 ? (
        <motion.button
          key="add-btn"
          type="button"
          data-testid={`full-menu-add-${item.id}`}
          onClick={() => onAdd(item)}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`min-w-[88px] inline-flex items-center justify-center gap-1 rounded-xl bg-[#FFFDF9] hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D] border border-[#4B2800]/25 px-3.5 py-1.5 text-xs font-extrabold tracking-wide uppercase transition-colors ${
            elevated ? 'shadow-[0_8px_18px_rgba(51,26,0,0.18)]' : 'shadow-xs'
          }`}
        >
          <span>ADD</span>
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.button>
      ) : (
        <motion.div
          key="stepper"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`min-w-[92px] inline-flex items-center justify-between gap-1 rounded-xl bg-[#4B2800] text-[#F2A55D] px-1.5 py-1 ${
            elevated ? 'shadow-[0_8px_20px_rgba(51,26,0,0.28)]' : 'shadow-sm'
          }`}
        >
          <motion.button
            whileTap={{ scale: 0.85 }}
            type="button"
            onClick={() => onDecrement(item.id)}
            aria-label={`Remove one ${item.name}`}
            className="w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
          >
            <Minus className="w-3.5 h-3.5" />
          </motion.button>
          <motion.span
            key={qty}
            initial={{ scale: 1.35, y: -2 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className="text-xs font-extrabold text-[#FBF5EC] min-w-[18px] text-center tabular-nums"
          >
            {qty}
          </motion.span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            type="button"
            onClick={() => onAdd(item)}
            aria-label={`Add one more ${item.name}`}
            className="w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
          >
            <Plus className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FullMenuPage({
  quantities,
  cartCount,
  onAddDish,
  onDecrementDish,
  onOpenCart,
  onBackHome,
  onOpenLegal,
}: FullMenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [under199Only, setUnder199Only] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [activeSectionFilter, setActiveSectionFilter] = useState<
    'All' | FullMenuSectionName
  >('All');
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});
  const [selectedProduct, setSelectedProduct] = useState<FullMenuItem | null>(
    null,
  );
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);
  const [justAddedToast, setJustAddedToast] = useState<string | null>(null);

  const isOpen = getIsOpenNow();

  useEffect(() => {
    if (!justAddedToast) return;
    const t = window.setTimeout(() => setJustAddedToast(null), 1600);
    return () => window.clearTimeout(t);
  }, [justAddedToast]);

  const handleAddWithFeedback = (dish: OasisDish) => {
    onAddDish(dish);
    setJustAddedToast(dish.name);
  };

  // Base filtered items (before section filter, used to compute accurate per-section counts)
  const baseFilteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FULL_MENU_ITEMS.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (nonVegOnly && item.isVeg) return false;
      if (bestsellerOnly && !item.isBestseller) return false;
      if (under199Only && item.price > 199) return false;
      if (q) {
        const hay =
          `${item.name} ${item.description} ${item.menuSection} ${item.category} ${item.badge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, vegOnly, nonVegOnly, bestsellerOnly, under199Only]);

  const sectionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const sec of FULL_MENU_SECTIONS) counts[sec] = 0;
    for (const item of baseFilteredItems) {
      counts[item.menuSection] = (counts[item.menuSection] ?? 0) + 1;
    }
    return counts;
  }, [baseFilteredItems]);

  const filteredItems = useMemo(() => {
    const list =
      activeSectionFilter === 'All'
        ? baseFilteredItems
        : baseFilteredItems.filter(
            (item) => item.menuSection === activeSectionFilter,
          );

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [baseFilteredItems, activeSectionFilter, sortBy]);

  const groupedSections = useMemo(() => {
    return FULL_MENU_SECTIONS.map((sectionName) => ({
      name: sectionName,
      items: filteredItems.filter((item) => item.menuSection === sectionName),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const activeFilterCount =
    (vegOnly ? 1 : 0) +
    (nonVegOnly ? 1 : 0) +
    (bestsellerOnly ? 1 : 0) +
    (under199Only ? 1 : 0) +
    (activeSectionFilter !== 'All' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetAllFilters = () => {
    setSearchQuery('');
    setVegOnly(false);
    setNonVegOnly(false);
    setBestsellerOnly(false);
    setUnder199Only(false);
    setSortBy('recommended');
    setActiveSectionFilter('All');
  };

  const toggleSection = (name: string) => {
    setCollapsedSections((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const selectCategory = (sec: 'All' | FullMenuSectionName) => {
    setActiveSectionFilter(sec);
    setIsQuickMenuOpen(false);
    if (sec !== 'All') {
      setCollapsedSections((prev) => ({ ...prev, [sec]: false }));
    }
    window.scrollTo({ top: 240, behavior: 'smooth' });
  };

  return (
    <div
      data-testid="full-menu-page"
      className="min-h-screen bg-[#F7EFE4] text-[#4B2800] pb-32"
    >
      {/* Glass Sticky Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF5EC]/92 backdrop-blur-md border-b border-[#4B2800]/12 shadow-[0_4px_20px_rgba(51,26,0,0.04)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            data-testid="full-menu-back-home"
            className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#4B2800] hover:bg-[#4B2800] hover:text-[#F2A55D]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Oasis Cafe & Restro Home"
            className="inline-flex items-center rounded-xl bg-[#4B2800] px-3 py-1.5 border border-[#F2A55D]/30 shadow-xs"
          >
            <img
              src="images/brand/logo-horizontal-gold.png"
              alt="Oasis Cafe & Restro"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>

          <motion.button
            key={cartCount}
            initial={cartCount > 0 ? { scale: 1.08 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            type="button"
            onClick={onOpenCart}
            data-testid="full-menu-header-tray-btn"
            className="oasis-pressable relative inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] px-4 py-2 text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(75,40,0,0.18)]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Tray</span>
            {cartCount > 0 && (
              <span className="ml-0.5 min-w-[20px] h-5 px-1 rounded-full bg-[#F2A55D] text-[#331A00] text-[11px] font-extrabold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-5">
        {/* Zomato / Swiggy Gourmet Storefront Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#331A00] via-[#412103] to-[#291300] text-[#FBF5EC] p-5 sm:p-8 shadow-[0_22px_50px_rgba(51,26,0,0.2)] border border-[#F2A55D]/22"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#1F6F3D] text-[#FBF5EC] px-2.5 py-0.5 text-xs font-extrabold shadow-xs">
                  <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                  4.9
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF5EC]/12 border border-[#F2A55D]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#F2A55D]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#4ADE80]' : 'bg-[#F2A55D]'}`}
                  />
                  {isOpen ? 'Open Now · Till 11:00 PM' : 'Opens Daily · 11:00 AM'}
                </span>
                <span className="text-xs text-[#FBF5EC]/75 font-medium">
                  {FULL_MENU_ITEMS.length} dishes · 23 categories
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-none text-[#FBF5EC]">
                Oasis Cafe &amp; Restro{' '}
                <em className="italic font-semibold text-[#F2A55D]">Menu</em>
              </h1>

              <p className="text-xs sm:text-sm text-[#F2A55D]/95 font-medium">
                Tandoor · North Indian · Indo-Chinese · Cafe &amp; Pasta · South
                Indian · Shakes &amp; Mojitos
              </p>

              <p className="inline-flex items-start gap-1.5 text-xs text-[#FBF5EC]/75">
                <MapPin
                  className="w-3.5 h-3.5 text-[#F2A55D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{OASIS_LOCATION.fullAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 text-xs shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {OASIS_LOCATION.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:+91${num}`}
                    className="oasis-pressable inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] border border-[#F2A55D]/30 px-3.5 py-1.5 text-[#F2A55D] font-bold hover:bg-[#F2A55D] hover:text-[#331A00]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{num}</span>
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={OASIS_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oasis-pressable inline-flex items-center gap-1.5 rounded-full bg-[#FBF5EC]/12 hover:bg-[#FBF5EC] hover:text-[#331A00] border border-[#FBF5EC]/20 px-3.5 py-1.5 font-semibold text-[#FBF5EC]"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4B2800]/80 border border-[#F2A55D]/20 px-3 py-1.5 text-[#FBF5EC]/80">
                  <Clock className="w-3.5 h-3.5 text-[#F2A55D]" aria-hidden="true" />
                  15–20 mins fresh prep
                </span>
              </div>
            </div>
          </div>

          {/* Swiggy / Zomato-Style Dashed Deal Coupon Strip */}
          <div className="relative z-10 mt-5 pt-5 border-t border-[#FBF5EC]/14">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F2A55D]">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>In-Cafe Deals &amp; Offers</span>
              </span>
              <span className="text-[11px] text-[#FBF5EC]/65">
                Verified &amp; applied at counter billing
              </span>
            </div>

            <div className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              {OASIS_OFFERS.map((offer, idx) => {
                const Icon =
                  idx === 0
                    ? Sparkles
                    : idx === 2
                      ? PartyPopper
                      : GraduationCap;
                return (
                  <motion.div
                    key={offer.id}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className={`shrink-0 w-[260px] lg:w-auto rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border border-dashed ${
                      idx === 0
                        ? 'bg-[#F2A55D] text-[#331A00] border-[#331A00]/35'
                        : idx === 2
                          ? 'bg-[#FBF5EC] text-[#331A00] border-[#D9822B]/55'
                          : 'bg-[#4B2800] text-[#FBF5EC] border-[#F2A55D]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          idx === 1
                            ? 'bg-[#F2A55D] text-[#331A00]'
                            : 'bg-[#331A00] text-[#F2A55D]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold leading-tight truncate">
                          {offer.title}
                        </div>
                        <div
                          className={`text-[10px] truncate mt-0.5 ${
                            idx === 1 ? 'text-[#FBF5EC]/75' : 'text-[#331A00]/75'
                          }`}
                        >
                          {offer.note}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-black ${
                        idx === 1
                          ? 'bg-[#F2A55D] text-[#331A00]'
                          : 'bg-[#331A00] text-[#F2A55D]'
                      }`}
                    >
                      {offer.discount}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Sticky Interactive Search, Dietary Toggle Switches & Sort Bar */}
        <section className="sticky top-[57px] z-30 bg-[#F7EFE4]/95 backdrop-blur-md pt-4 pb-3 border-b border-[#4B2800]/12">
          <div className="flex flex-col sm:flex-row gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#4B2800]/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="full-menu-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search paneer tikka, biryani, dosa, cold coffee, pasta, naan..."
                className="w-full rounded-2xl border border-[#4B2800]/18 bg-[#FFFDF9] pl-11 pr-10 py-3 text-sm text-[#4B2800] placeholder:text-[#4B2800]/45 shadow-xs focus:outline-none focus:border-[#4B2800] focus:ring-2 focus:ring-[#F2A55D]/40 transition-shadow"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#4B2800]/10 text-[#4B2800] flex items-center justify-center hover:bg-[#4B2800] hover:text-[#F2A55D]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="relative shrink-0">
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-[#4B2800]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                aria-label="Sort dishes"
                data-testid="full-menu-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full sm:w-auto rounded-2xl border border-[#4B2800]/18 bg-[#FFFDF9] pl-9 pr-8 py-3 text-xs sm:text-sm font-bold text-[#4B2800] shadow-xs focus:outline-none focus:border-[#4B2800]"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Interactive Zomato/Swiggy Toggle Switches + Filter Chips */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {/* Animated Pure Veg Switch */}
            <button
              type="button"
              data-testid="filter-veg-only"
              aria-pressed={vegOnly}
              onClick={() => {
                setVegOnly((v) => !v);
                setNonVegOnly(false);
              }}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full pl-2.5 pr-3 py-1.5 text-xs font-bold border transition-colors ${
                vegOnly
                  ? 'bg-[#1E7E34]/12 text-[#145C24] border-[#1E7E34]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/18 hover:border-[#4B2800]'
              }`}
            >
              <span
                className={`w-8 h-4 rounded-full p-0.5 flex items-center transition-colors ${
                  vegOnly
                    ? 'bg-[#1E7E34] justify-end'
                    : 'bg-[#4B2800]/18 justify-start'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="w-3 h-3 rounded-full bg-white shadow-xs"
                />
              </span>
              <span>Pure Veg</span>
            </button>

            {/* Animated Non-Veg Switch */}
            <button
              type="button"
              data-testid="filter-nonveg-only"
              aria-pressed={nonVegOnly}
              onClick={() => {
                setNonVegOnly((v) => !v);
                setVegOnly(false);
              }}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full pl-2.5 pr-3 py-1.5 text-xs font-bold border transition-colors ${
                nonVegOnly
                  ? 'bg-[#B83227]/12 text-[#8F2117] border-[#B83227]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/18 hover:border-[#4B2800]'
              }`}
            >
              <span
                className={`w-8 h-4 rounded-full p-0.5 flex items-center transition-colors ${
                  nonVegOnly
                    ? 'bg-[#B83227] justify-end'
                    : 'bg-[#4B2800]/18 justify-start'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="w-3 h-3 rounded-full bg-white shadow-xs"
                />
              </span>
              <span>Non-Veg</span>
            </button>

            <button
              type="button"
              aria-pressed={bestsellerOnly}
              onClick={() => setBestsellerOnly((v) => !v)}
              className={`oasis-pressable shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold border ${
                bestsellerOnly
                  ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/18 hover:border-[#4B2800]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bestsellers</span>
            </button>

            <button
              type="button"
              data-testid="filter-under-199"
              aria-pressed={under199Only}
              onClick={() => setUnder199Only((v) => !v)}
              className={`oasis-pressable shrink-0 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold border ${
                under199Only
                  ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/18 hover:border-[#4B2800]'
              }`}
            >
              <span>Under ₹199</span>
            </button>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="oasis-pressable shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-[#B83227] bg-[#B83227]/10 hover:bg-[#B83227]/18"
              >
                <X className="w-3 h-3" aria-hidden="true" />
                <span>Clear ({activeFilterCount})</span>
              </button>
            )}

            <span className="ml-auto hidden md:inline text-xs font-semibold text-[#4B2800]/60 shrink-0 pl-2">
              Showing {filteredItems.length} of {FULL_MENU_ITEMS.length} dishes
            </span>
          </div>

          {/* Mobile Horizontal Quick Category Pills */}
          <div className="lg:hidden mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {(['All', ...FULL_MENU_SECTIONS] as const).map((sec) => {
              const active = activeSectionFilter === sec;
              const count =
                sec === 'All'
                  ? baseFilteredItems.length
                  : (sectionCounts[sec] ?? 0);
              if (sec !== 'All' && count === 0) return null;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setActiveSectionFilter(sec)}
                  className={`oasis-pressable shrink-0 rounded-full px-3 py-1 text-[11px] font-bold border ${
                    active
                      ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                      : 'bg-[#FFFDF9] text-[#4B2800]/80 border-[#4B2800]/16'
                  }`}
                >
                  {sec} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* Desktop 2-Column Split (Swiggy / Zomato Web Sidebar + Gourmet Menu Cards) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* Desktop Sticky Category Sidebar */}
          <aside
            aria-label="Menu categories"
            data-testid="desktop-category-sidebar"
            className="hidden lg:block sticky top-[190px] max-h-[calc(100vh-215px)] overflow-y-auto no-scrollbar rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 p-3 shadow-[0_10px_28px_rgba(75,40,0,0.06)]"
          >
            <div className="px-3 pt-1 pb-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#4B2800]/55">
              Categories
            </div>
            <nav className="space-y-1">
              {(['All', ...FULL_MENU_SECTIONS] as const).map((sec) => {
                const active = activeSectionFilter === sec;
                const count =
                  sec === 'All'
                    ? baseFilteredItems.length
                    : (sectionCounts[sec] ?? 0);
                if (sec !== 'All' && count === 0) return null;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => selectCategory(sec)}
                    className={`relative w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                      active
                        ? 'text-[#F2A55D]'
                        : 'text-[#4B2800]/80 hover:bg-[#F3E6D3]/60 hover:text-[#4B2800]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menuSidebarActive"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#4B2800]"
                      />
                    )}
                    <span className="relative z-10 truncate">
                      {sec === 'All' ? 'All Menu' : sec}
                    </span>
                    <span
                      className={`relative z-10 text-[11px] tabular-nums shrink-0 ${
                        active ? 'text-[#F2A55D]/90' : 'text-[#4B2800]/45'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Menu Feed */}
          <div className="space-y-6 min-w-0">
            {groupedSections.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-[28px] bg-[#FFFDF9] border border-[#4B2800]/12 p-12 text-center shadow-xs"
              >
                <p className="font-display font-bold text-2xl text-[#4B2800]">
                  No matching dishes found
                </p>
                <p className="mt-1.5 text-sm text-[#4B2800]/65">
                  Try clearing your search or dietary filter to explore all{' '}
                  {FULL_MENU_ITEMS.length} Oasis dishes and drinks.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="oasis-pressable mt-5 rounded-full bg-[#4B2800] text-[#F2A55D] px-6 py-2.5 text-xs font-bold"
                >
                  Reset all filters
                </button>
              </motion.div>
            ) : (
              groupedSections.map((group) => {
                const isCollapsed = !!collapsedSections[group.name];
                const SectionIcon = getSectionIcon(group.name);
                const isSignatureGroup = group.name === 'Chef Signatures';

                return (
                  <section
                    key={group.name}
                    className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 overflow-hidden shadow-[0_10px_28px_rgba(75,40,0,0.05)]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(group.name)}
                      aria-expanded={!isCollapsed}
                      className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-[#F3E6D3]/65 to-[#FBF5EC] hover:from-[#F3E6D3] transition-colors border-b border-[#4B2800]/8"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-[#4B2800] text-[#F2A55D] flex items-center justify-center shrink-0">
                          <SectionIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <h2 className="font-display font-bold text-lg sm:text-xl text-[#4B2800] truncate">
                          {group.name}{' '}
                          <span className="text-sm font-sans font-semibold text-[#4B2800]/55">
                            ({group.items.length})
                          </span>
                        </h2>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4B2800] transition-transform duration-200 shrink-0 ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {!isCollapsed && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          {isSignatureGroup ? (
                            /* Flagship Visual Chef Signature Cards (Zomato/Swiggy Hero Product Grid) */
                            <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                              {group.items.map((item) => {
                                const qty = quantities[item.id] ?? 0;
                                return (
                                  <motion.article
                                    key={item.id}
                                    data-testid={`menu-row-${item.id}`}
                                    whileHover={{ y: -3 }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-[22px] bg-[#FBF5EC] border border-[#4B2800]/12 p-4 flex items-center justify-between gap-3.5 hover:border-[#D9822B]/60 hover:shadow-[0_14px_30px_rgba(75,40,0,0.09)] transition-all"
                                  >
                                    <div
                                      onClick={() => setSelectedProduct(item)}
                                      className="flex-1 min-w-0 cursor-pointer"
                                    >
                                      <div className="flex items-center gap-2 mb-1.5">
                                        <DietaryMark isVeg={item.isVeg} />
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F2A55D]/25 text-[#8C4D0F] px-2 py-0.5 text-[10px] font-extrabold">
                                          <Sparkles className="w-2.5 h-2.5" />
                                          {item.badge}
                                        </span>
                                      </div>

                                      <h3 className="font-display font-bold text-base sm:text-lg text-[#4B2800] leading-snug">
                                        {item.name}
                                      </h3>

                                      <div className="mt-1 flex items-center gap-2 text-xs">
                                        <span className="font-extrabold text-sm text-[#4B2800]">
                                          ₹{item.price}
                                        </span>
                                        <span className="inline-flex items-center gap-0.5 font-bold text-[#1F6F3D]">
                                          <Star className="w-3 h-3 fill-current" />
                                          {item.rating}
                                        </span>
                                        <span className="text-[#4B2800]/55">
                                          · {item.prepTime}
                                        </span>
                                      </div>

                                      <p className="mt-2 text-xs text-[#4B2800]/72 leading-relaxed line-clamp-2">
                                        {item.description}
                                      </p>
                                    </div>

                                    <div className="relative shrink-0 w-28 pb-4">
                                      <button
                                        type="button"
                                        onClick={() => setSelectedProduct(item)}
                                        style={{
                                          backgroundColor: item.cardBgHex,
                                        }}
                                        className="w-28 h-28 rounded-2xl p-2 flex items-center justify-center border border-[#4B2800]/10 overflow-hidden group"
                                      >
                                        <img
                                          src={item.image}
                                          alt={item.name}
                                          className="w-full h-full object-contain plate-shadow-soft group-hover:scale-107 transition-transform duration-300"
                                        />
                                      </button>
                                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
                                        <AnimatedAddControl
                                          item={item}
                                          qty={qty}
                                          onAdd={handleAddWithFeedback}
                                          onDecrement={onDecrementDish}
                                          elevated
                                        />
                                      </div>
                                    </div>
                                  </motion.article>
                                );
                              })}
                            </div>
                          ) : (
                            /* Gourmet 2-Column Interactive Product Cards for All 250 Catalog Items */
                            <div className="p-3.5 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                              {group.items.map((item) => {
                                const qty = quantities[item.id] ?? 0;
                                return (
                                  <motion.article
                                    key={item.id}
                                    data-testid={`menu-row-${item.id}`}
                                    whileHover={{ y: -2 }}
                                    transition={{ duration: 0.16 }}
                                    className={`rounded-2xl p-3.5 sm:p-4 border flex items-center justify-between gap-3 transition-all ${
                                      qty > 0
                                        ? 'bg-[#F3E6D3]/65 border-[#D9822B]/55 shadow-[0_8px_20px_rgba(75,40,0,0.08)]'
                                        : 'bg-[#FBF5EC]/70 border-[#4B2800]/10 hover:bg-[#FBF5EC] hover:border-[#4B2800]/25'
                                    }`}
                                  >
                                    <div
                                      onClick={() => setSelectedProduct(item)}
                                      className="flex-1 min-w-0 cursor-pointer"
                                    >
                                      <div className="flex items-center gap-1.5 mb-1">
                                        <DietaryMark isVeg={item.isVeg} />
                                        {item.isBestseller && (
                                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F2A55D]/28 text-[#9A4B12] px-2 py-0.5 text-[10px] font-extrabold">
                                            <Star className="w-2.5 h-2.5 fill-current" />
                                            Bestseller
                                          </span>
                                        )}
                                      </div>

                                      <h3 className="font-display font-bold text-sm sm:text-base text-[#4B2800] leading-snug">
                                        {item.name}
                                      </h3>

                                      <div className="mt-1 flex items-center gap-2 text-xs">
                                        <span className="font-extrabold text-sm text-[#4B2800]">
                                          ₹{item.price}
                                        </span>
                                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#1F6F3D]">
                                          <Star className="w-2.5 h-2.5 fill-current" />
                                          {item.rating}
                                        </span>
                                        <span className="text-[11px] text-[#4B2800]/50">
                                          · {item.prepTime}
                                        </span>
                                      </div>

                                      <p className="mt-1.5 text-[11px] text-[#4B2800]/65 line-clamp-1">
                                        {item.description}
                                      </p>
                                    </div>

                                    <div className="shrink-0">
                                      <AnimatedAddControl
                                        item={item}
                                        qty={qty}
                                        onAdd={handleAddWithFeedback}
                                        onDecrement={onDecrementDish}
                                      />
                                    </div>
                                  </motion.article>
                                );
                              })}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </section>
                );
              })
            )}

            {/* Counter Billing & Legal Notice Card */}
            <div className="rounded-[24px] bg-[#FFFDF9] border border-[#4B2800]/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B2800]/75">
              <div className="flex items-start gap-2.5">
                <Info
                  className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  All menu prices shown are base rates in INR (₹). Applicable
                  GST, final billing, and eligible discounts (Opening / Student
                  ID / Birthday &amp; Kitty Party) are calculated directly at
                  the Oasis Cafe &amp; Restro counter.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenLegal}
                className="oasis-pressable shrink-0 rounded-full border border-[#4B2800]/20 bg-[#FBF5EC] hover:bg-[#4B2800] hover:text-[#F2A55D] px-4 py-2 text-xs font-bold text-[#4B2800]"
              >
                Terms &amp; Privacy
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Micro-Animation Added Toast */}
      <AnimatePresence>
        {justAddedToast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] right-4 sm:right-6 z-40 pointer-events-none inline-flex items-center gap-2 rounded-full bg-[#1F6F3D] text-[#FBF5EC] px-4 py-2 text-xs font-bold shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="max-w-[200px] truncate">
              Added {justAddedToast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Swiggy / Zomato-Style Floating "MENU" Category Book FAB */}
      <button
        type="button"
        data-testid="mobile-menu-book-fab"
        onClick={() => setIsQuickMenuOpen(true)}
        className={`lg:hidden oasis-pressable fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#331A00] text-[#F2A55D] border border-[#F2A55D]/40 px-4 py-3 text-xs font-extrabold uppercase tracking-wider shadow-[0_14px_30px_rgba(26,13,0,0.45)] transition-all ${
          cartCount > 0 ? 'bottom-24' : 'bottom-5'
        }`}
      >
        <BookOpen className="w-4 h-4" aria-hidden="true" />
        <span>Menu</span>
      </button>

      {/* Mobile Quick-Jump Category Popover Sheet */}
      <AnimatePresence>
        {isQuickMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickMenuOpen(false)}
              className="fixed inset-0 bg-[#1A0D00]/60 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Browse menu categories"
              data-testid="mobile-menu-book-sheet"
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="relative z-10 w-full max-w-sm max-h-[70vh] flex flex-col rounded-[28px] bg-[#331A00] text-[#FBF5EC] border border-[#F2A55D]/30 shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-[#FBF5EC]/12 flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#F2A55D]">
                    Jump to category
                  </h3>
                  <p className="text-[11px] text-[#FBF5EC]/65">
                    {baseFilteredItems.length} dishes matching current filters
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQuickMenuOpen(false)}
                  aria-label="Close categories"
                  className="w-8 h-8 rounded-full bg-[#FBF5EC]/12 text-[#FBF5EC] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-3 space-y-1">
                {(['All', ...FULL_MENU_SECTIONS] as const).map((sec) => {
                  const active = activeSectionFilter === sec;
                  const count =
                    sec === 'All'
                      ? baseFilteredItems.length
                      : (sectionCounts[sec] ?? 0);
                  if (sec !== 'All' && count === 0) return null;
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => selectCategory(sec)}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#F2A55D] text-[#331A00]'
                          : 'text-[#FBF5EC]/85 hover:bg-[#FBF5EC]/10'
                      }`}
                    >
                      <span>{sec === 'All' ? 'All Categories' : sec}</span>
                      <span className="tabular-nums opacity-80">{count}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Swiggy / Zomato Floating Bottom Tray Bar (Zero Calculated Bill — Counter Billing Notice) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed bottom-4 left-4 right-4 z-40 max-w-xl mx-auto"
          >
            <button
              type="button"
              data-testid="full-menu-cart-bar"
              onClick={onOpenCart}
              className="oasis-pressable w-full rounded-2xl bg-[#331A00] text-[#FBF5EC] border border-[#F2A55D]/35 shadow-[0_18px_40px_rgba(26,13,0,0.45)] px-5 py-3.5 flex items-center justify-between gap-4"
            >
              <div className="text-left">
                <div className="font-display font-bold text-base text-[#FBF5EC]">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} added to tray
                </div>
                <div className="text-[11px] font-medium text-[#F2A55D]/90">
                  Final bill, GST &amp; offers calculated at counter
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A55D] text-[#331A00] px-4 py-2 text-xs sm:text-sm font-extrabold shrink-0">
                <span>View Tray</span>
                <span aria-hidden="true">→</span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dish Quick-View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#1A0D00]/60 backdrop-blur-xs"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.name}
              data-testid="product-detail-modal"
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="relative z-10 w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] bg-[#FBF5EC] text-[#4B2800] shadow-2xl overflow-hidden border border-[#4B2800]/15"
            >
              <div
                style={{
                  backgroundColor: selectedProduct.image
                    ? selectedProduct.cardBgHex
                    : '#331A00',
                }}
                className={`relative flex items-center justify-center p-5 ${
                  selectedProduct.image ? 'h-52' : 'h-32'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close dish details"
                  className="oasis-pressable absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FBF5EC]/90 text-[#4B2800] flex items-center justify-center shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-40 h-40 object-contain plate-shadow"
                  />
                ) : (
                  <div className="flex items-center gap-3 text-[#F2A55D]">
                    <img
                      src="images/brand/chef-mark-gold.png"
                      alt=""
                      className="w-11 h-14 object-contain"
                    />
                    <div className="text-left">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#F2A55D]/85">
                        {selectedProduct.menuSection}
                      </div>
                      <div className="font-display font-bold text-lg text-[#FBF5EC]">
                        Freshly Prepared
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-1.5">
                  <DietaryMark isVeg={selectedProduct.isVeg} />
                  <span className="text-xs font-bold text-[#8C4D0F]">
                    {selectedProduct.badge}
                  </span>
                  <span className="text-xs text-[#4B2800]/55">
                    · {selectedProduct.prepTime}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                    {selectedProduct.name}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#4B2800] shrink-0">
                    ₹{selectedProduct.price}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#4B2800]/75 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <p className="mt-3 text-[11px] text-[#4B2800]/60 bg-[#F3E6D3]/60 rounded-xl px-3 py-2">
                  Menu base rate shown. Final bill, applicable GST &amp; valid
                  offers are calculated at the Oasis counter.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    handleAddWithFeedback(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="oasis-pressable mt-5 w-full rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 px-5 text-sm font-extrabold flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add to tray</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
