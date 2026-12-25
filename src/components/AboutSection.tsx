import { useRef } from 'react';
import { aboutContent, identity } from '../data/portfolio';
import { gsap, REFRESH_PRIORITY, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { ExplorerAvatarSprite, WoodenSignboard } from './PixelArt';
import { HarbourIslandScene } from './PixelScenes';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const journalColRef = useRef<HTMLDivElement>(null);
  const profileColRef = useRef<HTMLDivElement>(null);
  const dividerPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        if (!sectionRef.current) return;

        // Island landmass rises from horizon as the ship approaches Harbour Village
        const landmass = sectionRef.current.querySelector('[data-harbour-landmass="true"]');
        if (landmass) {
          gsap.fromTo(
            landmass,
            { y: 22 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 92%',
                end: 'top 35%',
                scrub: 0.5,
                refreshPriority: REFRESH_PRIORITY.ABOUT,
              },
            }
          );
        }

        // Weighted Cuberto-inspired entrance reveals
        gsap.from('.about-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.ABOUT,
          },
        });
      });

      // Desktop differential 2-column scroll depth (~1.18x ratio)
      mm.add(VOYAGE_MEDIA.desktopMotion, () => {
        if (!sectionRef.current || !journalColRef.current || !profileColRef.current) return;

        const colTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 20%',
            scrub: 0.5,
            refreshPriority: REFRESH_PRIORITY.ABOUT,
          },
        });

        colTl
          .fromTo(journalColRef.current, { y: 12 }, { y: -12 }, 0)
          .fromTo(profileColRef.current, { y: 30 }, { y: -26 }, 0);
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Pluckable Cuberto-style elastic horizon line
  const handleDividerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;
    if (reduced || !dividerPathRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(600, ((e.clientX - rect.left) / rect.width) * 600));
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    const clampedY = Math.round(14 + Math.max(-10, Math.min(10, relY)));

    gsap.to(dividerPathRef.current, {
      attr: { d: `M 0,14 Q ${Math.round(relX)},${clampedY} 600,14` },
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleDividerLeave = () => {
    if (!dividerPathRef.current) return;
    gsap.to(dividerPathRef.current, {
      attr: { d: 'M 0,14 Q 300,14 600,14' },
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#EFE5CE] text-[#151B26]"
    >
      {/* Tropical Harbour Island Shoreline */}
      <HarbourIslandScene />

      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24">
        <div className="about-reveal flex flex-wrap items-end justify-between gap-4 pb-2">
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

        {/* Pluckable Horizon Hairline Divider */}
        <svg
          viewBox="0 0 600 28"
          preserveAspectRatio="none"
          onPointerMove={handleDividerMove}
          onPointerLeave={handleDividerLeave}
          aria-hidden="true"
          className="about-reveal h-7 w-full cursor-crosshair select-none"
        >
          <path
            ref={dividerPathRef}
            d="M 0,14 Q 300,14 600,14"
            fill="none"
            stroke="#3D2312"
            strokeOpacity="0.28"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Explorer's Journal & Engineering Priorities */}
          <div ref={journalColRef} className="about-reveal space-y-8 will-change-transform lg:col-span-7">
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
          <div ref={profileColRef} className="about-reveal will-change-transform lg:col-span-5">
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
