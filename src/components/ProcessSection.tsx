import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { processSteps } from '../data/portfolio';
import { PixelCompassRose, PixelMiniShip, WoodenSignboard } from './PixelArt';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !sectionRef.current) return;

      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 76%',
              scrub: 0.5,
              onUpdate: (self) => {
                const idx = Math.min(3, Math.floor(self.progress * 4));
                setActiveStage(idx);
              },
            },
          }
        );
      }

      if (shipRef.current) {
        gsap.fromTo(
          shipRef.current,
          { left: '2%' },
          {
            left: '90%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 76%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('.process-step-item', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#121F30] py-20 text-[#F4EFE1] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Navigation Room Header */}
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
          <div>
            <WoodenSignboard label="NAVIGATION ROOM // THE VOYAGE PLAN" dark />
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F4EFE1] sm:text-4xl">
              Every voyage needs a plan.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A5B4C7]">
            A clear, structured four-stage course from discovery to launch—so you always
            know what is being charted, built, and shipped.
          </p>
        </div>

        {/* Large Parchment Nautical Chart Table */}
        <div className="rpg-wood-panel p-3 sm:p-5">
          <div className="rpg-parchment-box pixel-grid-bg relative p-6 text-[#151B26] sm:p-9">
            {/* Map Corner Compass & Legend */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#3D2312]/20 pb-4">
              <div className="flex items-center gap-3">
                <PixelCompassRose className="h-7 w-7" />
                <div>
                  <div className="font-pixel text-xs uppercase text-[#3D2312]">
                    Grand Line Chart // 4-Stage Course
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                    Scroll to sail between waypoints
                  </div>
                </div>
              </div>

              <div className="font-pixel text-xs text-[#C94232]">
                Stage 0{activeStage + 1} / 04
              </div>
            </div>

            {/* Scroll-Scrubbed Route Track with Sailing Ship */}
            <div className="relative mt-10 hidden h-8 md:block">
              <div className="absolute inset-x-0 top-4 h-[2px] border-t-2 border-dashed border-[#3D2312]/35" />
              <div
                ref={railRef}
                className="absolute inset-x-0 top-4 h-[3px] origin-left bg-[#C94232]"
                style={{ transform: 'scaleX(0)' }}
              />
              <div
                ref={shipRef}
                className="animate-sunny-bob absolute -top-1"
                style={{ left: '2%' }}
              >
                <PixelMiniShip />
              </div>
            </div>

            {/* 4 Nautical Checkpoints */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, idx) => {
                const isActive = idx <= activeStage;
                return (
                  <div
                    key={step.number}
                    className={`process-step-item flex flex-col justify-between border-2 p-5 transition-colors ${
                      idx === activeStage
                        ? 'border-[#C94232] bg-[#FFF8E8] shadow-[4px_4px_0_#3D2312]'
                        : isActive
                          ? 'border-[#3D2312]/40 bg-[#F4EAD2]'
                          : 'border-[#3D2312]/20 bg-[#EFE3C6]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-pixel text-xs ${
                            idx === activeStage ? 'text-[#C94232]' : 'text-[#7C4A27]'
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
