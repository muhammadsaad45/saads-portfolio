import type { Ref } from 'react';
import { ShipyardStationType } from '../data/portfolio';

export type IslandBannerType = 'work' | 'services' | 'about' | 'process' | 'contact';

/**
 * 16-bit wooden signboard badge used to introduce each island section.
 */
export function WoodenSignboard({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2 border-2 border-[#151B26] bg-[#7C4A27] px-3.5 py-1.5 text-[#F4EFE1] shadow-[inset_0_2px_0_#A96B3E,inset_0_-2px_0_#4A2A14,3px_3px_0_#151B26]">
      <span
        aria-hidden="true"
        className={`h-2 w-2 ${dark ? 'bg-[#F4C152]' : 'bg-[#F4EAD2]'}`}
      />
      <span className="font-pixel text-[10px] uppercase tracking-wider sm:text-[11px]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`h-2 w-2 ${dark ? 'bg-[#F4C152]' : 'bg-[#F4EAD2]'}`}
      />
    </div>
  );
}

/**
 * Crisp 16-bit pixel compass rose icon with optional needle ref for scroll rotation.
 */
export function PixelCompassRose({
  className = 'h-6 w-6',
  needleRef,
}: {
  className?: string;
  needleRef?: Ref<SVGGElement>;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`crisp-pixel shrink-0 ${className}`}
    >
      <rect x="5" y="5" width="2" height="2" fill="#F4EFE1" />
      <rect x="17" y="5" width="2" height="2" fill="#F4EFE1" />
      <rect x="5" y="17" width="2" height="2" fill="#F4EFE1" />
      <rect x="17" y="17" width="2" height="2" fill="#F4EFE1" />
      <g ref={needleRef} style={{ transformOrigin: '12px 12px' }}>
        <rect x="11" y="1" width="2" height="22" fill="#E6A835" />
        <rect x="1" y="11" width="22" height="2" fill="#E6A835" />
        <rect x="11" y="2" width="2" height="7" fill="#C94232" />
      </g>
      <rect x="8" y="8" width="8" height="8" fill="#151B26" />
      <rect x="10" y="10" width="4" height="4" fill="#F4C152" />
    </svg>
  );
}

/**
 * Seamless stepped pixel ocean wave bridge between islands so sections flow
 * continuously across the Grand Line rather than cutting abruptly.
 */
export function OceanWaveDivider({
  topColor,
  bottomColor,
  waveColor = '#2D6F91',
  crestColor = '#6AAEC9',
}: {
  topColor: string;
  bottomColor: string;
  waveColor?: string;
  crestColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden select-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 320 20"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="crisp-pixel block h-5 w-full sm:h-6"
      >
        <rect x="0" y="0" width="320" height="8" fill={topColor} />
        {/* Stepped wave band */}
        <path
          d="M0,8 H24 V6 H48 V8 H76 V6 H104 V8 H132 V6 H160 V8 H188 V6 H216 V8 H244 V6 H272 V8 H300 V6 H320 V14 H0 Z"
          fill={waveColor}
        />
        <rect x="24" y="6" width="24" height="1" fill={crestColor} />
        <rect x="76" y="6" width="28" height="1" fill={crestColor} />
        <rect x="132" y="6" width="28" height="1" fill={crestColor} />
        <rect x="188" y="6" width="28" height="1" fill={crestColor} />
        <rect x="244" y="6" width="28" height="1" fill={crestColor} />
        {/* Bottom shore/sea transition */}
        <path
          d="M0,12 H36 V14 H68 V12 H112 V14 H152 V12 H196 V14 H236 V12 H280 V14 H320 V20 H0 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/**
 * Original 16-bit explorer/developer avatar sprite for the About RPG sheet.
 */
export function ExplorerAvatarSprite() {
  return (
    <svg
      viewBox="0 0 48 48"
      shapeRendering="crispEdges"
      aria-label="16-bit explorer developer avatar"
      className="crisp-pixel h-24 w-24 shrink-0 border-2 border-[#151B26] bg-[#2D6F91]"
    >
      {/* Distant sky & sea background */}
      <rect x="0" y="0" width="48" height="30" fill="#9AD9EE" />
      <rect x="0" y="30" width="48" height="18" fill="#2D6F91" />
      {/* Explorer Coat & Shoulders */}
      <rect x="10" y="32" width="28" height="16" fill="#243B55" />
      <rect x="14" y="32" width="20" height="16" fill="#151B26" />
      {/* Crimson Scarf / Sash */}
      <rect x="14" y="30" width="20" height="5" fill="#C94232" />
      <rect x="28" y="35" width="5" height="9" fill="#A63225" className="animate-scarf-breeze" />
      {/* Neck & Face */}
      <rect x="20" y="26" width="8" height="4" fill="#E3B38D" />
      <rect x="15" y="13" width="18" height="15" fill="#F0C6A2" />
      {/* Hair */}
      <rect x="14" y="9" width="20" height="6" fill="#1B2230" />
      <rect x="13" y="12" width="3" height="8" fill="#1B2230" />
      <rect x="32" y="12" width="3" height="7" fill="#1B2230" />
      <rect x="18" y="7" width="12" height="3" fill="#2B3548" />
      {/* Eyes & Smile */}
      <rect x="18" y="19" width="3" height="3" fill="#151B26" />
      <rect x="27" y="19" width="3" height="3" fill="#151B26" />
      <rect x="21" y="24" width="6" height="2" fill="#9E5B48" />
      {/* Brass Compass Badge */}
      <rect x="16" y="38" width="5" height="5" fill="#E6A835" />
      <rect x="18" y="40" width="1" height="1" fill="#151B26" />
    </svg>
  );
}

/**
 * Illustrated Training Grounds pixel banner for the Skills section.
 */
export function TrainingGroundsBanner() {
  return (
    <svg
      viewBox="0 0 120 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="crisp-pixel h-8 w-30 shrink-0"
    >
      <rect x="4" y="26" width="112" height="3" fill="#2E7D5B" />
      <rect x="14" y="28" width="92" height="2" fill="#DFC896" />
      {/* Training Target Post */}
      <rect x="24" y="12" width="4" height="14" fill="#6B4423" />
      <rect x="20" y="6" width="12" height="10" fill="#F4EAD2" />
      <rect x="23" y="9" width="6" height="4" fill="#C94232" />
      {/* Workshop Dojo Roof */}
      <rect x="46" y="14" width="32" height="12" fill="#F4EFE1" />
      <rect x="42" y="10" width="40" height="4" fill="#5C361B" />
      <rect x="48" y="6" width="28" height="4" fill="#C94232" />
      <rect x="58" y="18" width="8" height="8" fill="#3D2312" />
      {/* Anvil & Weapon Rack */}
      <rect x="90" y="20" width="12" height="6" fill="#465063" />
      <rect x="92" y="17" width="8" height="3" fill="#707A8C" />
    </svg>
  );
}

/**
 * 16-bit illustrated Shipyard Workstation for each of the 4 Services.
 */
export function ShipyardStationArt({ station }: { station: ShipyardStationType }) {
  return (
    <svg
      viewBox="0 0 180 100"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="crisp-pixel h-auto w-full border-2 border-[#151B26] bg-[#16263B]"
    >
      {/* Blueprint Grid & Drydock Water */}
      <rect x="0" y="0" width="180" height="72" fill="#16263B" />
      <rect x="0" y="72" width="180" height="28" fill="#245B78" />
      <rect x="0" y="72" width="180" height="2" fill="#6AAEC9" />
      <g className="animate-wave-drift" fill="#7AC3DE" fillOpacity="0.45">
        <rect x="18" y="80" width="18" height="2" />
        <rect x="76" y="86" width="24" height="2" />
        <rect x="134" y="79" width="20" height="2" />
      </g>

      {station === 'hull' && (
        <>
          {/* Scaffolding & Hull Under Construction */}
          <rect x="26" y="16" width="4" height="58" fill="#7C4A27" />
          <rect x="148" y="16" width="4" height="58" fill="#7C4A27" />
          <rect x="24" y="22" width="132" height="3" fill="#A96B3E" />
          <rect x="24" y="42" width="132" height="3" fill="#5C361B" />
          <g data-station-subject="true">
            {/* Ribbed Ship Hull */}
            <rect x="44" y="54" width="90" height="16" fill="#9E6234" />
            <rect x="52" y="70" width="74" height="4" fill="#5C361B" />
            <rect x="44" y="54" width="90" height="3" fill="#E6A835" />
            {/* Wooden Ribs */}
            <rect x="58" y="38" width="4" height="16" fill="#C89D66" />
            <rect x="78" y="34" width="4" height="20" fill="#C89D66" />
            <rect x="98" y="34" width="4" height="20" fill="#C89D66" />
            <rect x="118" y="38" width="4" height="16" fill="#C89D66" />
            {/* Mast */}
            <rect x="88" y="12" width="4" height="42" fill="#A96B3E" />
          </g>
          {/* Pulley Hook Block */}
          <g data-station-detail="true">
            <rect x="89" y="25" width="2" height="8" fill="#A5B4C7" />
            <rect x="86" y="31" width="8" height="3" fill="#E6A835" />
          </g>
        </>
      )}

      {station === 'merchant' && (
        <>
          {/* Merchant Vessel with Cargo Crane & Crates */}
          <rect x="24" y="14" width="4" height="58" fill="#E6A835" />
          <rect x="24" y="14" width="38" height="4" fill="#E6A835" />
          <g data-station-detail="true">
            <rect x="56" y="18" width="2" height="16" fill="#A5B4C7" />
            <rect x="50" y="34" width="14" height="12" fill="#A96B3E" />
          </g>
          {/* Merchant Ship */}
          <g data-station-subject="true" className="animate-sunny-bob">
            <rect x="64" y="50" width="88" height="18" fill="#9E6234" />
            <rect x="64" y="50" width="88" height="3" fill="#C94232" />
            <rect x="98" y="16" width="4" height="34" fill="#7C4A27" />
            <rect x="82" y="20" width="34" height="20" fill="#F4EFE1" />
            <rect x="82" y="28" width="34" height="3" fill="#2E7D5B" />
            {/* Deck Crates */}
            <rect x="122" y="42" width="10" height="8" fill="#E6A835" />
            <rect x="134" y="44" width="8" height="6" fill="#C94232" />
          </g>
        </>
      )}

      {station === 'control' && (
        <>
          {/* Helm Wheel & Navigation Console */}
          <rect x="26" y="22" width="128" height="48" fill="#243B55" />
          <rect x="26" y="22" width="128" height="4" fill="#7C4A27" />
          {/* Brass Gauges / Dashboard Panels */}
          <rect x="38" y="34" width="38" height="22" fill="#0F1B2B" />
          <g data-station-detail="true">
            <rect x="42" y="38" width="12" height="6" fill="#3CC28A" />
            <rect x="58" y="38" width="14" height="6" fill="#E6A835" />
            <rect x="42" y="48" width="30" height="3" fill="#C94232" />
          </g>
          {/* Ship's Helm Wheel */}
          <g data-station-helm="true" style={{ transformOrigin: '120px 44px' }}>
            <rect x="108" y="32" width="24" height="24" fill="#7C4A27" />
            <rect x="112" y="36" width="16" height="16" fill="#16263B" />
            <rect x="118" y="28" width="4" height="32" fill="#A96B3E" />
            <rect x="104" y="42" width="32" height="4" fill="#A96B3E" />
            <rect x="117" y="41" width="6" height="6" fill="#E6A835" />
          </g>
        </>
      )}

      {station === 'repair' && (
        <>
          {/* Careening & Refit Drydock */}
          <rect x="22" y="54" width="136" height="16" fill="#3D2312" />
          <g data-station-subject="true">
            <rect x="38" y="42" width="96" height="16" fill="#9E6234" />
            <rect x="38" y="42" width="96" height="3" fill="#E6A835" />
          </g>
          {/* Fresh Timber Patch */}
          <g data-station-detail="true">
            <rect x="74" y="47" width="24" height="8" fill="#459E72" />
            <rect x="78" y="49" width="16" height="4" fill="#F4C152" />
          </g>
          {/* Anvil & Lantern on Dock */}
          <rect x="138" y="46" width="14" height="8" fill="#A5B4C7" />
          <rect x="30" y="28" width="3" height="26" fill="#151B26" />
          <rect x="28" y="24" width="7" height="4" fill="#F4C152" className="animate-beacon-pulse" />
        </>
      )}
    </svg>
  );
}

/**
 * Compact pixel-art island silhouette banner for section headers.
 */
export function IslandHorizonBanner({
  type,
  dark = false,
}: {
  type: IslandBannerType;
  dark?: boolean;
}) {
  const ground = '#2D6F91';
  const sand = '#DFC896';
  const green = '#2E7D5B';
  const accent = '#C94232';
  const gold = '#E6A835';
  const stone = dark ? '#A5B4C7' : '#465063';

  return (
    <svg
      viewBox="0 0 120 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="crisp-pixel h-7 w-28 shrink-0"
    >
      <rect x="4" y="24" width="112" height="2" fill={ground} fillOpacity="0.65" />
      <rect x="16" y="22" width="88" height="2" fill={sand} />

      {type === 'work' && (
        <>
          <rect x="24" y="16" width="72" height="6" fill={green} />
          <rect x="34" y="8" width="14" height="8" fill={stone} />
          <rect x="36" y="4" width="10" height="4" fill={accent} />
          <rect x="56" y="10" width="22" height="6" fill="#F4EFE1" fillOpacity="0.85" />
          <rect x="82" y="6" width="2" height="10" fill={gold} />
          <rect x="76" y="6" width="10" height="2" fill={gold} />
        </>
      )}

      {type === 'services' && (
        <>
          <rect x="26" y="16" width="68" height="6" fill={green} />
          <rect x="42" y="4" width="6" height="12" fill="#F4EFE1" />
          <rect x="42" y="8" width="6" height="2" fill={accent} />
          <rect x="43" y="2" width="4" height="2" fill={gold} />
          <rect x="56" y="10" width="18" height="6" fill={stone} />
          <rect x="54" y="8" width="22" height="2" fill={accent} />
        </>
      )}

      {type === 'about' && (
        <>
          <rect x="22" y="16" width="76" height="6" fill={green} />
          <rect x="56" y="10" width="6" height="6" fill="#6B4423" />
          <rect x="46" y="3" width="26" height="7" fill={green} />
          <rect x="50" y="1" width="18" height="2" fill="#459E72" />
          <rect x="34" y="11" width="14" height="5" fill="#F4EFE1" />
          <rect x="32" y="9" width="18" height="2" fill={accent} />
        </>
      )}

      {type === 'process' && (
        <>
          <rect x="18" y="18" width="16" height="4" fill={green} />
          <rect x="40" y="16" width="2" height="2" fill={gold} />
          <rect x="48" y="17" width="18" height="5" fill={green} />
          <rect x="72" y="16" width="2" height="2" fill={gold} />
          <rect x="82" y="16" width="20" height="6" fill={green} />
          <rect x="90" y="10" width="4" height="6" fill={accent} />
        </>
      )}

      {type === 'contact' && (
        <>
          <rect x="20" y="16" width="52" height="6" fill={green} />
          <rect x="72" y="18" width="28" height="2" fill="#8C5A30" />
          <rect x="96" y="10" width="2" height="8" fill={stone} />
          <rect x="95" y="8" width="4" height="2" fill={gold} />
          <rect x="36" y="10" width="14" height="6" fill={stone} />
          <rect x="34" y="8" width="18" height="2" fill={accent} />
        </>
      )}
    </svg>
  );
}

/**
 * Tiny crisp pixel-art pirate ship icon for route indicators.
 */
export function PixelMiniShip() {
  return (
    <svg
      viewBox="0 0 24 18"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="crisp-pixel h-5 w-7"
    >
      <rect x="10" y="1" width="1" height="10" fill="#A87040" />
      <rect x="9" y="0" width="3" height="1" fill="#151B26" />
      <rect x="7" y="4" width="7" height="6" fill="#F4EFE1" />
      <rect x="7" y="6" width="7" height="1" fill="#C94232" />
      <rect x="4" y="11" width="14" height="4" fill="#9E6234" />
      <rect x="4" y="11" width="14" height="1" fill="#C94232" />
      <rect x="18" y="10" width="3" height="3" fill="#E6A835" />
    </svg>
  );
}
