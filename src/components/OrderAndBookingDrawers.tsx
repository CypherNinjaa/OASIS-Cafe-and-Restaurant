import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Calendar,
  Users,
  Clock,
  MapPin,
  Tag,
  Phone,
} from 'lucide-react';
import {
  OASIS_LOCATION,
  OASIS_OFFERS,
  TABLE_SLOTS,
  type OasisDish,
} from '../data/oasisData';

export interface CartEntry {
  dish: OasisDish;
  qty: number;
}

interface TableTrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onAddDish: (dish: OasisDish) => void;
  onDecrementDish: (dishId: string) => void;
  onClearCart: () => void;
}

export function TableTrayDrawer({
  isOpen,
  onClose,
  items,
  onAddDish,
  onDecrementDish,
  onClearCart,
}: TableTrayDrawerProps) {
  const [tableNumber, setTableNumber] = useState('Dine-In · Boring Rd');
  const [appliedOfferId, setAppliedOfferId] = useState<string | null>(
    'opening-discount',
  );
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.dish.price * item.qty,
    0,
  );
  const appliedOffer =
    OASIS_OFFERS.find((o) => o.id === appliedOfferId) ?? null;
  const discountAmount = appliedOffer
    ? Math.round(subtotal * (appliedOffer.discountPercent / 100))
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const gst = Math.round(discountedSubtotal * 0.05);
  const grandTotal = discountedSubtotal + gst;

  const handleConfirmOrder = () => {
    setOrderPlaced(true);
    window.setTimeout(() => {
      onClearCart();
    }, 300);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#1A0D00]/55 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Oasis Table Tray"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#FBF5EC] text-[#4B2800] shadow-2xl flex flex-col border-l border-[#4B2800]/15"
          >
            <div className="px-6 py-5 border-b border-[#4B2800]/15 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#4B2800]">
                  Your table tray
                </h2>
                <p className="text-xs text-[#4B2800]/70 mt-0.5">
                  Oasis Cafe &amp; Restro · Boring Road
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close tray"
                className="oasis-pressable w-9 h-9 rounded-full bg-[#4B2800]/10 hover:bg-[#4B2800] text-[#4B2800] hover:text-[#F2A55D] flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-[#4B2800] text-[#F2A55D] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                    Sent to the Oasis pass
                  </h3>
                  <p className="mt-2 text-sm text-[#4B2800]/75 max-w-xs">
                    Show ticket{' '}
                    <span className="font-mono-ticket font-bold">
                      #OAS-{Math.floor(100 + Math.random() * 899)}
                    </span>{' '}
                    to your server at Boring Road ({tableNumber}) to fire your
                    plates fresh.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="oasis-pressable mt-6 rounded-full bg-[#4B2800] text-[#F2A55D] px-6 py-2.5 text-sm font-semibold"
                  >
                    Back to menu
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <img
                    src="images/brand/chef-mark-espresso.png"
                    alt=""
                    className="w-16 h-20 object-contain opacity-30 mb-4"
                  />
                  <h3 className="font-display font-bold text-xl text-[#4B2800]">
                    Your tray is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#4B2800]/70 max-w-xs">
                    Add plates from our featured carousel or Chef’s menu to
                    build your table tasting order.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ dish, qty }) => (
                    <li
                      key={dish.id}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-[#F3E6D3]/60 border border-[#4B2800]/10"
                    >
                      {dish.image ? (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-16 h-16 object-contain shrink-0 plate-shadow-soft"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-[#4B2800]/10 border border-[#4B2800]/12 flex items-center justify-center shrink-0">
                          <img
                            src="images/brand/chef-mark-espresso.png"
                            alt=""
                            className="w-7 h-9 object-contain opacity-80"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-bold text-sm text-[#4B2800] truncate">
                          {dish.name}
                        </h4>
                        <p className="text-xs text-[#4B2800]/70 mt-0.5">
                          ₹{dish.price} · {dish.prepTime}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onDecrementDish(dish.id)}
                            aria-label={`Decrease ${dish.name}`}
                            className="oasis-pressable w-6 h-6 rounded-full bg-[#4B2800]/12 hover:bg-[#4B2800] hover:text-[#F2A55D] flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="text-xs font-bold min-w-[16px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddDish(dish)}
                            aria-label={`Increase ${dish.name}`}
                            className="oasis-pressable w-6 h-6 rounded-full bg-[#4B2800]/12 hover:bg-[#4B2800] hover:text-[#F2A55D] flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <div className="font-display font-bold text-base text-[#4B2800] shrink-0">
                        ₹{dish.price * qty}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-[#4B2800]/15 bg-[#F3E6D3]/50 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                    Service preference
                  </label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FBF5EC] px-3 py-2 text-sm font-medium text-[#4B2800]"
                  >
                    <option value="Dine-In · Boring Rd">
                      Dine-In · Fire when I arrive
                    </option>
                    <option value="Patio Seating">
                      Patio Seating · Pre-order
                    </option>
                    <option value="Counter Pickup">
                      Express Counter Pickup
                    </option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#D9822B]" aria-hidden="true" />
                    <span>Apply dine-in offer</span>
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {OASIS_OFFERS.map((offer) => {
                      const active = appliedOfferId === offer.id;
                      return (
                        <button
                          key={offer.id}
                          type="button"
                          onClick={() =>
                            setAppliedOfferId(active ? null : offer.id)
                          }
                          aria-pressed={active}
                          className={`oasis-pressable rounded-xl px-2 py-2 text-left border transition-colors ${
                            active
                              ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                              : 'bg-[#FBF5EC] text-[#4B2800] border-[#4B2800]/20 hover:border-[#4B2800]'
                          }`}
                        >
                          <div className="text-[10px] font-extrabold leading-tight line-clamp-1">
                            {offer.title}
                          </div>
                          <div
                            className={`text-[10px] font-bold mt-0.5 ${
                              active ? 'text-[#FBF5EC]/85' : 'text-[#8C4D0F]'
                            }`}
                          >
                            {offer.discount} {active ? '✓' : ''}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#4B2800]/75">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {appliedOffer && discountAmount > 0 && (
                    <div className="flex justify-between font-semibold text-[#1F6F3D]">
                      <span>
                        {appliedOffer.title} ({appliedOffer.discountPercent}%)
                      </span>
                      <span>−₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4B2800]/75">
                    <span>Restaurant GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between font-display font-bold text-lg text-[#4B2800] pt-1.5 border-t border-[#4B2800]/15">
                    <span>Estimated total</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Clear tray"
                    className="oasis-pressable p-3 rounded-full border border-[#4B2800]/20 text-[#4B2800]/70 hover:bg-[#4B2800]/10"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="oasis-pressable flex-1 rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 px-5 text-sm font-bold"
                  >
                    Confirm pre-order
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  guests: number;
  slotId: string;
  onChangeGuests: (n: number) => void;
  onChangeSlot: (id: string) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  guests,
  slotId,
  onChangeGuests,
  onChangeSlot,
}: BookingModalProps) {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('Today');
  const [notes, setNotes] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const selectedSlot =
    TABLE_SLOTS.find((s) => s.id === slotId) ?? TABLE_SLOTS[2];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = `OAS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(randomCode);
  };

  const handleClose = () => {
    setConfirmedCode(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#1A0D00]/65 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reserve a table at Oasis Cafe & Restro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-lg rounded-[30px] bg-[#FBF5EC] text-[#4B2800] border border-[#4B2800]/15 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#331A00] text-[#FBF5EC] px-7 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="images/brand/chef-mark-gold.png"
                  alt=""
                  className="w-8 h-9 object-contain"
                />
                <div>
                  <h2 className="font-display font-bold text-xl text-[#FBF5EC]">
                    Reserve your table
                  </h2>
                  <p className="text-xs text-[#F2A55D]">
                    {OASIS_LOCATION.fullAddress}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close booking dialog"
                className="oasis-pressable w-8 h-8 rounded-full bg-[#FBF5EC]/12 hover:bg-[#F2A55D] text-[#FBF5EC] hover:text-[#331A00] flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {confirmedCode ? (
              <div className="p-7 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F2A55D]/25 text-[#4B2800] mb-3">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                  Table held for {guestName || 'you'}
                </h3>
                <p className="mt-1.5 text-sm text-[#4B2800]/75">
                  Present your pass code at the Boring Road host stand.
                </p>

                <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-dashed border-[#4B2800]/30 p-4 font-mono-ticket text-xs text-left space-y-2">
                  <div className="flex justify-between font-bold text-sm text-[#4B2800]">
                    <span>PASS {confirmedCode}</span>
                    <span>{date}</span>
                  </div>
                  <div className="flex justify-between text-[#4B2800]/80">
                    <span>Party size: {guests} guests</span>
                    <span>
                      {selectedSlot.label} · {selectedSlot.time}
                    </span>
                  </div>
                  {notes && (
                    <div className="pt-1 border-t border-dashed border-[#4B2800]/20 text-[#4B2800]/70">
                      Note: {notes}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={OASIS_LOCATION.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/25 px-4 py-2.5 text-sm font-semibold text-[#4B2800] hover:bg-[#4B2800]/10"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Open Google Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="oasis-pressable rounded-full bg-[#4B2800] text-[#F2A55D] px-6 py-2.5 text-sm font-bold"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-7 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Guests</span>
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => onChangeGuests(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3 py-2.5 text-sm font-semibold"
                    >
                      {[1, 2, 4, 6, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Time slot</span>
                    </label>
                    <select
                      value={slotId}
                      onChange={(e) => onChangeSlot(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3 py-2.5 text-sm font-semibold"
                    >
                      {TABLE_SLOTS.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {slot.label} · {slot.time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      Your name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikash Kumar"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      Mobile number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Day</span>
                    </label>
                    <select
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium"
                    >
                      <option value="Today">Today</option>
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="This Weekend">This Weekend</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      Seating note (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Window booth, patio..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="oasis-pressable w-full rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 text-sm font-bold mt-2"
                >
                  Confirm reservation
                </button>

                <div className="pt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#4B2800]/70">
                  <span>Or call us directly:</span>
                  {OASIS_LOCATION.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:+91${num}`}
                      className="inline-flex items-center gap-1 font-bold text-[#4B2800] hover:text-[#D9822B]"
                    >
                      <Phone className="w-3 h-3" aria-hidden="true" />
                      <span>{num}</span>
                    </a>
                  ))}
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
