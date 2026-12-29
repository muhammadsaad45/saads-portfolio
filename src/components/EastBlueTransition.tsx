import { useRef } from 'react';
import { gsap, REFRESH_PRIORITY, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { PixelCompassRose } from './PixelArt';

/**
 * Section 4: Leaving East Blue — 3-plane side-scrolling ocean passage
 * where the unified Thousand Sunny sails along a charted curve toward Harbour Village.
 */
export function EastBlueTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const farSkyRef = useRef<SVGSVGElement>(null);
  const midSeaRef = useRef<SVGSVGElement>(null);
  const foreWaveRef = useRef<SVGSVGElement>(null);
  const gullsRef = useRef<SVGGElement>(null);
  const routeGoldRef = useRef<SVGPathElement>(null);
  const compassNeedleRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        if (!sectionRef.current) return;

        const routeEl = routeGoldRef.current;
        if (routeEl) {
          const length = routeEl.getTotalLength();
          gsap.set(routeEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        }

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'bottom 18%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.EAST_BLUE,
          },
        });

        if (farSkyRef.current) tl.to(farSkyRef.current, { x: -45 }, 0);
        if (midSeaRef.current) tl.to(midSeaRef.current, { x: -95 }, 0);
        if (foreWaveRef.current) tl.to(foreWaveRef.current, { x: -155 }, 0);
        if (gullsRef.current) tl.to(gullsRef.current, { x: 96, y: -14 }, 0);
        if (routeGoldRef.current) {
          tl.to(routeGoldRef.current, { strokeDashoffset: 0 }, 0);
        }
        if (compassNeedleRef.current) {
          tl.fromTo(
            compassNeedleRef.current,
            { rotation: -28 },
            { rotation: 46 },
            0
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-cursor-theme="dark"
      aria-label="Leaving East Blue ocean passage"
      className="relative min-h-[220px] overflow-hidden bg-gradient-to-b from-[#1C4962] via-[#18435A] to-[#153B50] py-10 text-[#F4EFE1] sm:min-h-[260px] sm:py-12"
    >
      {/* Plane 1: Far Horizon Mist & Drifting Seagulls */}
      <svg
        ref={farSkyRef}
        viewBox="0 0 640 72"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="crisp-pixel pointer-events-none absolute -inset-x-12 top-3 h-16 w-[calc(100%+6rem)] opacity-75 will-change-transform"
      >
        <rect x="64" y="12" width="44" height="5" fill="#7AC3DE" fillOpacity="0.35" />
        <rect x="76" y="7" width="22" height="5" fill="#7AC3DE" fillOpacity="0.35" />
        <rect x="420" y="16" width="56" height="5" fill="#7AC3DE" fillOpacity="0.3" />
        <rect x="436" y="11" width="26" height="5" fill="#7AC3DE" fillOpacity="0.3" />
        <g ref={gullsRef} fill="#E8F7FC" fillOpacity="0.85">
          <rect x="268" y="28" width="4" height="2" />
          <rect x="272" y="30" width="2" height="2" />
          <rect x="274" y="28" width="4" height="2" />
          <rect x="290" y="36" width="4" height="2" />
          <rect x="294" y="38" width="2" height="2" />
          <rect x="296" y="36" width="4" height="2" />
        </g>
      </svg>

      {/* Plane 2: Mid-Ocean Stepped Swell */}
      <svg
        ref={midSeaRef}
        viewBox="0 0 640 120"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="crisp-pixel pointer-events-none absolute -inset-x-16 bottom-6 h-28 w-[calc(100%+8rem)] opacity-55 will-change-transform"
      >
        <g fill="#5EAAC9">
          <rect x="84" y="22" width="28" height="2" />
          <rect x="210" y="38" width="34" height="2" />
          <rect x="356" y="24" width="30" height="2" />
          <rect x="492" y="42" width="36" height="2" />
          <rect x="148" y="72" width="26" height="2" />
          <rect x="294" y="84" width="34" height="2" />
          <rect x="432" y="74" width="28" height="2" />
        </g>
      </svg>

      {/* Plane 3: Foreground Deep-Teal Wave Crests */}
      <svg
        ref={foreWaveRef}
        viewBox="0 0 640 24"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="crisp-pixel pointer-events-none absolute -inset-x-20 bottom-0 h-6 w-[calc(100%+10rem)] opacity-80 will-change-transform"
      >
        <path
          d="M0,12 H36 V8 H74 V12 H118 V8 H158 V12 H202 V8 H242 V12 H286 V8 H326 V12 H370 V8 H410 V12 H454 V8 H494 V12 H538 V8 H578 V12 H640 V24 H0 Z"
          fill="#102E3F"
        />
      </svg>

      {/* Content & Charted Sea Channel */}
      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* Navigator's Log Card (Left Bank) */}
          {/* Above the ship layer (z-26), so the ship passes behind the text */}
          <div className="relative z-30 md:col-span-6 lg:col-span-5">
            <div className="rpg-parchment-box px-5 py-4 text-[#151B26] shadow-[4px_4px_0_#151B26]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-[#A93123]">
                    East Blue Passage
                  </div>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#3D2312] sm:text-sm">
                    Leaving Windmill Village behind. Course set for Harbour Island.
                  </p>
                </div>
                <PixelCompassRose
                  className="h-9 w-9"
                  needleRef={compassNeedleRef}
                />
              </div>
            </div>
          </div>

          {/* Open Sea Chart & Mid-Voyage Waypoint for ThousandSunnyRig */}
          <div className="relative flex h-28 items-center justify-center md:col-span-6 lg:col-span-7">
            <svg
              viewBox="0 0 360 110"
              aria-hidden="true"
              className="pointer-events-none h-full w-full overflow-visible"
            >
              <path
                d="M 24,24 C 110,82 230,18 334,76"
                fill="none"
                stroke="#7AC3DE"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                ref={routeGoldRef}
                d="M 24,24 C 110,82 230,18 334,76"
                fill="none"
                stroke="#F4C152"
                strokeWidth="3"
              />
              <rect x="20" y="20" width="8" height="8" fill="#E6D6AD" stroke="#151B26" strokeWidth="2" />
              <rect x="330" y="72" width="8" height="8" fill="#459E72" stroke="#151B26" strokeWidth="2" />
            </svg>

            {/* Open-sea waypoint target measured by OpeningVoyageAct */}
            <div
              data-voyage-anchor="east-blue-sea"
              className="pointer-events-none absolute top-1/2 left-[56%] h-20 w-28 -translate-x-1/2 -translate-y-1/2 sm:h-24 sm:w-32 lg:h-28 lg:w-36"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
