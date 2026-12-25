import { useEffect, useRef, useState } from 'react';
import { SkillItem, skillCategories } from '../data/portfolio';
import { gsap, REFRESH_PRIORITY, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { TrainingGroundsBanner, WoodenSignboard } from './PixelArt';
import { TrainingGroundsScene } from './PixelScenes';

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const landRef = useRef<SVGSVGElement>(null);
  const islandRef = useRef<SVGGElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const dividerPathRef = useRef<SVGPathElement>(null);
  const inspectorBodyRef = useRef<HTMLDivElement>(null);
  const inspectorBadgeRef = useRef<HTMLSpanElement>(null);
  const isFirstSkillRender = useRef(true);

  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    skillCategories[0].items[0]
  );

  const handleSelectSkill = (item: SkillItem) => {
    setSelectedSkill((prev) => (prev.name === item.name ? prev : item));
  };

  const activeDiscipline =
    skillCategories.find((g) => g.items.some((i) => i.name === selectedSkill.name))
      ?.title ?? skillCategories[0].title;

  // Animate RPG Dialog Inspector readout on skill change
  useEffect(() => {
    if (isFirstSkillRender.current) {
      isFirstSkillRender.current = false;
      return;
    }
    if (!window.matchMedia(VOYAGE_MEDIA.anyMotion).matches) return;

    if (inspectorBodyRef.current) {
      gsap.fromTo(
        inspectorBodyRef.current,
        { y: 8, opacity: 0.22 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          ease: 'expo.out',
          overwrite: true,
          clearProps: 'transform,opacity',
        }
      );
    }

    if (inspectorBadgeRef.current) {
      gsap.fromTo(
        inspectorBadgeRef.current,
        { scale: 0.9 },
        {
          scale: 1,
          duration: 0.28,
          ease: 'back.out(2.2)',
          overwrite: true,
          clearProps: 'transform',
        }
      );
    }
  }, [selectedSkill.name]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        const section = sectionRef.current;
        if (!section) return;

        // 1. Scrubbed Training Grounds Coastal Arrival + Sailing ThousandSunnyRig
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.SKILLS,
            invalidateOnRefresh: true,
          },
        });

        if (islandRef.current) {
          tl.fromTo(islandRef.current, { y: 18 }, { y: 0, ease: 'none' }, 0);
        }

        if (shipRef.current) {
          tl.fromTo(
            shipRef.current,
            { x: () => -(shipRef.current?.offsetWidth ?? 72) },
            {
              x: () => {
                const ship = shipRef.current;
                const svg = landRef.current;
                if (!ship || !svg || !svg.parentElement) return 0;
                const box = svg.getBoundingClientRect();
                const drawnW = Math.min(box.width, (box.height * 408) / 96);
                const tipX = svg.parentElement.clientWidth - drawnW;
                return Math.max(0, tipX - ship.offsetWidth - 8);
              },
              ease: 'power1.out',
            },
            0
          );

          const sails = shipRef.current.querySelector('[data-ship-sails="true"]');
          const wake = shipRef.current.querySelector('[data-ship-wake="true"]');
          if (sails) {
            tl.fromTo(sails, { scaleX: 1.08 }, { scaleX: 0.95, ease: 'power1.out' }, 0);
          }
          if (wake) {
            tl.fromTo(
              wake,
              { scaleX: 1.38, opacity: 0.9 },
              { scaleX: 0.78, opacity: 0.55, ease: 'power1.out' },
              0
            );
          }
        }

        // 2. Reversible Arsenal Entrance
        gsap.from('.skills-header-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.SKILLS,
          },
        });

        gsap.from('.skill-group-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.rpg-arsenal-panel',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.SKILLS,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Pluckable Cuberto-style elastic horizon hairline
  const handleDividerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;
    if (reduced || !dividerPathRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(600, ((e.clientX - rect.left) / rect.width) * 600));
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    const clampedY = Math.round(12 + Math.max(-9, Math.min(9, relY)));

    gsap.to(dividerPathRef.current, {
      attr: { d: `M 0,12 Q ${Math.round(relX)},${clampedY} 600,12` },
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleDividerLeave = () => {
    if (!dividerPathRef.current) return;
    gsap.to(dividerPathRef.current, {
      attr: { d: 'M 0,12 Q 300,12 600,12' },
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="pixel-grid-bg relative bg-[#E8DEC4] text-[#151B26]"
    >
      {/* Coastal Training Grounds Island Arrival */}
      <TrainingGroundsScene
        landRef={landRef}
        islandRef={islandRef}
        shipRef={shipRef}
      />

      <div className="mx-auto max-w-7xl px-6 pt-14 pb-20 sm:px-10 sm:pt-18 sm:pb-28">
        {/* Island Header */}
        <div className="skills-header-reveal flex flex-wrap items-end justify-between gap-6 pb-2">
          <div className="flex items-end gap-5">
            <TrainingGroundsBanner />
            <div>
              <WoodenSignboard label="THE TRAINING GROUNDS // SKILLS" />
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#151B26] sm:text-4xl">
                Every captain needs a capable crew.
              </h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#465063]">
            Technologies I actively use to build responsive interfaces, full-stack
            backends, and dependable web products.
          </p>
        </div>

        {/* Pluckable Horizon Hairline Divider */}
        <svg
          viewBox="0 0 600 24"
          preserveAspectRatio="none"
          onPointerMove={handleDividerMove}
          onPointerLeave={handleDividerLeave}
          aria-hidden="true"
          className="skills-header-reveal h-6 w-full cursor-crosshair select-none"
        >
          <path
            ref={dividerPathRef}
            d="M 0,12 Q 300,12 600,12"
            fill="none"
            stroke="#3D2312"
            strokeOpacity="0.25"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* 16-bit RPG Equipment / Arsenal Screen */}
        <div className="rpg-wood-panel rpg-arsenal-panel mt-8 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#A96B3E]/40 pb-4 text-[#F4EFE1]">
            <div className="font-pixel text-xs uppercase text-[#F4C152]">
              Crew Loadout // Equipped Technologies
            </div>
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E8D8B2]">
              Select any slot to inspect usage
            </div>
          </div>

          {/* 3 Skill Disciplines */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {skillCategories.map((group) => (
              <div
                key={group.id}
                className="skill-group-reveal border-2 border-[#151B26] bg-[#3A2212] p-4 shadow-[inset_0_2px_0_#5C361B]"
              >
                <div className="border-b-2 border-[#A96B3E]/35 pb-3">
                  <h3 className="font-pixel text-sm uppercase text-[#F4C152]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#D8C79F]">{group.subtitle}</p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => handleSelectSkill(item)}
                        onMouseEnter={() => handleSelectSkill(item)}
                        className={`flex items-center justify-between border-2 px-3 py-2 text-left transition-all duration-200 ${
                          isSelected
                            ? 'border-[#F4C152] bg-[#C94232] text-[#F4EFE1]'
                            : 'border-[#151B26] bg-[#F4EAD2] text-[#151B26] hover:translate-x-1 hover:border-[#C94232]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`font-pixel text-[10px] ${
                              isSelected ? 'text-[#F4C152]' : 'text-[#7C4A27]'
                            }`}
                          >
                            {isSelected ? '▶' : '▪'}
                          </span>
                          <span className="font-pixel text-xs">{item.name}</span>
                        </div>
                        <span
                          className={`font-mono-tech text-[10px] ${
                            isSelected ? 'text-[#F4EFE1]/90' : 'text-[#7C4A27]'
                          }`}
                        >
                          {item.slotCode}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* RPG Dialog Inspector Box */}
          <div className="rpg-parchment-box mt-6 p-4 text-[#151B26] sm:p-5">
            <div ref={inspectorBodyRef}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    ref={inspectorBadgeRef}
                    className="inline-block bg-[#C94232] px-2 py-0.5 font-pixel text-[10px] uppercase text-[#F4EFE1]"
                  >
                    {selectedSkill.slotCode}
                  </span>
                  <span className="font-pixel text-sm text-[#151B26]">
                    {selectedSkill.name}
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                  {activeDiscipline} // Practical Application
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2C3545]">
                {selectedSkill.usageNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
