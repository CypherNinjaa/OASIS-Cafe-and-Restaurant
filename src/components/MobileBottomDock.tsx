import { useEffect, useState } from 'react';
import { Home, UtensilsCrossed, Flame, CalendarDays, ShoppingBag } from 'lucide-react';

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

  return (
    <nav
      aria-label="Mobile quick navigation"
      data-testid="mobile-bottom-dock"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 max-w-[366px] mx-auto rounded-full bg-[#331A00]/94 backdrop-blur-md border border-[#F2A55D]/25 shadow-[0_14px_34px_rgba(26,13,0,0.48)] px-2 py-1.5"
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
              className={`oasis-pressable flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-full text-[10px] font-semibold transition-colors ${
                isActive
                  ? 'bg-[#F2A55D] text-[#331A00]'
                  : 'text-[#FBF5EC]/78 hover:text-[#F2A55D]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={onOpenCart}
          data-testid="mobile-dock-tray-btn"
          aria-label={`Open table tray (${cartCount} items)`}
          className="oasis-pressable relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-full text-[10px] font-semibold text-[#FBF5EC]/85 hover:text-[#F2A55D]"
        >
          <span className="relative">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                data-testid="mobile-tray-count-badge"
                className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F2A55D] text-[#331A00] text-[10px] font-extrabold flex items-center justify-center leading-none"
              >
                {cartCount}
              </span>
            )}
          </span>
          <span>Tray</span>
        </button>
      </div>
    </nav>
  );
}
