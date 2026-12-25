import { useRef, useState } from 'react';
import { gsap, REFRESH_PRIORITY, ScrollTrigger, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { processSteps } from '../data/portfolio';
import { PixelCompassRose, WoodenSignboard } from './PixelArt';
import { NavigationRoomScene } from './PixelScenes';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navLandRef = useRef<SVGSVGElement>(null);
  const navIslandRef = useRef<SVGGElement>(null);
  const navShipRef = useRef<HTMLDivElement>(null);
  const compassRef = useRef<HTMLDivElement>(null);
  const prevStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 1. Scrubbed Observatory Island Coastal Arrival (Desktop & Mobile)
      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        if (!sectionRef.current) return;

        const coastalTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'top 28%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.PROCESS,
            invalidateOnRefresh: true,
          },
        });

        if (navIslandRef.current) {
          coastalTl.fromTo(navIslandRef.current, { y: 18 }, { y: 0, ease: 'none' }, 0);
        }

        if (navShipRef.current) {
          coastalTl.fromTo(
            navShipRef.current,
            { x: () => -(navShipRef.current?.offsetWidth ?? 96) },
            {
              x: () => {
                const ship = navShipRef.current;
                const svg = navLandRef.current;
                if (!ship || !svg || !svg.parentElement) return 0;
                const box = svg.getBoundingClientRect();
                const drawnW = Math.min(box.width, (box.height * 420) / 96);
                const tipX = svg.parentElement.clientWidth - drawnW;
                return Math.max(0, tipX - ship.offsetWidth - 10);
              },
              ease: 'power1.out',
            },
            0
          );

          const sails = navShipRef.current.querySelector('[data-ship-sails="true"]');
          const wake = navShipRef.current.querySelector('[data-ship-wake="true"]');
          if (sails) {
            coastalTl.fromTo(
              sails,
              { scaleX: 1.08 },
              { scaleX: 0.95, ease: 'power1.out' },
              0
            );
          }
          if (wake) {
            coastalTl.fromTo(
              wake,
              { scaleX: 1.38, opacity: 0.9 },
              { scaleX: 0.78, opacity: 0.55, ease: 'power1.out' },
              0
            );
          }
        }

        gsap.from('.process-header-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.PROCESS,
          },
        });
      });

      // 2. Desktop (1024px+): Pinned Stacked-to-Spread & Sequential Highlight Deck
      mm.add(VOYAGE_MEDIA.desktopMotion, () => {
        const stage = pinStageRef.current;
        const grid = cardsGridRef.current;
        const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
        if (!stage || !grid || cards.length < 4) return;

        const getStackedX = (card: HTMLElement, idx: number) => {
          const gridCenterX = grid.clientWidth / 2;
          const cardCenterX = card.offsetLeft + card.offsetWidth / 2;
          const fanOffset = (idx - 1.5) * 4;
          return gridCenterX - cardCenterX + fanOffset;
        };

        // Initial stacked pile in the center of the chart table
        cards.forEach((card, idx) => {
          gsap.set(card, {
            x: () => getStackedX(card, idx),
            y: idx * 7,
            rotation: idx === 0 ? -1.6 : idx === 1 ? 1.8 : idx === 2 ? -2.2 : 2.4,
            scale: 1 - idx * 0.025,
            opacity: 1,
            zIndex: 10 - idx,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=220%',
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            refreshPriority: REFRESH_PRIORITY.PROCESS,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = p < 0.45 ? 0 : p < 0.63 ? 1 : p < 0.81 ? 2 : 3;
              if (idx !== prevStageRef.current) {
                prevStageRef.current = idx;
                setActiveStage(idx);
              }
            },
          },
        });

        // Phase A (0 -> 0.32): Spread out from center stack into the 4-column grid
        cards.forEach((card, idx) => {
          tl.to(
            card,
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 0.32,
              ease: 'power2.out',
            },
            idx * 0.025
          );
        });

        // Phase B (0.35 -> 0.96): Spotlight cards 01 -> 02 -> 03 -> 04 sequentially
        const beatStarts = [0.35, 0.5, 0.66, 0.82];
        beatStarts.forEach((startAt, beatIdx) => {
          cards.forEach((card, idx) => {
            const isSpotlight = idx === beatIdx;
            tl.to(
              card,
              isSpotlight
                ? {
                    y: -10,
                    scale: 1.025,
                    opacity: 1,
                    zIndex: 20,
                    duration: 0.14,
                    ease: 'power2.inOut',
                  }
                : {
                    y: 0,
                    scale: 0.98,
                    opacity: 0.72,
                    zIndex: 10,
                    duration: 0.14,
                    ease: 'power2.inOut',
                  },
              startAt
            );
          });
        });

        // Settling hold on Stage 04 before unpinning into Sunset Harbour
        tl.to({}, { duration: 0.08 });

        if (compassRef.current) {
          tl.fromTo(
            compassRef.current,
            { rotation: 0 },
            { rotation: 360, ease: 'none', duration: tl.duration() },
            0
          );
        }
      });

      // 3. Mobile & Tablet (< 1024px): Unpinned vertical cards + scroll stage tracking
      mm.add(VOYAGE_MEDIA.mobileMotion, () => {
        if (!sectionRef.current) return;

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'bottom 70%',
          refreshPriority: REFRESH_PRIORITY.PROCESS,
          onUpdate: (self) => {
            const idx = Math.min(3, Math.floor(self.progress * 4));
            if (idx !== prevStageRef.current) {
              prevStageRef.current = idx;
              setActiveStage(idx);
            }
          },
        });

        gsap.from('.process-step-item', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.PROCESS,
          },
        });
      });

      // 4. Reduced Motion Fallback
      mm.add(VOYAGE_MEDIA.reducedMotion, () => {
        const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
        cards.forEach((card) => {
          gsap.set(card, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
        });
        prevStageRef.current = 3;
        setActiveStage(3);
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#121F30] pb-20 text-[#F4EFE1] sm:pb-28"
    >
      {/* Coastal Navigator's Observatory Island Arrival */}
      <NavigationRoomScene
        landRef={navLandRef}
        islandRef={navIslandRef}
        shipRef={navShipRef}
      />

      <div
        ref={pinStageRef}
        className="mx-auto max-w-7xl px-6 pt-12 sm:px-10 sm:pt-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
      >
        {/* Navigation Room Header */}
        <div className="process-header-reveal flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
          <div>
            <WoodenSignboard label="Navigation Room" dark />
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F4EFE1] sm:text-4xl">
              Every voyage needs a plan.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A5B4C7]">
            Four clear stages from discovery to launch, so you always know what is being
            built and shipped.
          </p>
        </div>

        {/* Large Parchment Nautical Chart Table */}
        <div className="rpg-wood-panel p-3 sm:p-5">
          <div className="rpg-parchment-box pixel-grid-bg relative overflow-visible p-6 text-[#151B26] sm:p-9">
            {/* Map Corner Compass & Legend */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#3D2312]/20 pb-4">
              <div className="flex items-center gap-3">
                <div ref={compassRef} className="will-change-transform">
                  <PixelCompassRose className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-pixel text-xs uppercase text-[#3D2312]">
                    Grand Line Chart
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                    Scroll to deal &amp; chart each stage
                  </div>
                </div>
              </div>

              <div className="font-pixel text-xs text-[#C94232]">
                Stage 0{activeStage + 1} / 04
              </div>
            </div>

            {/* 4 Nautical Checkpoints (Stacked -> Spread -> Highlighted Sequentially) */}
            <div
              ref={cardsGridRef}
              className="relative mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
            >
              {processSteps.map((step, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`process-step-item flex flex-col justify-between border-2 p-5 transition-colors will-change-transform ${
                      isActive
                        ? 'border-[#C94232] bg-[#FFF8E8] shadow-[6px_6px_0_#3D2312]'
                        : 'border-[#3D2312]/30 bg-[#EFE3C6] shadow-[3px_3px_0_rgba(61,35,18,0.22)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-pixel text-xs ${
                            isActive ? 'text-[#C94232]' : 'text-[#7C4A27]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                          {step.waypoint}
                        </span>
                      </div>

                      <h3 className="mt-3 font-pixel text-lg text-[#151B26]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3D2312]">
                        {step.description}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-[#3D2312]/15 pt-3 font-mono-tech text-[11px] leading-relaxed text-[#5C361B]">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
