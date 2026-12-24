import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { aboutContent, identity } from '../data/portfolio';
import { ExplorerAvatarSprite, WoodenSignboard } from './PixelArt';
import { HarbourIslandScene } from './PixelScenes';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.about-reveal', {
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
      id="about"
      ref={sectionRef}
      className="relative bg-[#EFE5CE] text-[#151B26]"
    >
      {/* Tropical Harbour Island Shoreline */}
      <HarbourIslandScene />

      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24">
        <div className="about-reveal flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#3D2312]/20 pb-6">
          <div>
            <WoodenSignboard label="FIRST ISLAND // HARBOUR VILLAGE" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#151B26] sm:text-4xl">
              {aboutContent.headline}
            </h2>
          </div>

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#465063]">
            {identity.location} · {identity.coordinates}
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Explorer's Journal & Engineering Priorities */}
          <div className="about-reveal space-y-8 lg:col-span-7">
            <div className="rpg-parchment-box p-6 sm:p-8">
              <div className="font-pixel text-[11px] uppercase tracking-wider text-[#C94232]">
                Explorer&apos;s Journal // Entry 01
              </div>

              <div className="mt-5 space-y-5 text-base leading-relaxed text-[#2C3545] sm:text-lg">
                {aboutContent.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 font-pixel text-xs uppercase tracking-wider text-[#3D2312]">
                Ship&apos;s Log // What I Focus On
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutContent.priorities.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-2 border-[#3D2312]/20 bg-[#F6EEDB] px-4 py-2.5 text-sm font-medium text-[#151B26]"
                  >
                    <span className="font-pixel text-[10px] text-[#C94232]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: 16-Bit RPG Explorer Character Panel */}
          <div className="about-reveal lg:col-span-5">
            <div className="rpg-wood-panel p-5 text-[#F4EFE1] sm:p-6">
              <div className="flex items-center justify-between border-b-2 border-[#A96B3E]/40 pb-3">
                <span className="font-pixel text-xs uppercase text-[#F4C152]">
                  Captain&apos;s Profile
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E8D8B2]">
                  ID // 01-HARBOUR
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <ExplorerAvatarSprite />
                <div>
                  <div className="font-pixel text-base text-[#F4EFE1]">
                    {identity.shortName}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[#F4C152]">
                    {identity.title}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2 border border-[#459E72] bg-[#16362B] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#9BE2BE]">
                    <span className="h-1.5 w-1.5 bg-[#459E72]" />
                    <span>{identity.availability}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t-2 border-[#A96B3E]/30 pt-4">
                {aboutContent.characterStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[#F4EFE1]/10 pb-2 text-xs"
                  >
                    <span className="font-mono-tech uppercase tracking-wider text-[#C8B899]">
                      {stat.label}
                    </span>
                    <span className="text-right font-medium text-[#F4EFE1]">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
