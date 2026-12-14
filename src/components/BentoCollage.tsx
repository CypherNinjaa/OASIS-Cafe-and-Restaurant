import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  MapPin,
  Clock,
  ArrowUpRight,
  Star,
  Coffee,
  Flame,
  Sparkles,
  Phone,
} from 'lucide-react';
import { OASIS_LOCATION } from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BentoCollageProps {
  onOpenFullMenu: () => void;
}

function getIsOpenNow(): boolean {
  const hour = new Date().getHours();
  return hour >= 11 && hour < 23;
}

export function BentoCollage({ onOpenFullMenu }: BentoCollageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isOpen = getIsOpenNow();

  // Staggered scroll entrance + smooth scroll-linked plate rotation across Bento tiles
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.bento-animate-tile', {
        y: 26,
        opacity: 0,
        scale: 0.97,
        duration: 0.58,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.bento-scroll-plate-cw',
        { rotation: -24 },
        {
          rotation: 42,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        },
      );

      gsap.fromTo(
        '.bento-scroll-plate-ccw',
        { rotation: 22 },
        {
          rotation: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-[#331A00] px-3 sm:px-6 pb-5 md:pb-8">
      <div className="max-w-[1380px] mx-auto grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4">
        {/* ROW 1 — Left: Warm Caramel "dig in." block */}
        <div className="bento-animate-tile bento-card col-span-2 md:col-span-6 rounded-[24px] md:rounded-[28px] bg-[#E8964A] text-[#331A00] p-5 sm:p-8 md:p-10 min-h-[154px] md:min-h-[260px] flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] md:text-xs font-bold tracking-wide px-2.5 md:px-3 py-1 rounded-full bg-[#331A00]/14 text-[#331A00]">
              <span
                className={`w-2 h-2 rounded-full ${isOpen ? 'bg-[#1F6F3D]' : 'bg-[#7A3500]'}`}
              />
              {isOpen ? 'Open Now · Boring Rd' : 'Opens 11 AM · Boring Rd'}
            </span>

            <button
              type="button"
              onClick={onOpenFullMenu}
              className="oasis-pressable inline-flex items-center gap-1 rounded-full bg-[#331A00] text-[#F2A55D] px-3 py-1 text-[11px] md:text-xs font-bold hover:bg-[#4B2800]"
            >
              <span>Full Menu</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-end justify-between gap-4 mt-4 md:mt-8">
            <p className="font-display italic font-black text-5xl sm:text-7xl md:text-8xl tracking-[-0.04em] leading-none text-[#FBF5EC]">
              dig in.
            </p>
            <p className="text-right text-[11px] sm:text-xs font-semibold text-[#331A00]/80 max-w-[16ch] leading-snug">
              240+ tandoor, Indian, Chinese &amp; cafe picks
            </p>
          </div>
        </div>

        {/* ROW 1 — Middle: Overhead Signature Dish */}
        <div className="bento-animate-tile bento-card col-span-1 md:col-span-3 rounded-[22px] md:rounded-[28px] bg-[#F3E6D3] p-3.5 md:p-5 min-h-[178px] md:min-h-[260px] flex flex-col items-center justify-between overflow-hidden relative">
          <div className="w-full flex items-center justify-between text-[10px] md:text-xs font-bold text-[#4B2800]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF5EC] px-2 py-0.5 shadow-xs">
              <Star className="w-3 h-3 fill-[#D9822B] text-[#D9822B]" />
              4.9
            </span>
            <span className="rounded-full bg-[#4B2800] text-[#F2A55D] px-2 py-0.5">
              ₹329
            </span>
          </div>

          <div className="bento-card-zoom my-1">
            <img
              src="images/dishes/plate-hyderabadi-biryani.png"
              alt="Chicken Hyderabadi Biryani"
              data-testid="bento-scroll-plate"
              className="bento-scroll-plate-cw w-28 h-28 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain plate-shadow will-change-transform"
            />
          </div>

          <p className="text-[11px] md:text-xs font-bold text-[#4B2800] text-center truncate w-full">
            Hyderabadi Biryani
          </p>
        </div>

        {/* ROW 1 — Right: Deep Espresso Stacked Bold Typography Block */}
        <div className="bento-animate-tile bento-card col-span-1 md:col-span-3 rounded-[22px] md:rounded-[28px] bg-[#4B2800] text-[#F2A55D] p-4 sm:p-6 md:p-7 min-h-[178px] md:min-h-[260px] flex flex-col justify-between relative overflow-hidden border border-[#F2A55D]/15">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-8 -bottom-8 w-28 h-28 md:w-40 md:h-40 opacity-20 text-[#F2A55D]"
          >
            <path
              d="M40 160 C40 90, 120 40, 175 45 C170 110, 120 175, 40 160 Z"
              fill="currentColor"
            />
          </svg>

          <p className="relative z-10 font-display font-black uppercase text-base sm:text-xl md:text-2xl leading-[0.98] tracking-tight text-[#FBF5EC]">
            FIRST SIP,
            <br />
            <span className="text-[#F2A55D]">THEN SECONDS,</span>
            <br />
            SECONDS,
            <br />
            <span className="text-[#F2A55D]">SECONDS.</span>
          </p>

          <div className="relative z-10 flex flex-wrap gap-1.5 mt-3">
            {['Clay Tandoor', 'Cafe & Shakes', 'Fresh Daily'].map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FBF5EC]/10 text-[#FBF5EC]/85 border border-[#F2A55D]/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ROW 2 — Col 1: Exact Bocado 2 Stacked Separate Cards (Seal Top + Pasta Bottom) */}
        <div className="bento-animate-tile col-span-1 md:col-span-3 flex flex-col gap-3 md:gap-4 min-h-[200px] md:min-h-[320px]">
          <div className="rounded-[22px] md:rounded-[26px] bg-[#E7D1B3] p-3.5 md:p-4 flex items-center justify-center flex-1">
            <div className="relative w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="oasis-seal-rotate w-full h-full text-[#4B2800]"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="oasisSealCircle"
                    d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="63"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  opacity="0.35"
                />
                <text
                  fill="currentColor"
                  fontSize="10.2"
                  fontWeight="700"
                  letterSpacing="2.3"
                >
                  <textPath href="#oasisSealCircle">
                    FRESH EVERY MORNING • OASIS CAFE •
                  </textPath>
                </text>
              </svg>
              <img
                src="images/brand/chef-mark-espresso.png"
                alt="Oasis Chef Crest"
                className="absolute w-7 h-9 md:w-10 md:h-12 object-contain"
              />
            </div>
          </div>

          <div className="bento-card rounded-[22px] md:rounded-[26px] bg-[#DFC39B] px-3 pt-3 pb-0 overflow-hidden flex items-end justify-center h-24 md:h-36">
            <div className="bento-card-zoom -mb-6 md:-mb-12">
              <img
                src="images/dishes/plate-mix-sauce-pasta.png"
                alt="Veg Mix Sauce Pasta"
                className="bento-scroll-plate-ccw w-24 h-24 md:w-40 md:h-40 object-contain plate-shadow will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* ROW 2 — Col 2: Full-Height Dedicated Location UI Card */}
        <div
          data-testid="bento-location-card"
          className="bento-animate-tile bento-card col-span-1 md:col-span-3 rounded-[22px] md:rounded-[28px] bg-[#FBF5EC] text-[#4B2800] p-4 md:p-6 min-h-[200px] md:min-h-[320px] flex flex-col justify-between border border-[#4B2800]/10"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#4B2800] text-[#F2A55D]">
              <MapPin className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            </span>
            <span className="text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full bg-[#F3E6D3] text-[#4B2800]">
              Location
            </span>
          </div>

          <div className="my-2">
            <h3 className="font-display font-bold text-base sm:text-lg md:text-2xl leading-tight text-[#4B2800]">
              Boring Road Chauraha
            </h3>
            <p className="mt-1 text-[11px] md:text-xs text-[#4B2800]/75 leading-snug">
              Jagdish Complex, Above Fashion Camp, Patna 800023
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-bold text-[#8C4D0F]">
              {OASIS_LOCATION.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:+91${num}`}
                  className="inline-flex items-center gap-1 hover:text-[#4B2800] underline-offset-2 hover:underline"
                >
                  <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
          </div>

          <a
            href={OASIS_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="oasis-pressable inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4B2800] text-[#F2A55D] hover:bg-[#331A00] px-3 py-2 text-[11px] md:text-xs font-bold w-full"
          >
            <span>Get Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* ROW 2 — Col 3: Craft Highlights Strip + Giant Caramel O Monogram */}
        <div className="bento-animate-tile col-span-1 md:col-span-3 flex flex-col gap-3 md:gap-4 min-h-[195px] md:min-h-[320px]">
          <div className="rounded-[18px] md:rounded-[24px] bg-[#F3E6D3] px-2.5 py-2.5 md:p-4 grid grid-cols-3 gap-1 text-center text-[#4B2800]">
            <div className="flex flex-col items-center gap-1">
              <Coffee className="w-4 h-4 text-[#8C4D0F]" aria-hidden="true" />
              <span className="text-[9px] md:text-[11px] font-bold">
                Roastery
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Flame className="w-4 h-4 text-[#8C4D0F]" aria-hidden="true" />
              <span className="text-[9px] md:text-[11px] font-bold">
                Kitchen
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Sparkles className="w-4 h-4 text-[#8C4D0F]" aria-hidden="true" />
              <span className="text-[9px] md:text-[11px] font-bold">Patio</span>
            </div>
          </div>

          <div className="flex-1 rounded-[22px] md:rounded-[28px] bg-[#4B2800] border border-[#F2A55D]/20 flex flex-col items-center justify-center p-4 md:p-6 text-center">
            <span className="font-display italic font-black text-5xl sm:text-6xl md:text-8xl leading-none text-[#F2A55D] select-none">
              O
            </span>
            <span className="mt-1.5 text-[10px] md:text-xs font-semibold text-[#FBF5EC]/70 tracking-wide">
              Oasis Cafe &amp; Restro
            </span>
          </div>
        </div>

        {/* ROW 2 — Col 4: Bespoke Opening Hours UI Widget */}
        <div
          data-testid="bento-hours-card"
          className="bento-animate-tile bento-card col-span-1 md:col-span-3 rounded-[22px] md:rounded-[28px] bg-[#F5D3A8] text-[#4B2800] p-4 md:p-6 min-h-[195px] md:min-h-[320px] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#4B2800]/12 text-[#4B2800]">
              <Clock className="w-4 h-4" aria-hidden="true" />
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                isOpen
                  ? 'bg-[#1F6F3D] text-[#FBF5EC]'
                  : 'bg-[#4B2800] text-[#F2A55D]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {isOpen ? 'Open' : '11 AM'}
            </span>
          </div>

          <div className="my-2">
            <h3 className="font-display font-bold text-sm sm:text-base md:text-xl text-[#4B2800] mb-2">
              Opening Hours
            </h3>
            <div className="space-y-1.5 text-[10px] sm:text-xs">
              <div className="flex items-center justify-between gap-1 bg-[#FBF5EC]/65 rounded-lg px-2 py-1">
                <span className="font-semibold text-[#4B2800]/75">Mon–Fri</span>
                <span className="font-bold text-[#4B2800]">11 AM – 11 PM</span>
              </div>
              <div className="flex items-center justify-between gap-1 bg-[#FBF5EC]/65 rounded-lg px-2 py-1">
                <span className="font-semibold text-[#4B2800]/75">Sat–Sun</span>
                <span className="font-bold text-[#4B2800]">10:30 – 11:30</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] md:text-[11px] font-semibold text-[#4B2800]/75 pt-1.5 border-t border-[#4B2800]/15 flex items-center justify-between">
            <span>Last kitchen order</span>
            <span className="font-bold text-[#4B2800]">10:30 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
