import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, PartyPopper, Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS, OASIS_OFFERS, PROMISE_STATS } from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function AnimatedCounter({
  target,
  suffix,
  decimals,
  started,
}: {
  target: number;
  suffix: string;
  decimals: number;
  started: boolean;
}) {
  const [display, setDisplay] = useState(
    decimals > 0 ? (0).toFixed(decimals) : '0',
  );

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target));
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const val = target * eased;
      setDisplay(
        decimals > 0 ? val.toFixed(decimals) : String(Math.round(val)),
      );
      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, decimals]);

  return (
    <span className="font-display font-black text-2xl sm:text-5xl md:text-6xl tracking-tight text-[#F2A55D] tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function MarqueeAndPromise() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRowRef = useRef<HTMLDivElement>(null);
  const [statsStarted, setStatsStarted] = useState(false);

  // Scroll-linked rotation & glide on right peeking plate strictly below the marquee (Video 0:08.5 -> 0:09.5)
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.promise-peeking-plate',
        { y: -12, x: 40, rotation: -24 },
        {
          y: 44,
          x: -10,
          rotation: 64,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'bottom top',
            scrub: 0.75,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  // Synchronized stat count-up when stats row enters viewport (Video 0:09.0 -> 0:10.0)
  useEffect(() => {
    const el = statsRowRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#331A00] text-[#FBF5EC] overflow-hidden"
    >
      {/* Continuous Espresso & Caramel Marquee Strip */}
      <div className="oasis-marquee-wrap bg-[#4B2800] border-y border-[#F2A55D]/20 py-2.5 md:py-3.5 overflow-hidden">
        <div className="oasis-marquee-track flex items-center gap-6 md:gap-8">
          {repeated.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 md:gap-8 shrink-0"
            >
              <span className="font-display italic text-base sm:text-xl text-[#F2A55D] whitespace-nowrap">
                {item}
              </span>
              <span
                className="text-[#F2A55D]/60 text-xs sm:text-sm"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Highlighted Special Offers Banner — Opening 10%, Student ID 10%, Birthday & Kitty Party 15% */}
      <div
        id="offers"
        data-testid="highlighted-offers-strip"
        className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-10 pt-6 sm:pt-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {OASIS_OFFERS.map((offer, idx) => {
            const isOpening = idx === 0;
            const isParty = idx === 2;
            const Icon = isOpening
              ? Sparkles
              : isParty
                ? PartyPopper
                : GraduationCap;
            const cardClasses = isOpening
              ? 'bg-gradient-to-br from-[#F2A55D] via-[#E8964A] to-[#D9822B] text-[#331A00] border-[#FBF5EC]/35'
              : isParty
                ? 'bg-gradient-to-br from-[#FBF5EC] via-[#F5E6D0] to-[#EAD2B0] text-[#331A00] border-[#F2A55D]/60'
                : 'bg-gradient-to-br from-[#5A3104] via-[#4B2800] to-[#3B1E00] text-[#FBF5EC] border-[#F2A55D]/45';
            const badgeClasses = isOpening
              ? 'bg-[#331A00] text-[#F2A55D]'
              : isParty
                ? 'bg-[#4B2800] text-[#F2A55D]'
                : 'bg-[#F2A55D] text-[#331A00]';
            const pillClasses = isOpening
              ? 'bg-[#331A00] text-[#F2A55D] border-[#331A00]/20'
              : isParty
                ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]/25'
                : 'bg-[#F2A55D] text-[#331A00] border-[#FBF5EC]/25';

            return (
              <div
                key={offer.id}
                data-testid={`offer-card-${offer.id}`}
                className={`relative overflow-hidden rounded-[22px] sm:rounded-[26px] p-4 sm:p-5 border shadow-[0_14px_34px_rgba(0,0,0,0.28)] flex items-center justify-between gap-3.5 ${cardClasses}`}
              >
                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider ${badgeClasses}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{offer.badge}</span>
                  </span>

                  <h3
                    className={`mt-2 font-display font-bold text-lg sm:text-xl leading-tight ${
                      isOpening || isParty ? 'text-[#331A00]' : 'text-[#FBF5EC]'
                    }`}
                  >
                    {offer.title}
                  </h3>

                  <p
                    className={`mt-1 text-xs leading-snug ${
                      isOpening || isParty
                        ? 'text-[#331A00]/82'
                        : 'text-[#FBF5EC]/78'
                    }`}
                  >
                    {offer.subtitle}
                  </p>

                  <p
                    className={`mt-2 text-[11px] font-semibold ${
                      isOpening || isParty
                        ? 'text-[#331A00]/70'
                        : 'text-[#F2A55D]/90'
                    }`}
                  >
                    {offer.note}
                  </p>
                </div>

                <div
                  className={`shrink-0 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-center border ${pillClasses}`}
                >
                  <div className="font-display font-black text-2xl sm:text-3xl leading-none tracking-tight">
                    {offer.discountPercent}%
                  </div>
                  <div className="mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em]">
                    OFF
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Promise Statement + Counting Stats (overflow-hidden keeps plate strictly below marquee) */}
      <div className="relative overflow-hidden">
        <div className="relative max-w-[1320px] mx-auto px-5 sm:px-10 pt-8 pb-12 sm:pt-16 sm:pb-24">
          <img
            src="images/dishes/plate-loaded-fries.png"
            alt="Oasis Loaded Fries"
            data-testid="promise-peeking-plate"
            className="promise-peeking-plate pointer-events-none hidden md:block absolute top-6 -right-24 lg:-right-20 w-56 lg:w-72 h-56 lg:h-72 object-contain plate-shadow opacity-95 will-change-transform"
          />

        <div className="max-w-4xl">
          <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 text-xs sm:text-sm">
            <span className="font-display font-bold text-[#F2A55D]">01</span>
            <span className="text-[#FBF5EC]/70 font-medium">Our promise</span>
          </div>

          <h2 className="font-display font-semibold text-2xl sm:text-5xl md:text-[3.5rem] leading-[1.1] tracking-[-0.025em] text-[#FBF5EC]">
            Long day in Patna? Pull up a chair. We roast it, fire it, and plate
            it fresh —{' '}
            <em className="italic text-[#F2A55D] font-bold">
              you just savour it.
            </em>
          </h2>
        </div>

        <div
          ref={statsRowRef}
          className="mt-8 sm:mt-16 pt-7 sm:pt-10 border-t border-[#FBF5EC]/15 grid grid-cols-3 gap-4 sm:gap-10"
        >
          {PROMISE_STATS.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-1 sm:gap-2">
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                decimals={stat.decimals}
                started={statsStarted}
              />
              <p className="text-[11px] sm:text-base text-[#FBF5EC]/70 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
