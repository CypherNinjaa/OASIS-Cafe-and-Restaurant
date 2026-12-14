import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  UtensilsCrossed,
  Flame,
  CalendarDays,
  ShoppingBag,
} from 'lucide-react';

interface MobileBottomDockProps {
  cartCount: number;
  onOpenCart: () => void;
}

const SECTION_ITEMS = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'menu', label: 'Menu', href: '#menu', icon: UtensilsCrossed },
  { id: 'our-craft', label: 'Craft', href: '#our-craft', icon: Flame },
  { id: 'reserve', label: 'Table', href: '#reserve', icon: CalendarDays },
] as const;

export function MobileBottomDock({
  cartCount,
  onOpenCart,
}: MobileBottomDockProps) {
  const [activeId, setActiveId] = useState<string>('top');
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const prevCartCountRef = useRef(cartCount);

  // Track currently visible section for sliding active indicator
  useEffect(() => {
    const ids = SECTION_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Auto-hide smoothly on downward scroll, reappear on upward scroll or near top/bottom
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollYRef.current;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const nearTop = currentY <= 64;
        const nearBottom = maxScroll > 200 && currentY >= maxScroll - 72;

        if (nearTop || nearBottom) {
          setIsVisible(true);
        } else if (delta > 8 && currentY > 90) {
          setIsVisible(false);
        } else if (delta < -6) {
          setIsVisible(true);
        }

        lastScrollYRef.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Briefly reveal dock whenever an item is added to tray so user sees live badge feedback
  useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      setIsVisible(true);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  return (
    <motion.nav
      aria-label="Mobile quick navigation"
      data-testid="mobile-bottom-dock"
      data-dock-visible={isVisible ? 'true' : 'false'}
      initial={false}
      animate={{
        y: isVisible ? 0 : 108,
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.94,
      }}
      transition={{
        type: 'spring',
        stiffness: 340,
        damping: 30,
        mass: 0.85,
      }}
      className={`md:hidden fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-3 right-3 z-40 max-w-[376px] mx-auto rounded-[28px] bg-[#261200]/90 backdrop-blur-xl border border-[#F2A55D]/28 shadow-[0_20px_44px_rgba(16,7,0,0.58),inset_0_1px_0_rgba(251,245,236,0.14)] p-1.5 ${
        isVisible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {SECTION_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-[22px] text-[10px] font-bold tracking-wide transition-colors ${
                isActive
                  ? 'text-[#261200]'
                  : 'text-[#FBF5EC]/75 hover:text-[#F2A55D]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileDockActivePill"
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                  }}
                  className="absolute inset-0 rounded-[22px] bg-gradient-to-b from-[#F5B472] to-[#E59245] shadow-[0_6px_16px_rgba(242,165,93,0.34)]"
                />
              )}
              <Icon
                className="relative z-10 w-[18px] h-[18px]"
                strokeWidth={isActive ? 2.3 : 1.9}
                aria-hidden="true"
              />
              <span className="relative z-10 leading-none mt-0.5">
                {item.label}
              </span>
            </a>
          );
        })}

        {/* Elevated Tray Action Pill */}
        <motion.button
          key={cartCount}
          initial={cartCount > 0 ? { scale: 1.08 } : false}
          animate={{ scale: 1 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          type="button"
          onClick={onOpenCart}
          data-testid="mobile-dock-tray-btn"
          aria-label={`Open order tray (${cartCount} items)`}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-[22px] text-[10px] font-bold tracking-wide transition-colors border ${
            cartCount > 0
              ? 'bg-[#4B2800] border-[#F2A55D]/45 text-[#F2A55D]'
              : 'bg-[#FBF5EC]/8 border-[#FBF5EC]/10 text-[#FBF5EC]/88 hover:text-[#F2A55D]'
          }`}
        >
          <span className="relative">
            <ShoppingBag
              className="w-[18px] h-[18px]"
              strokeWidth={2.1}
              aria-hidden="true"
            />
            {cartCount > 0 && (
              <span
                data-testid="mobile-tray-count-badge"
                className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F2A55D] text-[#261200] text-[10px] font-black flex items-center justify-center leading-none shadow-sm"
              >
                {cartCount}
              </span>
            )}
          </span>
          <span className="leading-none mt-0.5">Tray</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}
