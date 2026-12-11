import { useRef, useState } from 'react';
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
} from 'lucide-react';
import type { DishCategory, OasisDish } from '../data/oasisData';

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

export function MenuSection({
  dishes,
  quantities,
  onAddDish,
  onDecrementDish,
  onOpenFullMenu,
}: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'All' | DishCategory>(
    'All',
  );

  const visibleDishes =
    selectedCategory === 'All'
      ? dishes
      : dishes.filter((d) => d.category === selectedCategory);

  // Row-by-row staggered scroll reveal + smooth scroll-linked rotation on every menu plate
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.from('.menu-card', {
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

        {/* Mobile Swipe Cue */}
        <div className="md:hidden flex items-center justify-between text-xs font-semibold text-[#4B2800]/65 mb-3 px-0.5">
          <span className="inline-flex items-center gap-1.5">
            <MoveHorizontal
              className="w-3.5 h-3.5 text-[#D9822B]"
              aria-hidden="true"
            />
            <span>Swipe plates</span>
          </span>
          <span>
            {visibleDishes.length}{' '}
            {visibleDishes.length === 1 ? 'dish' : 'dishes'}
          </span>
        </div>

        {/* Mobile Horizontal Snap-Scroll Rail / Desktop 3-Column Staggered Grid */}
        <motion.div
          layout
          data-testid="menu-cards-container"
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
        >
          {visibleDishes.map((dish) => {
            const qty = quantities[dish.id] ?? 0;

            return (
              <motion.article
                layout
                key={dish.id}
                className="menu-card shrink-0 snap-center w-[78vw] max-w-[300px] md:w-auto md:max-w-none flex flex-col rounded-[24px] md:rounded-[26px] bg-[#F3E6D3]/65 border border-[#4B2800]/12 overflow-hidden"
              >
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
            <span>Explore full menu (18 dishes)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
