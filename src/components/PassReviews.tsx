import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  PenLine,
  X,
  CheckCircle2,
  ArrowUpRight,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { OASIS_LOCATION, type PassReview } from '../data/oasisData';
import {
  buildDisplayedReviews,
  fetchSharedReviews,
  isRemoteReviewsEnabled,
  loadCachedRemoteReviews,
  submitGuestReview,
} from '../services/reviewsApi';

gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);

const QUICK_DISH_SUGGESTIONS = [
  'Paneer Tikka',
  'Chicken Hyderabadi Biryani',
  'Butter Chicken',
  'Veg Mix Sauce Pasta',
  'Sizzling Brownie',
  'KitKat Cold Coffee',
] as const;

const VISIT_VIBES = [
  'Dine-in · Lounge',
  'Student Hangout',
  'Family Dinner',
  'Cafe Booth',
  'Birthday / Kitty Party',
] as const;

const RATING_LABELS: Record<number, string> = {
  1: 'Needs work',
  2: 'Could be better',
  3: 'Good experience',
  4: 'Loved it!',
  5: 'Unforgettable!',
};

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
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className={`w-3.5 h-3.5 ${
                  starIdx < review.rating
                    ? 'fill-current text-[#D9822B]'
                    : 'text-[#4B2800]/20'
                }`}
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
  const hasPlayedPrintEntranceRef = useRef(false);

  const remoteEnabled = isRemoteReviewsEnabled();
  const [liveSheetReviews, setLiveSheetReviews] = useState<PassReview[]>(() =>
    loadCachedRemoteReviews(),
  );

  const [reviews, setReviews] = useState<PassReview[]>(() =>
    buildDisplayedReviews(loadCachedRemoteReviews()),
  );
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);

  // Write a Review Modal state
  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [dishTried, setDishTried] = useState('');
  const [visitVibe, setVisitVibe] = useState<string>(VISIT_VIBES[0]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [quote, setQuote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlowSubmit, setIsSlowSubmit] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedReview, setSubmittedReview] = useState<PassReview | null>(
    null,
  );

  // Background stale-while-revalidate fetch from Google Sheets (instant first paint, 8s timeout + 1 retry)
  useEffect(() => {
    if (!remoteEnabled) return;
    let active = true;
    fetchSharedReviews()
      .then((remote) => {
        if (!active) return;
        setLiveSheetReviews(remote);
        setReviews(buildDisplayedReviews(remote));
      })
      .catch(() => {
        // Silently keep cached/starter reviews when offline or slow network times out
      });
    return () => {
      active = false;
    };
  }, [remoteEnabled]);

  const total = reviews.length;
  const safeMobileIndex = total > 0 ? mobileIndex % total : 0;
  const visibleDesktopReviews = showAllDesktop ? reviews : reviews.slice(0, 4);
  const desktopTicketsKey = visibleDesktopReviews
    .map((r) => `${r.ticketId}-${r.guestName}`)
    .join('|');

  const goNextMobile = () => setMobileIndex((prev) => (prev + 1) % total);
  const goPrevMobile = () =>
    setMobileIndex((prev) => (prev - 1 + total) % total);

  // Desktop: Thermal-Printer Feed-Down + Interactive GSAP Draggable Pendulum Physics
  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const cards = ticketRefs.current
          .slice(0, visibleDesktopReviews.length)
          .filter((el): el is HTMLElement => el !== null);
        if (!cards.length) return;

        cards.forEach((card, idx) => {
          const baseTilt = visibleDesktopReviews[idx]?.tiltDeg ?? 0;
          gsap.set(card, {
            transformOrigin: '50% 8px',
            rotation: baseTilt,
          });
        });

        if (reducedMotion) return;

        if (!hasPlayedPrintEntranceRef.current) {
          hasPlayedPrintEntranceRef.current = true;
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
              rotation: (i) => visibleDesktopReviews[i]?.tiltDeg ?? 0,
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
        } else {
          gsap.fromTo(
            cards[0],
            { y: -22, opacity: 0.4 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              ease: 'back.out(1.4)',
              overwrite: 'auto',
            },
          );
        }

        const draggables: Draggable[] = [];
        const cleanups: Array<() => void> = [];
        const draggingFlags = cards.map(() => false);
        let shakeResetTimer: number | undefined;

        const shakeTrigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = self.getVelocity();
            if (Math.abs(vel) < 40) return;

            cards.forEach((card, idx) => {
              if (draggingFlags[idx]) return;
              const baseTilt = visibleDesktopReviews[idx]?.tiltDeg ?? 0;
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
                const baseTilt = visibleDesktopReviews[idx]?.tiltDeg ?? 0;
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
          const baseTilt = visibleDesktopReviews[idx]?.tiltDeg ?? 0;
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
    { dependencies: [desktopTicketsKey], scope: sectionRef },
  );

  // Mobile flick-to-next stacked physics card deck
  useGSAP(
    () => {
      if (window.innerWidth >= 768) return;
      const topCard = mobileTopCardRef.current;
      if (!topCard) return;

      const baseTilt = reviews[safeMobileIndex]?.tiltDeg ?? 0;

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
    { dependencies: [safeMobileIndex, total], scope: sectionRef },
  );

  const openWriteModal = () => {
    setSubmittedReview(null);
    setFormError(null);
    setIsSlowSubmit(false);
    setIsWriteOpen(true);
  };

  const closeWriteModal = () => {
    if (isSubmitting) return;
    setIsWriteOpen(false);
    setSubmittedReview(null);
    setFormError(null);
    setIsSlowSubmit(false);
  };

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (guestName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (quote.trim().length < 8) {
      setFormError('Please share a few words about your visit.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    setIsSlowSubmit(false);

    const slowTimer = window.setTimeout(() => {
      setIsSlowSubmit(true);
    }, 3500);

    try {
      const result = await submitGuestReview({
        guestName,
        orderSummary: dishTried || 'Oasis Cafe & Restro Visit',
        rating,
        quote,
        footerMeta: visitVibe,
      });

      if (!result.ok) {
        // Keep all entered fields intact so the guest can retry in one tap
        setFormError(result.message);
        return;
      }

      const nextLive = [result.review, ...liveSheetReviews];
      setLiveSheetReviews(nextLive);
      setReviews(buildDisplayedReviews(nextLive));
      setMobileIndex(0);
      setSubmittedReview(result.review);
      setGuestName('');
      setDishTried('');
      setQuote('');
      setRating(5);

      // Refresh silently in background to match exact Google Sheet order
      fetchSharedReviews()
        .then((fresh) => {
          setLiveSheetReviews(fresh);
          setReviews(buildDisplayedReviews(fresh));
        })
        .catch(() => {});
    } finally {
      window.clearTimeout(slowTimer);
      setIsSubmitting(false);
      setIsSlowSubmit(false);
    }
  };

  const mobileActiveReview = reviews[safeMobileIndex];
  const mobileNextReview = reviews[(safeMobileIndex + 1) % total];
  const mobileThirdReview = reviews[(safeMobileIndex + 2) % total];
  const displayRating = hoverRating || rating;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-[#331A00] px-2 sm:px-4 pb-5 md:pb-6"
    >
      <div className="bg-[#FBF5EC] text-[#4B2800] rounded-[28px] sm:rounded-[44px] px-4 sm:px-10 py-12 md:py-24 max-w-[1400px] mx-auto overflow-x-clip">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 md:pb-8">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.04] text-[#4B2800]">
              Straight from the{' '}
              <em className="italic font-semibold text-[#D9822B]">pass.</em>
            </h2>
            <p className="mt-2 text-xs sm:text-base text-[#4B2800]/75 font-medium">
              Real tables, real Patna evenings.{' '}
              <span className="text-[#4B2800]/55">
                <span className="md:hidden">
                  Flick a receipt to cycle tickets.
                </span>
                <span className="hidden md:inline">
                  Grab &amp; pull any kitchen ticket to feel it swing.
                </span>
              </span>
            </p>
          </div>

          {/* Primary Write a Review CTA */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openWriteModal}
              data-testid="write-review-btn"
              className="oasis-pressable inline-flex items-center gap-2 rounded-full bg-[#4B2800] hover:bg-[#331A00] text-[#F2A55D] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(75,40,0,0.18)]"
            >
              <PenLine className="w-4 h-4" aria-hidden="true" />
              <span>Write a review</span>
            </button>
            <a
              href={OASIS_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="oasis-pressable inline-flex items-center gap-1 rounded-full border border-[#4B2800]/25 bg-[#FFFDF9] hover:border-[#4B2800] text-[#4B2800] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold"
            >
              <span>Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* DESKTOP: Crisp Pass Printer Slit + Thermal Tickets Feeding Downward */}
        <div className="hidden md:block relative">
          <div
            aria-hidden="true"
            className="h-[2.5px] w-full rounded-full bg-[#4B2800]/75 mb-0 relative z-30 shadow-[0_2px_6px_rgba(51,26,0,0.18)]"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start pt-0">
            {visibleDesktopReviews.map((review, idx) => (
              <article
                key={`${review.ticketId}-${review.guestName}-${idx}`}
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

          {reviews.length > 4 && (
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllDesktop((v) => !v)}
                className="oasis-pressable rounded-full border border-[#4B2800]/25 bg-[#FFFDF9] hover:bg-[#4B2800] hover:text-[#F2A55D] text-[#4B2800] px-5 py-2 text-xs font-bold"
              >
                {showAllDesktop
                  ? 'Show latest 4 reviews'
                  : `View all ${reviews.length} guest tickets`}
              </button>
            </div>
          )}
        </div>

        {/* MOBILE: Compact Flickable Physics Card Deck */}
        {mobileActiveReview && (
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
              {mobileNextReview && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none receipt-serrated-bottom absolute inset-x-1.5 top-2 bg-[#FFFDF9]/92 border border-[#4B2800]/12 px-5 pt-6 pb-7 h-[282px] scale-[0.955] -rotate-[2.4deg] opacity-85 shadow-md overflow-hidden"
                >
                  <TicketInner review={mobileNextReview} />
                  {mobileThirdReview && (
                    <span className="sr-only">{mobileThirdReview.ticketId}</span>
                  )}
                </div>
              )}

              <article
                key={`${mobileActiveReview.ticketId}-${safeMobileIndex}`}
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
                {safeMobileIndex + 1} / {total}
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
        )}
      </div>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {isWriteOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeWriteModal}
              className="fixed inset-0 bg-[#1A0D00]/65 backdrop-blur-xs"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Write a review for Oasis Cafe & Restro"
              data-testid="write-review-modal"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[30px] bg-[#FBF5EC] text-[#4B2800] border border-[#4B2800]/15 shadow-2xl"
            >
              <div className="bg-[#331A00] text-[#FBF5EC] px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="images/brand/chef-mark-gold.png"
                    alt=""
                    className="w-8 h-9 object-contain"
                  />
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#FBF5EC]">
                      Write a review
                    </h3>
                    <p className="text-xs text-[#F2A55D]">
                      Pin your experience to the Oasis pass
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeWriteModal}
                  aria-label="Close review form"
                  className="oasis-pressable w-8 h-8 rounded-full bg-[#FBF5EC]/12 hover:bg-[#F2A55D] text-[#FBF5EC] hover:text-[#331A00] flex items-center justify-center"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {submittedReview ? (
                <div
                  data-testid="review-submitted-state"
                  className="p-6 sm:p-7 text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F2A55D]/25 text-[#4B2800] mb-3">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display font-bold text-2xl text-[#4B2800]">
                    Pinned to the Oasis pass!
                  </h4>
                  <p className="mt-1.5 text-sm text-[#4B2800]/75">
                    Thank you,{' '}
                    <span className="font-bold">
                      {submittedReview.guestName}
                    </span>
                    . Your receipt ticket ({submittedReview.ticketId}) is now
                    live on our review wall for all guests to read.
                  </p>

                  <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-dashed border-[#4B2800]/25 p-4 text-left">
                    <div className="flex items-center justify-between font-mono-ticket text-[11px] text-[#4B2800]/65">
                      <span>{submittedReview.ticketId}</span>
                      <span>{submittedReview.timestamp}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-0.5 text-[#D9822B]">
                      {Array.from({ length: submittedReview.rating }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ),
                      )}
                    </div>
                    <p className="mt-2 font-display italic text-base text-[#4B2800]">
                      {submittedReview.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={OASIS_LOCATION.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="oasis-pressable inline-flex items-center gap-1.5 rounded-full border border-[#4B2800]/25 bg-[#FFFDF9] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#4B2800] hover:bg-[#4B2800]/10"
                    >
                      <span>Also post on Google Maps</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={closeWriteModal}
                      className="oasis-pressable rounded-full bg-[#4B2800] text-[#F2A55D] px-6 py-2.5 text-xs sm:text-sm font-bold"
                    >
                      View on wall
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmitReview}
                  className="p-6 sm:p-7 space-y-4"
                >
                  {/* Star Rating Picker */}
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-2">
                      Your rating
                    </label>
                    <div className="flex items-center justify-between rounded-2xl bg-[#FFFDF9] border border-[#4B2800]/15 px-4 py-3">
                      <div
                        className="flex items-center gap-1.5"
                        onMouseLeave={() => setHoverRating(0)}
                      >
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const filled = starValue <= displayRating;
                          return (
                            <button
                              key={starValue}
                              type="button"
                              data-testid={`review-star-${starValue}`}
                              aria-label={`Rate ${starValue} out of 5 stars`}
                              onMouseEnter={() => setHoverRating(starValue)}
                              onClick={() => setRating(starValue)}
                              className="oasis-pressable p-0.5 focus:outline-none"
                            >
                              <Star
                                className={`w-7 h-7 transition-colors ${
                                  filled
                                    ? 'fill-[#D9822B] text-[#D9822B]'
                                    : 'text-[#4B2800]/22'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-xs font-bold text-[#8C4D0F]">
                        {RATING_LABELS[displayRating]}
                      </span>
                    </div>
                  </div>

                  {/* Guest Name & Dish Tried */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                        Your name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        data-testid="review-name-input"
                        placeholder="e.g. Priya Sharma"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4B2800]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                        What did you try?
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        data-testid="review-dish-input"
                        placeholder="e.g. Paneer Tikka, Cold Coffee"
                        value={dishTried}
                        onChange={(e) => setDishTried(e.target.value)}
                        className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4B2800]"
                      />
                    </div>
                  </div>

                  {/* Quick Dish Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_DISH_SUGGESTIONS.map((dish) => (
                      <button
                        key={dish}
                        type="button"
                        onClick={() => setDishTried(dish)}
                        className={`oasis-pressable rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                          dishTried === dish
                            ? 'bg-[#4B2800] text-[#F2A55D] border-[#4B2800]'
                            : 'bg-[#FFFDF9] text-[#4B2800]/75 border-[#4B2800]/18 hover:border-[#4B2800]'
                        }`}
                      >
                        {dish}
                      </button>
                    ))}
                  </div>

                  {/* Visit Vibe Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2800]/75 mb-1.5">
                      Visit vibe
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {VISIT_VIBES.map((vibe) => (
                        <button
                          key={vibe}
                          type="button"
                          onClick={() => setVisitVibe(vibe)}
                          className={`oasis-pressable rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors ${
                            visitVibe === vibe
                              ? 'bg-[#F2A55D] text-[#331A00] border-[#D9822B]'
                              : 'bg-[#FFFDF9] text-[#4B2800]/75 border-[#4B2800]/18 hover:border-[#4B2800]'
                          }`}
                        >
                          {vibe}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Quote */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-[#4B2800]/75">
                        Your review *
                      </label>
                      <span className="text-[11px] text-[#4B2800]/50">
                        {quote.length}/300
                      </span>
                    </div>
                    <textarea
                      required
                      rows={3}
                      maxLength={300}
                      data-testid="review-quote-input"
                      placeholder="How was the food, coffee, and vibe at Oasis Cafe & Restro?"
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      className="w-full rounded-xl border border-[#4B2800]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-[#4B2800] resize-none"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      data-testid="review-form-error"
                      className="rounded-2xl bg-[#B83227]/10 border border-[#B83227]/25 px-3.5 py-2.5 text-xs text-[#8C1D14] flex items-start gap-2"
                    >
                      <AlertCircle
                        className="w-4 h-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="font-semibold leading-snug">
                          {formError}
                        </p>
                        <a
                          href={OASIS_LOCATION.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-[#4B2800]"
                        >
                          <span>Or leave a review on Google Maps</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="review-submit-btn"
                    className="oasis-pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4B2800] hover:bg-[#331A00] disabled:opacity-70 text-[#F2A55D] py-3.5 text-sm font-bold"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>
                          {isSlowSubmit
                            ? 'Slow connection, still sending...'
                            : 'Sending review...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {formError ? 'Try again' : 'Pin review to pass'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
