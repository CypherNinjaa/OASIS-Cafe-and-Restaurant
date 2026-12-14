import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Clock,
  Plus,
  Minus,
  Flame,
  MoveHorizontal,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  FULL_MENU_ITEMS,
  type DishCategory,
  type OasisDish,
} from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MenuSectionProps {
  dishes: OasisDish[];
  quantities: Record<string, number>;
  onAddDish: (dish: OasisDish) => void;
  onDecrementDish: (dishId: string) => void;
  onOpenFullMenu: () => void;
}

const CATEGORIES: Array<'All' | DishCategory> = [
  'All',
  'Veg',
  'Non-Veg',
  'Cafe & Sweets',
];

function DishCardBody({
  dish,
  qty,
  onAddDish,
  onDecrementDish,
}: {
  dish: OasisDish;
  qty: number;
  onAddDish: (dish: OasisDish) => void;
  onDecrementDish: (dishId: string) => void;
}) {
  return (
    <>
      <div
        style={{ backgroundColor: dish.cardBgHex }}
        className="relative h-44 md:h-72 flex items-center justify-center p-3.5 md:p-6 overflow-hidden"
      >
        <span className="absolute top-3 left-3 md:top-4 md:left-4 rounded-full bg-[#FBF5EC]/90 text-[#4B2800] px-2.5 md:px-3 py-0.5 md:py-1 text-[11px] md:text-xs font-semibold">
          {dish.badge}
        </span>
        <div className="menu-plate-hover-wrap">
          <img
            src={dish.image}
            alt={dish.name}
            className="menu-plate-scroll w-36 h-36 md:w-56 md:h-56 object-contain plate-shadow will-change-transform"
            draggable={false}
          />
        </div>
      </div>

      <div className="p-4 md:p-6 flex-1 flex flex-col justify-between gap-4 md:gap-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] md:text-xs font-semibold text-[#4B2800]/70 mb-1.5 md:mb-2">
            <span
              className={`w-2 h-2 rounded-full ${
                dish.category === 'Non-Veg'
                  ? 'bg-[#9C3B1E]'
                  : dish.category === 'Veg'
                    ? 'bg-[#567428]'
                    : 'bg-[#D9822B]'
              }`}
            />
            <span>{dish.category}</span>
          </div>

          <div className="flex items-start justify-between gap-2.5">
            <h3 className="font-display font-bold text-lg md:text-xl leading-snug text-[#4B2800]">
              {dish.name}
            </h3>
            <span className="font-display font-bold text-lg md:text-xl text-[#4B2800] shrink-0">
              ₹{dish.price}
            </span>
          </div>

          <p className="mt-1.5 md:mt-2 text-xs md:text-sm text-[#4B2800]/75 leading-relaxed line-clamp-2 md:line-clamp-none">
            {dish.description}
          </p>
        </div>

        {/* Interactive Add Button with warm caramel accent hover (Video 0:14.0) */}
        <div className="pt-3 border-t border-[#4B2800]/10 flex items-center justify-between gap-2">
          {qty === 0 ? (
            <button
              type="button"
              onClick={() => onAddDish(dish)}
              className="oasis-pressable inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] hover:bg-[#F2A55D] hover:text-[#4B2800] px-3.5 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-semibold"
            >
              <Plus
                className="w-3.5 h-3.5 md:w-4 md:h-4"
                aria-hidden="true"
              />
              <span>Add to tray</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#4B2800] text-[#F2A55D] px-2 py-1">
              <button
                type="button"
                onClick={() => onDecrementDish(dish.id)}
                aria-label={`Remove one ${dish.name}`}
                className="oasis-pressable w-7 h-7 rounded-full hover:bg-[#F2A55D]/20 flex items-center justify-center"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[20px] text-center text-sm font-bold text-[#FBF5EC]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => onAddDish(dish)}
                aria-label={`Add one more ${dish.name}`}
                className="oasis-pressable w-7 h-7 rounded-full hover:bg-[#F2A55D]/20 flex items-center justify-center"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="flex items-center gap-2 md:gap-3 text-[11px] md:text-xs font-medium text-[#4B2800]/70">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {dish.prepTime}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              {dish.difficulty}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export function MenuSection({
  dishes,
  quantities,
  onAddDish,
  onDecrementDish,
  onOpenFullMenu,
}: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const isTeleportingRef = useRef(false);
  const isUserInteractingRef = useRef(false);
  const resumeMarqueeTimerRef = useRef<number | undefined>(undefined);
  const isInViewportRef = useRef(true);
  const fractionalScrollRef = useRef(0);
  const settleTimerRef = useRef<number | undefined>(undefined);

  const [selectedCategory, setSelectedCategory] = useState<'All' | DishCategory>(
    'All',
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const visibleDishes =
    selectedCategory === 'All'
      ? dishes
      : dishes.filter((d) => d.category === selectedCategory);

  const count = visibleDishes.length;
  const shouldLoop = count > 1;
  const loopedSlides = shouldLoop
    ? [
        ...visibleDishes.map((dish, idx) => ({ dish, copy: 0, logicalIdx: idx })),
        ...visibleDishes.map((dish, idx) => ({ dish, copy: 1, logicalIdx: idx })),
        ...visibleDishes.map((dish, idx) => ({ dish, copy: 2, logicalIdx: idx })),
      ]
    : visibleDishes.map((dish, idx) => ({ dish, copy: 1, logicalIdx: idx }));

  const getCenteredLeft = (el: HTMLElement, rail: HTMLElement) =>
    el.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2;

  const findClosestCardIndex = useCallback((rail: HTMLElement) => {
    const cards = Array.from(rail.children) as HTMLElement[];
    if (!cards.length) return 0;
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const cardCenter = cards[i].offsetLeft + cards[i].offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    return closestIdx;
  }, []);

  const teleportScrollBy = useCallback((rail: HTMLElement, deltaPx: number) => {
    isTeleportingRef.current = true;
    const prevSnap = rail.style.scrollSnapType;
    rail.style.scrollSnapType = 'none';
    rail.scrollLeft += deltaPx;
    requestAnimationFrame(() => {
      rail.style.scrollSnapType = prevSnap;
      isTeleportingRef.current = false;
    });
  }, []);

  const recenterLoopIfNeeded = useCallback(() => {
    if (!shouldLoop) return;
    const rail = mobileRailRef.current;
    if (!rail || isTeleportingRef.current) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    if (cards.length < count * 3) return;

    const copyWidth = cards[count].offsetLeft - cards[0].offsetLeft;
    if (copyWidth <= 0) return;

    const rawIdx = findClosestCardIndex(rail);
    if (rawIdx < count) {
      teleportScrollBy(rail, copyWidth);
    } else if (rawIdx >= count * 2) {
      teleportScrollBy(rail, -copyWidth);
    }
  }, [count, findClosestCardIndex, shouldLoop, teleportScrollBy]);

  const initializedRailRef = useRef(false);

  const centerOnCopyOneSlide = useCallback(
    (logicalIdx: number) => {
      const rail = mobileRailRef.current;
      if (!rail || rail.clientWidth === 0) return false;
      const cards = Array.from(rail.children) as HTMLElement[];
      if (!cards.length) return false;
      const targetIdx = shouldLoop ? count + logicalIdx : logicalIdx;
      const targetEl = cards[targetIdx];
      if (!targetEl) return false;

      isTeleportingRef.current = true;
      const prevSnap = rail.style.scrollSnapType;
      rail.style.scrollSnapType = 'none';
      rail.scrollLeft = getCenteredLeft(targetEl, rail);
      void rail.offsetWidth;
      requestAnimationFrame(() => {
        rail.style.scrollSnapType = prevSnap;
        isTeleportingRef.current = false;
      });
      return true;
    },
    [count, shouldLoop],
  );

  // Position mobile looping rail on the middle copy (slide 1) whenever category/count changes or viewport becomes mobile
  useEffect(() => {
    setActiveSlideIndex(0);
    initializedRailRef.current = false;
    const rail = mobileRailRef.current;
    if (!rail) return;

    const raf = requestAnimationFrame(() => {
      if (centerOnCopyOneSlide(0)) {
        initializedRailRef.current = true;
      }
    });

    const ro = new ResizeObserver(() => {
      if (!initializedRailRef.current && rail.clientWidth > 0) {
        if (centerOnCopyOneSlide(0)) {
          initializedRailRef.current = true;
        }
      }
    });
    ro.observe(rail);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.clearTimeout(settleTimerRef.current);
      window.clearTimeout(resumeMarqueeTimerRef.current);
    };
  }, [selectedCategory, count, shouldLoop, centerOnCopyOneSlide]);

  // Pause auto-marquee temporarily when user touches/drags/taps controls, then resume smoothly
  const pauseMarqueeTemporarily = useCallback((resumeAfterMs = 2200) => {
    isUserInteractingRef.current = true;
    window.clearTimeout(resumeMarqueeTimerRef.current);
    if (resumeAfterMs > 0) {
      resumeMarqueeTimerRef.current = window.setTimeout(() => {
        isUserInteractingRef.current = false;
      }, resumeAfterMs);
    }
  }, []);

  // Track viewport visibility so mobile auto-marquee only runs when visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        isInViewportRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Continuous slow infinite horizontal marquee auto-scroll on mobile (1 -> 6 -> 1...)
  useEffect(() => {
    if (!shouldLoop) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTs = performance.now();
    const SPEED_PX_PER_SEC = 38; // Gentle, readable slow marquee pace

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const rail = mobileRailRef.current;
      if (
        rail &&
        rail.clientWidth > 0 &&
        isInViewportRef.current &&
        !isUserInteractingRef.current &&
        !isTeleportingRef.current
      ) {
        const cards = Array.from(rail.children) as HTMLElement[];
        if (cards.length >= count * 3) {
          const copyWidth = cards[count].offsetLeft - cards[0].offsetLeft;
          if (copyWidth > 0) {
            // Accumulate sub-pixel movement so slow speeds glide smoothly on integer-scrollLeft browsers
            fractionalScrollRef.current += SPEED_PX_PER_SEC * dt;
            const wholePx = Math.floor(fractionalScrollRef.current);
            if (wholePx >= 1) {
              fractionalScrollRef.current -= wholePx;
              let nextLeft = rail.scrollLeft + wholePx;
              if (nextLeft >= copyWidth * 2) {
                nextLeft -= copyWidth;
              } else if (nextLeft < copyWidth * 0.5) {
                nextLeft += copyWidth;
              }
              rail.scrollLeft = nextLeft;
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, shouldLoop, selectedCategory]);

  const handleMobileRailScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail || isTeleportingRef.current || count === 0) return;

    const cards = Array.from(rail.children) as HTMLElement[];
    if (!cards.length) return;

    const rawIdx = findClosestCardIndex(rail);
    const logicalIdx = ((rawIdx % count) + count) % count;
    setActiveSlideIndex((prev) => (prev === logicalIdx ? prev : logicalIdx));

    if (!shouldLoop || cards.length < count * 3) return;

    const copyWidth = cards[count].offsetLeft - cards[0].offsetLeft;
    if (copyWidth <= 0) return;

    // Hard-edge safety wrap during rapid continuous swipes
    if (rawIdx <= 0) {
      teleportScrollBy(rail, copyWidth);
      return;
    }
    if (rawIdx >= count * 3 - 1) {
      teleportScrollBy(rail, -copyWidth);
      return;
    }

    // Seamless recenter back into middle copy once scroll settles
    window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      recenterLoopIfNeeded();
    }, 140);
  };

  const stepMobileSlide = (delta: -1 | 1) => {
    pauseMarqueeTemporarily(2600);
    const rail = mobileRailRef.current;
    if (!rail || !shouldLoop) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    if (cards.length < count * 3) return;

    const copyWidth = cards[count].offsetLeft - cards[0].offsetLeft;
    let rawIdx = findClosestCardIndex(rail);

    // If near outer copies, silently recenter first so smooth scroll never hits track boundary
    if (rawIdx < count && delta < 0) {
      isTeleportingRef.current = true;
      rail.style.scrollSnapType = 'none';
      rail.scrollLeft += copyWidth;
      void rail.offsetWidth;
      rail.style.scrollSnapType = '';
      isTeleportingRef.current = false;
      rawIdx += count;
    } else if (rawIdx >= count * 2 && delta > 0) {
      isTeleportingRef.current = true;
      rail.style.scrollSnapType = 'none';
      rail.scrollLeft -= copyWidth;
      void rail.offsetWidth;
      rail.style.scrollSnapType = '';
      isTeleportingRef.current = false;
      rawIdx -= count;
    }

    const nextIdx = rawIdx + delta;
    const targetCard = cards[nextIdx];
    if (!targetCard) return;

    const nextLogical = ((nextIdx % count) + count) % count;
    setActiveSlideIndex(nextLogical);
    rail.scrollTo({
      left: getCenteredLeft(targetCard, rail),
      behavior: 'smooth',
    });
  };

  const jumpToMobileSlide = (logicalIdx: number) => {
    pauseMarqueeTemporarily(2600);
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    const targetIdx = shouldLoop ? count + logicalIdx : logicalIdx;
    const targetCard = cards[targetIdx];
    if (!targetCard) return;

    setActiveSlideIndex(logicalIdx);
    rail.scrollTo({
      left: getCenteredLeft(targetCard, rail),
      behavior: 'smooth',
    });
  };

  // Row-by-row staggered scroll reveal + smooth scroll-linked rotation on every menu plate
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.from('.menu-card-desktop', {
          y: 34,
          opacity: 0,
          scale: 0.96,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });

      // Smooth continuous scroll-driven plate rotation on all menu dishes
      gsap.utils.toArray<HTMLElement>('.menu-plate-scroll').forEach((plate, idx) => {
        const startDeg = idx % 2 === 0 ? -24 : 24;
        const endDeg = idx % 2 === 0 ? 44 : -44;
        gsap.fromTo(
          plate,
          { rotation: startDeg },
          {
            rotation: endDeg,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="bg-[#331A00] pt-3 md:pt-4 pb-4 md:pb-6 px-2 sm:px-4"
    >
      <div className="bg-[#FBF5EC] text-[#4B2800] rounded-[28px] sm:rounded-[44px] px-4 sm:px-10 py-7 md:py-20 max-w-[1400px] mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 md:gap-6 mb-4 md:mb-14">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.02] text-[#4B2800]">
              Chef’s{' '}
              <em className="italic font-semibold text-[#D9822B]">menu.</em>
            </h2>
            <p className="mt-2 md:mt-3 text-sm sm:text-base md:text-lg text-[#4B2800]/75 max-w-xl">
              Six signatures freshly fired from our Boring Road kitchen. Tap
              any plate to build your cafe tasting tray.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`oasis-pressable shrink-0 rounded-full px-3.5 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-semibold border ${
                    isActive
                      ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                      : 'bg-transparent text-[#4B2800] border-[#4B2800]/25 hover:border-[#4B2800]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Swipe Cue + Loop Controls */}
        <div className="md:hidden flex items-center justify-between text-xs font-semibold text-[#4B2800]/70 mb-3 px-0.5">
          <span className="inline-flex items-center gap-1.5">
            <MoveHorizontal
              className="w-3.5 h-3.5 text-[#D9822B]"
              aria-hidden="true"
            />
            <span>Swipe plates</span>
          </span>
          <div className="flex items-center gap-2">
            {shouldLoop && (
              <button
                type="button"
                onClick={() => stepMobileSlide(-1)}
                data-testid="mobile-plates-prev"
                aria-label="Previous plate"
                className="oasis-pressable w-7 h-7 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] text-[#4B2800] flex items-center justify-center"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <span
              data-testid="mobile-plates-counter"
              className="font-mono-ticket text-[11px] font-bold text-[#4B2800] min-w-[38px] text-center"
            >
              {count > 0 ? `${activeSlideIndex + 1} / ${count}` : '0 / 0'}
            </span>
            {shouldLoop && (
              <button
                type="button"
                onClick={() => stepMobileSlide(1)}
                data-testid="mobile-plates-next"
                aria-label="Next plate"
                className="oasis-pressable w-7 h-7 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] text-[#4B2800] flex items-center justify-center"
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* MOBILE: Continuous Slow Infinite-Loop Horizontal Marquee (still touch-swipeable!) */}
        <div
          ref={mobileRailRef}
          onScroll={handleMobileRailScroll}
          onTouchStart={() => pauseMarqueeTemporarily(0)}
          onTouchEnd={() => pauseMarqueeTemporarily(2000)}
          onPointerDown={() => pauseMarqueeTemporarily(0)}
          onPointerUp={() => pauseMarqueeTemporarily(2000)}
          onMouseEnter={() => pauseMarqueeTemporarily(0)}
          onMouseLeave={() => pauseMarqueeTemporarily(800)}
          data-testid="mobile-menu-loop-rail"
          className={`md:hidden flex overflow-x-auto gap-4 pb-2 -mx-4 px-4 no-scrollbar ${
            !shouldLoop ? 'justify-center' : ''
          }`}
        >
          {loopedSlides.map(({ dish, copy, logicalIdx }) => {
            const qty = quantities[dish.id] ?? 0;

            return (
              <article
                key={`${dish.id}-copy-${copy}`}
                data-dish-id={dish.id}
                data-logical-index={logicalIdx}
                className="menu-card shrink-0 w-[78vw] max-w-[300px] flex flex-col rounded-[24px] bg-[#F3E6D3]/65 border border-[#4B2800]/12 overflow-hidden"
              >
                <DishCardBody
                  dish={dish}
                  qty={qty}
                  onAddDish={onAddDish}
                  onDecrementDish={onDecrementDish}
                />
              </article>
            );
          })}
        </div>

        {/* Mobile Loop Dot Indicators */}
        {shouldLoop && (
          <div className="md:hidden flex items-center justify-center gap-1.5 mt-3">
            {visibleDishes.map((dish, idx) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => jumpToMobileSlide(idx)}
                aria-label={`View slide ${idx + 1}: ${dish.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeSlideIndex
                    ? 'w-5 bg-[#4B2800]'
                    : 'w-1.5 bg-[#4B2800]/25'
                }`}
              />
            ))}
          </div>
        )}

        {/* DESKTOP: 3-Column Staggered Grid */}
        <motion.div
          layout
          data-testid="menu-cards-container"
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7"
        >
          {visibleDishes.map((dish) => {
            const qty = quantities[dish.id] ?? 0;

            return (
              <motion.article
                layout
                key={dish.id}
                className="menu-card menu-card-desktop flex flex-col rounded-[26px] bg-[#F3E6D3]/65 border border-[#4B2800]/12 overflow-hidden"
              >
                <DishCardBody
                  dish={dish}
                  qty={qty}
                  onAddDish={onAddDish}
                  onDecrementDish={onDecrementDish}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* Dedicated Full Menu Product Page CTA */}
        <div className="mt-6 md:mt-10 flex justify-center">
          <button
            type="button"
            data-testid="open-full-menu-btn"
            onClick={onOpenFullMenu}
            className="oasis-pressable inline-flex items-center gap-2 rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] px-6 py-3 text-sm font-bold shadow-[0_10px_24px_rgba(75,40,0,0.16)]"
          >
            <span>Explore full menu ({FULL_MENU_ITEMS.length} dishes)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
