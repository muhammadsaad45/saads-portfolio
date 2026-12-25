import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  gsap,
  Observer,
  REFRESH_PRIORITY,
  ScrollTrigger,
  useGSAP,
  VOYAGE_MEDIA,
} from '../lib/gsap';
import { additionalProjects, ProjectItem, projects } from '../data/portfolio';
import { IslandHorizonBanner, WoodenSignboard } from './PixelArt';
import { ArchipelagoBackdropScene, ArchipelagoMobileStrip } from './PixelScenes';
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
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const prevActiveIdxRef = useRef(0);

  // Desktop side-scrolling Archipelago backdrop refs
  const archSkyRef = useRef<HTMLDivElement>(null);
  const archIslandsRef = useRef<SVGSVGElement>(null);
  const archSeaRef = useRef<SVGSVGElement>(null);
  const archShipRef = useRef<HTMLDivElement>(null);

  // Mobile & Tablet touch-friendly stage refs
  const mobileStripRef = useRef<HTMLDivElement>(null);
  const mobileIslandsRef = useRef<SVGSVGElement>(null);
  const mobileShipRef = useRef<HTMLDivElement>(null);
  const mobileCardRef = useRef<HTMLElement>(null);
  const mobileDirRef = useRef<1 | -1>(1);
  const stepMobileRef = useRef<(delta: 1 | -1) => void>(() => {});

  // Outposts grid ref
  const outpostsGridRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const totalCountLabel = `0${projects.length}`;

  const selectMobileProject = (nextIndex: number, explicitDir?: 1 | -1) => {
    setMobileIndex((prev) => {
      const normalized = (nextIndex + projects.length) % projects.length;
      if (normalized === prev) return prev;
      mobileDirRef.current = explicitDir ?? (normalized > prev ? 1 : -1);
      return normalized;
    });
  };

  stepMobileRef.current = (delta: 1 | -1) => {
    selectMobileProject(mobileIndex + delta, delta);
  };

  // Directional transition when switching mobile project card
  useEffect(() => {
    const card = mobileCardRef.current;
    if (!card) return;
    if (!window.matchMedia(VOYAGE_MEDIA.anyMotion).matches) return;

    const tween = gsap.fromTo(
      card,
      { x: mobileDirRef.current * 24, opacity: 0.25 },
      { x: 0, opacity: 1, duration: 0.4, ease: 'expo.out', clearProps: 'transform,opacity' }
    );

    return () => {
      tween.kill();
    };
  }, [mobileIndex]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 1. Desktop (1024px+): Pinned physical deck + side-scrolling Archipelago & Thousand Sunny
      mm.add(VOYAGE_MEDIA.desktopMotion, () => {
        const cards = cardRefs.current.filter((el): el is HTMLElement => Boolean(el));
        const stage = pinStageRef.current;
        if (cards.length < 2 || !stage) return;

        const n = cards.length;
        const setProgressScale = progressBarRef.current
          ? gsap.quickSetter(progressBarRef.current, 'scaleX')
          : null;

        // Initial stacked physical deck poses
        cards.forEach((card, idx) => {
          const y = idx === 0 ? 0 : idx === 1 ? 14 : idx === 2 ? 28 : 36;
          const scale = idx === 0 ? 1 : idx === 1 ? 0.965 : idx === 2 ? 0.93 : 0.9;
          const opacity = idx === 0 ? 1 : idx === 1 ? 0.8 : idx === 2 ? 0.52 : 0;
          const rotationX = idx === 0 ? 0 : idx === 1 ? -1.2 : idx === 2 ? -2.2 : -2.5;

          gsap.set(card, {
            y,
            xPercent: 0,
            yPercent: 0,
            scale,
            rotation: 0,
            rotationX,
            opacity,
            transformPerspective: 1400,
            transformOrigin: '35% 85%',
            zIndex: (n - idx) * 10,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${(n - 1) * 90}%`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            refreshPriority: REFRESH_PRIORITY.PROJECTS,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgressScale?.(self.progress);
              const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
              if (idx !== prevActiveIdxRef.current) {
                prevActiveIdxRef.current = idx;
                setActiveIndex(idx);
              }
            },
          },
        });

        tl.addLabel('card-0', 0);

        for (let step = 0; step < n - 1; step++) {
          const currentCard = cards[step];
          const nextCard = cards[step + 1];
          const secondCard = cards[step + 2];
          const thirdCard = cards[step + 3];

          // Slight physical lift before dealing
          tl.to(currentCard, {
            y: -12,
            scale: 1.006,
            rotation: -0.8,
            duration: 0.13,
            ease: 'power2.out',
          }).to(currentCard, {
            xPercent: -106,
            yPercent: -6,
            rotation: -4.2,
            scale: 0.93,
            opacity: 0,
            duration: 0.46,
            ease: 'power2.inOut',
          });

          if (nextCard) {
            tl.to(
              nextCard,
              {
                y: 0,
                scale: 1,
                opacity: 1,
                rotationX: 0,
                duration: 0.46,
                ease: 'expo.out',
              },
              '<'
            );
          }

          if (secondCard) {
            tl.to(
              secondCard,
              {
                y: 14,
                scale: 0.965,
                opacity: 0.8,
                rotationX: -1.2,
                duration: 0.46,
                ease: 'expo.out',
              },
              '<'
            );
          }

          if (thirdCard) {
            tl.to(
              thirdCard,
              {
                y: 28,
                scale: 0.93,
                opacity: 0.52,
                rotationX: -2.2,
                duration: 0.46,
                ease: 'expo.out',
              },
              '<'
            );
          }

          tl.addLabel(`card-${step + 1}`);

          if (step < n - 2) {
            tl.to({}, { duration: 0.15 });
          } else {
            tl.to({}, { duration: 0.12 });
            tl.addLabel(`card-${n - 1}`);
          }
        }

        // Sync side-scrolling Archipelago backdrop & Thousand Sunny across the full pin
        const totalDur = tl.duration();
        if (archSkyRef.current) {
          tl.to(archSkyRef.current, { xPercent: -10, ease: 'none', duration: totalDur }, 0);
        }
        if (archIslandsRef.current) {
          tl.to(
            archIslandsRef.current,
            {
              x: () =>
                -Math.max(
                  0,
                  (archIslandsRef.current?.getBoundingClientRect().width ?? 0) -
                    stage.clientWidth
                ),
              ease: 'none',
              duration: totalDur,
            },
            0
          );
        }
        if (archSeaRef.current) {
          tl.to(archSeaRef.current, { xPercent: -22, ease: 'none', duration: totalDur }, 0);
        }
        if (archShipRef.current) {
          const sails = archShipRef.current.querySelector('[data-ship-sails="true"]');
          const wake = archShipRef.current.querySelector('[data-ship-wake="true"]');
          if (sails) gsap.set(sails, { scaleX: 1.07 });
          if (wake) gsap.set(wake, { scaleX: 1.38, opacity: 0.9 });

          tl.fromTo(
            archShipRef.current,
            { x: 0 },
            {
              x: () =>
                Math.max(
                  200,
                  stage.clientWidth * 0.82 -
                    (archShipRef.current?.offsetWidth ?? 104)
                ),
              ease: 'none',
              duration: totalDur,
            },
            0
          );
        }

        timelineRef.current = tl;
        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        return () => {
          timelineRef.current = null;
          scrollTriggerRef.current = null;
        };
      });

      // 2. Desktop Reduced-Motion Fallback: keep selected card visible cleanly without overlap
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: reduce)', () => {
        const cards = cardRefs.current.filter((el): el is HTMLElement => Boolean(el));
        cards.forEach((card, idx) => {
          gsap.set(card, {
            y: 0,
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            rotation: 0,
            rotationX: 0,
            opacity: idx === prevActiveIdxRef.current ? 1 : 0,
            zIndex: (cards.length - idx) * 10,
          });
        });
      });

      // 3. Mobile & Tablet (< 1024px): Unpinned horizon scroll strip + touch swipe Observer
      mm.add(VOYAGE_MEDIA.mobileMotion, () => {
        const strip = mobileStripRef.current;
        if (strip) {
          const stripTl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: strip,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45,
              refreshPriority: REFRESH_PRIORITY.PROJECTS,
              invalidateOnRefresh: true,
            },
          });

          if (mobileIslandsRef.current) {
            stripTl.to(
              mobileIslandsRef.current,
              {
                x: () =>
                  -Math.max(
                    0,
                    (mobileIslandsRef.current?.getBoundingClientRect().width ?? 0) -
                      strip.clientWidth
                  ),
              },
              0
            );
          }
          if (mobileShipRef.current) {
            stripTl.fromTo(
              mobileShipRef.current,
              { x: 0 },
              { x: () => Math.max(120, strip.clientWidth * 0.72) },
              0
            );
          }
        }

        if (mobileCardRef.current) {
          Observer.create({
            target: mobileCardRef.current,
            type: 'touch',
            lockAxis: true,
            tolerance: 26,
            onLeft: () => stepMobileRef.current(1),
            onRight: () => stepMobileRef.current(-1),
          });
        }
      });

      // 4. Archipelago Outposts (06-08): Batched staggered entrance
      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        const grid = outpostsGridRef.current;
        if (!grid) return;
        const outpostCards = Array.from(
          grid.querySelectorAll<HTMLElement>('[data-outpost-card="true"]')
        );
        if (!outpostCards.length) return;

        gsap.set(outpostCards, { opacity: 0, y: 26 });

        ScrollTrigger.batch(outpostCards, {
          start: 'top 88%',
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: 'expo.out',
              overwrite: true,
            }),
          onLeaveBack: (batch) =>
            gsap.to(batch, {
              opacity: 0,
              y: 20,
              duration: 0.35,
              overwrite: true,
            }),
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Keep desktop reduced-motion card visibility in sync when jumping via 01..05 buttons
  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: reduce)').matches) {
      return;
    }
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      gsap.set(card, { opacity: idx === activeIndex ? 1 : 0 });
    });
  }, [activeIndex]);

  const jumpToCardDesktop = (index: number) => {
    const st = scrollTriggerRef.current;
    const tl = timelineRef.current;
    if (!st || !tl) {
      prevActiveIdxRef.current = index;
      setActiveIndex(index);
      return;
    }

    const labelTime = tl.labels[`card-${index}`];
    const denom = Math.max(1, projects.length - 1);
    const targetProgress =
      typeof labelTime === 'number' && tl.duration() > 0
        ? labelTime / tl.duration()
        : index / denom;
    const targetY = st.start + (st.end - st.start) * targetProgress;

    if (window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches) {
      window.scrollTo(0, targetY);
      return;
    }

    gsap.to(window, {
      duration: 0.8,
      scrollTo: { y: targetY, autoKill: true },
      ease: 'power3.inOut',
    });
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
        className="relative z-10 hidden min-h-screen flex-col justify-between overflow-hidden px-8 pt-[76px] pb-4 lg:flex xl:px-10"
      >
        {/* Side-Scrolling 16-Bit Archipelago Seascape + Recurring Thousand Sunny */}
        <ArchipelagoBackdropScene
          skyRef={archSkyRef}
          islandsRef={archIslandsRef}
          seaRef={archSeaRef}
          shipRef={archShipRef}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
          {/* Top Island Header & Progress */}
          <div className="flex items-end justify-between border-b-2 border-[#A96B3E]/35 pb-4">
            <div className="flex items-end gap-5">
              <IslandHorizonBanner type="work" dark />
              <div>
                <WoodenSignboard label="Archipelago of Creations" dark />
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4EFE1] xl:text-3xl">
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
            className="relative z-10 mt-3 mb-auto h-[clamp(395px,calc(100vh-375px),520px)] w-full"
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
                <div className="flex items-center justify-between border-b-2 border-[#151B26] bg-[#5C361B] px-6 py-2 shadow-[inset_0_2px_0_#A96B3E]">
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
                <div className="grid min-h-0 flex-1 grid-cols-12 gap-6 p-5 xl:gap-8 xl:p-7 2xl:p-8">
                  {/* Left Project Info */}
                  <div className="col-span-5 flex min-h-0 flex-col justify-between">
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A5B4C7]">
                        {project.category}
                      </div>

                      <h3 className="mt-1.5 font-pixel text-base leading-snug text-[#F4EFE1] xl:text-lg 2xl:text-xl">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#C2CEDD] xl:text-sm">
                        {project.description}
                      </p>

                      <div className="mt-3 border-l-2 border-[#C94232] pl-3.5">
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

                      <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-[#F4EFE1]/12 pt-3.5">
                        <button
                          type="button"
                          data-cursor="INSPECT"
                          onClick={() => onSelectProject(project)}
                          className="group inline-flex items-center gap-2 font-pixel text-xs uppercase text-[#F4C152] transition-colors hover:text-[#F4EFE1]"
                        >
                          <span className="pixel-label-roll">
                            <span
                              className="pixel-label-roll-inner"
                              data-label="Inspect Build"
                            >
                              Inspect Build
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1.5 border border-[#A96B3E]/60 bg-[#0F1B2B] px-2.5 py-1 font-mono-tech text-[11px] text-[#F4EAD2] transition-colors hover:border-[#F4C152] hover:text-[#F4C152]"
                          >
                            <span className="pixel-label-roll">
                              <span
                                className="pixel-label-roll-inner"
                                data-label="GitHub"
                              >
                                GitHub
                              </span>
                            </span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Crisp Modern Project UI Mockup inside Pixel Frame */}
                  <div
                    className="col-span-7 min-h-0 cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[0.992]"
                    data-cursor="VIEW"
                    onClick={() => onSelectProject(project)}
                  >
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Scroll Hint sitting cleanly in the sea channel bar */}
          <div className="relative z-10 flex items-center justify-between pt-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8C9DB5]">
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
              <WoodenSignboard label="Archipelago" dark />
              <h2 className="mt-3 text-3xl font-bold text-[#F4EFE1]">
                Shipped Builds
              </h2>
            </div>
            <div className="font-pixel text-xs text-[#A5B4C7]">
              <span className="text-[#F4C152]">{activeMobileProject.number}</span> /{' '}
              {totalCountLabel}
            </div>
          </div>

          {/* Unpinned Mobile Scroll-Scrubbed Archipelago Horizon Strip */}
          <div ref={mobileStripRef}>
            <ArchipelagoMobileStrip
              islandsRef={mobileIslandsRef}
              shipRef={mobileShipRef}
            />
          </div>

          {/* Touch Selector Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectMobileProject(idx)}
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
                onClick={() => selectMobileProject(mobileIndex - 1, -1)}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#A96B3E]/50 bg-[#16263B] text-[#F4EFE1]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => selectMobileProject(mobileIndex + 1, 1)}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#A96B3E]/50 bg-[#16263B] text-[#F4EFE1]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Active Mobile Card (Touch-Swipe Enabled) */}
          <article
            ref={mobileCardRef}
            className="rpg-wood-panel mt-6 overflow-hidden bg-[#16263B]"
          >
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

          <div
            ref={outpostsGridRef}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {additionalProjects.map((item) => (
              <article
                key={item.id}
                data-outpost-card="true"
                className="flex flex-col justify-between border-2 border-[#A96B3E]/45 bg-[#16263B] p-5 shadow-[4px_4px_0_#070D16] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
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
                      className="group mt-3.5 inline-flex items-center gap-1.5 font-pixel text-[11px] uppercase text-[#F4C152] transition-colors hover:text-[#F4EFE1]"
                    >
                      <span className="pixel-label-roll">
                        <span
                          className="pixel-label-roll-inner"
                          data-label="View GitHub Repo"
                        >
                          View GitHub Repo
                        </span>
                      </span>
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
