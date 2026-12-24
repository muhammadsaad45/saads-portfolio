import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SkillItem, skillCategories } from '../data/portfolio';
import { TrainingGroundsBanner, WoodenSignboard } from './PixelArt';

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    skillCategories[0].items[0]
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.skill-group-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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
      id="skills"
      ref={sectionRef}
      className="pixel-grid-bg relative bg-[#E8DEC4] py-20 text-[#151B26] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Island Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-[#3D2312]/25 pb-6">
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

        {/* 16-bit RPG Equipment / Arsenal Screen */}
        <div className="rpg-wood-panel mt-10 p-5 sm:p-7">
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
                        onClick={() => setSelectedSkill(item)}
                        onMouseEnter={() => setSelectedSkill(item)}
                        className={`flex items-center justify-between border-2 px-3 py-2 text-left transition-colors ${
                          isSelected
                            ? 'border-[#F4C152] bg-[#C94232] text-[#F4EFE1]'
                            : 'border-[#151B26] bg-[#F4EAD2] text-[#151B26] hover:border-[#C94232]'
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#C94232] px-2 py-0.5 font-pixel text-[10px] uppercase text-[#F4EFE1]">
                  {selectedSkill.slotCode}
                </span>
                <span className="font-pixel text-sm text-[#151B26]">
                  {selectedSkill.name}
                </span>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C4A27]">
                Practical Application
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#2C3545]">
              {selectedSkill.usageNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
