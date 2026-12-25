interface ThousandSunnyRigProps {
  className?: string;
}

/**
 * Unified 16-bit Thousand Sunny vessel sprite extracted from the Windmill Village
 * scene with independently animatable SVG groups (wake, hull, sails, pennant).
 */
export function ThousandSunnyRig({ className = 'h-full w-full' }: ThousandSunnyRigProps) {
  return (
    <svg
      viewBox="0 0 92 68"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`crisp-pixel animate-sunny-bob ${className}`}
    >
      {/* Water Wake Trail */}
      <g data-ship-wake="true" style={{ transformOrigin: '44px 58px' }}>
        <rect x="6" y="56" width="76" height="3" fill="#FFFDF6" fillOpacity="0.52" />
        <rect x="14" y="61" width="58" height="2" fill="#7AC3DE" fillOpacity="0.6" />
      </g>

      {/* Main Hull, Stern Cabin & Golden Lion Figurehead */}
      <g data-ship-hull="true">
        <rect x="30" y="6" width="3" height="38" fill="#5C361B" />
        <rect x="26" y="12" width="10" height="3" fill="#8B5731" />
        <rect x="50" y="12" width="3" height="30" fill="#5C361B" />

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
      </g>

      {/* Main & Fore Sails */}
      <g data-ship-sails="true" style={{ transformOrigin: '40px 26px' }}>
        <rect x="20" y="16" width="22" height="18" fill="#F4EFE1" />
        <rect x="18" y="19" width="2" height="12" fill="#F4EFE1" />
        <rect x="42" y="19" width="2" height="12" fill="#F4EFE1" />
        <rect x="20" y="24" width="22" height="3" fill="#C94232" />

        <rect x="44" y="18" width="16" height="16" fill="#F4EFE1" />
        <rect x="44" y="25" width="16" height="3" fill="#E6A835" />
      </g>

      {/* Topmast Jolly Flag & Fore Pennant */}
      <g data-ship-pennant="true" style={{ transformOrigin: '32px 5px' }}>
        <rect x="26" y="2" width="11" height="4" fill="#151B26" />
        <rect x="29" y="3" width="4" height="2" fill="#F4EFE1" />
        <rect x="47" y="9" width="9" height="3" fill="#C94232" />
      </g>
    </svg>
  );
}
