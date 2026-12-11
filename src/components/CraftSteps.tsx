import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Utensils, Flame, Coffee } from 'lucide-react';
import { CRAFT_STEPS } from '../data/oasisData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function StepIcon({ index }: { index: number }) {
  if (index === 0) {
    return <Utensils className="w-5 h-5" aria-hidden="true" />;
  }
  if (index === 1) {
    return <Flame className="w-5 h-5" aria-hidden="true" />;
  }
  return <Coffee className="w-5 h-5" aria-hidden="true" />;
}

export function CraftSteps() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carrierRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<Array<HTMLImageElement | null>>([]);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop-only pinned scroll-scrub choreography matching Bocado 0:15.5 -> 0:18.5
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const pinEl = pinRef.current;
          const trackEl = trackRef.current;
          const carrierEl = carrierRef.current;
          const spinnerEl = spinnerRef.current;
          const progressEl = progressRef.current;

          if (!pinEl || !trackEl || !carrierEl || !spinnerEl || !progressEl) {
            return;
          }

          const applyProgress = (p: number, immediate = false) => {
            const clamped = Math.max(0, Math.min(1, p));
            const maxTravel = (trackEl.offsetWidth || 900) * (2 / 3);
            const targetX = maxTravel * clamped;
            const targetRot = clamped * 360;
            const targetScaleX = 0.08 + clamped * 0.92;

            // Smooth cross-morph weights: Empty -> Raw Ingredients -> Finished Rigatoni
            const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
            const o0 = clamp01(1 - (clamped - 0.26) / 0.14);
            const o2 = clamp01((clamped - 0.62) / 0.14);
            const o1 = clamp01(1 - o0 - o2 + (o0 > 0 && o0 < 1 ? 0.15 : 0) + (o2 > 0 && o2 < 1 ? 0.15 : 0));

            const dur = immediate ? 0 : 0.32;
            const ease = 'power2.out';

            if (immediate) {
              gsap.set(carrierEl, { x: targetX });
              gsap.set(spinnerEl, { rotation: targetRot });
              gsap.set(progressEl, { scaleX: targetScaleX });
            } else {
              gsap.to(carrierEl, {
                x: targetX,
                duration: dur,
                ease,
                overwrite: 'auto',
              });
              gsap.to(spinnerEl, {
                rotation: targetRot,
                duration: dur,
                ease,
                overwrite: 'auto',
              });
              gsap.to(progressEl, {
                scaleX: targetScaleX,
                duration: 0.22,
                ease,
                overwrite: 'auto',
              });
            }

            const opacities = [o0, o1, o2];
            opacities.forEach((op, idx) => {
              const img = plateRefs.current[idx];
              if (!img) return;
              const scale = 0.94 + op * 0.06;
              if (immediate) {
                gsap.set(img, { opacity: op, scale });
              } else {
                gsap.to(img, {
                  opacity: op,
                  scale,
                  duration: 0.22,
                  ease: 'power1.out',
                  overwrite: 'auto',
                });
              }
            });

            const next = clamped < 0.34 ? 0 : clamped < 0.68 ? 1 : 2;
            setActiveStep((prev) => (prev === next ? prev : next));
          };

          applyProgress(0, true);

          const st = ScrollTrigger.create({
            id: 'oasis-craft-pin',
            trigger: pinEl,
            start: 'top top',
            end: '+=2100',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              applyProgress(self.progress, false);
            },
            onRefresh: (self) => {
              applyProgress(self.progress, true);
            },
          });

          stRef.current = st;

          document.fonts?.ready.then(() => {
            ScrollTrigger.refresh();
          });

          return () => {
            st.kill();
            stRef.current = null;
          };
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  const handleStepSelect = (index: number) => {
    setActiveStep(index);
    const st = stRef.current;
    if (st && window.innerWidth >= 768) {
      const targetProgress = index === 0 ? 0.02 : index === 1 ? 0.5 : 0.98;
      const targetY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section id="our-craft" ref={rootRef} className="bg-[#331A00] relative">
      <div
        ref={pinRef}
        className="bg-[#331A00] md:min-h-screen md:flex md:items-center py-2.5 md:py-4 px-2 sm:px-4"
      >
        <div className="w-full bg-[#E6CEAC] text-[#4B2800] rounded-[28px] sm:rounded-[44px] px-4 sm:px-10 py-8 sm:py-16 lg:py-20 max-w-[1400px] mx-auto overflow-hidden">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm mb-2 sm:mb-3">
              <span className="font-display font-bold text-[#4B2800]">02</span>
              <span className="text-[#4B2800]/70 font-medium">
                How it works
              </span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.04] text-[#4B2800]">
              Three moves.{' '}
              <em className="italic font-semibold text-[#8C4D0F]">
                Zero rush.
              </em>
            </h2>
          </div>

          {/* DESKTOP: Plate Rolling ON TOP OF the Pass Ledge Line + Clean Opacity Steps */}
          <div className="hidden md:block mt-12">
            <div
              ref={trackRef}
              className="relative max-w-[1140px] mx-auto h-64 lg:h-72"
            >
              {/* Gliding Plate resting RIGHT ABOVE the bottom track line */}
              <div
                ref={carrierRef}
                className="absolute bottom-3 left-[16.67%] -translate-x-1/2 w-56 h-56 lg:w-64 lg:h-64 will-change-transform"
              >
                <div
                  ref={spinnerRef}
                  data-testid="craft-gliding-plate"
                  className="relative w-full h-full will-change-transform"
                >
                  {CRAFT_STEPS.map((step, idx) => (
                    <img
                      key={step.stepNumber}
                      ref={(el) => {
                        plateRefs.current[idx] = el;
                      }}
                      src={step.image}
                      alt={step.title}
                      className="absolute inset-0 w-full h-full object-contain plate-shadow pointer-events-none select-none"
                      draggable={false}
                    />
                  ))}
                </div>
              </div>

              {/* Base subtle pass ledge hairline directly under the plate */}
              <div className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#4B2800]/18" />

              {/* Growing dark espresso progress bar directly under the rolling plate */}
              <div
                ref={progressRef}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#4B2800]/80 will-change-transform"
              />
            </div>

            {/* Clean Typographic Step Columns — Pure Editorial 100% vs 32% Opacity */}
            <div className="grid grid-cols-3 gap-6 max-w-[1140px] mx-auto pt-7">
              {CRAFT_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => handleStepSelect(idx)}
                    aria-pressed={isActive}
                    data-testid={`craft-step-btn-${idx}`}
                    className={`oasis-pressable text-center px-4 py-2 transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-32 hover:opacity-75'
                    }`}
                  >
                    <div className="inline-flex items-center justify-center w-9 h-9 text-[#4B2800] mb-2">
                      <StepIcon index={idx} />
                    </div>
                    <div className="font-mono-ticket text-xs font-medium text-[#4B2800]/75 mb-1">
                      {step.stepNumber}
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#4B2800]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B2800]/85 leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MOBILE: Clean Static 3-Step Cards (Zero Pin / Zero Gap) */}
          <div
            data-testid="mobile-craft-static-list"
            className="md:hidden mt-6 space-y-3"
          >
            {CRAFT_STEPS.map((step, idx) => (
              <div
                key={step.stepNumber}
                className="flex items-center gap-3.5 rounded-2xl bg-[#FBF5EC]/92 border border-[#4B2800]/10 p-3.5 shadow-[0_6px_18px_rgba(75,40,0,0.06)]"
              >
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-xl bg-[#E6CEAC]/55 p-1">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-14 h-14 object-contain plate-shadow-soft"
                  />
                  <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#4B2800] text-[#F2A55D] font-mono-ticket text-[10px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base text-[#4B2800] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4B2800]/78 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
