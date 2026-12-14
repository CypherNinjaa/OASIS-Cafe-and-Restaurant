import { useMemo, useState } from 'react';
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
  cartSubtotal: number;
  onAddDish: (dish: OasisDish) => void;
  onDecrementDish: (dishId: string) => void;
  onOpenCart: () => void;
  onBackHome: () => void;
}

function DietaryMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border-[1.5px] shrink-0 ${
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

export function FullMenuPage({
  quantities,
  cartCount,
  cartSubtotal,
  onAddDish,
  onDecrementDish,
  onOpenCart,
  onBackHome,
}: FullMenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [activeSectionFilter, setActiveSectionFilter] = useState<
    'All' | FullMenuSectionName
  >('All');
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});
  const [selectedProduct, setSelectedProduct] = useState<FullMenuItem | null>(
    null,
  );
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FULL_MENU_ITEMS.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (nonVegOnly && item.isVeg) return false;
      if (bestsellerOnly && !item.isBestseller) return false;
      if (
        activeSectionFilter !== 'All' &&
        item.menuSection !== activeSectionFilter
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${item.name} ${item.description} ${item.menuSection} ${item.category} ${item.badge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    searchQuery,
    vegOnly,
    nonVegOnly,
    bestsellerOnly,
    activeSectionFilter,
  ]);

  const groupedSections = useMemo(() => {
    return FULL_MENU_SECTIONS.map((sectionName) => ({
      name: sectionName,
      items: filteredItems.filter((item) => item.menuSection === sectionName),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const toggleSection = (name: string) => {
    setCollapsedSections((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const openProductSheet = (item: FullMenuItem) => {
    setSelectedProduct(item);
    setSelectedAddOnIds([]);
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selectedAddOnTotal = useMemo(() => {
    if (!selectedProduct?.addOns) return 0;
    return selectedProduct.addOns
      .filter((a) => selectedAddOnIds.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);
  }, [selectedProduct, selectedAddOnIds]);

  return (
    <div
      data-testid="full-menu-page"
      className="min-h-screen bg-[#FBF5EC] text-[#4B2800] pb-28"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF5EC]/95 backdrop-blur-md border-b border-[#4B2800]/12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            data-testid="full-menu-back-home"
            className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#4B2800] hover:bg-[#4B2800] hover:text-[#F2A55D]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </button>

          <div className="inline-flex items-center rounded-xl bg-[#4B2800] px-3 py-1.5 border border-[#F2A55D]/25">
            <img
              src="images/brand/logo-horizontal-gold.png"
              alt="Oasis Cafe & Restro"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="oasis-pressable relative inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] px-3.5 py-1.5 text-xs sm:text-sm font-bold"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Tray</span>
            {cartCount > 0 && (
              <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F2A55D] text-[#331A00] text-[10px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-5">
        {/* Swiggy / Zomato-Style Restaurant Overview Card */}
        <section className="rounded-[26px] bg-[#331A00] text-[#FBF5EC] p-5 sm:p-7 shadow-[0_18px_40px_rgba(51,26,0,0.16)] border border-[#F2A55D]/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#1F6F3D] text-[#FBF5EC] px-2 py-0.5 text-xs font-extrabold">
                  <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                  4.9
                </span>
                <span className="text-xs text-[#FBF5EC]/75 font-medium">
                  {FULL_MENU_ITEMS.length} dishes · ₹350 avg per guest
                </span>
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#FBF5EC]">
                Oasis Cafe &amp; Restro
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[#F2A55D] font-medium">
                Tandoor · North Indian · Chinese · Cafe · South Indian · Shakes &amp; Mojitos
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs text-[#FBF5EC]/80">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] border border-[#F2A55D]/20 px-3 py-1">
                <MapPin className="w-3.5 h-3.5 text-[#F2A55D]" aria-hidden="true" />
                Jagdish Complex, Boring Rd Chauraha
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] border border-[#F2A55D]/20 px-3 py-1">
                <Clock className="w-3.5 h-3.5 text-[#F2A55D]" aria-hidden="true" />
                15–20 mins · Open 11 AM – 11 PM
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {OASIS_LOCATION.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:+91${num}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] border border-[#F2A55D]/25 px-3 py-1 text-[#F2A55D] font-semibold hover:bg-[#F2A55D] hover:text-[#331A00] transition-colors"
                  >
                    <Phone className="w-3 h-3" aria-hidden="true" />
                    <span>{num}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Highlighted Discounts Bar — 10% Opening, 10% Student ID, 15% Birthday & Kitty Party */}
          <div className="mt-4 pt-4 border-t border-[#FBF5EC]/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {OASIS_OFFERS.map((offer, idx) => {
              const Icon =
                idx === 0
                  ? Sparkles
                  : idx === 2
                    ? PartyPopper
                    : GraduationCap;
              const isWarm = idx === 0;
              const isCream = idx === 2;
              return (
                <div
                  key={offer.id}
                  className={`rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2.5 border ${
                    isWarm
                      ? 'bg-[#F2A55D] text-[#331A00] border-[#FBF5EC]/30'
                      : isCream
                        ? 'bg-[#FBF5EC] text-[#331A00] border-[#F2A55D]/45'
                        : 'bg-[#4B2800] text-[#FBF5EC] border-[#F2A55D]/40'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        isWarm || isCream
                          ? 'bg-[#331A00] text-[#F2A55D]'
                          : 'bg-[#F2A55D] text-[#331A00]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold leading-tight truncate">
                        {offer.title}
                      </div>
                      <div
                        className={`text-[10px] truncate ${
                          isWarm || isCream
                            ? 'text-[#331A00]/75'
                            : 'text-[#FBF5EC]/75'
                        }`}
                      >
                        {offer.badge}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-black ${
                      isWarm || isCream
                        ? 'bg-[#331A00] text-[#F2A55D]'
                        : 'bg-[#F2A55D] text-[#331A00]'
                    }`}
                  >
                    {offer.discount}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sticky Search + Veg/Non-Veg/Bestseller Filter Strip */}
        <section className="sticky top-[57px] z-30 bg-[#FBF5EC]/96 backdrop-blur-md pt-4 pb-3 border-b border-[#4B2800]/12">
          {/* Search Input */}
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#4B2800]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="full-menu-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paneer tikka, biryani, dosa, cold coffee, pasta, naan..."
              className="w-full rounded-2xl border border-[#4B2800]/18 bg-[#FFFDF9] pl-10 pr-10 py-2.5 text-sm text-[#4B2800] placeholder:text-[#4B2800]/45 focus:outline-none focus:border-[#4B2800]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B2800]/60 hover:text-[#4B2800]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Dietary Toggles + Section Pills */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              data-testid="filter-veg-only"
              aria-pressed={vegOnly}
              onClick={() => {
                setVegOnly((v) => !v);
                setNonVegOnly(false);
              }}
              className={`oasis-pressable shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border ${
                vegOnly
                  ? 'bg-[#1E7E34] text-white border-[#1E7E34]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/20'
              }`}
            >
              <DietaryMark isVeg />
              <span>Pure Veg</span>
            </button>

            <button
              type="button"
              aria-pressed={nonVegOnly}
              onClick={() => {
                setNonVegOnly((v) => !v);
                setVegOnly(false);
              }}
              className={`oasis-pressable shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border ${
                nonVegOnly
                  ? 'bg-[#B83227] text-white border-[#B83227]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/20'
              }`}
            >
              <DietaryMark isVeg={false} />
              <span>Non-Veg</span>
            </button>

            <button
              type="button"
              aria-pressed={bestsellerOnly}
              onClick={() => setBestsellerOnly((v) => !v)}
              className={`oasis-pressable shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold border ${
                bestsellerOnly
                  ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                  : 'bg-[#FFFDF9] text-[#4B2800] border-[#4B2800]/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bestsellers</span>
            </button>

            <span className="h-4 w-[1px] bg-[#4B2800]/18 shrink-0 mx-0.5" />

            {(['All', ...FULL_MENU_SECTIONS] as const).map((sec) => {
              const active = activeSectionFilter === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setActiveSectionFilter(sec)}
                  className={`oasis-pressable shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border ${
                    active
                      ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                      : 'bg-transparent text-[#4B2800]/80 border-[#4B2800]/18 hover:border-[#4B2800]'
                  }`}
                >
                  {sec}
                </button>
              );
            })}
          </div>
        </section>

        {/* Collapsible Menu Category Accordions */}
        <div className="mt-5 space-y-6">
          {groupedSections.length === 0 ? (
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#4B2800]/12 p-10 text-center">
              <p className="font-display font-bold text-xl text-[#4B2800]">
                No matching dishes found
              </p>
              <p className="mt-1 text-sm text-[#4B2800]/65">
                Try clearing your search or dietary filter to explore all{' '}
                {FULL_MENU_ITEMS.length} Oasis dishes and drinks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVegOnly(false);
                  setNonVegOnly(false);
                  setBestsellerOnly(false);
                  setActiveSectionFilter('All');
                }}
                className="oasis-pressable mt-4 rounded-full bg-[#4B2800] text-[#F2A55D] px-5 py-2 text-xs font-bold"
              >
                Reset filters
              </button>
            </div>
          ) : (
            groupedSections.map((group) => {
              const isCollapsed = !!collapsedSections[group.name];
              return (
                <section
                  key={group.name}
                  className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 overflow-hidden shadow-[0_8px_24px_rgba(75,40,0,0.05)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(group.name)}
                    aria-expanded={!isCollapsed}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left bg-[#F3E6D3]/45 hover:bg-[#F3E6D3]/75 transition-colors"
                  >
                    <h2 className="font-display font-bold text-lg sm:text-xl text-[#4B2800]">
                      {group.name}{' '}
                      <span className="text-sm font-sans font-semibold text-[#4B2800]/60">
                        ({group.items.length})
                      </span>
                    </h2>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4B2800] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-[#4B2800]/10">
                      {group.items.map((item) => {
                        const qty = quantities[item.id] ?? 0;
                        const hasPhoto = Boolean(item.image);

                        if (!hasPhoto) {
                          return (
                            <article
                              key={item.id}
                              data-testid={`menu-row-${item.id}`}
                              className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3.5 hover:bg-[#F3E6D3]/25 transition-colors"
                            >
                              <div
                                onClick={() => openProductSheet(item)}
                                className="flex-1 min-w-0 cursor-pointer"
                              >
                                <div className="flex items-center gap-2">
                                  <DietaryMark isVeg={item.isVeg} />
                                  <h3 className="font-display font-bold text-sm sm:text-base text-[#4B2800] leading-snug truncate">
                                    {item.name}
                                  </h3>
                                  {item.isBestseller && (
                                    <span className="hidden sm:inline-flex items-center gap-0.5 rounded-full bg-[#F2A55D]/25 text-[#9A4B12] px-2 py-0.5 text-[10px] font-bold shrink-0">
                                      <Star className="w-2.5 h-2.5 fill-current" />
                                      Bestseller
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 flex items-center gap-2 text-xs text-[#4B2800]/65">
                                  <span className="font-bold text-sm text-[#4B2800]">
                                    ₹{item.price}
                                  </span>
                                  <span className="truncate">
                                    · {item.description}
                                  </span>
                                </div>
                              </div>

                              <div className="shrink-0">
                                {qty === 0 ? (
                                  <button
                                    type="button"
                                    data-testid={`full-menu-add-${item.id}`}
                                    onClick={() => onAddDish(item)}
                                    className="oasis-pressable min-w-[78px] rounded-xl bg-[#FFFDF9] hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D] border border-[#4B2800]/25 px-3.5 py-1.5 text-xs font-extrabold tracking-wide uppercase"
                                  >
                                    ADD
                                  </button>
                                ) : (
                                  <div className="min-w-[84px] inline-flex items-center justify-between gap-1 rounded-xl bg-[#4B2800] text-[#F2A55D] px-2 py-1">
                                    <button
                                      type="button"
                                      onClick={() => onDecrementDish(item.id)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="oasis-pressable w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="text-xs font-extrabold text-[#FBF5EC] min-w-[16px] text-center">
                                      {qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onAddDish(item)}
                                      aria-label={`Add one more ${item.name}`}
                                      className="oasis-pressable w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </article>
                          );
                        }

                        return (
                          <article
                            key={item.id}
                            data-testid={`menu-row-${item.id}`}
                            className="px-4 sm:px-6 py-5 flex items-start justify-between gap-4"
                          >
                            {/* Left Dish Details */}
                            <div
                              onClick={() => openProductSheet(item)}
                              className="flex-1 min-w-0 cursor-pointer"
                            >
                              <div className="flex items-center gap-2 mb-1.5">
                                <DietaryMark isVeg={item.isVeg} />
                                {item.isBestseller && (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C86D14]">
                                    <Star className="w-3 h-3 fill-current" />
                                    Bestseller
                                  </span>
                                )}
                              </div>

                              <h3 className="font-display font-bold text-base sm:text-lg text-[#4B2800] leading-snug">
                                {item.name}
                              </h3>

                              <div className="mt-1 flex items-center gap-2.5 text-sm">
                                <span className="font-bold text-[#4B2800]">
                                  ₹{item.price}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F3D]">
                                  <Star className="w-3 h-3 fill-current" />
                                  {item.rating}
                                  <span className="font-normal text-[#4B2800]/55">
                                    ({item.ratingCount})
                                  </span>
                                </span>
                                <span className="text-xs text-[#4B2800]/55">
                                  · {item.prepTime}
                                </span>
                              </div>

                              <p className="mt-2 text-xs sm:text-sm text-[#4B2800]/72 leading-relaxed line-clamp-2">
                                {item.description}
                              </p>

                              {item.addOns && item.addOns.length > 0 && (
                                <span className="inline-block mt-2 text-[11px] font-semibold text-[#8C4D0F] underline underline-offset-2">
                                  Customizable · Tap for add-ons
                                </span>
                              )}
                            </div>

                            {/* Right Swiggy/Zomato Food Thumbnail + Floating Overlapping ADD/Stepper */}
                            <div className="relative shrink-0 w-28 sm:w-32 pb-4">
                              <button
                                type="button"
                                onClick={() => openProductSheet(item)}
                                style={{ backgroundColor: item.cardBgHex }}
                                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl p-2.5 flex items-center justify-center border border-[#4B2800]/10 overflow-hidden"
                              >
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-contain plate-shadow-soft"
                                />
                              </button>

                              {/* Floating ADD / Quantity Stepper */}
                              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
                                {qty === 0 ? (
                                  <button
                                    type="button"
                                    data-testid={`full-menu-add-${item.id}`}
                                    onClick={() => onAddDish(item)}
                                    className="oasis-pressable min-w-[86px] rounded-xl bg-[#FFFDF9] hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D] border border-[#4B2800]/25 shadow-[0_6px_16px_rgba(51,26,0,0.14)] px-4 py-1.5 text-xs font-extrabold tracking-wide uppercase"
                                  >
                                    ADD
                                  </button>
                                ) : (
                                  <div className="min-w-[88px] inline-flex items-center justify-between gap-1 rounded-xl bg-[#4B2800] text-[#F2A55D] shadow-[0_6px_16px_rgba(51,26,0,0.2)] px-2 py-1">
                                    <button
                                      type="button"
                                      onClick={() => onDecrementDish(item.id)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="oasis-pressable w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="text-xs font-extrabold text-[#FBF5EC] min-w-[16px] text-center">
                                      {qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onAddDish(item)}
                                      aria-label={`Add one more ${item.name}`}
                                      className="oasis-pressable w-6 h-6 rounded-lg hover:bg-[#F2A55D]/20 flex items-center justify-center"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>

        {/* Location Footer Note inside Menu Page */}
        <p className="mt-8 text-center text-xs text-[#4B2800]/60">
          All prices in INR (₹) · Freshly cooked to order at{' '}
          {OASIS_LOCATION.brandName}, {OASIS_LOCATION.fullAddress}
        </p>
      </main>

      {/* Swiggy / Zomato Floating Bottom Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-4 left-4 right-4 z-40 max-w-xl mx-auto"
          >
            <button
              type="button"
              data-testid="full-menu-cart-bar"
              onClick={onOpenCart}
              className="oasis-pressable w-full rounded-2xl bg-[#331A00] text-[#FBF5EC] border border-[#F2A55D]/30 shadow-[0_16px_38px_rgba(26,13,0,0.4)] px-5 py-3.5 flex items-center justify-between gap-4"
            >
              <div className="text-left">
                <div className="text-xs font-bold text-[#F2A55D]">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} added
                </div>
                <div className="font-display font-bold text-base">
                  ₹{cartSubtotal}{' '}
                  <span className="text-xs font-sans font-normal text-[#FBF5EC]/70">
                    plus taxes
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A55D] text-[#331A00] px-4 py-2 text-xs sm:text-sm font-extrabold">
                <span>View Tray</span>
                <span aria-hidden="true">→</span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Detail & Add-On Customization Modal */}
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
              initial={{ y: 40, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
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

                <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#4B2800]/75 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {selectedProduct.addOns && selectedProduct.addOns.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#4B2800]/12">
                    <div className="text-xs font-bold uppercase tracking-wide text-[#4B2800]/70 mb-2.5">
                      Optional Add-ons
                    </div>
                    <div className="space-y-2">
                      {selectedProduct.addOns.map((addOn) => {
                        const checked = selectedAddOnIds.includes(addOn.id);
                        return (
                          <label
                            key={addOn.id}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#FFFDF9] border border-[#4B2800]/12 px-3.5 py-2.5 cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5 text-sm font-medium text-[#4B2800]">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddOn(addOn.id)}
                                className="accent-[#4B2800] w-4 h-4"
                              />
                              {addOn.label}
                            </span>
                            <span className="text-xs font-bold text-[#4B2800]/80">
                              +₹{addOn.price}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onAddDish(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="oasis-pressable mt-5 w-full rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 px-5 text-sm font-extrabold flex items-center justify-between"
                >
                  <span>Add item to tray</span>
                  <span>₹{selectedProduct.price + selectedAddOnTotal}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
