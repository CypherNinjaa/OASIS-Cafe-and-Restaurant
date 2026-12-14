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
  Phone,
  MessageCircle,
  ExternalLink,
  Info,
} from 'lucide-react';
import {
  OASIS_LOCATION,
  TABLE_SLOTS,
  buildWhatsAppUrl,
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

interface PlacedOrderSummary {
  code: string;
  customerName: string;
  service: string;
  itemCount: number;
  waUrl: string;
}

export function TableTrayDrawer({
  isOpen,
  onClose,
  items,
  onAddDish,
  onDecrementDish,
  onClearCart,
}: TableTrayDrawerProps) {
  const [tableNumber, setTableNumber] = useState('Dine-In · Boring Rd Chauraha');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderSummary | null>(
    null,
  );

  const totalItemCount = items.reduce((sum, entry) => sum + entry.qty, 0);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderCode = `OAS-${Math.floor(100 + Math.random() * 899)}`;
    const cleanName = customerName.trim() || 'Guest';
    const cleanPhone = customerPhone.trim();
    const cleanNote = orderNote.trim();

    const itemLines = items.map(
      ({ dish, qty }, idx) =>
        `${idx + 1}. ${dish.name} × ${qty} (Menu ₹${dish.price})`,
    );

    const lines = [
      'Hello Oasis Cafe & Restro!',
      'New Order Request:',
      '',
      `• Order Ref: #${orderCode}`,
      `• Name: ${cleanName}`,
      ...(cleanPhone ? [`• Mobile: ${cleanPhone}`] : []),
      `• Service: ${tableNumber}`,
      ...(cleanNote ? [`• Note / Table: ${cleanNote}`] : []),
      '',
      '*Ordered Items:*',
      ...itemLines,
      '',
      '_Note: Final bill, applicable GST & eligible offers will be calculated at the Oasis counter._',
    ];

    const waUrl = buildWhatsAppUrl(lines.join('\n'));
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setPlacedOrder({
      code: orderCode,
      customerName: cleanName,
      service: tableNumber,
      itemCount: totalItemCount,
      waUrl,
    });
    window.setTimeout(() => {
      onClearCart();
    }, 300);
  };

  const handleClose = () => {
    setPlacedOrder(null);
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
            aria-label="Your Oasis Order Tray"
            data-testid="table-tray-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#FBF5EC] text-[#4B2800] shadow-2xl flex flex-col border-l border-[#4B2800]/15"
          >
            <div className="px-6 py-5 border-b border-[#4B2800]/15 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#4B2800]">
                  Your order tray
                </h2>
                <p className="text-xs text-[#4B2800]/70 mt-0.5">
                  Oasis Cafe &amp; Restro · Boring Road Chauraha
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
              {placedOrder ? (
                <div
                  data-testid="order-whatsapp-sent-state"
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-14 h-14 rounded-full bg-[#1F6F3D] text-[#FBF5EC] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                    Opening WhatsApp order
                  </h3>
                  <p className="mt-2 text-sm text-[#4B2800]/75 max-w-xs">
                    Your order{' '}
                    <span className="font-mono-ticket font-bold">
                      #{placedOrder.code}
                    </span>{' '}
                    ({placedOrder.itemCount}{' '}
                    {placedOrder.itemCount === 1 ? 'item' : 'items'} ·{' '}
                    {placedOrder.service}) for{' '}
                    <span className="font-bold">{placedOrder.customerName}</span>{' '}
                    is pre-filled for Oasis WhatsApp{' '}
                    <span className="font-bold">7070095467</span>.
                  </p>
                  <p className="mt-2 text-xs text-[#4B2800]/65 max-w-xs">
                    Final bill, applicable GST &amp; valid offers will be
                    calculated at the cafe counter.
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row items-center gap-2.5 w-full max-w-xs">
                    <a
                      href={placedOrder.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="reopen-order-whatsapp-link"
                      className="oasis-pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F6F3D] hover:bg-[#175830] text-[#FBF5EC] px-5 py-3 text-sm font-bold"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="oasis-pressable mt-3 rounded-full border border-[#4B2800]/25 text-[#4B2800] hover:bg-[#4B2800]/10 px-6 py-2.5 text-xs font-semibold"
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
                    Add dishes from our Chef’s menu or Full Menu to send your
                    order directly on WhatsApp.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map(({ dish, qty }) => (
                    <li
                      key={dish.id}
                      className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F3E6D3]/60 border border-[#4B2800]/10"
                    >
                      {dish.image ? (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-14 h-14 object-contain shrink-0 plate-shadow-soft"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-[#4B2800]/10 border border-[#4B2800]/12 flex items-center justify-center shrink-0">
                          <img
                            src="images/brand/chef-mark-espresso.png"
                            alt=""
                            className="w-6 h-8 object-contain opacity-80"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-bold text-sm text-[#4B2800] truncate">
                          {dish.name}
                        </h4>
                        <p className="text-xs text-[#4B2800]/70 mt-0.5">
                          Menu ₹{dish.price} · {dish.prepTime}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] px-1.5 py-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onDecrementDish(dish.id)}
                          aria-label={`Decrease ${dish.name}`}
                          className="oasis-pressable w-6 h-6 rounded-full hover:bg-[#F2A55D]/20 flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="text-xs font-extrabold text-[#FBF5EC] min-w-[18px] text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddDish(dish)}
                          aria-label={`Increase ${dish.name}`}
                          className="oasis-pressable w-6 h-6 rounded-full hover:bg-[#F2A55D]/20 flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !placedOrder && (
              <form
                onSubmit={handleConfirmOrder}
                className="p-5 sm:p-6 border-t border-[#4B2800]/15 bg-[#F3E6D3]/50 space-y-3.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    data-testid="order-name-input"
                    placeholder="Your name *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FBF5EC] px-3 py-2 text-xs font-medium text-[#4B2800] placeholder:text-[#4B2800]/45 focus:outline-none focus:border-[#4B2800]"
                  />
                  <input
                    type="tel"
                    data-testid="order-phone-input"
                    placeholder="Mobile number (optional)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FBF5EC] px-3 py-2 text-xs font-medium text-[#4B2800] placeholder:text-[#4B2800]/45 focus:outline-none focus:border-[#4B2800]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    aria-label="Service preference"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FBF5EC] px-3 py-2 text-xs font-semibold text-[#4B2800]"
                  >
                    <option value="Dine-In · Boring Rd Chauraha">
                      Dine-In · At Cafe
                    </option>
                    <option value="Patio Seating">Patio Seating</option>
                    <option value="Counter Pickup">Express Counter Pickup</option>
                  </select>
                  <input
                    type="text"
                    data-testid="order-note-input"
                    placeholder="Table no. / spice note"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FBF5EC] px-3 py-2 text-xs font-medium text-[#4B2800] placeholder:text-[#4B2800]/45 focus:outline-none focus:border-[#4B2800]"
                  />
                </div>

                {/* Transparent Counter Billing Notice — Zero Online Bill / GST / Discount Calculation */}
                <div
                  data-testid="counter-billing-notice"
                  className="rounded-2xl bg-[#FFFDF9] border border-[#4B2800]/15 px-3.5 py-2.5 flex items-start gap-2.5 text-[11px] leading-relaxed text-[#4B2800]/80"
                >
                  <Info
                    className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="text-[#4B2800]">
                      Final billing at counter:
                    </strong>{' '}
                    Applicable GST, taxes, and any valid offers (Opening 10%,
                    Student ID 10%, Birthday/Kitty Party 15%) are verified and
                    calculated directly when you visit the Oasis counter.
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Clear tray"
                    className="oasis-pressable p-3 rounded-full border border-[#4B2800]/20 text-[#4B2800]/70 hover:bg-[#4B2800]/10"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="submit"
                    data-testid="confirm-whatsapp-order-btn"
                    className="oasis-pressable flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 px-5 text-sm font-bold"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Send Order ({totalItemCount}{' '}
                      {totalItemCount === 1 ? 'item' : 'items'}) on WhatsApp
                    </span>
                  </button>
                </div>
              </form>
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

interface ConfirmedBookingSummary {
  code: string;
  waUrl: string;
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
  const [confirmed, setConfirmed] = useState<ConfirmedBookingSummary | null>(
    null,
  );

  const selectedSlot =
    TABLE_SLOTS.find((s) => s.id === slotId) ?? TABLE_SLOTS[2];
  const isLargeGroup = guests >= 10;

  const setClampedGuests = (value: number) => {
    onChangeGuests(Math.max(1, Math.min(100, Math.round(value))));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = `OAS-${Math.floor(1000 + Math.random() * 9000)}`;

    const lines = [
      'Hello Oasis Cafe & Restro!',
      'I would like to reserve a table:',
      '',
      `• Pass Ref: ${randomCode}`,
      `• Name: ${guestName.trim()}`,
      `• Mobile: ${phone.trim()}`,
      `• Guests: ${guests} ${guests === 1 ? 'Guest' : 'Guests'}${isLargeGroup ? ' (Large Group / Party)' : ''}`,
      `• Day & Slot: ${date} · ${selectedSlot.label} (${selectedSlot.time})`,
      ...(notes.trim() ? [`• Seating / Occasion Note: ${notes.trim()}`] : []),
      '',
      'Please confirm my table booking.',
    ];

    const waUrl = buildWhatsAppUrl(lines.join('\n'));
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setConfirmed({ code: randomCode, waUrl });
  };

  const handleClose = () => {
    setConfirmed(null);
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
            data-testid="booking-modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-[30px] bg-[#FBF5EC] text-[#4B2800] border border-[#4B2800]/15 shadow-2xl"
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

            {confirmed ? (
              <div
                data-testid="booking-whatsapp-sent-state"
                className="p-7 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1F6F3D]/15 text-[#1F6F3D] mb-3">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                  Opening WhatsApp booking
                </h3>
                <p className="mt-1.5 text-sm text-[#4B2800]/75">
                  Your booking request for{' '}
                  <span className="font-bold">{guestName || 'you'}</span> is
                  ready to send on WhatsApp{' '}
                  <span className="font-bold">7070095467</span>.
                </p>

                <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-dashed border-[#4B2800]/30 p-4 font-mono-ticket text-xs text-left space-y-2">
                  <div className="flex justify-between font-bold text-sm text-[#4B2800]">
                    <span>PASS {confirmed.code}</span>
                    <span>{date}</span>
                  </div>
                  <div className="flex justify-between text-[#4B2800]/80">
                    <span>
                      Party size: {guests} {guests === 1 ? 'guest' : 'guests'}
                    </span>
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

                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <a
                    href={confirmed.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="reopen-booking-whatsapp-link"
                    className="oasis-pressable inline-flex items-center gap-2 rounded-full bg-[#1F6F3D] hover:bg-[#175830] text-[#FBF5EC] px-5 py-2.5 text-sm font-bold"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={OASIS_LOCATION.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/25 px-4 py-2.5 text-sm font-semibold text-[#4B2800] hover:bg-[#4B2800]/10"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="oasis-pressable rounded-full bg-[#4B2800] text-[#F2A55D] px-5 py-2.5 text-sm font-bold"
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
                      <span>Guests (1–100)</span>
                    </label>
                    <div className="flex items-center gap-1.5 rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => setClampedGuests(guests - 1)}
                        aria-label="Decrease guests"
                        className="oasis-pressable w-7 h-7 rounded-lg bg-[#4B2800]/10 hover:bg-[#4B2800] hover:text-[#F2A55D] flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        required
                        data-testid="booking-guests-input"
                        value={guests}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          if (!Number.isNaN(parsed)) setClampedGuests(parsed);
                        }}
                        className="w-full text-center text-sm font-bold bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setClampedGuests(guests + 1)}
                        aria-label="Increase guests"
                        className="oasis-pressable w-7 h-7 rounded-lg bg-[#4B2800]/10 hover:bg-[#4B2800] hover:text-[#F2A55D] flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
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

                {isLargeGroup && (
                  <p className="rounded-xl bg-[#F2A55D]/20 border border-[#D9822B]/30 px-3 py-2 text-xs font-semibold text-[#4B2800]">
                    🎉 Hosting a birthday or kitty party for {guests} guests?
                    Mention it below — applicable offers are confirmed at the
                    counter!
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      Your name
                    </label>
                    <input
                      type="text"
                      required
                      data-testid="booking-name-input"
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
                      data-testid="booking-phone-input"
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
                      Seating / Occasion note (optional)
                    </label>
                    <input
                      type="text"
                      data-testid="booking-note-input"
                      placeholder="Birthday, Kitty party, Window..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  data-testid="confirm-whatsapp-booking-btn"
                  className="oasis-pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] py-3.5 text-sm font-bold mt-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm &amp; Send on WhatsApp</span>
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
