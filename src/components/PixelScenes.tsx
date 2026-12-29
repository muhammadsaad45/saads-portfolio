import type { Ref } from 'react';
import { ThousandSunnyRig } from './sprites/ThousandSunnyRig';

/**
 * Plane 1 (Far Sky, z-0): Full-bleed pixel sun, drifting clouds, and seagulls
 * pushed toward outer sky flanks so the central text valley stays crisp.
 */
export function WindmillSkyLayer() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[500px] w-full overflow-hidden sm:h-[320px] lg:h-[370px]"
    >
      {/* Pixel Sun (Upper-Right Sky Flank) */}
      <svg
        viewBox="0 0 32 32"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute top-[388px] right-[18%] h-12 w-12 sm:top-5 sm:right-[14%] sm:h-16 sm:w-16"
      >
        <rect x="8" y="4" width="16" height="24" fill="#F4C152" />
        <rect x="4" y="8" width="24" height="16" fill="#F4C152" />
        <rect x="9" y="9" width="14" height="14" fill="#FFE79A" />
      </svg>

      {/* Left Flank Drifting Clouds */}
      <svg
        viewBox="0 0 120 40"
        shapeRendering="crispEdges"
        className="crisp-pixel animate-cloud-drift absolute top-[396px] left-[14%] h-10 w-28 sm:top-7 sm:left-[7%] sm:w-36"
      >
        <rect x="8" y="18" width="44" height="8" fill="#FFFDF6" fillOpacity="0.92" />
        <rect x="18" y="11" width="24" height="7" fill="#FFFDF6" fillOpacity="0.92" />
        <rect x="68" y="24" width="38" height="6" fill="#FFFDF6" fillOpacity="0.82" />
        <rect x="76" y="18" width="20" height="6" fill="#FFFDF6" fillOpacity="0.82" />
      </svg>

      {/* Right Flank Drifting Clouds & Seagulls */}
      <svg
        viewBox="0 0 120 48"
        shapeRendering="crispEdges"
        className="crisp-pixel animate-cloud-drift absolute top-[436px] right-[34%] h-12 w-32 sm:top-10 sm:right-[22%] sm:w-40"
      >
        <rect x="16" y="14" width="42" height="7" fill="#FFFDF6" fillOpacity="0.9" />
        <rect x="26" y="8" width="22" height="6" fill="#FFFDF6" fillOpacity="0.9" />
        <g className="animate-seagull-glide" fill="#151B26">
          <rect x="74" y="28" width="4" height="2" />
          <rect x="78" y="30" width="2" height="2" />
          <rect x="80" y="28" width="4" height="2" />
          <rect x="92" y="36" width="4" height="2" />
          <rect x="96" y="38" width="2" height="2" />
          <rect x="98" y="36" width="4" height="2" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Plane 3 (Midground, z-20): Full-bleed continuous East Blue ocean bay with
 * Windmill Village peninsula anchored flush-left, Lighthouse headland flush-right,
 * and Pirate Ship anchored in the open center-right bay.
 */
export function WindmillMidgroundLayer({
  shipRef,
  leftIslandRef,
  rightIslandRef,
}: {
  shipRef?: Ref<HTMLDivElement>;
  leftIslandRef?: Ref<SVGSVGElement>;
  rightIslandRef?: Ref<SVGSVGElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-[260px] w-full sm:h-[325px] lg:h-[395px]"
    >
      {/* Continuous Full-Bleed East Blue Ocean Bay */}
      <div className="absolute inset-x-0 bottom-0 h-[124px] bg-[#1C4962] sm:h-[148px] lg:h-[172px]">
        <div className="h-[4px] w-full bg-[#5EAAC9]" />
        <div className="h-[40px] w-full bg-[#2D6F91] sm:h-[48px] lg:h-[56px]" />
        <div className="h-[42px] w-full bg-[#245B78] sm:h-[50px] lg:h-[58px]" />
        {/* Repeating Pixel Wave Highlights */}
        <svg
          viewBox="0 0 640 80"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="crisp-pixel animate-wave-drift absolute inset-0 h-full w-full"
        >
          <g fill="#7AC3DE" fillOpacity="0.6">
            <rect x="140" y="14" width="22" height="2" />
            <rect x="260" y="20" width="28" height="2" />
            <rect x="370" y="12" width="24" height="2" />
            <rect x="490" y="18" width="26" height="2" />
            <rect x="210" y="38" width="24" height="2" />
            <rect x="330" y="44" width="32" height="2" />
            <rect x="450" y="36" width="26" height="2" />
            <rect x="290" y="62" width="28" height="2" />
            <rect x="420" y="66" width="34" height="2" />
          </g>
        </svg>
      </div>

      {/* Left Peninsula: Windmill Village (Brought Inward while Flush to Left Edge) */}
      <svg
        ref={leftIslandRef}
        viewBox="0 0 360 220"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute bottom-[58px] left-0 h-[195px] w-[52vw] min-w-[220px] max-w-[760px] will-change-transform sm:bottom-[70px] sm:h-[260px] lg:bottom-[82px] lg:h-[325px]"
      >
        {/* Rolling Green Hills extending flush to x=0 */}
        <rect x="0" y="126" width="242" height="44" fill="#2E7D5B" />
        <rect x="0" y="114" width="204" height="16" fill="#3B8F6A" />
        <rect x="52" y="106" width="110" height="10" fill="#459E72" />
        <rect x="214" y="138" width="74" height="32" fill="#2E7D5B" />

        {/* Coastal Cottages */}
        <rect x="56" y="132" width="26" height="18" fill="#F4EAD2" />
        <rect x="52" y="126" width="34" height="6" fill="#C94232" />
        <rect x="56" y="122" width="26" height="4" fill="#A63225" />
        <rect x="62" y="138" width="5" height="5" fill="#4A2A14" />
        <rect x="72" y="138" width="6" height="12" fill="#7C4A27" />

        <rect x="166" y="136" width="26" height="16" fill="#EFE0BE" />
        <rect x="162" y="130" width="34" height="6" fill="#C94232" />
        <rect x="166" y="126" width="26" height="4" fill="#A63225" />
        <rect x="172" y="142" width="6" height="10" fill="#7C4A27" />
        <rect x="182" y="141" width="5" height="5" fill="#F4C152" />

        {/* Tall Windmill Tower & Spinning 4-Blade Pixel Sails (Shifted Inward) */}
        <rect x="110" y="88" width="30" height="62" fill="#E8DCC2" />
        <rect x="113" y="88" width="24" height="62" fill="#F4EFE1" />
        <rect x="107" y="80" width="36" height="8" fill="#C94232" />
        <rect x="111" y="74" width="28" height="6" fill="#A63225" />
        <rect x="117" y="70" width="16" height="4" fill="#7C4A27" />
        <rect x="120" y="132" width="10" height="18" fill="#5C361B" />
        <rect x="121" y="108" width="8" height="8" fill="#4A2A14" />
        <g transform="translate(125, 82)">
          <g className="animate-windmill-spin">
            <rect x="-3" y="-3" width="6" height="6" fill="#3D2312" />
            <rect x="-2" y="-34" width="4" height="31" fill="#7C4A27" />
            <rect x="2" y="-32" width="8" height="23" fill="#F4EAD2" />
            <rect x="-2" y="3" width="4" height="31" fill="#7C4A27" />
            <rect x="-10" y="9" width="8" height="23" fill="#F4EAD2" />
            <rect x="3" y="-2" width="31" height="4" fill="#7C4A27" />
            <rect x="9" y="2" width="23" height="8" fill="#F4EAD2" />
            <rect x="-34" y="-2" width="31" height="4" fill="#7C4A27" />
            <rect x="-32" y="-10" width="23" height="8" fill="#F4EAD2" />
          </g>
        </g>

        {/* Peninsula Palm Tree */}
        <rect x="206" y="120" width="4" height="28" fill="#6B4423" />
        <g className="animate-palm-sway">
          <rect x="194" y="114" width="12" height="3" fill="#2E7D5B" />
          <rect x="208" y="113" width="14" height="3" fill="#2E7D5B" />
          <rect x="198" y="110" width="16" height="3" fill="#459E72" />
        </g>

        {/* Sandy Shoreline & Sea Foam extending flush to x=0 */}
        <rect x="0" y="154" width="256" height="66" fill="#E6D6AD" />
        <rect x="256" y="172" width="38" height="48" fill="#E6D6AD" />
        <rect x="294" y="186" width="24" height="34" fill="#DFC896" />
        <rect x="256" y="170" width="40" height="2" fill="#FFFDF6" fillOpacity="0.85" />
        <rect x="294" y="184" width="26" height="2" fill="#FFFDF6" fillOpacity="0.75" />

        {/* Wooden Harbour Pier pointing into the open bay */}
        <rect x="252" y="160" width="76" height="5" fill="#7C4A27" />
        <rect x="252" y="158" width="76" height="2" fill="#A96B3E" />
        <rect x="266" y="165" width="4" height="18" fill="#4A2A14" />
        <rect x="292" y="165" width="4" height="22" fill="#4A2A14" />
        <rect x="320" y="165" width="4" height="24" fill="#4A2A14" />
        <rect x="272" y="152" width="8" height="6" fill="#A96B3E" />
        <rect x="320" y="147" width="3" height="11" fill="#151B26" />
        <rect x="318" y="143" width="7" height="4" fill="#F4C152" className="animate-beacon-pulse" />
      </svg>

      {/* Right Headland: Lighthouse Island (Brought Inward while Flush to Right Edge) */}
      <svg
        ref={rightIslandRef}
        viewBox="0 0 280 200"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-[72px] h-[180px] w-[42vw] min-w-[165px] max-w-[620px] will-change-transform sm:bottom-[86px] sm:h-[235px] lg:bottom-[100px] lg:h-[295px]"
      >
        {/* Rocky Cliff & Green Headland flush to x=280 */}
        <rect x="74" y="156" width="206" height="44" fill="#4A5568" />
        <rect x="96" y="138" width="184" height="22" fill="#2A6D57" />
        <rect x="112" y="126" width="168" height="14" fill="#3B876A" />
        <rect x="70" y="196" width="210" height="4" fill="#FFFDF6" fillOpacity="0.65" />

        {/* Lighthouse Tower (Brought Inward) */}
        <rect x="132" y="70" width="18" height="58" fill="#F4EFE1" />
        <rect x="132" y="82" width="18" height="8" fill="#C94232" />
        <rect x="132" y="102" width="18" height="8" fill="#C94232" />
        <rect x="128" y="66" width="26" height="4" fill="#151B26" />
        <rect x="134" y="54" width="14" height="12" fill="#F4C152" className="animate-beacon-pulse" />
        <rect x="130" y="48" width="22" height="6" fill="#C94232" />
        <rect x="138" y="44" width="6" height="4" fill="#151B26" />
        {/* Keeper's Cottage */}
        <rect x="164" y="114" width="28" height="14" fill="#EFE0BE" />
        <rect x="162" y="108" width="32" height="6" fill="#C94232" />
        <rect x="174" y="118" width="6" height="10" fill="#5C361B" />
      </svg>

      {/* Layout-measured anchorage for the unified ThousandSunnyRig */}
      <div
        ref={shipRef}
        data-voyage-anchor="hero-bay"
        className="absolute bottom-[68px] left-[53%] h-18 w-24 sm:bottom-[82px] sm:left-[54%] sm:h-24 sm:w-32 lg:bottom-[94px] lg:h-28 lg:w-38"
      />
    </div>
  );
}

/**
 * Plane 4 (Foreground, z-[25]): Outer-edge swaying palms, corner bluffs,
 * and deep water wave crests framing the bay without blocking the center valley.
 */
export function WindmillForegroundLayer({
  leftForeRef,
  rightForeRef,
}: {
  leftForeRef?: Ref<SVGSVGElement>;
  rightForeRef?: Ref<SVGSVGElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-[250px] w-full sm:h-[310px] lg:h-[360px]"
    >
      {/* Far-Left Foreground Palm & Bluff */}
      <svg
        ref={leftForeRef}
        viewBox="0 0 140 170"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute bottom-0 left-0 h-[155px] w-[28vw] min-w-[110px] max-w-[220px] will-change-transform sm:h-[195px] lg:h-[225px]"
      >
        <rect x="26" y="42" width="6" height="96" fill="#4A2A14" />
        <rect x="29" y="34" width="5" height="10" fill="#5C361B" />
        <g className="animate-palm-sway">
          <rect x="6" y="30" width="24" height="5" fill="#1F5E43" />
          <rect x="32" y="28" width="26" height="5" fill="#1F5E43" />
          <rect x="14" y="23" width="34" height="5" fill="#2E7D5B" />
          <rect x="2" y="35" width="10" height="4" fill="#1F5E43" />
          <rect x="52" y="33" width="10" height="4" fill="#1F5E43" />
        </g>
        <rect x="0" y="130" width="84" height="40" fill="#1F5E43" />
        <rect x="0" y="122" width="56" height="10" fill="#2E7D5B" />
        <rect x="84" y="146" width="34" height="24" fill="#1F5E43" />
      </svg>

      {/* Far-Right Foreground Palm & Bluff */}
      <svg
        ref={rightForeRef}
        viewBox="0 0 120 150"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-0 h-[135px] w-[22vw] min-w-[90px] max-w-[190px] will-change-transform sm:h-[175px] lg:h-[200px]"
      >
        <rect x="88" y="38" width="6" height="84" fill="#4A2A14" />
        <g className="animate-palm-sway">
          <rect x="64" y="30" width="24" height="5" fill="#1F5E43" />
          <rect x="92" y="28" width="22" height="5" fill="#1F5E43" />
          <rect x="72" y="23" width="32" height="5" fill="#2E7D5B" />
        </g>
        <rect x="44" y="118" width="76" height="32" fill="#1F5E43" />
        <rect x="66" y="110" width="54" height="10" fill="#2E7D5B" />
      </svg>

      {/* Foreground Deep Water Wave Crests */}
      <div className="absolute inset-x-0 bottom-0 h-5 bg-transparent">
        <svg
          viewBox="0 0 640 20"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="crisp-pixel animate-wave-drift h-full w-full"
        >
          <g fill="#5EAAC9" fillOpacity="0.45">
            <rect x="200" y="6" width="28" height="2" />
            <rect x="332" y="10" width="34" height="2" />
            <rect x="468" y="5" width="26" height="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * First Island (About Me): Larger flush-left tropical Harbour Village peninsula
 * jutting into open East Blue water with cottages, tavern, palms, and pier.
 */
export function HarbourIslandScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[120px] w-full overflow-hidden select-none sm:h-[156px] lg:h-[184px] xl:h-[212px] 2xl:h-[236px]"
    >
      {/* Full-Bleed Sea Bands */}
      <div className="absolute inset-0">
        <div className="h-[55%] w-full bg-[#153B50]" />
        <div className="h-[45%] w-full bg-[#1C4962]" />
      </div>

      {/* Foreground #EFE5CE Shore Strip with Non-Stretching Stepped Foam */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-[14%] bg-[#EFE5CE]">
        <svg aria-hidden="true" className="crisp-pixel absolute -top-[6px] left-0 h-[6px] w-full">
          <defs>
            <pattern id="hv-foam" width="24" height="6" patternUnits="userSpaceOnUse">
              <rect x="0" y="2" width="24" height="4" fill="#EFE5CE" />
              <rect x="0" y="0" width="10" height="2" fill="#FFFDF6" />
              <rect x="10" y="2" width="8" height="2" fill="#FFFDF6" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hv-foam)" />
        </svg>
      </div>

      {/* Flush-Left Harbour Village Peninsula */}
      <svg
        viewBox="0 0 500 112"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel relative z-10 h-full w-full"
      >
        {/* Open-water ripples to the right of the pier */}
        <g className="animate-wave-drift" fill="#5EAAC9" fillOpacity="0.48">
          <rect x="420" y="42" width="22" height="2" />
          <rect x="454" y="56" width="26" height="2" />
          <rect x="434" y="72" width="18" height="2" />
        </g>

        {/* Tropical Harbour Island (animatable landmass group) */}
        <g data-harbour-landmass="true">
          {/* Flush-left sandy beach & stepped green hills */}
          <rect x="0" y="76" width="356" height="36" fill="#E6D6AD" />
          <rect x="0" y="64" width="312" height="14" fill="#2E7D5B" />
          <rect x="0" y="54" width="268" height="12" fill="#3B8F6A" />

          {/* Cottage 1 (Left) */}
          <rect x="34" y="36" width="36" height="20" fill="#F4EAD2" />
          <rect x="30" y="30" width="44" height="6" fill="#C94232" />
          <rect x="36" y="26" width="32" height="4" fill="#A63225" />
          <rect x="42" y="44" width="7" height="12" fill="#5C361B" />
          <rect x="55" y="42" width="7" height="6" fill="#F4C152" />

          {/* Harbour Tavern (Center) */}
          <rect x="116" y="28" width="54" height="28" fill="#EFE0BE" />
          <rect x="110" y="21" width="66" height="7" fill="#7C4A27" />
          <rect x="118" y="16" width="50" height="5" fill="#C94232" />
          <rect x="136" y="40" width="10" height="16" fill="#3D2312" />
          <rect x="122" y="35" width="7" height="6" fill="#F4C152" />
          <rect x="155" y="35" width="7" height="6" fill="#F4C152" />

          {/* Cottage 2 (Right Hill) */}
          <rect x="204" y="38" width="34" height="18" fill="#E8D8B2" />
          <rect x="200" y="32" width="42" height="6" fill="#7C4A27" />
          <rect x="214" y="44" width="7" height="12" fill="#3D2312" />
          <rect x="226" y="42" width="6" height="5" fill="#F4C152" />

          {/* Taller Swaying Harbour Palms */}
          <rect x="86" y="24" width="5" height="32" fill="#6B4423" />
          <g className="animate-palm-sway">
            <rect x="72" y="18" width="32" height="5" fill="#2E7D5B" />
            <rect x="78" y="13" width="20" height="5" fill="#459E72" />
          </g>

          <rect x="258" y="28" width="5" height="34" fill="#6B4423" />
          <g className="animate-palm-sway">
            <rect x="244" y="22" width="32" height="5" fill="#2E7D5B" />
            <rect x="250" y="17" width="20" height="5" fill="#459E72" />
          </g>

          {/* Wooden Arrival Pier & Beacon */}
          <rect x="344" y="68" width="54" height="5" fill="#7C4A27" />
          <rect x="344" y="66" width="54" height="2" fill="#A96B3E" />
          <rect x="356" y="73" width="4" height="9" fill="#4A2A14" />
          <rect x="374" y="73" width="4" height="9" fill="#4A2A14" />
          <rect x="390" y="73" width="4" height="9" fill="#4A2A14" />
          <rect x="392" y="55" width="3" height="11" fill="#151B26" />
          <rect
            x="390"
            y="51"
            width="7"
            height="4"
            fill="#F4C152"
            className="animate-beacon-pulse"
          />
        </g>

        {/* Sub-pixel accurate open-water docking target beside the Harbour Village pier */}
        <rect
          data-voyage-anchor="harbour-pier"
          x="404"
          y="34"
          width="90"
          height="62"
          fill="transparent"
        />
      </svg>
    </div>
  );
}

/**
 * Final Island (Contact): Sunset Harbour with arriving ship, treasure chest,
 * corked message bottle, and golden evening reflections.
 * Full-bleed sunset & ocean bands + xMidYMax meet keep the entire sky, sun, sails & harbour visible.
 */
export function SunsetHarbourScene({
  sunRef,
  cloudsRef,
  reflectionsRef,
  shipRef,
}: {
  sunRef?: Ref<SVGGElement>;
  cloudsRef?: Ref<SVGGElement>;
  reflectionsRef?: Ref<SVGGElement>;
  shipRef?: Ref<SVGGElement>;
} = {}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[184px] w-full overflow-hidden select-none sm:h-[260px] lg:h-[340px]"
    >
      {/* Full-Bleed Stepped Sunset Sky & Evening Ocean Bands (matching viewBox 0..184) */}
      <div className="absolute inset-0">
        <div className="h-[15.22%] w-full bg-[#121F30]" />
        <div className="h-[13.04%] w-full bg-[#4E263D]" />
        <div className="h-[11.96%] w-full bg-[#943B3C]" />
        <div className="h-[10.87%] w-full bg-[#D46635]" />
        <div className="h-[7.61%] w-full bg-[#F09B43]" />
        <div className="h-[2.17%] w-full bg-[#B55D45]" />
        <div className="h-[8.7%] w-full bg-[#182742]" />
        <div className="h-[26.09%] w-full bg-[#121D33]" />
        <div className="h-[4.35%] w-full bg-[#1A1626]" />
      </div>

      {/* Left & Right Full-Bleed Shore Flanks for Ultrawide Viewports */}
      <div className="absolute bottom-[4.35%] left-0 h-[29.35%] w-[28%] bg-[#2A1D1B]" />
      <div className="absolute right-0 bottom-[4.35%] h-[19.57%] w-[24%] bg-[#C79E68]">
        <div className="h-[3px] w-full bg-[#F4C152]/65" />
      </div>

      {/* Centered Uncropped 16-Bit Sunset Harbour Illustration */}
      <svg
        viewBox="0 0 640 184"
        preserveAspectRatio="xMidYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel relative z-10 h-full w-full min-w-[560px] left-1/2 -translate-x-1/2"
      >
        {/* Large Pixel Setting Sun */}
        <g ref={sunRef}>
          <rect x="292" y="58" width="56" height="50" fill="#F4C152" />
          <rect x="284" y="66" width="8" height="42" fill="#F4C152" />
          <rect x="348" y="66" width="8" height="42" fill="#F4C152" />
          <rect x="300" y="66" width="40" height="36" fill="#FFE082" />
        </g>

        {/* Sunset-Lit Clouds */}
        <g ref={cloudsRef}>
          <g className="animate-cloud-drift" fill="#F49B58" fillOpacity="0.55">
            <rect x="86" y="34" width="46" height="6" />
            <rect x="98" y="28" width="24" height="6" />
            <rect x="466" y="30" width="52" height="6" />
            <rect x="480" y="24" width="26" height="6" />
          </g>
        </g>

        {/* Shimmering Golden Ocean Reflections */}
        <g ref={reflectionsRef}>
          <g className="animate-wave-drift" fill="#F4C152" fillOpacity="0.72">
            <rect x="296" y="114" width="48" height="3" />
            <rect x="304" y="121" width="32" height="3" />
            <rect x="298" y="129" width="42" height="2" />
            <rect x="308" y="137" width="24" height="2" />
          </g>
        </g>

        {/* Left Harbour Island Settlement & Warm Lantern Windows */}
        <rect x="0" y="122" width="234" height="54" fill="#2A1D1B" />
        <rect x="84" y="108" width="136" height="20" fill="#1E3B32" />
        <rect x="132" y="88" width="36" height="22" fill="#3D2312" />
        <rect x="128" y="82" width="44" height="6" fill="#7C4A27" />
        <rect x="140" y="94" width="7" height="7" fill="#F4C152" />
        <rect x="153" y="94" width="7" height="7" fill="#F4C152" />
        <rect x="176" y="94" width="24" height="16" fill="#4A2A14" />
        <rect x="174" y="90" width="28" height="4" fill="#C94232" />
        <rect x="184" y="98" width="6" height="6" fill="#F4C152" />

        {/* Silhouette Palm */}
        <rect x="108" y="76" width="4" height="32" fill="#241510" />
        <rect x="94" y="72" width="16" height="4" fill="#1A362C" />
        <rect x="112" y="70" width="18" height="4" fill="#1A362C" />

        {/* Wooden Arrival Pier */}
        <rect x="218" y="128" width="72" height="5" fill="#7C4A27" />
        <rect x="218" y="126" width="72" height="2" fill="#A96B3E" />
        <rect x="234" y="133" width="4" height="18" fill="#3D2312" />
        <rect x="260" y="133" width="4" height="18" fill="#3D2312" />
        <rect x="282" y="133" width="4" height="18" fill="#3D2312" />
        <rect x="282" y="114" width="3" height="12" fill="#151B26" />
        <rect x="280" y="110" width="7" height="4" fill="#F4C152" className="animate-beacon-pulse" />

        {/* Arriving Pirate Ship at the Dock */}
        <g transform="translate(362, 74)">
          <g ref={shipRef}>
            <g className="animate-sunny-bob">
              <rect x="6" y="54" width="72" height="3" fill="#F4C152" fillOpacity="0.45" />
              <rect x="30" y="6" width="3" height="36" fill="#4A2A14" />
              <rect x="26" y="2" width="11" height="4" fill="#151B26" />
              <rect x="20" y="16" width="22" height="18" fill="#F4EAD2" />
              <rect x="20" y="24" width="22" height="3" fill="#C94232" />
              <rect x="50" y="12" width="3" height="28" fill="#4A2A14" />
              <rect x="44" y="18" width="16" height="16" fill="#F4EAD2" />
              <rect x="44" y="25" width="16" height="3" fill="#E6A835" />
              <rect x="14" y="42" width="54" height="12" fill="#7C4A27" />
              <rect x="14" y="42" width="54" height="3" fill="#C94232" />
              <rect x="68" y="36" width="10" height="10" fill="#E6A835" />
              <rect x="72" y="39" width="3" height="3" fill="#151B26" />
            </g>
          </g>
        </g>

        {/* Right Foreground Beach: Treasure Chest & Message Bottle */}
        <rect x="454" y="142" width="186" height="34" fill="#C79E68" />
        <rect x="454" y="140" width="186" height="3" fill="#F4C152" fillOpacity="0.65" />

        {/* Treasure Chest (x=482) */}
        <rect x="482" y="132" width="24" height="14" fill="#7C4A27" />
        <rect x="482" y="128" width="24" height="5" fill="#A96B3E" />
        <rect x="482" y="133" width="24" height="2" fill="#F4C152" />
        <rect x="492" y="132" width="4" height="6" fill="#F4C152" />
        <rect x="480" y="128" width="2" height="18" fill="#3D2312" />
        <rect x="506" y="128" width="2" height="18" fill="#3D2312" />

        {/* Corked Message Bottle on Sand (x=524) */}
        <rect x="524" y="137" width="12" height="7" fill="#6EC6D9" fillOpacity="0.85" />
        <rect x="536" y="139" width="4" height="3" fill="#6EC6D9" fillOpacity="0.85" />
        <rect x="540" y="139" width="3" height="3" fill="#7C4A27" />
        <rect x="527" y="139" width="6" height="3" fill="#F4EAD2" />
      </svg>
    </div>
  );
}

/**
 * Archipelago of Creations (Desktop Pinned Stage Backdrop):
 * 3-plane 16-bit twilight seascape with stars, 5 distinct distant island silhouettes,
 * a dotted nautical buoy route, and the sailing ThousandSunnyRig in the bottom sea channel.
 */
export function ArchipelagoBackdropScene({
  skyRef,
  islandsRef,
  seaRef,
  shipRef,
}: {
  skyRef?: Ref<HTMLDivElement>;
  islandsRef?: Ref<SVGSVGElement>;
  seaRef?: Ref<SVGSVGElement>;
  shipRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Plane 1: Twilight Starfield & Distant Night Clouds */}
      <div
        ref={skyRef}
        className="absolute inset-y-0 left-0 w-[122%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMin slice"
          shapeRendering="crispEdges"
          className="crisp-pixel h-[75%] w-full opacity-80"
        >
          {/* Pixel Stars */}
          <g fill="#F4EFE1">
            <rect x="78" y="42" width="2" height="2" fillOpacity="0.45" />
            <rect x="196" y="88" width="3" height="3" fillOpacity="0.55" />
            <rect x="330" y="34" width="2" height="2" fillOpacity="0.4" />
            <rect x="488" y="72" width="2" height="2" fillOpacity="0.5" />
            <rect x="642" y="46" width="3" height="3" fillOpacity="0.35" />
            <rect x="794" y="92" width="2" height="2" fillOpacity="0.5" />
            <rect x="944" y="38" width="2" height="2" fillOpacity="0.45" />
            <rect x="1086" y="82" width="3" height="3" fillOpacity="0.6" />
            <rect x="1238" y="48" width="2" height="2" fillOpacity="0.45" />
            <rect x="1364" y="94" width="2" height="2" fillOpacity="0.55" />
          </g>
          {/* Gold Navigation Stars */}
          <g fill="#F4C152" fillOpacity="0.72">
            <rect x="260" y="64" width="3" height="3" />
            <rect x="860" y="54" width="3" height="3" />
            <rect x="1162" y="44" width="4" height="4" />
          </g>
          {/* Upper-Right Pixel Crescent Moon */}
          <g>
            <rect x="1282" y="54" width="16" height="20" fill="#F4C152" fillOpacity="0.82" />
            <rect x="1278" y="58" width="4" height="12" fill="#F4C152" fillOpacity="0.82" />
            <rect x="1290" y="56" width="10" height="14" fill="#0F1B2B" />
          </g>
          {/* Faint Night Clouds */}
          <g fill="#1D334D" fillOpacity="0.6">
            <rect x="110" y="132" width="76" height="8" />
            <rect x="128" y="124" width="40" height="8" />
            <rect x="610" y="114" width="84" height="8" />
            <rect x="632" y="106" width="42" height="8" />
            <rect x="1080" y="138" width="90" height="8" />
            <rect x="1104" y="130" width="44" height="8" />
          </g>
        </svg>
      </div>

      {/* Plane 2: 5-Island Archipelago Horizon Silhouettes (Scroll-Panned, 1:1 square pixels) */}
      <svg
        ref={islandsRef}
        viewBox="0 0 1650 132"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        style={{ aspectRatio: '1650 / 132' }}
        className="crisp-pixel absolute bottom-[112px] left-0 h-[168px] w-auto max-w-none will-change-transform xl:h-[212px] 2xl:h-[236px]"
      >
        {/* Island 01: Academy Reef (x ~ 110) */}
        <g>
          <rect x="44" y="96" width="142" height="36" fill="#132338" />
          <rect x="64" y="82" width="96" height="16" fill="#19304A" />
          <rect x="96" y="64" width="26" height="20" fill="#286650" />
          <rect x="92" y="60" width="34" height="5" fill="#C94232" fillOpacity="0.82" />
          <rect x="105" y="70" width="4" height="4" fill="#F4C152" />
          <rect x="113" y="70" width="4" height="4" fill="#F4C152" />
          {/* Palm */}
          <rect x="140" y="72" width="2" height="10" fill="#2A2A1E" />
          <rect x="136" y="70" width="10" height="2" fill="#286650" />
          <rect x="138" y="68" width="6" height="2" fill="#3B8F6A" />
          {/* Sand Shelf & Sea Foam */}
          <rect x="36" y="124" width="158" height="4" fill="#3B3A33" />
          <rect x="36" y="128" width="158" height="2" fill="#7AC3DE" fillOpacity="0.55" />
        </g>

        {/* Island 02: Merchant Port (x ~ 450) */}
        <g>
          <rect x="372" y="94" width="156" height="38" fill="#132338" />
          <rect x="394" y="80" width="108" height="16" fill="#19304A" />
          <rect x="416" y="66" width="24" height="16" fill="#1D3652" />
          <rect x="448" y="62" width="28" height="20" fill="#1D3652" />
          <rect x="446" y="58" width="32" height="4" fill="#A96B3E" fillOpacity="0.85" />
          <rect x="454" y="68" width="4" height="4" fill="#F4C152" />
          <rect x="464" y="68" width="4" height="4" fill="#F4C152" />
          {/* Palms */}
          <rect x="402" y="70" width="2" height="10" fill="#2A2A1E" />
          <rect x="398" y="68" width="10" height="2" fill="#286650" />
          <rect x="400" y="66" width="6" height="2" fill="#3B8F6A" />
          <rect x="488" y="70" width="2" height="10" fill="#2A2A1E" />
          <rect x="484" y="68" width="10" height="2" fill="#286650" />
          <rect x="486" y="66" width="6" height="2" fill="#3B8F6A" />
          {/* Sand Shelf & Sea Foam */}
          <rect x="364" y="124" width="172" height="4" fill="#3B3A33" />
          <rect x="364" y="128" width="172" height="2" fill="#7AC3DE" fillOpacity="0.55" />
        </g>

        {/* Island 03: Lantern Bazaar Atoll (x ~ 790) */}
        <g>
          <rect x="716" y="98" width="148" height="34" fill="#132338" />
          <rect x="738" y="84" width="104" height="16" fill="#286650" />
          <rect x="774" y="58" width="12" height="28" fill="#2A4A68" />
          <rect x="770" y="54" width="20" height="4" fill="#C94232" fillOpacity="0.88" />
          <rect x="778" y="48" width="4" height="6" fill="#F4C152" />
          <rect x="802" y="70" width="22" height="14" fill="#19304A" />
          <rect x="810" y="74" width="5" height="5" fill="#F4C152" />
          {/* Palm */}
          <rect x="752" y="74" width="2" height="10" fill="#2A2A1E" />
          <rect x="748" y="72" width="10" height="2" fill="#286650" />
          <rect x="750" y="70" width="6" height="2" fill="#3B8F6A" />
          {/* Sand Shelf & Sea Foam */}
          <rect x="708" y="124" width="164" height="4" fill="#3B3A33" />
          <rect x="708" y="128" width="164" height="2" fill="#7AC3DE" fillOpacity="0.55" />
        </g>

        {/* Island 04: Bastion Watchtower (x ~ 1130) */}
        <g>
          <rect x="1056" y="92" width="148" height="40" fill="#132338" />
          <rect x="1076" y="74" width="98" height="20" fill="#19304A" />
          <rect x="1116" y="46" width="18" height="30" fill="#223B58" />
          <rect x="1112" y="42" width="26" height="4" fill="#151B26" />
          <rect x="1122" y="52" width="6" height="6" fill="#F4C152" />
          <rect x="1144" y="64" width="20" height="12" fill="#1D3652" />
          {/* Palm */}
          <rect x="1092" y="64" width="2" height="10" fill="#2A2A1E" />
          <rect x="1088" y="62" width="10" height="2" fill="#286650" />
          <rect x="1090" y="60" width="6" height="2" fill="#3B8F6A" />
          {/* Sand Shelf & Sea Foam */}
          <rect x="1048" y="124" width="164" height="4" fill="#3B3A33" />
          <rect x="1048" y="128" width="164" height="2" fill="#7AC3DE" fillOpacity="0.55" />
        </g>

        {/* Island 05: Campus Spire Cay (x ~ 1460) */}
        <g>
          <rect x="1386" y="94" width="160" height="38" fill="#132338" />
          <rect x="1408" y="80" width="116" height="16" fill="#286650" />
          <rect x="1450" y="52" width="22" height="30" fill="#1D3652" />
          <rect x="1446" y="48" width="30" height="4" fill="#C94232" fillOpacity="0.86" />
          <rect x="1458" y="40" width="6" height="8" fill="#F4C152" />
          <rect x="1457" y="60" width="8" height="6" fill="#F4C152" />
          {/* Palms */}
          <rect x="1424" y="70" width="2" height="10" fill="#2A2A1E" />
          <rect x="1420" y="68" width="10" height="2" fill="#286650" />
          <rect x="1422" y="66" width="6" height="2" fill="#3B8F6A" />
          <rect x="1496" y="70" width="2" height="10" fill="#2A2A1E" />
          <rect x="1492" y="68" width="10" height="2" fill="#286650" />
          <rect x="1494" y="66" width="6" height="2" fill="#3B8F6A" />
          {/* Sand Shelf & Sea Foam */}
          <rect x="1378" y="124" width="176" height="4" fill="#3B3A33" />
          <rect x="1378" y="128" width="176" height="2" fill="#7AC3DE" fillOpacity="0.55" />
        </g>
      </svg>

      {/* Plane 3: Grand Line Sea Channel & Dotted Buoy Route */}
      <div className="absolute inset-x-0 bottom-0 h-[118px] bg-[#0B1522]">
        <div className="h-[2px] w-full bg-[#1C4962]" />
        <div className="h-[24px] w-full bg-[#15364B]" />
        <div className="h-[32px] w-full bg-[#0F2438]" />

        <svg
          ref={seaRef}
          viewBox="0 0 900 48"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="crisp-pixel absolute top-[4px] left-0 h-[72px] w-[135%] will-change-transform"
        >
          <g fill="#5EAAC9" fillOpacity="0.38">
            <rect x="42" y="8" width="26" height="2" />
            <rect x="168" y="14" width="32" height="2" />
            <rect x="314" y="6" width="28" height="2" />
            <rect x="458" y="16" width="34" height="2" />
            <rect x="612" y="9" width="26" height="2" />
            <rect x="756" y="14" width="30" height="2" />
          </g>
          <g fill="#F4C152" fillOpacity="0.22">
            <rect x="112" y="24" width="20" height="2" />
            <rect x="392" y="28" width="24" height="2" />
            <rect x="688" y="24" width="22" height="2" />
          </g>
        </svg>

        {/* Dotted Nautical Route Line & 5 Buoy Markers */}
        <div className="absolute right-[6%] bottom-[56px] left-[6%] flex items-center justify-between">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 border-t-2 border-dashed border-[#5EAAC9]/25" />
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="relative z-10 h-1.5 w-1.5 bg-[#F4C152]/55"
            />
          ))}
        </div>
      </div>

      {/* Sailing ThousandSunnyRig Stage in the Dedicated Sea Channel */}
      <div
        ref={shipRef}
        className="absolute bottom-[34px] left-[6%] z-[6] h-16 w-22 will-change-transform xl:h-20 xl:w-28"
      >
        <ThousandSunnyRig />
      </div>
    </div>
  );
}

/**
 * Compact 16-bit Archipelago horizon strip for Mobile & Tablet (< 1024px)
 * so the recurring ThousandSunnyRig continues sailing without pinning scroll.
 */
export function ArchipelagoMobileStrip({
  islandsRef,
  shipRef,
}: {
  islandsRef?: Ref<SVGSVGElement>;
  shipRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative mt-5 h-[124px] w-full overflow-hidden border-2 border-[#A96B3E]/35 bg-[#0B1522] select-none sm:h-[140px]"
    >
      {/* Twilight Sky & Stars */}
      <div className="h-[52%] w-full bg-[#0F1B2B]">
        <svg
          viewBox="0 0 420 44"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="crisp-pixel h-full w-full opacity-75"
        >
          <g fill="#F4EFE1" fillOpacity="0.45">
            <rect x="28" y="10" width="2" height="2" />
            <rect x="96" y="18" width="2" height="2" />
            <rect x="172" y="8" width="2" height="2" />
            <rect x="260" y="16" width="2" height="2" />
            <rect x="348" y="10" width="3" height="3" fill="#F4C152" />
          </g>
        </svg>
      </div>

      {/* Sea Bands */}
      <div className="h-[48%] w-full bg-[#15364B]">
        <div className="h-[2px] w-full bg-[#1C4962]" />
      </div>

      {/* 5-Island Silhouettes (1:1 square pixels) */}
      <svg
        ref={islandsRef}
        viewBox="0 0 720 46"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        style={{ aspectRatio: '720 / 46' }}
        className="crisp-pixel absolute bottom-[52px] left-0 h-[52px] w-auto max-w-none will-change-transform sm:h-[60px]"
      >
        <g fill="#19304A">
          <rect x="32" y="28" width="68" height="16" />
          <rect x="50" y="18" width="24" height="12" fill="#286650" />
          <rect x="164" y="26" width="76" height="18" />
          <rect x="188" y="16" width="22" height="12" />
          <rect x="304" y="28" width="72" height="16" />
          <rect x="334" y="14" width="10" height="16" />
          <rect x="444" y="26" width="76" height="18" />
          <rect x="472" y="12" width="16" height="16" />
          <rect x="588" y="28" width="84" height="16" />
          <rect x="618" y="14" width="20" height="16" fill="#286650" />
        </g>
        <g fill="#7AC3DE" fillOpacity="0.55">
          <rect x="32" y="44" width="68" height="2" />
          <rect x="164" y="44" width="76" height="2" />
          <rect x="304" y="44" width="72" height="2" />
          <rect x="444" y="44" width="76" height="2" />
          <rect x="588" y="44" width="84" height="2" />
        </g>
        <g fill="#F4C152">
          <rect x="60" y="22" width="3" height="3" />
          <rect x="196" y="20" width="3" height="3" />
          <rect x="338" y="18" width="3" height="3" />
          <rect x="478" y="16" width="3" height="3" />
          <rect x="626" y="18" width="3" height="3" />
        </g>
      </svg>

      {/* Mobile Sailing Ship */}
      <div
        ref={shipRef}
        className="absolute bottom-[6px] left-[6%] z-10 h-12 w-16 will-change-transform sm:h-14 sm:w-18"
      >
        <ThousandSunnyRig />
      </div>
    </div>
  );
}

/**
 * Training Grounds (Skills Section Coastal Header):
 * 16-bit coastal dojo island anchored flush-right against open East Blue water,
 * with sparring target, forge anvil, swaying palms, western jetty, and ThousandSunnyRig.
 */
export function TrainingGroundsScene({
  landRef,
  islandRef,
  shipRef,
}: {
  landRef?: Ref<SVGSVGElement>;
  islandRef?: Ref<SVGGElement>;
  shipRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[96px] w-full overflow-hidden select-none sm:h-[124px] lg:h-[144px] xl:h-[176px] 2xl:h-[200px]"
    >
      {/* Full-Bleed Sea Bands */}
      <div className="absolute inset-0">
        <div className="h-[55%] w-full bg-[#153B50]" />
        <div className="h-[45%] w-full bg-[#1C4962]" />
      </div>

      {/* Foreground #E8DEC4 Shore Strip with Repeating Stepped Foam */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-[14%] bg-[#E8DEC4]">
        <svg aria-hidden="true" className="crisp-pixel absolute -top-[6px] left-0 h-[6px] w-full">
          <defs>
            <pattern id="tg-foam" width="24" height="6" patternUnits="userSpaceOnUse">
              <rect x="0" y="2" width="24" height="4" fill="#E8DEC4" />
              <rect x="0" y="0" width="10" height="2" fill="#FFFDF6" />
              <rect x="10" y="2" width="8" height="2" fill="#FFFDF6" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tg-foam)" />
        </svg>
      </div>

      {/* Flush-Right Training Grounds Peninsula */}
      <svg
        ref={landRef}
        viewBox="0 0 408 96"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-0 z-10 h-full w-[58vw] max-w-none sm:w-[46vw]"
      >
        {/* Water Ripples in Open Bay Left */}
        <g className="animate-wave-drift" fill="#5EAAC9" fillOpacity="0.45">
          <rect x="12" y="34" width="20" height="2" />
          <rect x="46" y="46" width="18" height="2" />
        </g>

        {/* Animatable Training Island Landmass */}
        <g ref={islandRef} data-training-island="true">
          <g transform="translate(-96 0)">
            {/* Sandy Training Shore & Stone Terrace extending flush-right */}
            <rect x="136" y="64" width="368" height="32" fill="#DFC896" />
            <rect x="176" y="54" width="328" height="12" fill="#2E7D5B" />
            <rect x="212" y="46" width="292" height="10" fill="#3B8F6A" />

            {/* Coastal Dojo Pavilion */}
            <rect x="276" y="28" width="56" height="22" fill="#F4EFE1" />
            <rect x="270" y="22" width="68" height="6" fill="#5C361B" />
            <rect x="280" y="16" width="48" height="6" fill="#C94232" />
            <rect x="298" y="36" width="12" height="14" fill="#3D2312" />
            <rect x="302" y="24" width="4" height="3" fill="#F4C152" />

            {/* Left Sparring Target Post */}
            <rect x="232" y="34" width="4" height="16" fill="#6B4423" />
            <rect x="228" y="28" width="12" height="9" fill="#F4EAD2" />
            <rect x="231" y="30" width="6" height="5" fill="#C94232" />

            {/* Right Forge Anvil & Tool Rack */}
            <rect x="348" y="38" width="16" height="10" fill="#465063" />
            <rect x="350" y="35" width="12" height="3" fill="#A5B4C7" />

            {/* Swaying Training Island Palms */}
            <rect x="204" y="30" width="4" height="22" fill="#6B4423" />
            <g className="animate-palm-sway">
              <rect x="194" y="24" width="24" height="4" fill="#2E7D5B" />
              <rect x="198" y="20" width="16" height="4" fill="#459E72" />
            </g>

            <rect x="378" y="28" width="4" height="24" fill="#6B4423" />
            <g className="animate-palm-sway">
              <rect x="368" y="22" width="24" height="4" fill="#2E7D5B" />
              <rect x="372" y="18" width="16" height="4" fill="#459E72" />
            </g>

            {/* Wooden Mooring Jetty & Beacon Lantern on Left Tip */}
            <rect x="96" y="56" width="44" height="4" fill="#7C4A27" />
            <rect x="104" y="60" width="3" height="8" fill="#4A2A14" />
            <rect x="124" y="60" width="3" height="8" fill="#4A2A14" />
            <rect x="98" y="46" width="3" height="10" fill="#151B26" />
            <rect
              x="96"
              y="43"
              width="7"
              height="3"
              fill="#F4C152"
              className="animate-beacon-pulse"
            />
          </g>
        </g>
      </svg>

      {/* Sailing ThousandSunnyRig Approaching the Jetty */}
      <div
        ref={shipRef}
        className="absolute bottom-[16%] left-0 z-20 h-9 w-12 will-change-transform sm:h-12 sm:w-16 lg:h-14 lg:w-18 xl:h-16 xl:w-22"
      >
        <ThousandSunnyRig />
      </div>
    </div>
  );
}

/**
 * The Shipyard (Services Section Coastal Header):
 * 16-bit coastal drydock peninsula anchored flush-left with hull scaffolding,
 * workshop hall, animated brass gantry crane, eastern slipway pier, and ThousandSunnyRig.
 */
export function ShipyardHarbourScene({
  landRef,
  drydockRef,
  craneRef,
  shipRef,
}: {
  landRef?: Ref<SVGSVGElement>;
  drydockRef?: Ref<SVGGElement>;
  craneRef?: Ref<SVGGElement>;
  shipRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[96px] w-full overflow-hidden select-none sm:h-[124px] lg:h-[144px] xl:h-[176px] 2xl:h-[200px]"
    >
      {/* Full-Bleed Sea Bands */}
      <div className="absolute inset-0">
        <div className="h-[55%] w-full bg-[#153B50]" />
        <div className="h-[45%] w-full bg-[#1C4962]" />
      </div>

      {/* Foreground #F4EFE1 Shore Strip with Repeating Stepped Foam */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-[14%] bg-[#F4EFE1]">
        <svg aria-hidden="true" className="crisp-pixel absolute -top-[6px] left-0 h-[6px] w-full">
          <defs>
            <pattern id="sy-foam" width="24" height="6" patternUnits="userSpaceOnUse">
              <rect x="0" y="2" width="24" height="4" fill="#F4EFE1" />
              <rect x="0" y="0" width="10" height="2" fill="#FFFDF6" />
              <rect x="10" y="2" width="8" height="2" fill="#FFFDF6" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sy-foam)" />
        </svg>
      </div>

      {/* Flush-Left Shipyard Drydock Peninsula */}
      <svg
        ref={landRef}
        viewBox="0 0 400 96"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute bottom-0 left-0 z-10 h-full w-[58vw] max-w-none sm:w-[46vw]"
      >
        {/* Water Ripples in Open Bay Right */}
        <g className="animate-wave-drift" fill="#5EAAC9" fillOpacity="0.45">
          <rect x="360" y="34" width="22" height="2" />
          <rect x="374" y="46" width="18" height="2" />
        </g>

        {/* Animatable Drydock Quay & Shipyard Structures */}
        <g ref={drydockRef} data-shipyard-drydock="true">
          <g transform="translate(-150 0)">
            {/* Stone & Timber Drydock Quay extending flush-left & down */}
            <rect x="150" y="62" width="356" height="34" fill="#D8C79F" />
            <rect x="150" y="60" width="356" height="3" fill="#7C4A27" />

            {/* Drydock Scaffolding & Hull Frame */}
            <rect x="206" y="24" width="4" height="36" fill="#5C361B" />
            <rect x="282" y="24" width="4" height="36" fill="#5C361B" />
            <rect x="202" y="28" width="86" height="3" fill="#A96B3E" />
            <rect x="220" y="48" width="52" height="12" fill="#9E6234" />
            <rect x="228" y="38" width="3" height="10" fill="#E6D6AD" />
            <rect x="244" y="38" width="3" height="10" fill="#E6D6AD" />
            <rect x="260" y="38" width="3" height="10" fill="#E6D6AD" />

            {/* Shipwright Workshop Hall */}
            <rect x="306" y="34" width="54" height="26" fill="#EFE0BE" />
            <rect x="302" y="28" width="62" height="6" fill="#C94232" />
            <rect x="318" y="44" width="12" height="16" fill="#3D2312" />
            <rect x="340" y="42" width="8" height="7" fill="#F4C152" />

            {/* Brass Gantry Crane Tower */}
            <rect x="382" y="20" width="5" height="40" fill="#E6A835" />
            <rect x="376" y="54" width="16" height="6" fill="#5C361B" />
            <g ref={craneRef}>
              <rect x="382" y="18" width="44" height="4" fill="#E6A835" />
              <rect x="418" y="22" width="2" height="14" fill="#A5B4C7" />
              <rect x="412" y="36" width="14" height="9" fill="#A96B3E" />
            </g>

            {/* Stacked Lumber & Eastern Slipway Pier */}
            <rect x="444" y="50" width="28" height="10" fill="#9E6234" />
            <rect x="500" y="58" width="46" height="4" fill="#7C4A27" />
            <rect x="514" y="62" width="3" height="8" fill="#4A2A14" />
            <rect x="534" y="62" width="3" height="8" fill="#4A2A14" />
            <rect x="540" y="48" width="3" height="10" fill="#151B26" />
            <rect
              x="538"
              y="45"
              width="7"
              height="3"
              fill="#F4C152"
              className="animate-beacon-pulse"
            />
          </g>
        </g>
      </svg>

      {/* Sailing ThousandSunnyRig Departing Past the Eastern Slipway */}
      <div
        ref={shipRef}
        className="absolute bottom-[16%] left-0 z-20 h-9 w-12 will-change-transform sm:h-12 sm:w-16 lg:h-14 lg:w-18 xl:h-16 xl:w-22"
      >
        <ThousandSunnyRig />
      </div>
    </div>
  );
}

/**
 * Navigation Room (Process Section Coastal Header):
 * 16-bit twilight Navigator's Observatory Island anchored flush-right with
 * brass-domed chartroom tower, beacon spire, night palms, jetty, and ThousandSunnyRig.
 */
export function NavigationRoomScene({
  landRef,
  islandRef,
  shipRef,
}: {
  landRef?: Ref<SVGSVGElement>;
  islandRef?: Ref<SVGGElement>;
  shipRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[112px] w-full overflow-hidden select-none sm:h-[144px] lg:h-[172px] xl:h-[196px] 2xl:h-[216px]"
    >
      {/* Full-Bleed Night Sky & Sea Bands */}
      <div className="absolute inset-0">
        <div className="h-[48%] w-full bg-[#121F30]" />
        <div className="h-[38%] w-full bg-[#18344B]">
          <div className="h-[2px] w-full bg-[#2A5878]" />
        </div>
        <div className="h-[14%] w-full bg-[#121F30]" />
      </div>

      {/* Flush-Right Navigator's Observatory Island */}
      <svg
        ref={landRef}
        viewBox="0 0 420 96"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-0 z-10 h-full w-[64vw] max-w-none sm:w-[52vw]"
      >
        {/* Open-water ripples left */}
        <g className="animate-wave-drift" fill="#5EAAC9" fillOpacity="0.45">
          <rect x="14" y="42" width="22" height="2" />
          <rect x="34" y="54" width="20" height="2" />
        </g>

        {/* Animatable Observatory Island */}
        <g ref={islandRef} data-nav-island="true">
          {/* Rocky Dark-Slate Headland & Night Grass Terrace flush-right */}
          <rect x="48" y="70" width="372" height="26" fill="#1D2E42" />
          <rect x="78" y="58" width="342" height="14" fill="#244D46" />
          <rect x="112" y="48" width="308" height="12" fill="#2E6659" />
          <rect x="46" y="82" width="374" height="2" fill="#2A5878" fillOpacity="0.7" />

          {/* Tall Observatory & Chartroom Tower */}
          <rect x="176" y="20" width="34" height="30" fill="#243B55" />
          <rect x="172" y="16" width="42" height="4" fill="#7C4A27" />
          <rect x="180" y="9" width="26" height="7" fill="#E6A835" />
          <rect x="191" y="3" width="4" height="6" fill="#151B26" />
          <rect
            x="189"
            y="0"
            width="8"
            height="4"
            fill="#F4C152"
            className="animate-beacon-pulse"
          />
          <rect x="184" y="25" width="7" height="8" fill="#F4C152" />
          <rect x="196" y="25" width="7" height="8" fill="#F4C152" />
          <rect x="189" y="38" width="8" height="12" fill="#151B26" />

          {/* Side Chart-House */}
          <rect x="226" y="32" width="44" height="18" fill="#2C4461" />
          <rect x="222" y="27" width="52" height="5" fill="#C94232" />
          <rect x="234" y="37" width="7" height="6" fill="#F4C152" />
          <rect x="249" y="37" width="7" height="6" fill="#F4C152" />

          {/* Night-Silhouetted Swaying Palms */}
          <rect x="136" y="28" width="4" height="22" fill="#2A2A1E" />
          <g className="animate-palm-sway">
            <rect x="124" y="22" width="28" height="4" fill="#1F4A44" />
            <rect x="130" y="18" width="16" height="4" fill="#2E6659" />
          </g>

          <rect x="296" y="26" width="4" height="24" fill="#2A2A1E" />
          <g className="animate-palm-sway">
            <rect x="284" y="20" width="28" height="4" fill="#1F4A44" />
            <rect x="290" y="16" width="16" height="4" fill="#2E6659" />
          </g>

          {/* Wooden Observatory Jetty Jutting Left */}
          <rect x="0" y="62" width="48" height="4" fill="#7C4A27" />
          <rect x="10" y="66" width="3" height="8" fill="#4A2A14" />
          <rect x="30" y="66" width="3" height="8" fill="#4A2A14" />
          <rect x="2" y="52" width="3" height="10" fill="#151B26" />
          <rect
            x="0"
            y="49"
            width="7"
            height="3"
            fill="#F4C152"
            className="animate-beacon-pulse"
          />
        </g>
      </svg>

      {/* Sailing ThousandSunnyRig Approaching the Observatory Jetty */}
      <div
        ref={shipRef}
        className="absolute bottom-[16%] left-0 z-20 h-12 w-16 will-change-transform sm:h-16 sm:w-22 lg:h-18 lg:w-24 xl:h-20 xl:w-28"
      >
        <ThousandSunnyRig />
      </div>
    </div>
  );
}
