import { useRef } from 'react';
import { gsap, REFRESH_PRIORITY, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';

interface ParallaxSeaPassageProps {
  topColor: string;
  bottomColor: string;
  midSeaColor?: string;
  deepSeaColor?: string;
  crestColor?: string;
}

/**
 * Scroll-scrubbed 3-plane pixel ocean bridge connecting islands continuously
 * across the Grand Line without hard horizontal seams.
 */
export function ParallaxSeaPassage({
  topColor,
  bottomColor,
  midSeaColor = '#2D6F91',
  deepSeaColor = '#1C4962',
  crestColor = '#6AAEC9',
}: ParallaxSeaPassageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const farWaveRef = useRef<SVGSVGElement>(null);
  const midWaveRef = useRef<SVGSVGElement>(null);
  const foreWaveRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        if (!containerRef.current) return;

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
            refreshPriority: REFRESH_PRIORITY.PASSAGE,
          },
        });

        if (farWaveRef.current) tl.to(farWaveRef.current, { x: -18 }, 0);
        if (midWaveRef.current) tl.to(midWaveRef.current, { x: -40 }, 0);
        if (foreWaveRef.current) tl.to(foreWaveRef.current, { x: -68 }, 0);
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative h-12 w-full overflow-hidden select-none sm:h-14"
      style={{ backgroundColor: topColor }}
    >
      {/* Plane 1: Far Horizon Crest */}
      <svg
        ref={farWaveRef}
        viewBox="0 0 640 28"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute -inset-x-12 top-0 h-full w-[calc(100%+6rem)] will-change-transform"
      >
        <path
          d="M0,10 H36 V8 H76 V10 H118 V8 H160 V10 H202 V8 H246 V10 H290 V8 H334 V10 H378 V8 H422 V10 H466 V8 H510 V10 H554 V8 H598 V10 H640 V28 H0 Z"
          fill={midSeaColor}
        />
        <rect x="36" y="8" width="40" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="118" y="8" width="42" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="202" y="8" width="44" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="290" y="8" width="44" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="378" y="8" width="44" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="466" y="8" width="44" height="1" fill={crestColor} fillOpacity="0.65" />
        <rect x="554" y="8" width="44" height="1" fill={crestColor} fillOpacity="0.65" />
      </svg>

      {/* Plane 2: Mid-Ocean Swell */}
      <svg
        ref={midWaveRef}
        viewBox="0 0 640 28"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute -inset-x-12 top-0 h-full w-[calc(100%+6rem)] will-change-transform"
      >
        <path
          d="M0,15 H28 V13 H64 V15 H108 V13 H148 V15 H192 V13 H232 V15 H276 V13 H316 V15 H360 V13 H400 V15 H444 V13 H484 V15 H528 V13 H568 V15 H612 V13 H640 V28 H0 Z"
          fill={deepSeaColor}
        />
      </svg>

      {/* Plane 3: Foreground Arrival Shore */}
      <svg
        ref={foreWaveRef}
        viewBox="0 0 640 28"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute -inset-x-12 top-0 h-full w-[calc(100%+6rem)] will-change-transform"
      >
        <path
          d="M0,21 H42 V19 H84 V21 H126 V19 H168 V21 H210 V19 H252 V21 H294 V19 H336 V21 H378 V19 H420 V21 H462 V19 H504 V21 H546 V19 H588 V21 H640 V28 H0 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
