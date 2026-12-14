import { ShoppingBag, MapPin } from 'lucide-react';
import { OASIS_LOCATION } from '../data/oasisData';

interface NavbarProps {
  cartCount: number;
  isDarkHero?: boolean;
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onOpenFullMenu: () => void;
}

export function Navbar({
  cartCount,
  isDarkHero = false,
  onOpenCart,
  onOpenBooking,
  onOpenFullMenu,
}: NavbarProps) {
  const textColor = isDarkHero ? 'text-[#FBF5EC]' : 'text-[#4B2800]';
  const hoverColor = isDarkHero
    ? 'hover:text-[#F2A55D]'
    : 'hover:text-[#D9822B]';

  return (
    <>
      <header className="relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-9 pt-3.5 md:pt-5 pb-1.5 md:pb-2 flex items-center justify-between gap-3">
        {/* 100% Transparent Oasis Logo — swaps smoothly between espresso and golden-cream on dark hero slide */}
        <a
          href="#top"
          aria-label="Oasis Cafe & Restro home"
          data-testid="navbar-brand-logo"
          className="inline-flex items-center shrink-0 oasis-pressable bg-transparent"
        >
          <img
            src={
              isDarkHero
                ? 'images/brand/logo-horizontal-gold.png'
                : 'images/brand/logo-horizontal-espresso.png'
            }
            alt="Oasis Cafe & Restro"
            className="h-14 sm:h-16 md:h-20 lg:h-[84px] w-auto object-contain select-none transition-opacity duration-500"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-5 lg:gap-7 text-sm lg:text-[15px] font-medium transition-colors duration-500 ${textColor}`}
        >
          <button
            type="button"
            onClick={onOpenFullMenu}
            className={`whitespace-nowrap shrink-0 font-semibold transition-colors duration-200 ${hoverColor}`}
          >
            Full Menu
          </button>
          <a
            href="#our-craft"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 ${hoverColor}`}
          >
            How it works
          </a>
          <a
            href="#reserve"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 ${hoverColor}`}
          >
            Tables
          </a>
          <a
            href="#reviews"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 ${hoverColor}`}
          >
            Reviews
          </a>
          <a
            href={OASIS_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-200 ${hoverColor}`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Boring Road</span>
          </a>
        </nav>

        <div className="flex items-center gap-2 md:gap-3 md:pr-14 lg:pr-16 shrink-0">
          <button
            type="button"
            onClick={onOpenFullMenu}
            className={`md:hidden oasis-pressable whitespace-nowrap inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
              isDarkHero
                ? 'border-[#FBF5EC]/35 bg-[#FBF5EC]/15 text-[#FBF5EC]'
                : 'border-[#4B2800]/25 bg-[#FBF5EC]/85 text-[#4B2800]'
            }`}
          >
            Menu
          </button>
          <button
            type="button"
            onClick={onOpenBooking}
            className={`oasis-pressable whitespace-nowrap shrink-0 inline-flex items-center rounded-full border backdrop-blur-sm px-3.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold transition-colors duration-300 ${
              isDarkHero
                ? 'border-[#FBF5EC]/40 bg-[#FBF5EC]/15 text-[#FBF5EC] hover:bg-[#FBF5EC] hover:text-[#4B2800]'
                : 'border-[#4B2800]/30 bg-[#FBF5EC]/75 text-[#4B2800] hover:bg-[#4B2800] hover:text-[#F2A55D]'
            }`}
          >
            Book a table
          </button>
        </div>
      </header>

      {/* Fixed desktop top-right floating tray button (mobile uses thumb-zone MobileBottomDock) */}
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Open table tray (${cartCount} items)`}
        className="oasis-pressable hidden md:flex fixed top-5 right-6 z-50 w-12 h-12 rounded-full bg-[#FBF5EC] text-[#4B2800] border border-[#4B2800]/20 shadow-[0_10px_28px_rgba(51,26,0,0.18)] items-center justify-center hover:bg-[#F2A55D] hover:border-[#4B2800]"
      >
        <ShoppingBag className="w-5 h-5" aria-hidden="true" />
        {cartCount > 0 && (
          <span
            data-testid="tray-count-badge"
            className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#4B2800] text-[#F2A55D] text-[11px] font-bold flex items-center justify-center leading-none"
          >
            {cartCount}
          </span>
        )}
      </button>
    </>
  );
}
