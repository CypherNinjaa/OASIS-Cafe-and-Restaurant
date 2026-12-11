import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { OasisDish } from '../data/oasisData';
import { Navbar } from './Navbar';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroCarouselProps {
  dishes: OasisDish[];
  cartCount: number;
  onAddDish: (dish: OasisDish) => void;
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onOpenFullMenu: () => void;
}

// Slide 4 (Espresso Biscoff Tiramisu) flips into Oasis's rich roasted-amber surface with warm cream wordmark (matching video 0:05.0)
const DARK_SLIDE_ID = 'espresso-biscoff-tiramisu';
const DARK_SLIDE_BG = '#9A4B12';

export function HeroCarousel({
  dishes,
  cartCount,
  onOpenCart,
  onOpenBooking,
  onOpenFullMenu,
}: HeroCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const count = dishes.length;
  const activeDish = dishes[activeIndex];
  const isDarkHero = activeDish.id === DARK_SLIDE_ID;
  const activeBg = isDarkHero ? DARK_SLIDE_BG : activeDish.bgHex;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  // Subtle scroll-out parallax matching video 0:07.5 -> 0:08.5
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.to('.hero-wordmark-parallax', {
        y: 44,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.hero-plates-parallax', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: sectionRef },
  );

  const getWrappedOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
      style={{ backgroundColor: activeBg }}
      className="relative w-full overflow-hidden transition-colors duration-700 ease-out select-none"
    >
      {/* Subtle oversized background botanical silhouettes echoing reference video edges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-700 ${
          isDarkHero ? 'opacity-[0.14]' : 'opacity-[0.09]'
        }`}
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-60 440 C 70 330, 175 405, 195 555 C 125 655, 10 660, -60 595 Z"
          fill={isDarkHero ? '#331A00' : '#4B2800'}
        />
        <path
          d="M1500 390 C 1355 340, 1280 450, 1315 585 C 1390 660, 1475 630, 1510 535 Z"
          fill={isDarkHero ? '#331A00' : '#4B2800'}
        />
      </svg>

      <Navbar
        cartCount={cartCount}
        isDarkHero={isDarkHero}
        onOpenCart={onOpenCart}
        onOpenBooking={onOpenBooking}
        onOpenFullMenu={onOpenFullMenu}
      />

      {/* Clean Full-Bleed Poster Hero Stage (Video 0:00–0:07.5 — zero bulky bottom bar) */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 pt-1 md:pt-2 pb-4 md:pb-8">
        {/* Giant Editorial Wordmark morphing between espresso and warm cream */}
        <h1
          data-testid="hero-wordmark"
          className={`hero-wordmark-parallax font-display font-black tracking-[-0.045em] leading-[0.84] text-center pointer-events-none relative z-10 transition-colors duration-700 ${
            isDarkHero ? 'text-[#FBF5EC]' : 'text-[#4B2800]'
          }`}
          style={{ fontSize: 'clamp(5.6rem, 23.5vw, 22.5rem)' }}
        >
          Oasis.
        </h1>

        {/* 3-Plate Belt-Slide Carousel Stage (touch-swipe enabled) */}
        <div
          onTouchStart={(e) => {
            setIsPaused(true);
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            if (startX !== null && endX !== null) {
              const dx = endX - startX;
              if (Math.abs(dx) > 38) {
                if (dx < 0) goNext();
                else goPrev();
              }
            }
            touchStartXRef.current = null;
          }}
          className="hero-plates-parallax relative z-20 -mt-10 sm:-mt-20 md:-mt-28 lg:-mt-38 h-[270px] sm:h-[390px] md:h-[490px] lg:h-[550px] flex items-center justify-center touch-pan-y"
        >
          {dishes.map((dish, idx) => {
            const offset = getWrappedOffset(idx);
            const isVisible = Math.abs(offset) <= 1;
            const isCenter = offset === 0;

            const xPercent = offset * 104;
            const scale = isCenter ? 1.03 : 0.76;
            const rotateDeg = offset * 28;

            return (
              <motion.div
                key={dish.id}
                initial={false}
                animate={{
                  x: `${xPercent}%`,
                  y: isCenter ? '3%' : '14%',
                  scale,
                  rotate: rotateDeg,
                  opacity: isVisible ? (isCenter ? 1 : 0.94) : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 145,
                  damping: 22,
                  mass: 0.95,
                }}
                style={{
                  zIndex: isCenter ? 25 : 15,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[440px] md:h-[440px] lg:w-[490px] lg:h-[490px] flex items-center justify-center"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (offset === -1) goPrev();
                    else if (offset === 1) goNext();
                  }}
                  aria-label={
                    isCenter
                      ? `${dish.name} — active featured plate`
                      : `Preview ${dish.name}`
                  }
                  className={`w-full h-full rounded-full focus:outline-none ${
                    isCenter ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-contain plate-shadow pointer-events-none"
                    draggable={false}
                  />
                </button>
              </motion.div>
            );
          })}

          {/* Minimal Circular Left / Right Controls matching reference */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous dish"
            className={`oasis-pressable absolute left-1 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-sm flex items-center justify-center ${
              isDarkHero
                ? 'bg-[#FBF5EC]/20 hover:bg-[#FBF5EC] text-[#FBF5EC] hover:text-[#4B2800]'
                : 'bg-[#4B2800]/16 hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D]'
            }`}
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next dish"
            className={`oasis-pressable absolute right-1 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-sm flex items-center justify-center ${
              isDarkHero
                ? 'bg-[#FBF5EC]/20 hover:bg-[#FBF5EC] text-[#FBF5EC] hover:text-[#4B2800]'
                : 'bg-[#4B2800]/16 hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D]'
            }`}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Accessible active dish state for screen readers & tests */}
        <span data-testid="hero-active-dish-title" className="sr-only">
          {activeDish.name}
        </span>

        {/* Subtle minimalist dot indicators on mobile */}
        <div className="md:hidden relative z-30 flex items-center justify-center gap-1.5 mt-1">
          {dishes.map((dish, idx) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${dish.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? isDarkHero
                    ? 'w-5 bg-[#FBF5EC]'
                    : 'w-5 bg-[#4B2800]'
                  : isDarkHero
                    ? 'w-1.5 bg-[#FBF5EC]/35'
                    : 'w-1.5 bg-[#4B2800]/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
