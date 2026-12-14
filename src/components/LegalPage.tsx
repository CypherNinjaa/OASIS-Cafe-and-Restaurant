import { ArrowLeft, ShieldCheck, FileText, Tag, Phone, MapPin, MessageCircle } from 'lucide-react';
import { OASIS_LOCATION } from '../data/oasisData';

interface LegalPageProps {
  onBackHome: () => void;
  onOpenFullMenu: () => void;
}

export function LegalPage({ onBackHome, onOpenFullMenu }: LegalPageProps) {
  return (
    <div
      data-testid="legal-page"
      className="min-h-screen bg-[#FBF5EC] text-[#4B2800] pb-20"
    >
      <header className="sticky top-0 z-40 bg-[#FBF5EC]/95 backdrop-blur-md border-b border-[#4B2800]/12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            data-testid="legal-back-home"
            className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#4B2800] hover:bg-[#4B2800] hover:text-[#F2A55D]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Oasis Cafe & Restro Home"
            className="inline-flex items-center rounded-xl bg-[#4B2800] px-3 py-1.5 border border-[#F2A55D]/25"
          >
            <img
              src="images/brand/logo-horizontal-gold.png"
              alt="Oasis Cafe & Restro"
              className="h-8 w-auto object-contain"
            />
          </button>

          <button
            type="button"
            onClick={onOpenFullMenu}
            className="oasis-pressable rounded-full bg-[#4B2800] text-[#F2A55D] px-4 py-1.5 text-xs sm:text-sm font-bold"
          >
            Full Menu
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        <section className="rounded-[28px] bg-[#331A00] text-[#FBF5EC] p-6 sm:p-9 border border-[#F2A55D]/20 shadow-[0_18px_40px_rgba(51,26,0,0.16)]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2A55D]">
            Legal &amp; Policies
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-tight">
            Terms, Offers &amp;{' '}
            <em className="italic font-semibold text-[#F2A55D]">Privacy.</em>
          </h1>
          <p className="mt-3 text-sm text-[#FBF5EC]/78 max-w-2xl leading-relaxed">
            Clear guidelines for menu pricing, GST &amp; counter billing,
            promotional discounts, WhatsApp orders/table requests, and guest
            reviews at {OASIS_LOCATION.brandName}.
          </p>
        </section>

        <section className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 p-6 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2.5 text-[#4B2800]">
            <FileText className="w-5 h-5 text-[#D9822B]" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              1. Menu Pricing, GST &amp; Counter Billing Policy
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#4B2800]/80 leading-relaxed">
            <li>
              Dish prices displayed on this website are indicative base menu
              prices in Indian Rupees (INR / ₹) and do not constitute a final
              tax invoice.
            </li>
            <li>
              <strong>No online billing or tax calculation:</strong> This
              website does not calculate final bills, GST, service charges, or
              discount deductions online. Applicable GST, final payable amounts,
              and dish availability are verified and calculated directly at the{' '}
              {OASIS_LOCATION.brandName} counter.
            </li>
            <li>
              Menu items, portions, and prices are subject to revision by cafe
              management without prior online notice.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 p-6 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2.5 text-[#4B2800]">
            <Tag className="w-5 h-5 text-[#D9822B]" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              2. Promotional Offers &amp; Discount Terms
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#4B2800]/80 leading-relaxed">
            <li>
              <strong>Opening Discount (10% OFF):</strong> Limited-period
              promotional offer applicable on eligible dine-in bills as verified
              at the counter.
            </li>
            <li>
              <strong>Student ID Discount (10% OFF):</strong> Requires presenting
              a valid, original school or college Student ID card at the billing
              counter before bill generation.
            </li>
            <li>
              <strong>Birthday &amp; Kitty Party Discount (15% OFF):</strong>{' '}
              Applicable on qualifying group celebration bookings subject to
              prior confirmation with cafe staff.
            </li>
            <li>
              Promotional offers may have expiry dates, minimum order terms, or
              blackout dates, and generally cannot be clubbed together unless
              explicitly approved by management at the counter.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 p-6 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2.5 text-[#4B2800]">
            <MessageCircle className="w-5 h-5 text-[#D9822B]" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              3. WhatsApp Orders &amp; Table Reservations
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#4B2800]/80 leading-relaxed">
            <li>
              Submitting an order tray or table booking redirects you to
              WhatsApp (<strong>+91 7070095467</strong>) with your selected
              items or party details pre-filled.
            </li>
            <li>
              Orders and reservations are confirmed only after acknowledgement
              by {OASIS_LOCATION.brandName} staff on WhatsApp or phone.
            </li>
            <li>
              This website does not collect card details, UPI PINs, or process
              online payments.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] bg-[#FFFDF9] border border-[#4B2800]/12 p-6 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2.5 text-[#4B2800]">
            <ShieldCheck className="w-5 h-5 text-[#D9822B]" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              4. Guest Reviews &amp; Privacy Policy
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#4B2800]/80 leading-relaxed">
            <li>
              When you submit a guest review on this website, your entered name,
              dish tried, star rating, and review text are stored so they can be
              displayed publicly on the Oasis Cafe review wall.
            </li>
            <li>
              Oasis Cafe &amp; Restro reserves the right to moderate or remove
              spam, abusive, or irrelevant submissions.
            </li>
            <li>
              We do not sell or share visitor details with third-party
              advertisers. Embedded Google Maps and external WhatsApp links are
              governed by Google’s and WhatsApp’s respective privacy policies.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] bg-[#F3E6D3]/70 border border-[#4B2800]/12 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display font-bold text-lg text-[#4B2800]">
              Questions or Feedback? Contact Us
            </h2>
            <p className="inline-flex items-start gap-1.5 text-xs sm:text-sm text-[#4B2800]/80">
              <MapPin className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5" />
              <span>{OASIS_LOCATION.fullAddress}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {OASIS_LOCATION.phones.map((num) => (
              <a
                key={num}
                href={`tel:+91${num}`}
                className="oasis-pressable inline-flex items-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] px-4 py-2 text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{num}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
