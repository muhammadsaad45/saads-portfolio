import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { services } from '../data/portfolio';
import { IslandHorizonBanner, ShipyardStationArt, WoodenSignboard } from './PixelArt';

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const activeService = services[expandedIndex >= 0 ? expandedIndex : 0];

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.service-row-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="pixel-grid-bg relative bg-[#F4EFE1] py-20 text-[#151B26] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-[#3D2312]/25 pb-6">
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
            className="btn-pixel-parchment inline-flex items-center gap-2 px-4 py-2 font-pixel text-[11px] uppercase"
          >
            <span>Commission a Build</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Asymmetric Drydock Workbench */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sticky Drydock Blueprint Stage (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="rpg-wood-panel sticky top-24 p-5 text-[#F4EFE1]">
              <div className="flex items-center justify-between border-b-2 border-[#A96B3E]/40 pb-3">
                <span className="font-pixel text-xs uppercase text-[#F4C152]">
                  Shipyard Workstation
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E8D8B2]">
                  Berth {activeService.number}
                </span>
              </div>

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

                  {isOpen && (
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
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
