import { useCallback, useRef } from 'react';
import { gsap, REFRESH_PRIORITY, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { AboutSection } from './AboutSection';
import { EastBlueTransition } from './EastBlueTransition';
import { HeroSection } from './HeroSection';
import { ThousandSunnyRig } from './sprites/ThousandSunnyRig';

type AnchorName = 'hero-bay' | 'east-blue-sea' | 'harbour-pier';

interface ShipPose {
  x: number;
  y: number;
  scale: number;
  width: number;
  height: number;
}

/**
 * Coordinates the opening 3-chapter sea voyage (Windmill Village -> East Blue ->
 * Harbour Village) with a single recurring ThousandSunnyRig that sails cleanly
 * between layout-measured DOM anchors without duplicating ships or clipping.
 */
export function OpeningVoyageAct() {
  const actRef = useRef<HTMLDivElement>(null);
  const shipStageRef = useRef<HTMLDivElement>(null);
  const shipPointerRef = useRef<HTMLDivElement>(null);
  const pointerQuickXRef = useRef<((val: number) => void) | null>(null);

  const handlePointerShipX = useCallback((offsetX: number) => {
    pointerQuickXRef.current?.(offsetX);
  }, []);

  useGSAP(
    () => {
      const actEl = actRef.current;
      const shipEl = shipStageRef.current;
      if (!actEl || !shipEl) return;

      const measureAnchor = (name: AnchorName) => {
        const anchor = actEl.querySelector<Element>(`[data-voyage-anchor="${name}"]`);
        if (!anchor) return null;
        const actRect = actEl.getBoundingClientRect();
        const r = anchor.getBoundingClientRect();
        return {
          left: r.left - actRect.left,
          top: r.top - actRect.top,
          width: r.width || 96,
          height: r.height || 72,
        };
      };

      const getPose = (name: AnchorName): ShipPose => {
        const hero = measureAnchor('hero-bay');
        const target = measureAnchor(name) ?? hero;
        if (!hero || !target) {
          return { x: 0, y: 0, scale: 1, width: 96, height: 72 };
        }

        const scale =
          name === 'hero-bay'
            ? 1
            : name === 'east-blue-sea'
              ? Math.max(0.88, Math.min(1, target.width / hero.width))
              : Math.max(0.78, Math.min(0.95, target.width / hero.width));

        const heroCenterX = hero.width / 2;
        const heroCenterY = hero.height / 2;
        const targetCenterX = target.left + target.width / 2;
        const targetCenterY = target.top + target.height / 2;

        return {
          x: targetCenterX - heroCenterX,
          y: targetCenterY - heroCenterY,
          scale,
          width: hero.width,
          height: hero.height,
        };
      };

      const applyInitialHeroPose = () => {
        const heroPose = getPose('hero-bay');
        gsap.set(shipEl, {
          width: heroPose.width,
          height: heroPose.height,
          x: heroPose.x,
          y: heroPose.y,
          scale: 1,
          rotation: 0,
          transformOrigin: '50% 60%',
        });
      };

      applyInitialHeroPose();

      if (shipPointerRef.current) {
        pointerQuickXRef.current = gsap.quickTo(shipPointerRef.current, 'x', {
          duration: 0.55,
          ease: 'power3.out',
        });
      }

      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        const sails = shipEl.querySelector('[data-ship-sails="true"]');
        const wake = shipEl.querySelector('[data-ship-wake="true"]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: actEl,
            start: 'top top',
            endTrigger: '#about',
            end: 'top 30%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.OPENING_SHIP,
            invalidateOnRefresh: true,
            onRefresh: () => {
              const heroPose = getPose('hero-bay');
              gsap.set(shipEl, { width: heroPose.width, height: heroPose.height });
            },
          },
        });

        // Leg 1 (0 -> 0.52): Cast off from Windmill Bay into the Open East Blue Sea
        tl.fromTo(
          shipEl,
          {
            x: () => getPose('hero-bay').x,
            y: () => getPose('hero-bay').y,
            scale: 1,
            rotation: 0,
          },
          {
            x: () => getPose('east-blue-sea').x,
            y: () => getPose('east-blue-sea').y,
            scale: () => getPose('east-blue-sea').scale,
            rotation: -1.6,
            ease: 'power1.inOut',
            duration: 0.52,
          },
          0
        );

        if (sails) {
          tl.to(sails, { scaleX: 1.08, ease: 'power1.inOut', duration: 0.52 }, 0);
        }
        if (wake) {
          tl.to(wake, { scaleX: 1.48, opacity: 0.9, ease: 'power1.inOut', duration: 0.52 }, 0);
        }

        // Leg 2 (0.52 -> 1.0): Sail from East Blue Sea & dock at Harbour Village Pier
        tl.to(
          shipEl,
          {
            x: () => getPose('harbour-pier').x,
            y: () => getPose('harbour-pier').y,
            scale: () => getPose('harbour-pier').scale,
            rotation: 0,
            ease: 'power2.out',
            duration: 0.48,
          },
          0.52
        );

        if (sails) {
          tl.to(sails, { scaleX: 0.94, ease: 'power2.out', duration: 0.48 }, 0.52);
        }
        if (wake) {
          tl.to(wake, { scaleX: 0.72, opacity: 0.55, ease: 'power2.out', duration: 0.48 }, 0.52);
        }
      });

      mm.add(VOYAGE_MEDIA.reducedMotion, () => {
        applyInitialHeroPose();
        pointerQuickXRef.current = null;

        // Only the static ship is placed on resize. The sailing ship is placed by its
        // ScrollTrigger: phones fire resize whenever the address bar moves, and resetting
        // the pose there threw the ship back to the hero mid-voyage.
        window.addEventListener('resize', applyInitialHeroPose, { passive: true });
        return () => window.removeEventListener('resize', applyInitialHeroPose);
      });

      return () => {
        pointerQuickXRef.current = null;
        mm.revert();
      };
    },
    { scope: actRef }
  );

  return (
    <div ref={actRef} className="relative overflow-x-clip">
      <HeroSection onPointerShipX={handlePointerShipX} />
      <EastBlueTransition />
      <AboutSection />

      {/* Unified Recurring Thousand Sunny Layer Across Opening Chapters */}
      <div
        ref={shipStageRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-[26] will-change-transform"
      >
        <div ref={shipPointerRef} className="h-full w-full will-change-transform">
          <ThousandSunnyRig />
        </div>
      </div>
    </div>
  );
}
