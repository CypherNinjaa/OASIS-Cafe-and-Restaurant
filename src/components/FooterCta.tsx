import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MapPin, Clock, Navigation, ArrowUpRight, Phone } from 'lucide-react';
import { OASIS_LOCATION } from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FooterCtaProps {
  onOpenBooking: () => void;
  onOpenFullMenu: () => void;
  onOpenLegal: () => void;
}

export function FooterCta({
  onOpenBooking,
  onOpenFullMenu,
  onOpenLegal,
}: FooterCtaProps) {
  const ctaRef = useRef<HTMLElement>(null);
  const { lat, lng } = OASIS_LOCATION.coordinates;

  // Real Google Maps embed centered directly on Oasis Cafe & Restro, Boring Road, Patna
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const triggerCfg = {
        trigger: ctaRef.current,
        start: 'top 95%',
        end: 'center 52%',
        scrub: 0.85,
      };

      // All 4 plates sweep smoothly into the CTA frame with rotational motion as user scrolls here
      gsap.fromTo(
        '.cta-plate-tl',
        { x: -120, y: -90, rotation: -68, scale: 0.78, opacity: 0.35 },
        {
          x: 0,
          y: 0,
          rotation: -12,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: triggerCfg,
        },
      );
      gsap.fromTo(
        '.cta-plate-tr',
        { x: 110, y: -100, rotation: 64, scale: 0.78, opacity: 0.35 },
        {
          x: 0,
          y: 0,
          rotation: 12,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: triggerCfg,
        },
      );
      gsap.fromTo(
        '.cta-plate-bl',
        { x: -110, y: 100, rotation: -56, scale: 0.78, opacity: 0.35 },
        {
          x: 0,
          y: 0,
          rotation: 6,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: triggerCfg,
        },
      );
      gsap.fromTo(
        '.cta-plate-br',
        { x: 120, y: 90, rotation: 68, scale: 0.78, opacity: 0.35 },
        {
          x: 0,
          y: 0,
          rotation: -12,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: triggerCfg,
        },
      );
    },
    { scope: ctaRef },
  );

  return (
    <>
      {/* Bold Caramel CTA Banner framed by corner parallax plates */}
      <section
        ref={ctaRef}
        className="relative bg-[#E8964A] text-[#331A00] overflow-hidden py-14 sm:py-28 px-5 sm:px-6"
      >
        <img
          src="images/dishes/plate-paneer-tikka.png"
          alt=""
          aria-hidden="true"
          className="cta-plate-tl pointer-events-none absolute -top-12 -left-12 sm:-top-12 sm:-left-14 w-24 h-24 sm:w-56 md:w-72 sm:h-56 md:h-72 object-contain plate-shadow -rotate-12 will-change-transform"
        />
        <img
          src="images/dishes/plate-hyderabadi-biryani.png"
          alt=""
          aria-hidden="true"
          className="cta-plate-tr pointer-events-none hidden sm:block absolute -top-16 right-8 md:right-24 w-48 md:w-60 h-48 md:h-60 object-contain plate-shadow rotate-12 will-change-transform"
        />
        <img
          src="images/dishes/plate-butter-chicken.png"
          alt=""
          aria-hidden="true"
          className="cta-plate-bl pointer-events-none hidden sm:block absolute -bottom-16 left-10 md:left-32 w-52 md:w-64 h-52 md:h-64 object-contain plate-shadow rotate-6 will-change-transform"
        />
        <img
          src="images/dishes/plate-loaded-fries.png"
          alt=""
          aria-hidden="true"
          className="cta-plate-br pointer-events-none absolute -bottom-14 -right-14 sm:-bottom-12 sm:-right-10 w-24 h-24 sm:w-56 md:w-72 sm:h-56 md:h-72 object-contain plate-shadow -rotate-12 will-change-transform"
        />

        {/* Center CTA Stack */}
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <p className="text-xs sm:text-base font-bold text-[#331A00]/80 mb-2.5">
            Open daily · Boring Road Chauraha, Patna
          </p>
          <h2 className="font-display font-bold text-5xl sm:text-7xl tracking-[-0.035em] leading-[0.98] text-[#FBF5EC]">
            Hungry{' '}
            <em className="italic font-semibold text-[#331A00]">yet?</em>
          </h2>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="oasis-pressable rounded-full bg-[#FBF5EC] text-[#331A00] hover:bg-[#331A00] hover:text-[#F2A55D] px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-[0_14px_30px_rgba(51,26,0,0.22)]"
            >
              Book a table
            </button>
            <a
              href={OASIS_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="oasis-pressable inline-flex items-center gap-2 rounded-full border-2 border-[#331A00]/35 bg-[#331A00]/10 hover:bg-[#331A00] hover:text-[#F2A55D] text-[#331A00] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-bold"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get directions</span>
            </a>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-medium text-[#331A00]/75">
            Walk-ins welcome · Fresh espresso &amp; kitchen pass till 11 PM
          </p>
        </div>
      </section>

      {/* Compact Deep Espresso Footer + Real Google Maps (GPS string removed) */}
      <footer
        id="location"
        className="bg-[#331A00] text-[#FBF5EC] pt-8 md:pt-11 pb-24 md:pb-8 px-4 sm:px-10 border-t border-[#F2A55D]/15"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-6 border-b border-[#FBF5EC]/12 items-center">
          {/* Compact Brand, Address, Hours & Inline Links */}
          <div className="md:col-span-6 space-y-3.5">
            <img
              src="images/brand/logo-horizontal-gold.png"
              alt="Oasis Cafe & Restro"
              data-testid="footer-brand-logo"
              className="h-16 sm:h-20 md:h-24 w-auto object-contain"
            />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#FBF5EC]/82">
              <span className="inline-flex items-start gap-1.5">
                <MapPin
                  className="w-3.5 h-3.5 text-[#F2A55D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{OASIS_LOCATION.fullAddress}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="w-3.5 h-3.5 text-[#F2A55D] shrink-0"
                  aria-hidden="true"
                />
                11:00 AM – 11:00 PM Daily
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                {OASIS_LOCATION.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:+91${num}`}
                    className="inline-flex items-center gap-1.5 text-[#F2A55D] font-semibold hover:text-[#FBF5EC] transition-colors"
                  >
                    <Phone
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{num}</span>
                  </a>
                ))}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#F2A55D]/90 pt-1">
              <a href="#top" className="hover:text-[#FBF5EC]">
                Home
              </a>
              <button
                type="button"
                onClick={onOpenFullMenu}
                className="hover:text-[#FBF5EC]"
              >
                Full Menu
              </button>
              <a href="#reserve" className="hover:text-[#FBF5EC]">
                Tables
              </a>
              <a href="#reviews" className="hover:text-[#FBF5EC]">
                Reviews
              </a>
              <a
                href={OASIS_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FBF5EC]"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="#/legal"
                data-testid="footer-legal-link"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal();
                }}
                className="hover:text-[#FBF5EC]"
              >
                Terms &amp; Privacy
              </a>
            </div>
          </div>

          {/* Compact Google Maps Embed */}
          <div className="md:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#F2A55D]/25 bg-[#4B2800] h-36 sm:h-42 relative">
              <iframe
                data-testid="oasis-google-map"
                title="Oasis Cafe & Restro Boring Road Patna — Google Maps"
                src={googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0"
              />
              <a
                href={OASIS_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="oasis-pressable absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#331A00]/92 text-[#F2A55D] border border-[#F2A55D]/30 px-3 py-1 text-[11px] font-bold shadow-md hover:bg-[#4B2800]"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#FBF5EC]/55">
          <span>
            © {new Date().getFullYear()} Oasis Cafe &amp; Restro · Boring Road
            Chauraha, Patna
          </span>
          <span>
            Final bill, GST &amp; offers calculated at counter ·{' '}
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                onOpenLegal();
              }}
              className="underline underline-offset-2 text-[#F2A55D]/85 hover:text-[#FBF5EC]"
            >
              Legal &amp; Terms
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
