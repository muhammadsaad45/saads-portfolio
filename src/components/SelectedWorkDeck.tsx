import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { additionalProjects, ProjectItem, projects } from '../data/portfolio';
import { IslandHorizonBanner, WoodenSignboard } from './PixelArt';
import { ProjectMockup } from './ProjectMockup';

interface SelectedWorkDeckProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWorkDeck({ onSelectProject }: SelectedWorkDeckProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const totalCountLabel = `0${projects.length}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const cards = cardRefs.current.filter((el): el is HTMLElement => Boolean(el));
          const stage = pinStageRef.current;
          if (cards.length < 2 || !stage) return;

          const n = cards.length;

          // Initial stacked physical deck positions across all N cards
          cards.forEach((card, idx) => {
            const y = idx === 0 ? 0 : idx === 1 ? 18 : idx === 2 ? 36 : 44;
            const scale = idx === 0 ? 1 : idx === 1 ? 0.96 : idx === 2 ? 0.92 : 0.9;
            const opacity = idx === 0 ? 1 : idx === 1 ? 0.75 : idx === 2 ? 0.48 : 0;

            gsap.set(card, {
              y,
              xPercent: 0,
              yPercent: 0,
              scale,
              rotation: 0,
              opacity,
              zIndex: (n - idx) * 10,
            });
          });

          const tl = gsap.timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: () => `+=${(n - 1) * 90}%`,
              pin: true,
              pinSpacing: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, { scaleX: self.progress });
                }
                const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
                setActiveIndex(idx);
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          // Deal each card out cleanly and promote the remaining stack
          for (let step = 0; step < n - 1; step++) {
            const currentCard = cards[step];
            const nextCard = cards[step + 1];
            const secondCard = cards[step + 2];
            const thirdCard = cards[step + 3];

            tl.to(currentCard, { y: -14, duration: 0.14 }).to(currentCard, {
              xPercent: -108,
              yPercent: -5,
              rotation: -4.2,
              scale: 0.93,
              opacity: 0,
              duration: 0.45,
            });

            if (nextCard) {
              tl.to(
                nextCard,
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.45,
                },
                '<'
              );
            }

            if (secondCard) {
              tl.to(
                secondCard,
                {
                  y: 18,
                  scale: 0.96,
                  opacity: 0.75,
                  duration: 0.45,
                },
                '<'
              );
            }

            if (thirdCard) {
              tl.to(
                thirdCard,
                {
                  y: 36,
                  scale: 0.92,
                  opacity: 0.48,
                  duration: 0.45,
                },
                '<'
              );
            }

            tl.to({}, { duration: 0.16 });
          }

          return () => {
            scrollTriggerRef.current = null;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToCardDesktop = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveIndex(index);
      return;
    }
    const denom = Math.max(1, projects.length - 1);
    const targetProgress = index / denom;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeMobileProject = projects[mobileIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F1B2B] text-[#F4EFE1]"
    >
      {/* Desktop Pinned Stage (lg+) */}
      <div
        ref={pinStageRef}
        className="relative z-10 hidden min-h-screen flex-col justify-between px-10 py-10 lg:flex"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
          {/* Top Island Header & Progress */}
          <div className="flex items-end justify-between border-b-2 border-[#A96B3E]/35 pb-5">
            <div className="flex items-end gap-5">
              <IslandHorizonBanner type="work" dark />
              <div>
                <WoodenSignboard label="ARCHIPELAGO OF CREATIONS // PROJECTS" dark />
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F4EFE1]">
                  Shipped Platforms &amp; Flagship Builds
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => jumpToCardDesktop(idx)}
                    aria-label={`Jump to project ${p.number}: ${p.title}`}
                    className={`border-2 px-2.5 py-1 font-pixel text-xs transition-colors ${
                      activeIndex === idx
                        ? 'border-[#F4C152] bg-[#C94232] text-[#F4EFE1]'
                        : 'border-[#A96B3E]/50 bg-[#16263B] text-[#A5B4C7] hover:border-[#F4C152] hover:text-[#F4EFE1]'
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <div className="w-32">
                <div className="flex justify-between font-pixel text-xs text-[#A5B4C7]">
                  <span className="text-[#F4C152]">0{activeIndex + 1}</span>
                  <span>/ {totalCountLabel}</span>
                </div>
                <div className="mt-1.5 h-[3px] w-full bg-[#F4EFE1]/15">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-[#F4C152]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Layered Physical Pixel-Framed Deck Stage */}
          <div
            className="relative my-auto h-[535px] w-full xl:h-[570px]"
            style={{ perspective: '1400px' }}
          >
            {projects.map((project, idx) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  willChange: 'transform, opacity',
                  pointerEvents: activeIndex === idx ? 'auto' : 'none',
                }}
                className="rpg-wood-panel absolute inset-0 flex flex-col overflow-hidden bg-[#16263B]"
              >
                {/* 16-bit Timber Chest Header Trim */}
                <div className="flex items-center justify-between border-b-2 border-[#151B26] bg-[#5C361B] px-6 py-2.5 shadow-[inset_0_2px_0_#A96B3E]">
                  <div className="flex items-center gap-3 font-pixel text-xs text-[#F4C152]">
                    <span className="h-2 w-2 bg-[#F4C152]" />
                    <span>
                      ISLAND {project.number} / {totalCountLabel}
                    </span>
                  </div>
                  <span className="border border-[#151B26] bg-[#24160C] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#F4EAD2]">
                    {project.badge}
                  </span>
                </div>

                {/* Inner Card Content */}
                <div className="grid flex-1 grid-cols-12 gap-8 p-7 xl:p-9">
                  {/* Left Project Info */}
                  <div className="col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A5B4C7]">
                        {project.category}
                      </div>

                      <h3 className="mt-2 font-pixel text-lg leading-snug text-[#F4EFE1] xl:text-xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#C2CEDD]">
                        {project.description}
                      </p>

                      <div className="mt-4 border-l-2 border-[#C94232] pl-3.5">
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8C9DB5]">
                          Role
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#F4EFE1]">
                          {project.role}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#A96B3E]/40 bg-[#0F1B2B] px-2 py-0.5 font-mono-tech text-[10px] text-[#E8D8B2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#F4EFE1]/12 pt-4">
                        <button
                          type="button"
                          data-cursor="INSPECT"
                          onClick={() => onSelectProject(project)}
                          className="group inline-flex items-center gap-2 font-pixel text-xs uppercase text-[#F4C152] transition-colors hover:text-[#F4EFE1]"
                        >
                          <span>Inspect Build</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[#A96B3E]/60 bg-[#0F1B2B] px-2.5 py-1 font-mono-tech text-[11px] text-[#F4EAD2] transition-colors hover:border-[#F4C152] hover:text-[#F4C152]"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Crisp Modern Project UI Mockup inside Pixel Frame */}
                  <div
                    className="col-span-7 cursor-pointer"
                    data-cursor="VIEW"
                    onClick={() => onSelectProject(project)}
                  >
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Scroll Hint */}
          <div className="flex items-center justify-between border-t border-[#F4EFE1]/12 pt-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8C9DB5]">
            <span>Scroll to deal next island · Scroll up to reverse</span>
            <span>{projects[activeIndex]?.demoNote}</span>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Touch-Friendly Deck (< lg) */}
      <div className="relative z-10 px-6 pt-20 pb-12 sm:px-10 lg:hidden">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#A96B3E]/35 pb-6">
            <div>
              <WoodenSignboard label="ARCHIPELAGO // PROJECTS" dark />
              <h2 className="mt-3 text-3xl font-bold text-[#F4EFE1]">
                Shipped Builds
              </h2>
            </div>
            <div className="font-pixel text-xs text-[#A5B4C7]">
              <span className="text-[#F4C152]">{activeMobileProject.number}</span> /{' '}
              {totalCountLabel}
            </div>
          </div>

          {/* Touch Selector Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  className={`border-2 px-2.5 py-1.5 font-pixel text-xs transition-colors ${
                    mobileIndex === idx
                      ? 'border-[#F4C152] bg-[#C94232] text-[#F4EFE1]'
                      : 'border-[#A96B3E]/40 bg-[#16263B] text-[#A5B4C7]'
                  }`}
                >
                  {p.number}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() =>
                  setMobileIndex((i) => (i - 1 + projects.length) % projects.length)
                }
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#A96B3E]/50 bg-[#16263B] text-[#F4EFE1]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => setMobileIndex((i) => (i + 1) % projects.length)}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#A96B3E]/50 bg-[#16263B] text-[#F4EFE1]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Active Mobile Card */}
          <article className="rpg-wood-panel mt-6 overflow-hidden bg-[#16263B]">
            <div className="flex items-center justify-between border-b-2 border-[#151B26] bg-[#5C361B] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#F4EAD2]">
              <span className="font-pixel text-[#F4C152]">
                ISLAND {activeMobileProject.number}
              </span>
              <span>{activeMobileProject.badge}</span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="h-56 sm:h-64">
                <ProjectMockup type={activeMobileProject.mockupType} />
              </div>

              <div className="mt-5 font-mono-tech text-[11px] uppercase tracking-wider text-[#A5B4C7]">
                {activeMobileProject.category}
              </div>

              <h3 className="mt-2 font-pixel text-lg text-[#F4EFE1]">
                {activeMobileProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#C2CEDD]">
                {activeMobileProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeMobileProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#A96B3E]/40 bg-[#0F1B2B] px-2.5 py-1 font-mono-tech text-[11px] text-[#E8D8B2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeMobileProject)}
                  className="btn-pixel-wood inline-flex flex-1 items-center justify-center gap-2 px-5 py-3 font-pixel text-xs uppercase"
                >
                  <span>Inspect Build</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {activeMobileProject.repoUrl && (
                  <a
                    href={activeMobileProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pixel-parchment inline-flex items-center justify-center gap-2 px-5 py-3 font-pixel text-xs uppercase"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Archipelago Outposts // Additional Mobile, Cloud & Systems Builds */}
      <div className="relative z-10 border-t-2 border-[#A96B3E]/25 bg-[#0B1420] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#F4EFE1]/12 pb-6">
            <div>
              <div className="font-pixel text-[11px] uppercase tracking-wider text-[#F4C152]">
                Archipelago Outposts // Engineering Logbook
              </div>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#F4EFE1] sm:text-3xl">
                Mobile, Automation, Cloud &amp; Systems Projects
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8C9DB5]">
              06 – 0{projects.length + additionalProjects.length} // Verified Builds
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {additionalProjects.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border-2 border-[#A96B3E]/45 bg-[#16263B] p-5 shadow-[4px_4px_0_#070D16]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#F4EFE1]/12 pb-2.5">
                    <span className="font-pixel text-xs text-[#F4C152]">
                      {item.number}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A5B4C7]">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="mt-3 font-pixel text-sm leading-snug text-[#F4EFE1]">
                    {item.title}
                  </h4>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#C2CEDD]">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-l-2 border-[#C94232]/70 pl-3 text-xs text-[#A5B4C7]">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#F4EFE1]/12 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#F4EFE1]/15 bg-[#0F1B2B] px-2 py-0.5 font-mono-tech text-[10px] text-[#E8D8B2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3.5 inline-flex items-center gap-1.5 font-pixel text-[11px] uppercase text-[#F4C152] transition-colors hover:text-[#F4EFE1]"
                    >
                      <span>View GitHub Repo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
