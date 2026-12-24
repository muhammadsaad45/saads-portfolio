import type { Ref } from 'react';

/**
 * Plane 1 (Far Sky, z-0): Full-bleed pixel sun, drifting clouds, and seagulls
 * pushed toward outer sky flanks so the central text valley stays crisp.
 */
export function WindmillSkyLayer() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[260px] w-full overflow-hidden sm:h-[320px] lg:h-[370px]"
    >
      {/* Pixel Sun (Upper-Right Sky Flank) */}
      <svg
        viewBox="0 0 32 32"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute top-3 right-[10%] h-12 w-12 sm:top-5 sm:right-[14%] sm:h-16 sm:w-16"
      >
        <rect x="8" y="4" width="16" height="24" fill="#F4C152" />
        <rect x="4" y="8" width="24" height="16" fill="#F4C152" />
        <rect x="9" y="9" width="14" height="14" fill="#FFE79A" />
      </svg>

      {/* Left Flank Drifting Clouds */}
      <svg
        viewBox="0 0 120 40"
        shapeRendering="crispEdges"
        className="crisp-pixel animate-cloud-drift absolute top-4 left-[4%] h-10 w-28 sm:top-7 sm:left-[7%] sm:w-36"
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
        className="crisp-pixel animate-cloud-drift absolute top-8 right-[20%] h-12 w-32 sm:top-10 sm:right-[22%] sm:w-40"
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
}: {
  shipRef?: Ref<HTMLDivElement>;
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
        viewBox="0 0 360 220"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute bottom-[58px] left-0 h-[195px] w-[52vw] min-w-[220px] max-w-[760px] sm:bottom-[70px] sm:h-[260px] lg:bottom-[82px] lg:h-[325px]"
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
        viewBox="0 0 280 200"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-[72px] h-[180px] w-[42vw] min-w-[165px] max-w-[620px] sm:bottom-[86px] sm:h-[235px] lg:bottom-[100px] lg:h-[295px]"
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

      {/* Pirate Ship Anchored in the Open Bay */}
      <div
        ref={shipRef}
        className="absolute bottom-[68px] left-[53%] will-change-transform sm:bottom-[82px] sm:left-[54%] lg:bottom-[94px]"
      >
        <svg
          viewBox="0 0 92 68"
          shapeRendering="crispEdges"
          className="crisp-pixel animate-sunny-bob h-18 w-24 sm:h-24 sm:w-32 lg:h-28 lg:w-38"
        >
          <rect x="6" y="56" width="76" height="3" fill="#FFFDF6" fillOpacity="0.52" />
          <rect x="14" y="61" width="58" height="2" fill="#7AC3DE" fillOpacity="0.6" />
          <rect x="30" y="6" width="3" height="38" fill="#5C361B" />
          <rect x="26" y="2" width="11" height="4" fill="#151B26" />
          <rect x="29" y="3" width="4" height="2" fill="#F4EFE1" />
          <rect x="26" y="12" width="10" height="3" fill="#8B5731" />
          <rect x="20" y="16" width="22" height="18" fill="#F4EFE1" />
          <rect x="18" y="19" width="2" height="12" fill="#F4EFE1" />
          <rect x="42" y="19" width="2" height="12" fill="#F4EFE1" />
          <rect x="20" y="24" width="22" height="3" fill="#C94232" />
          <rect x="50" y="12" width="3" height="30" fill="#5C361B" />
          <rect x="47" y="9" width="9" height="3" fill="#C94232" />
          <rect x="44" y="18" width="16" height="16" fill="#F4EFE1" />
          <rect x="44" y="25" width="16" height="3" fill="#E6A835" />
          <rect x="14" y="44" width="54" height="12" fill="#9E6234" />
          <rect x="18" y="53" width="46" height="3" fill="#5C361B" />
          <rect x="14" y="44" width="54" height="3" fill="#C94232" />
          <rect x="20" y="42" width="38" height="2" fill="#2E7D5B" />
          <rect x="16" y="36" width="14" height="6" fill="#F4EFE1" />
          <rect x="14" y="34" width="18" height="2" fill="#C94232" />
          <rect x="68" y="38" width="10" height="10" fill="#E6A835" />
          <rect x="66" y="36" width="14" height="2" fill="#C94232" />
          <rect x="66" y="48" width="14" height="2" fill="#C94232" />
          <rect x="72" y="41" width="3" height="3" fill="#151B26" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Plane 4 (Foreground, z-[25]): Outer-edge swaying palms, corner bluffs,
 * and deep water wave crests framing the bay without blocking the center valley.
 */
export function WindmillForegroundLayer() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[250px] w-full sm:h-[310px] lg:h-[360px]"
    >
      {/* Far-Left Foreground Palm & Bluff */}
      <svg
        viewBox="0 0 140 170"
        preserveAspectRatio="xMinYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute bottom-0 left-0 h-[155px] w-[28vw] min-w-[110px] max-w-[220px] sm:h-[195px] lg:h-[225px]"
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
        viewBox="0 0 120 150"
        preserveAspectRatio="xMaxYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel absolute right-0 bottom-0 h-[135px] w-[22vw] min-w-[90px] max-w-[190px] sm:h-[175px] lg:h-[200px]"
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
      <div className="absolute inset-x-0 bottom-0 h-5 bg-[#1C4962]">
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
 * First Island (About Me): Tropical harbour island emerging out of the open sea.
 * Uses full-bleed sea/shore bands + xMidYMax meet so palm crowns and roofs never top-crop.
 */
export function HarbourIslandScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[96px] w-full overflow-hidden select-none sm:h-[128px] lg:h-[150px]"
    >
      {/* Full-Bleed Sea & Parchment Shore Bands (matching viewBox 0..96) */}
      <div className="absolute inset-0">
        <div className="h-[50%] w-full bg-[#153B50]" />
        <div className="h-[35.42%] w-full bg-[#1C4962]" />
        <div className="h-[2.08%] w-full bg-[#3D2312]" />
        <div className="h-[12.5%] w-full bg-[#EFE5CE]" />
      </div>

      {/* Centered Uncropped Harbour Island Illustration */}
      <svg
        viewBox="0 0 640 96"
        preserveAspectRatio="xMidYMax meet"
        shapeRendering="crispEdges"
        className="crisp-pixel relative z-10 h-full w-full"
      >
        {/* Water ripples */}
        <g className="animate-wave-drift" fill="#5EAAC9" fillOpacity="0.45">
          <rect x="72" y="28" width="18" height="2" />
          <rect x="148" y="40" width="22" height="2" />
          <rect x="468" y="32" width="24" height="2" />
          <rect x="542" y="44" width="16" height="2" />
        </g>

        {/* Tropical Harbour Island */}
        <rect x="140" y="64" width="360" height="20" fill="#E6D6AD" />
        <rect x="172" y="54" width="296" height="14" fill="#2E7D5B" />
        <rect x="206" y="46" width="228" height="10" fill="#3B8F6A" />

        {/* Harbour Settlement Buildings */}
        <rect x="244" y="32" width="32" height="18" fill="#F4EAD2" />
        <rect x="240" y="26" width="40" height="6" fill="#C94232" />
        <rect x="252" y="38" width="6" height="12" fill="#5C361B" />
        <rect x="263" y="37" width="6" height="5" fill="#F4C152" />

        <rect x="292" y="36" width="28" height="14" fill="#E8D8B2" />
        <rect x="288" y="30" width="36" height="6" fill="#7C4A27" />
        <rect x="300" y="40" width="6" height="10" fill="#3D2312" />

        {/* Harbour Palms */}
        <rect x="218" y="28" width="4" height="22" fill="#6B4423" />
        <g className="animate-palm-sway">
          <rect x="208" y="22" width="24" height="4" fill="#2E7D5B" />
          <rect x="212" y="18" width="16" height="4" fill="#459E72" />
        </g>

        <rect x="394" y="26" width="4" height="24" fill="#6B4423" />
        <g className="animate-palm-sway">
          <rect x="384" y="20" width="24" height="4" fill="#2E7D5B" />
          <rect x="388" y="16" width="16" height="4" fill="#459E72" />
        </g>

        {/* Small Wooden Dock & Moored Skiff */}
        <rect x="342" y="56" width="42" height="4" fill="#7C4A27" />
        <rect x="352" y="60" width="3" height="8" fill="#4A2A14" />
        <rect x="372" y="60" width="3" height="8" fill="#4A2A14" />
        <rect x="394" y="62" width="26" height="5" fill="#9E6234" className="animate-sunny-bob" />

        {/* Foreground Parchment Shore Transition */}
        <rect x="0" y="84" width="640" height="12" fill="#EFE5CE" />
        <rect x="0" y="82" width="640" height="2" fill="#3D2312" />
      </svg>
    </div>
  );
}

/**
 * Final Island (Contact): Sunset Harbour with arriving ship, treasure chest,
 * corked message bottle, and golden evening reflections.
 * Full-bleed sunset & ocean bands + xMidYMax meet keep the entire sky, sun, sails & harbour visible.
 */
export function SunsetHarbourScene() {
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
        <rect x="292" y="58" width="56" height="50" fill="#F4C152" />
        <rect x="284" y="66" width="8" height="42" fill="#F4C152" />
        <rect x="348" y="66" width="8" height="42" fill="#F4C152" />
        <rect x="300" y="66" width="40" height="36" fill="#FFE082" />

        {/* Sunset-Lit Clouds */}
        <g className="animate-cloud-drift" fill="#F49B58" fillOpacity="0.55">
          <rect x="86" y="34" width="46" height="6" />
          <rect x="98" y="28" width="24" height="6" />
          <rect x="466" y="30" width="52" height="6" />
          <rect x="480" y="24" width="26" height="6" />
        </g>

        {/* Shimmering Golden Ocean Reflections */}
        <g className="animate-wave-drift" fill="#F4C152" fillOpacity="0.72">
          <rect x="296" y="114" width="48" height="3" />
          <rect x="304" y="121" width="32" height="3" />
          <rect x="298" y="129" width="42" height="2" />
          <rect x="308" y="137" width="24" height="2" />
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
