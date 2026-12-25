import { MouseEvent, useRef } from 'react';
import { Anchor, Mail } from 'lucide-react';
import { identity } from '../data/portfolio';
import {
  gsap,
  REFRESH_PRIORITY,
  scrollToSection,
  useGSAP,
  VOYAGE_MEDIA,
} from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { WoodenSignboard } from './PixelArt';
import {
  WindmillForegroundLayer,
  WindmillMidgroundLayer,
  WindmillSkyLayer,
} from './PixelScenes';

interface HeroSectionProps {
  onPointerShipX?: (offsetX: number) => void;
}

export function HeroSection({ onPointerShipX }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const farLayerRef = useRef<HTMLDivElement>(null);
  const headlineLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const foreLayerRef = useRef<HTMLDivElement>(null);
  const leftIslandRef = useRef<SVGSVGElement>(null);
  const rightIslandRef = useRef<SVGSVGElement>(null);
  const leftForeRef = useRef<SVGSVGElement>(null);
  const rightForeRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        if (!heroRef.current) return;

        // Weighted Cuberto-inspired entrance choreography
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('.hero-line-inner', {
          yPercent: 108,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        }).from(
          '.hero-fade',
          {
            y: 18,
            opacity: 0,
            duration: 0.68,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.58'
        );

        // Scroll departure: harbour islands part outward while headline sinks behind the sea
        const scrollTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
            refreshPriority: REFRESH_PRIORITY.HERO,
          },
        });

        if (farLayerRef.current) {
          scrollTl.to(farLayerRef.current, { y: 34 }, 0);
        }
        if (headlineLayerRef.current) {
          scrollTl
            .to(headlineLayerRef.current, { y: 320 }, 0)
            .to(headlineLayerRef.current, { opacity: 0 }, 0.68);
        }
        if (midLayerRef.current) {
          scrollTl.to(midLayerRef.current, { y: -22 }, 0);
        }
        if (foreLayerRef.current) {
          scrollTl.to(foreLayerRef.current, { y: -44 }, 0);
        }
        if (leftIslandRef.current) {
          scrollTl.to(leftIslandRef.current, { xPercent: -13 }, 0);
        }
        if (rightIslandRef.current) {
          scrollTl.to(rightIslandRef.current, { xPercent: 13 }, 0);
        }
        if (leftForeRef.current) {
          scrollTl.to(leftForeRef.current, { xPercent: -22 }, 0);
        }
        if (rightForeRef.current) {
          scrollTl.to(rightForeRef.current, { xPercent: 22 }, 0);
        }

        // Fine-pointer horizontal parallax within the -inset-x-10 safety bleed
        const isFinePointer = window.matchMedia('(pointer: fine)').matches;
        if (!isFinePointer) return;

        const farX = farLayerRef.current
          ? gsap.quickTo(farLayerRef.current, 'x', { duration: 0.55, ease: 'power3.out' })
          : null;
        const headX = headlineLayerRef.current
          ? gsap.quickTo(headlineLayerRef.current, 'x', { duration: 0.5, ease: 'power3.out' })
          : null;
        const midX = midLayerRef.current
          ? gsap.quickTo(midLayerRef.current, 'x', { duration: 0.45, ease: 'power3.out' })
          : null;
        const foreX = foreLayerRef.current
          ? gsap.quickTo(foreLayerRef.current, 'x', { duration: 0.35, ease: 'power3.out' })
          : null;

        const heroEl = heroRef.current;
        const onPointerMove = (e: PointerEvent) => {
          const rect = heroEl.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          farX?.(nx * -12);
          headX?.(nx * -18);
          midX?.(nx * 14);
          foreX?.(nx * 26);
          onPointerShipX?.(nx * 18);
        };

        const onPointerLeave = () => {
          farX?.(0);
          headX?.(0);
          midX?.(0);
          foreX?.(0);
          onPointerShipX?.(0);
        };

        heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
        heroEl.addEventListener('pointerleave', onPointerLeave);

        return () => {
          heroEl.removeEventListener('pointermove', onPointerMove);
          heroEl.removeEventListener('pointerleave', onPointerLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const handleCtaClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#D5F0F8] pt-20 text-[#151B26]"
    >
      {/* Full-Bleed Stepped East Blue Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-[#B6E4F3]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-[#9AD9EE]"
      />
      {/* Deep Water Extension Behind Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[#1C4962]"
      />

      {/* Top Identity Strip (z-30) */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="hero-fade flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#151B26]/15 pb-3.5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#151B26]/85 sm:text-[13px]">
            <span className="font-semibold text-[#151B26]">{identity.name}</span>
            <span className="hidden text-[#151B26]/40 sm:inline">/</span>
            <span>{identity.title}</span>
            <span className="hidden text-[#151B26]/40 sm:inline">/</span>
            <span>{identity.location}</span>
          </div>
        </div>
      </div>

      {/* Full-Bleed 2.5D Parallax Diorama Stage */}
      <div className="relative flex min-h-[430px] w-full flex-1 flex-col justify-between overflow-hidden sm:min-h-[490px] lg:min-h-[540px]">
        {/* Plane 1 (z-0): Far Sky Clouds, Sun & Seagulls */}
        <div
          ref={farLayerRef}
          className="pointer-events-none absolute -inset-x-10 top-0 z-0 will-change-transform"
        >
          <WindmillSkyLayer />
        </div>

        {/* Plane 2 (z-10): Centered Headline, Tagline & Side-by-Side CTAs in Open Sky Valley */}
        <div
          ref={headlineLayerRef}
          className="pointer-events-none relative z-10 mx-auto mt-5 w-full max-w-4xl px-6 text-center will-change-transform sm:mt-6 lg:mt-7"
        >
          <div className="hero-fade inline-block">
            <WoodenSignboard label="EAST BLUE // WINDMILL VILLAGE" />
          </div>

          <h1 className="mt-3.5 text-[clamp(2.2rem,5.2vw,4.55rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#151B26] drop-shadow-[2px_2px_0_rgba(244,239,225,0.88)]">
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
              <span className="hero-line-inner block">Every great journey</span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
              <span className="hero-line-inner block">
                starts with{' '}
                <span className="font-pixel text-[0.83em] font-normal text-[#C94232]">
                  an idea.
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-[#1B2C3E] sm:text-base">
            {identity.heroSubtext}
          </p>

          <div className="hero-fade pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="SAIL"
                onClick={(e) => handleCtaClick(e, '#projects')}
                className="btn-pixel-wood group inline-flex items-center gap-3 px-5 py-3 font-pixel text-xs uppercase tracking-wider"
              >
                <Anchor className="h-4 w-4 text-[#F4C152]" />
                <span className="pixel-label-roll">
                  <span
                    className="pixel-label-roll-inner"
                    data-text="Set Sail — Explore My Work"
                  >
                    Set Sail — Explore My Work
                  </span>
                </span>
              </a>
            </MagneticButton>

            <a
              href="#contact"
              data-cursor="TALK"
              onClick={(e) => handleCtaClick(e, '#contact')}
              className="btn-pixel-parchment group inline-flex items-center gap-2.5 px-5 py-3 font-pixel text-xs uppercase tracking-wider"
            >
              <Mail className="h-4 w-4 text-[#C94232]" />
              <span className="pixel-label-roll">
                <span
                  className="pixel-label-roll-inner"
                  data-text="Send a Message — Contact Me"
                >
                  Send a Message — Contact Me
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Plane 3 (z-20): Edge-to-Edge Ocean, Outward-Inward Windmill Peninsula & Lighthouse */}
        <div
          ref={midLayerRef}
          className="pointer-events-none absolute -inset-x-10 bottom-0 z-20 will-change-transform"
        >
          <WindmillMidgroundLayer
            leftIslandRef={leftIslandRef}
            rightIslandRef={rightIslandRef}
          />
        </div>

        {/* Plane 4 (z-[25]): Outer-Edge Foreground Palms & Deep Water Wave Crests */}
        <div
          ref={foreLayerRef}
          className="pointer-events-none absolute -inset-x-10 bottom-0 z-[25] will-change-transform"
        >
          <WindmillForegroundLayer
            leftForeRef={leftForeRef}
            rightForeRef={rightForeRef}
          />
        </div>
      </div>
    </section>
  );
}
