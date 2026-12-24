import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PixelCompassRose, PixelMiniShip } from './PixelArt';

/**
 * Section 4: Leaving East Blue — Open Sea scroll transition connecting
 * Windmill Village to the First Island across a charted nautical course.
 */
export function EastBlueTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const compassRef = useRef<HTMLDivElement>(null);
  const routeFillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !sectionRef.current) return;

      if (shipRef.current) {
        gsap.fromTo(
          shipRef.current,
          { left: '6%' },
          {
            left: '86%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.6,
            },
          }
        );
      }

      if (routeFillRef.current) {
        gsap.fromTo(
          routeFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.6,
            },
          }
        );
      }

      if (compassRef.current) {
        gsap.fromTo(
          compassRef.current,
          { rotation: -24 },
          {
            rotation: 42,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.6,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Leaving East Blue ocean passage"
      className="relative overflow-hidden bg-gradient-to-b from-[#1C4962] to-[#153B50] py-14 text-[#F4EFE1] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="rpg-parchment-box mx-auto max-w-2xl px-5 py-3.5 text-[#151B26] shadow-[4px_4px_0_#151B26]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-pixel text-[10px] uppercase tracking-wider text-[#C94232]">
                Open Sea Passage // East Blue → Grand Line
              </div>
              <p className="mt-1 text-xs font-medium text-[#3D2312] sm:text-sm">
                Leaving Windmill Village behind — charting course for the First Island.
              </p>
            </div>
            <div ref={compassRef} className="shrink-0">
              <PixelCompassRose className="h-8 w-8" />
            </div>
          </div>
        </div>

        {/* Charted Sea Route Track */}
        <div className="relative mt-10 flex items-center justify-between px-2 sm:px-6">
          {/* Receding Windmill Coast Marker */}
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-[#151B26] bg-[#E6D6AD]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A5D4E8]">
              Windmill Coast
            </span>
          </div>

          {/* Dashed Sea Route & Scrubbed Ship */}
          <div className="relative mx-4 h-8 flex-1">
            <div className="absolute inset-x-0 top-4 h-[2px] border-t-2 border-dashed border-[#7AC3DE]/45" />
            <div
              ref={routeFillRef}
              className="absolute inset-x-0 top-4 h-[2px] origin-left bg-[#F4C152]"
              style={{ transform: 'scaleX(0)' }}
            />
            <div
              ref={shipRef}
              className="animate-sunny-bob absolute -top-0.5"
              style={{ left: '6%' }}
            >
              <PixelMiniShip />
            </div>
          </div>

          {/* Approaching First Island Marker */}
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-[#151B26] bg-[#459E72]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F4C152]">
              Harbour Island
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
