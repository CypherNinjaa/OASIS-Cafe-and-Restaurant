import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { PASS_REVIEWS, type PassReview } from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);

function TicketInner({ review }: { review: PassReview }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#D9822B] border border-[#4B2800]/45 shadow-xs"
      />

      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#4B2800]/25 font-mono-ticket text-[11px] text-[#4B2800]/65">
          <span>{review.ticketId}</span>
          <span>{review.timestamp}</span>
        </div>

        <div className="mt-4">
          <div className="text-sm font-bold text-[#4B2800]">
            {review.guestName}
          </div>
          <div className="text-xs text-[#4B2800]/65 mt-0.5">
            {review.orderSummary}
          </div>

          <div
            className="flex items-center gap-0.5 mt-2 text-[#D9822B]"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className="w-3.5 h-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <blockquote className="mt-4 font-display italic text-[17px] leading-snug text-[#4B2800]">
          {review.quote}
        </blockquote>
      </div>

      <div className="mt-6 pt-3 border-t border-dashed border-[#4B2800]/20 font-mono-ticket text-[11px] text-[#4B2800]/60">
        {review.footerMeta}
      </div>
    </>
  );
}

export function PassReviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const ticketRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileTopCardRef = useRef<HTMLElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const total = PASS_REVIEWS.length;
  const goNextMobile = () => setMobileIndex((prev) => (prev + 1) % total);
  const goPrevMobile = () =>
    setMobileIndex((prev) => (prev - 1 + total) % total);

  // Desktop: Thermal-Printer Feed-Down from Pass Slit (Video 0:20.5 -> 0:21.0) + Interactive GSAP Draggable Pendulum Physics
  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const cards = ticketRefs.current.filter(
          (el): el is HTMLElement => el !== null,
        );
        if (!cards.length) return;

        cards.forEach((card, idx) => {
          const baseTilt = PASS_REVIEWS[idx]?.tiltDeg ?? 0;
          gsap.set(card, {
            transformOrigin: '50% 8px',
            rotation: baseTilt,
          });
        });

        if (reducedMotion) return;

        // Exact thermal receipt print-out feed from behind the top pass hairline (Video 0:20.5 -> 0:21.0)
        gsap.fromTo(
          cards,
          {
            y: -48,
            clipPath: 'inset(0% 0% 100% 0%)',
            rotation: 0,
          },
          {
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            rotation: (i) => PASS_REVIEWS[i]?.tiltDeg ?? 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          },
        );

        const draggables: Draggable[] = [];
        const cleanups: Array<() => void> = [];
        const draggingFlags = cards.map(() => false);
        let shakeResetTimer: number | undefined;

        // Scroll-velocity paper pendulum shake: scrolling past #reviews shakes hanging receipts organically
        const shakeTrigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = self.getVelocity();
            if (Math.abs(vel) < 40) return;

            cards.forEach((card, idx) => {
              if (draggingFlags[idx]) return;
              const baseTilt = PASS_REVIEWS[idx]?.tiltDeg ?? 0;
              const phase = idx % 2 === 0 ? 1 : -1;
              const sway = gsap.utils.clamp(
                -11,
                11,
                (vel / 170) * phase * (0.85 + idx * 0.12),
              );
              gsap.to(card, {
                rotation: baseTilt + sway,
                duration: 0.16,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            });

            window.clearTimeout(shakeResetTimer);
            shakeResetTimer = window.setTimeout(() => {
              cards.forEach((card, idx) => {
                if (draggingFlags[idx]) return;
                const baseTilt = PASS_REVIEWS[idx]?.tiltDeg ?? 0;
                gsap.to(card, {
                  rotation: baseTilt,
                  duration: 0.95,
                  ease: 'elastic.out(1.25, 0.36)',
                  overwrite: 'auto',
                });
              });
            }, 95);
          },
        });

        cards.forEach((card, idx) => {
          const baseTilt = PASS_REVIEWS[idx]?.tiltDeg ?? 0;
          const quickRot = gsap.quickTo(card, 'rotation', {
            duration: 0.22,
            ease: 'power3.out',
          });

          const [dragInstance] = Draggable.create(card, {
            type: 'x,y',
            zIndexBoost: true,
            onPress() {
              draggingFlags[idx] = true;
              gsap.killTweensOf(card, 'x,y,scale');
              gsap.to(card, {
                scale: 1.045,
                boxShadow: '0 28px 50px rgba(51, 26, 0, 0.24)',
                duration: 0.16,
                ease: 'power2.out',
              });
            },
            onDrag() {
              const velocityTilt = gsap.utils.clamp(
                -26,
                26,
                baseTilt + this.deltaX * 1.35,
              );
              quickRot(velocityTilt);
            },
            onRelease() {
              draggingFlags[idx] = false;
              gsap.to(card, {
                x: 0,
                y: 0,
                rotation: baseTilt,
                scale: 1,
                boxShadow: '0 14px 30px rgba(75, 40, 0, 0.08)',
                duration: 1.1,
                ease: 'elastic.out(1.08, 0.42)',
                overwrite: 'auto',
              });
            },
          });
          draggables.push(dragInstance);

          const onPointerMove = (e: PointerEvent) => {
            if (draggingFlags[idx] || e.pointerType !== 'mouse') return;
            const rect = card.getBoundingClientRect();
            const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            quickRot(baseTilt - normX * 4.5);
          };

          const onPointerEnter = (e: PointerEvent) => {
            if (draggingFlags[idx] || e.pointerType !== 'mouse') return;
            gsap.to(card, {
              y: -6,
              boxShadow: '0 22px 38px rgba(51, 26, 0, 0.15)',
              duration: 0.24,
              ease: 'power2.out',
            });
          };

          const onPointerLeave = () => {
            if (draggingFlags[idx]) return;
            gsap.to(card, {
              y: 0,
              rotation: baseTilt,
              boxShadow: '0 14px 30px rgba(75, 40, 0, 0.08)',
              duration: 0.75,
              ease: 'elastic.out(1, 0.48)',
            });
          };

          card.addEventListener('pointermove', onPointerMove);
          card.addEventListener('pointerenter', onPointerEnter);
          card.addEventListener('pointerleave', onPointerLeave);

          cleanups.push(() => {
            card.removeEventListener('pointermove', onPointerMove);
            card.removeEventListener('pointerenter', onPointerEnter);
            card.removeEventListener('pointerleave', onPointerLeave);
          });
        });

        return () => {
          window.clearTimeout(shakeResetTimer);
          shakeTrigger.kill();
          draggables.forEach((d) => d.kill());
          cleanups.forEach((fn) => fn());
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  // Mobile flick-to-next stacked physics card deck
  useGSAP(
    () => {
      if (window.innerWidth >= 768) return;
      const topCard = mobileTopCardRef.current;
      if (!topCard) return;

      const baseTilt = PASS_REVIEWS[mobileIndex]?.tiltDeg ?? 0;

      gsap.fromTo(
        topCard,
        { x: 0, y: 12, scale: 0.94, rotation: baseTilt * 1.8, opacity: 0.7 },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: baseTilt,
          opacity: 1,
          duration: 0.52,
          ease: 'back.out(1.4)',
          transformOrigin: '50% 10px',
        },
      );

      const [drag] = Draggable.create(topCard, {
        type: 'x',
        onDrag() {
          const tilt = gsap.utils.clamp(-18, 18, baseTilt + this.x * 0.11);
          gsap.set(topCard, { rotation: tilt });
        },
        onRelease() {
          if (Math.abs(this.x) > 58) {
            const dir = this.x > 0 ? 1 : -1;
            gsap.to(topCard, {
              x: dir * 320,
              rotation: dir * 22,
              opacity: 0,
              duration: 0.24,
              ease: 'power2.in',
              onComplete: () => {
                if (dir < 0) goNextMobile();
                else goPrevMobile();
              },
            });
          } else {
            gsap.to(topCard, {
              x: 0,
              rotation: baseTilt,
              duration: 0.78,
              ease: 'elastic.out(1.08, 0.45)',
            });
          }
        },
      });

      return () => {
        drag?.kill();
      };
    },
    { dependencies: [mobileIndex], scope: sectionRef },
  );

  const mobileActiveReview = PASS_REVIEWS[mobileIndex];
  const mobileNextReview = PASS_REVIEWS[(mobileIndex + 1) % total];
  const mobileThirdReview = PASS_REVIEWS[(mobileIndex + 2) % total];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-[#331A00] px-2 sm:px-4 pb-5 md:pb-6"
    >
      <div className="bg-[#FBF5EC] text-[#4B2800] rounded-[28px] sm:rounded-[44px] px-4 sm:px-10 py-12 md:py-24 max-w-[1400px] mx-auto overflow-x-clip">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 pb-5 md:pb-6">
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.04] text-[#4B2800]">
            Straight from the{' '}
            <em className="italic font-semibold text-[#D9822B]">pass.</em>
          </h2>
          <div className="text-left sm:text-right">
            <p className="text-xs sm:text-base text-[#4B2800]/75 font-medium">
              Real tables, real Patna evenings.
            </p>
            <p className="text-[11px] sm:text-xs text-[#4B2800]/55 mt-0.5">
              <span className="md:hidden">
                Flick a receipt left or right to cycle tickets
              </span>
              <span className="hidden md:inline">
                Grab &amp; pull any kitchen ticket to feel it swing
              </span>
            </p>
          </div>
        </div>

        {/* DESKTOP: Crisp Pass Printer Slit + 4 Thermal Tickets Feeding Downward */}
        <div className="hidden md:block relative">
          <div
            aria-hidden="true"
            className="h-[2.5px] w-full rounded-full bg-[#4B2800]/75 mb-0 relative z-30 shadow-[0_2px_6px_rgba(51,26,0,0.18)]"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start pt-0">
            {PASS_REVIEWS.map((review, idx) => (
              <article
                key={review.ticketId}
                ref={(el) => {
                  ticketRefs.current[idx] = el;
                }}
                data-testid={`receipt-ticket-${idx}`}
                className="receipt-serrated-bottom relative bg-[#FFFDF9] border border-[#4B2800]/12 shadow-[0_14px_30px_rgba(75,40,0,0.08)] px-5 pt-6 pb-7 flex flex-col justify-between min-h-[290px] cursor-grab active:cursor-grabbing select-none touch-pan-y will-change-transform"
              >
                <TicketInner review={review} />
              </article>
            ))}
          </div>
        </div>

        {/* MOBILE: Compact Flickable Physics Card Deck */}
        <div
          data-testid="mobile-receipt-deck"
          className="md:hidden relative mt-4 max-w-[320px] mx-auto"
        >
          <div
            aria-hidden="true"
            className="mx-3 mb-2 h-2 rounded-full bg-gradient-to-b from-[#6B3E11] to-[#3A1E00] shadow-[0_3px_8px_rgba(51,26,0,0.2)]"
          />

          <div className="relative h-[318px]">
            <div
              aria-hidden="true"
              className="pointer-events-none receipt-serrated-bottom absolute inset-x-3 top-4 bg-[#FFFDF9]/80 border border-[#4B2800]/10 px-5 pt-6 pb-7 h-[278px] scale-[0.91] rotate-[3deg] opacity-65 shadow-sm overflow-hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none receipt-serrated-bottom absolute inset-x-1.5 top-2 bg-[#FFFDF9]/92 border border-[#4B2800]/12 px-5 pt-6 pb-7 h-[282px] scale-[0.955] -rotate-[2.4deg] opacity-85 shadow-md overflow-hidden"
            >
              <TicketInner review={mobileNextReview} />
              <span className="sr-only">{mobileThirdReview.ticketId}</span>
            </div>

            <article
              key={mobileActiveReview.ticketId}
              ref={mobileTopCardRef}
              data-testid="mobile-top-receipt"
              className="receipt-serrated-bottom absolute inset-x-0 top-0 z-20 bg-[#FFFDF9] border border-[#4B2800]/14 shadow-[0_16px_34px_rgba(75,40,0,0.12)] px-5 pt-6 pb-7 flex flex-col justify-between min-h-[286px] cursor-grab active:cursor-grabbing select-none touch-pan-y will-change-transform"
            >
              <TicketInner review={mobileActiveReview} />
            </article>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrevMobile}
              data-testid="mobile-review-prev"
              aria-label="Previous guest ticket"
              className="oasis-pressable w-9 h-9 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] text-[#4B2800] flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span
              data-testid="mobile-review-counter"
              className="font-mono-ticket text-xs font-semibold text-[#4B2800]/75 min-w-[54px] text-center"
            >
              {mobileIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={goNextMobile}
              data-testid="mobile-review-next"
              aria-label="Next guest ticket"
              className="oasis-pressable w-9 h-9 rounded-full border border-[#4B2800]/20 bg-[#FFFDF9] text-[#4B2800] flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
