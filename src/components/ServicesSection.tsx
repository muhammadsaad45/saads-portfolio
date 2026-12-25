import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { services } from '../data/portfolio';
import {
  gsap,
  REFRESH_PRIORITY,
  ScrollTrigger,
  scrollToSection,
  useGSAP,
  VOYAGE_MEDIA,
} from '../lib/gsap';
import { IslandHorizonBanner, ShipyardStationArt, WoodenSignboard } from './PixelArt';
import { ShipyardHarbourScene } from './PixelScenes';

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const landRef = useRef<SVGSVGElement>(null);
  const drydockRef = useRef<SVGGElement>(null);
  const craneRef = useRef<SVGGElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const workstationStageRef = useRef<HTMLDivElement>(null);
  const drawerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isFirstAccordionRender = useRef(true);
  const isFirstStationRender = useRef(true);

  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const activeService = services[expandedIndex >= 0 ? expandedIndex : 0];

  // Smooth GSAP Accordion Drawers + downstream ScrollTrigger recalibration
  useEffect(() => {
    if (isFirstAccordionRender.current) {
      isFirstAccordionRender.current = false;
      return;
    }

    const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;

    drawerRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isTargetOpen = idx === expandedIndex;

      if (reduced) {
        gsap.set(el, {
          height: isTargetOpen ? 'auto' : 0,
          opacity: isTargetOpen ? 1 : 0,
        });
        if (idx === drawerRefs.current.length - 1) {
          ScrollTrigger.refresh();
        }
        return;
      }

      gsap.to(el, {
        height: isTargetOpen ? 'auto' : 0,
        opacity: isTargetOpen ? 1 : 0,
        duration: isTargetOpen ? 0.45 : 0.35,
        ease: isTargetOpen ? 'expo.out' : 'power3.inOut',
        overwrite: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  }, [expandedIndex]);

  // Animated Sticky Drydock Workstation Transition when switching berths
  useEffect(() => {
    if (isFirstStationRender.current) {
      isFirstStationRender.current = false;
      return;
    }
    if (!window.matchMedia(VOYAGE_MEDIA.anyMotion).matches) return;

    const stage = workstationStageRef.current;
    if (!stage) return;

    gsap.fromTo(
      stage,
      { y: 10, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        ease: 'expo.out',
        overwrite: true,
        clearProps: 'transform,opacity',
      }
    );

    const helm = stage.querySelector('[data-station-helm="true"]');
    if (helm) {
      gsap.fromTo(
        helm,
        { rotation: -30 },
        { rotation: 0, duration: 0.75, ease: 'expo.out', overwrite: true }
      );
    }

    const detail = stage.querySelector('[data-station-detail="true"]');
    if (detail) {
      gsap.fromTo(
        detail,
        { y: -7, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'expo.out', overwrite: true }
      );
    }

    const subject = stage.querySelector('[data-station-subject="true"]');
    if (subject) {
      gsap.fromTo(
        subject,
        { y: 5 },
        { y: 0, duration: 0.5, ease: 'expo.out', overwrite: true }
      );
    }
  }, [activeService.station]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        const section = sectionRef.current;
        if (!section) return;

        // 1. Scrubbed Drydock Coastal Approach (Gantry Crane + ThousandSunnyRig)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 28%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.SERVICES,
            invalidateOnRefresh: true,
          },
        });

        if (drydockRef.current) {
          tl.fromTo(drydockRef.current, { y: 18 }, { y: 0, ease: 'none' }, 0);
        }

        if (craneRef.current) {
          tl.fromTo(
            craneRef.current,
            { rotation: -6, transformOrigin: '0% 50%' },
            { rotation: 2, ease: 'none' },
            0
          );
        }

        if (shipRef.current) {
          const getShipStartX = () => {
            const svg = landRef.current;
            if (!svg) return 0;
            const b = svg.getBoundingClientRect();
            return Math.min(b.width, (b.height * 400) / 96) + 8;
          };

          tl.fromTo(
            shipRef.current,
            { x: getShipStartX },
            {
              x: () => {
                const ship = shipRef.current;
                const parent = landRef.current?.parentElement;
                const start = getShipStartX();
                if (!ship || !parent) return start + 40;
                return Math.max(start + 40, parent.clientWidth * 0.9 - ship.offsetWidth);
              },
              ease: 'none',
            },
            0
          );

          const sails = shipRef.current.querySelector('[data-ship-sails="true"]');
          const wake = shipRef.current.querySelector('[data-ship-wake="true"]');
          if (sails) tl.set(sails, { scaleX: 1.05 }, 0);
          if (wake) tl.set(wake, { scaleX: 1.28 }, 0);
        }

        // 2. Reversible Section Entrance
        gsap.from('.services-header-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.SERVICES,
          },
        });

        gsap.from('.services-stage-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.services-workbench-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.SERVICES,
          },
        });

        gsap.from('.service-row-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.services-workbench-grid',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.SERVICES,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="pixel-grid-bg relative bg-[#F4EFE1] text-[#151B26]"
    >
      {/* Coastal Shipyard Drydock Arrival */}
      <ShipyardHarbourScene
        landRef={landRef}
        drydockRef={drydockRef}
        craneRef={craneRef}
        shipRef={shipRef}
      />

      <div className="mx-auto max-w-7xl px-6 pt-14 pb-20 sm:px-10 sm:pt-18 sm:pb-28">
        {/* Header */}
        <div className="services-header-reveal flex flex-wrap items-end justify-between gap-6 border-b-2 border-[#3D2312]/25 pb-6">
          <div className="flex items-end gap-5">
            <IslandHorizonBanner type="services" />
            <div>
              <WoodenSignboard label="THE SHIPYARD // SERVICES" />
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#151B26] sm:text-4xl">
                Got an idea? Let&apos;s build your ship.
              </h2>
            </div>
          </div>

          <a
            href="#contact"
            data-cursor="SAIL"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="btn-pixel-parchment group inline-flex items-center gap-2 px-4 py-2 font-pixel text-[11px] uppercase"
          >
            <span className="pixel-label-roll">
              <span className="pixel-label-roll-inner" data-label="Commission a Build">
                Commission a Build
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Asymmetric Drydock Workbench */}
        <div className="services-workbench-grid mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sticky Drydock Blueprint Stage (Desktop) */}
          <div className="services-stage-reveal hidden lg:col-span-5 lg:block">
            <div className="rpg-wood-panel sticky top-24 p-5 text-[#F4EFE1]">
              <div className="flex items-center justify-between border-b-2 border-[#A96B3E]/40 pb-3">
                <span className="font-pixel text-xs uppercase text-[#F4C152]">
                  Shipyard Workstation
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E8D8B2]">
                  Berth {activeService.number}
                </span>
              </div>

              <div ref={workstationStageRef}>
                <div className="mt-4">
                  <ShipyardStationArt station={activeService.station} />
                </div>

                <div className="mt-4">
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F4C152]">
                    {activeService.stationTitle}
                  </div>
                  <h3 className="mt-1 font-pixel text-lg text-[#F4EFE1]">
                    {activeService.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#E8D8B2]">
                    Ideal for: {activeService.idealFor}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 4 Illustrated Shipyard Berths */}
          <div className="border-t-2 border-[#3D2312] lg:col-span-7">
            {services.map((service, idx) => {
              const isOpen = expandedIndex === idx;
              return (
                <div
                  key={service.number}
                  className="service-row-reveal border-b-2 border-[#3D2312]/20 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                    className="group flex w-full items-start justify-between gap-5 py-7 text-left"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-pixel text-xs transition-colors ${
                          isOpen
                            ? 'text-[#C94232]'
                            : 'text-[#7C4A27] group-hover:text-[#151B26]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                          {service.stationTitle}
                        </div>
                        <h3 className="mt-1 font-pixel text-lg tracking-tight text-[#151B26] transition-colors group-hover:text-[#C94232] sm:text-xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#465063] sm:text-base">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 transition-colors ${
                        isOpen
                          ? 'border-[#151B26] bg-[#C94232] text-[#F4EFE1]'
                          : 'border-[#3D2312]/35 bg-[#F6EEDB] text-[#151B26] group-hover:border-[#151B26]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    ref={(el) => {
                      drawerRefs.current[idx] = el;
                    }}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                    style={{
                      height: idx === 0 ? 'auto' : 0,
                      opacity: idx === 0 ? 1 : 0,
                    }}
                  >
                    <div className="space-y-5 pb-8 pl-8 sm:pl-11">
                      {/* Mobile-only inline workstation illustration */}
                      <div className="lg:hidden">
                        <ShipyardStationArt station={service.station} />
                      </div>

                      <div className="rpg-parchment-box grid grid-cols-1 gap-5 p-4 sm:grid-cols-12 sm:p-5">
                        <div className="sm:col-span-7">
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7C4A27]">
                            Shipyard Deliverables
                          </div>
                          <ul className="mt-2.5 space-y-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#151B26]"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C94232]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t-2 border-[#3D2312]/15 pt-4 sm:col-span-5 sm:border-l-2 sm:border-t-0 sm:pl-5 sm:pt-0">
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7C4A27]">
                            Best Fit For
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#465063]">
                            {service.idealFor}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
