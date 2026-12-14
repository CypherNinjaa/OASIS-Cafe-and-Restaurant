import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  MessageCircle,
  PartyPopper,
} from 'lucide-react';
import {
  HERO_DISHES,
  GUEST_OPTIONS,
  TABLE_SLOTS,
  OASIS_LOCATION,
  buildWhatsAppUrl,
} from '../data/oasisData';

interface TableConfiguratorProps {
  guests: number;
  onChangeGuests: (n: number) => void;
  slotId: string;
  onChangeSlot: (id: string) => void;
  onReserveClick: () => void;
}

const STEPPER_LADDER = [1, 2, 4, 6, 8, 10, 12, 15, 20, 25, 30] as const;
const MAX_GUESTS = 100;

export function TableConfigurator({
  guests,
  onChangeGuests,
  slotId,
  onChangeSlot,
  onReserveClick,
}: TableConfiguratorProps) {
  const plateCount = Math.min(6, Math.max(1, guests));
  const displayedDishes = HERO_DISHES.slice(0, plateCount);
  const selectedSlot =
    TABLE_SLOTS.find((s) => s.id === slotId) ?? TABLE_SLOTS[2];
  const isLargeGroup = guests >= 10;

  const setClampedGuests = (value: number) => {
    const next = Math.max(1, Math.min(MAX_GUESTS, Math.round(value)));
    onChangeGuests(next);
  };

  const stepGuests = (delta: -1 | 1) => {
    if (delta > 0) {
      const nextStep = STEPPER_LADDER.find((n) => n > guests);
      setClampedGuests(nextStep ?? guests + 5);
    } else {
      const prevSteps = STEPPER_LADDER.filter((n) => n < guests);
      const prevStep = prevSteps[prevSteps.length - 1];
      setClampedGuests(prevStep ?? 1);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    [
      'Hello Oasis Cafe & Restro!',
      'I would like to reserve a table:',
      '',
      `• Guests: ${guests} ${guests === 1 ? 'Guest' : 'Guests'}${isLargeGroup ? ' (Large Group / Party)' : ''}`,
      `• Preferred Slot: ${selectedSlot.label} (${selectedSlot.time})`,
      '',
      'Please confirm table availability.',
    ].join('\n'),
  );

  const startAngle =
    plateCount === 1
      ? -Math.PI / 2
      : plateCount === 6
        ? -Math.PI / 2
        : -Math.PI / 4;

  const radiusPct = plateCount >= 6 ? 32.5 : plateCount === 1 ? 28.5 : 30;

  return (
    <section
      id="reserve"
      className="bg-[#331A00] text-[#FBF5EC] py-12 md:py-24 px-4 sm:px-10"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        {/* Left Controls */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-3 text-xs sm:text-sm mb-3 md:mb-4">
            <span className="font-display font-bold text-[#F2A55D]">03</span>
            <span className="text-[#FBF5EC]/70 font-medium">Table booking</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.02] text-[#FBF5EC]">
            Set the{' '}
            <em className="italic font-semibold text-[#F2A55D]">table.</em>
          </h2>
          <p className="mt-2.5 md:mt-4 text-sm sm:text-base text-[#FBF5EC]/75 max-w-md leading-relaxed">
            Pick your party size and dining slot at our Boring Road Chauraha
            dining room. Solo coffee, family dinner, or 10+ group celebrations —
            reserve directly on WhatsApp.
          </p>

          {/* Party Size Selector (Quick presets + 10+ Custom Group Support) */}
          <div className="mt-5 md:mt-8">
            <label className="block text-xs sm:text-sm font-medium text-[#FBF5EC]/75 mb-2.5">
              Guests
            </label>
            <div className="flex flex-wrap gap-2">
              {GUEST_OPTIONS.map((num) => {
                const active = guests === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onChangeGuests(num)}
                    aria-pressed={active}
                    data-testid={`guests-pill-${num}`}
                    className={`oasis-pressable w-10 h-10 md:w-11 md:h-11 rounded-xl text-sm font-bold border ${
                      active
                        ? 'bg-[#FBF5EC] text-[#331A00] border-[#FBF5EC]'
                        : 'bg-[#4B2800] text-[#FBF5EC] border-[#F2A55D]/25 hover:border-[#F2A55D]'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onChangeGuests(isLargeGroup ? guests : 10)}
                aria-pressed={isLargeGroup}
                data-testid="guests-pill-10plus"
                className={`oasis-pressable h-10 md:h-11 px-3.5 rounded-xl text-sm font-bold border ${
                  isLargeGroup
                    ? 'bg-[#F2A55D] text-[#331A00] border-[#F2A55D]'
                    : 'bg-[#4B2800] text-[#F2A55D] border-[#F2A55D]/35 hover:border-[#F2A55D]'
                }`}
              >
                {isLargeGroup ? `${guests} Guests` : '10+ Group'}
              </button>
            </div>

            {/* Custom Party Size Controls when 10+ Group is active */}
            {isLargeGroup && (
              <div
                data-testid="large-group-controls"
                className="mt-3 rounded-2xl bg-[#4B2800] border border-[#F2A55D]/35 p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#FBF5EC]/85">
                    Exact headcount (up to {MAX_GUESTS})
                  </span>
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setClampedGuests(guests - 1)}
                      aria-label="Decrease guests"
                      className="oasis-pressable w-8 h-8 rounded-lg bg-[#331A00] text-[#F2A55D] border border-[#F2A55D]/25 flex items-center justify-center hover:bg-[#F2A55D] hover:text-[#331A00]"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={MAX_GUESTS}
                      data-testid="custom-guests-input"
                      aria-label="Custom number of guests"
                      value={guests}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        if (!Number.isNaN(parsed)) setClampedGuests(parsed);
                      }}
                      className="w-16 h-8 rounded-lg bg-[#331A00] border border-[#F2A55D]/35 text-center text-sm font-bold text-[#FBF5EC] focus:outline-none focus:border-[#F2A55D]"
                    />
                    <button
                      type="button"
                      onClick={() => setClampedGuests(guests + 1)}
                      aria-label="Increase guests"
                      className="oasis-pressable w-8 h-8 rounded-lg bg-[#331A00] text-[#F2A55D] border border-[#F2A55D]/25 flex items-center justify-center hover:bg-[#F2A55D] hover:text-[#331A00]"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[10, 15, 20, 30, 50].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setClampedGuests(preset)}
                      className={`oasis-pressable rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                        guests === preset
                          ? 'bg-[#F2A55D] text-[#331A00] border-[#F2A55D]'
                          : 'bg-[#331A00]/65 text-[#FBF5EC]/80 border-[#F2A55D]/20 hover:border-[#F2A55D]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-bold text-[#F2A55D]">
                    <PartyPopper className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>15% Birthday &amp; Kitty Party OFF</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Dining Slot Selector */}
          <div className="mt-5 md:mt-7">
            <label className="block text-xs sm:text-sm font-medium text-[#FBF5EC]/75 mb-2.5">
              Dining slot
            </label>
            <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {TABLE_SLOTS.map((slot) => {
                const active = slotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => onChangeSlot(slot.id)}
                    aria-pressed={active}
                    className={`oasis-pressable shrink-0 rounded-xl px-3 md:px-3.5 py-2 md:py-2.5 text-left border ${
                      active
                        ? 'bg-[#F2A55D] text-[#331A00] border-[#F2A55D]'
                        : 'bg-[#4B2800] text-[#FBF5EC] border-[#F2A55D]/25 hover:border-[#F2A55D]'
                    }`}
                  >
                    <div className="text-[11px] md:text-xs font-semibold opacity-80">
                      {slot.label}
                    </div>
                    <div className="text-xs md:text-sm font-bold">
                      {slot.time}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Table Estimate + WhatsApp Booking CTAs */}
          <div className="mt-6 md:mt-9 pt-5 md:pt-7 border-t border-[#FBF5EC]/15">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-black text-3xl sm:text-5xl text-[#F2A55D] tabular-nums">
                ₹{OASIS_LOCATION.avgGuestSpend}
              </span>
              <span className="text-xs sm:text-sm text-[#FBF5EC]/70">
                / guest avg.
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#FBF5EC]/65">
              {guests} {guests === 1 ? 'guest' : 'guests'} ·{' '}
              {selectedSlot.label} ({selectedSlot.time}) · Final bill &amp;
              offers calculated at counter
            </p>

            <div className="mt-5 md:mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReserveClick}
                data-testid="reserve-table-btn"
                className="oasis-pressable flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full bg-[#F2A55D] hover:bg-[#F5B97E] text-[#331A00] px-7 py-3.5 text-sm sm:text-base font-bold shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Reserve via WhatsApp</span>
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="quick-whatsapp-book-link"
                className="oasis-pressable inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F2A55D]/40 bg-[#4B2800] hover:bg-[#F2A55D]/15 text-[#F2A55D] px-4 py-3.5 text-xs sm:text-sm font-semibold"
              >
                <span>Direct chat</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Live Circular Dining Table + Top `< Guests >` Stepper */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center gap-5">
          <div
            data-testid="table-top-stepper"
            className="inline-flex items-center gap-8 text-sm font-semibold text-[#FBF5EC]/80"
          >
            <button
              type="button"
              onClick={() => stepGuests(-1)}
              disabled={guests <= 1}
              aria-label="Fewer guests"
              className="oasis-pressable w-8 h-8 rounded-full hover:bg-[#FBF5EC]/12 disabled:opacity-30 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="tracking-wide text-[#FBF5EC]">
              {isLargeGroup ? 'Group Size' : 'Guests'}
            </span>
            <button
              type="button"
              onClick={() => stepGuests(1)}
              disabled={guests >= MAX_GUESTS}
              aria-label="More guests"
              className="oasis-pressable w-8 h-8 rounded-full hover:bg-[#FBF5EC]/12 disabled:opacity-30 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            data-testid="dining-table-circle"
            style={{
              background:
                'radial-gradient(circle at 38% 32%, #6E3E0E 0%, #562E07 66%, #412103 100%)',
            }}
            className="relative w-[290px] h-[290px] sm:w-[450px] sm:h-[450px] md:w-[500px] md:h-[500px] rounded-full shadow-[0_32px_72px_rgba(0,0,0,0.45),inset_0_0_48px_rgba(32,14,0,0.42)] flex items-center justify-center overflow-hidden"
          >
            {/* Concentric tonal tabletop rings */}
            <div className="absolute inset-4 rounded-full border border-[#F2A55D]/14 pointer-events-none" />
            <div className="absolute inset-12 rounded-full border border-[#F2A55D]/08 pointer-events-none" />

            <div className="text-center z-10 pointer-events-none select-none">
              <span className="block text-xs sm:text-sm font-medium text-[#FBF5EC]/70 mb-0.5">
                {isLargeGroup ? 'party of' : 'for'}
              </span>
              <span
                data-testid="table-center-count"
                className="font-display font-black text-5xl sm:text-7xl md:text-8xl leading-none text-[#FBF5EC] tabular-nums"
              >
                {guests}
              </span>
            </div>

            {/* Continuously revolving orbital plate ring */}
            <div
              data-testid="table-revolving-ring"
              className="oasis-table-revolve absolute inset-0 pointer-events-none"
            >
              <AnimatePresence>
                {displayedDishes.map((dish, idx) => {
                  const angleRad =
                    startAngle + (idx / displayedDishes.length) * Math.PI * 2;
                  const leftPct = 50 + Math.cos(angleRad) * radiusPct;
                  const topPct = 50 + Math.sin(angleRad) * radiusPct;

                  return (
                    <div
                      key={dish.id}
                      data-testid={`table-plate-${idx}`}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        transition:
                          'left 520ms cubic-bezier(0.23, 1, 0.32, 1), top 520ms cubic-bezier(0.23, 1, 0.32, 1)',
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                        plateCount >= 6
                          ? 'w-[58px] h-[58px] sm:w-[92px] sm:h-[92px] md:w-[104px] md:h-[104px]'
                          : 'w-[74px] h-[74px] sm:w-[116px] sm:h-[116px] md:w-[128px] md:h-[128px]'
                      }`}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.72, rotate: -22 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.72, rotate: 22 }}
                        transition={{
                          type: 'spring',
                          stiffness: 190,
                          damping: 22,
                        }}
                        className="w-full h-full"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-contain plate-shadow-soft select-none"
                          draggable={false}
                        />
                      </motion.div>
                    </div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
