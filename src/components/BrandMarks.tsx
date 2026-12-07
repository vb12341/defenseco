import { useId } from "react";
import type { BrandId, MarkVariant } from "../data/brands";

export type MarkTone = "adaptive" | "light-paper" | "dark-plate" | "monochrome";

interface PaletteColors {
  ink: string;
  brass: string;
  accent: string;
  subtle: string;
  cutout: string;
}

function resolvePalette(tone: MarkTone): PaletteColors {
  switch (tone) {
    case "light-paper":
      return {
        ink: "#111317",
        brass: "#785822",
        accent: "#B83216",
        subtle: "#9A9384",
        cutout: "#FAF8F4",
      };
    case "dark-plate":
      return {
        ink: "#ECE8DF",
        brass: "#D4AC63",
        accent: "#E85535",
        subtle: "#474F5C",
        cutout: "#0C0F14",
      };
    case "monochrome":
      return {
        ink: "currentColor",
        brass: "currentColor",
        accent: "currentColor",
        subtle: "currentColor",
        cutout: "var(--studio-surface)",
      };
    case "adaptive":
    default:
      return {
        ink: "var(--studio-ink)",
        brass: "var(--studio-brass)",
        accent: "var(--studio-accent)",
        subtle: "var(--studio-rule-strong)",
        cutout: "var(--studio-surface)",
      };
  }
}

interface EmblemProps {
  brand: BrandId;
  tone?: MarkTone;
  showGrid?: boolean;
  className?: string;
}

function ConstructionOverlay({ viewBoxSize = 240 }: { viewBoxSize?: number }) {
  const c = viewBoxSize / 2;
  return (
    <g opacity="0.42" pointerEvents="none" stroke="var(--studio-cobalt)" strokeWidth="0.75" fill="none">
      <rect x="12" y="12" width={viewBoxSize - 24} height={viewBoxSize - 24} strokeDasharray="3 3" />
      <circle cx={c} cy={c} r="96" strokeDasharray="4 3" />
      <circle cx={c} cy={c} r="64" strokeDasharray="2 3" />
      <circle cx={c} cy={c} r="28" />
      <line x1="0" y1={c} x2={viewBoxSize} y2={c} />
      <line x1={c} y1="0" x2={c} y2={viewBoxSize} />
      <line x1="20" y1="20" x2={viewBoxSize - 20} y2={viewBoxSize - 20} strokeDasharray="3 4" />
      <line x1={viewBoxSize - 20} y1="20" x2="20" y2={viewBoxSize - 20} strokeDasharray="3 4" />
      <text
        x="16"
        y="23"
        fill="var(--studio-cobalt)"
        stroke="none"
        fontSize="7.5"
        fontFamily="IBM Plex Mono, monospace"
      >
        AXIS 00 // 45.0 DEG
      </text>
      <text
        x={viewBoxSize - 76}
        y={viewBoxSize - 16}
        fill="var(--studio-cobalt)"
        stroke="none"
        fontSize="7.5"
        fontFamily="IBM Plex Mono, monospace"
      >
        R96 / ZIGGURAT
      </text>
    </g>
  );
}

/**
 * 1. PRIMARY EMBLEMS (240x240)
 * Custom geometric Art Deco + 1960s NASA vector crests
 */
export function PrimaryEmblem({
  brand,
  tone = "adaptive",
  showGrid = false,
  className = "w-full h-full",
}: EmblemProps) {
  const p = resolvePalette(tone);

  if (brand === "altair") {
    // ALTAIR: Chrysler stepped sunburst arch + swept 45-deg lambda-delta stealth eagle + 8-pt Apollo star + Saturn roll blocks
    const rays = [-60, -45, -30, -15, 15, 30, 45, 60];
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Altair Aeronautics primary emblem">
        {showGrid && <ConstructionOverlay />}
        {/* Stepped Art Deco Ziggurat Outer Frame */}
        <path
          d="M28 44 H44 V28 H196 V44 H212 V196 H196 V212 H44 V196 H28 Z"
          fill="none"
          stroke={p.ink}
          strokeWidth="2.5"
        />
        <path
          d="M35 50 H50 V35 H190 V50 H205 V190 H190 V205 H50 V190 H35 Z"
          fill="none"
          stroke={p.brass}
          strokeWidth="1.2"
        />

        {/* Chrysler Radial Sunburst Crown */}
        {rays.map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = 120 + Math.cos(rad) * 44;
          const y1 = 118 + Math.sin(rad) * 44;
          const x2 = 120 + Math.cos(rad) * 76;
          const y2 = 118 + Math.sin(rad) * 76;
          return (
            <line
              key={deg}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={x2.toFixed(2)}
              y2={y2.toFixed(2)}
              stroke={p.brass}
              strokeWidth={Math.abs(deg) === 15 || Math.abs(deg) === 45 ? "2.4" : "1.4"}
            />
          );
        })}

        {/* Apollo Orbital Horizon Arc */}
        <path
          d="M 56 118 A 64 64 0 0 1 184 118"
          fill="none"
          stroke={p.ink}
          strokeWidth="2"
        />

        {/* Swept Stealth Lambda-Delta Eagle Planform */}
        <polygon
          points="120,46 194,154 156,154 120,108 84,154 46,154"
          fill={p.ink}
        />
        {/* Inner Faceted Wing Relief Cutouts */}
        <polygon
          points="120,62 174,146 156,146 120,96 84,146 66,146"
          fill="none"
          stroke={p.cutout}
          strokeWidth="2"
        />
        {/* Secondary Stepped Art Deco Wing Feathers */}
        <polygon points="88,158 120,120 152,158 138,158 120,136 102,158" fill={p.brass} />

        {/* Central Apollo 8-Point Celestial Calibration Star (Alpha Aquilae) */}
        <polygon
          points="120,76 124,102 150,106 124,110 120,136 116,110 90,106 116,102"
          fill={p.accent}
        />
        <circle cx="120" cy="106" r="4" fill={p.cutout} />

        {/* Saturn V Roll-Pattern Calibration Footer Block */}
        <g transform="translate(64, 174)">
          <rect x="0" y="0" width="112" height="16" fill="none" stroke={p.ink} strokeWidth="1.8" />
          <rect x="0" y="0" width="28" height="8" fill={p.ink} />
          <rect x="56" y="0" width="28" height="8" fill={p.ink} />
          <rect x="28" y="8" width="28" height="8" fill={p.ink} />
          <rect x="84" y="8" width="28" height="8" fill={p.ink} />
        </g>
        {/* Top Vermilion Fiducial Notch */}
        <rect x="116" y="28" width="8" height="10" fill={p.accent} />
      </svg>
    );
  }

  if (brand === "meridian") {
    // MERIDIAN: Stepped Rockefeller ziggurat portal + Hoover Dam celestial star-map orbital ellipses + central brass meridian spire + roll quadrants
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Meridian Defense primary emblem">
        {showGrid && <ConstructionOverlay />}
        {/* Monumental Stepped Ziggurat Archway */}
        <path
          d="M36 204 V68 H52 V50 H72 V34 H168 V50 H188 V68 H204 V204 Z"
          fill="none"
          stroke={p.ink}
          strokeWidth="2.6"
        />
        <path
          d="M44 196 V76 H60 V58 H80 V42 H160 V58 H180 V76 H196 V196 Z"
          fill="none"
          stroke={p.brass}
          strokeWidth="1.25"
        />

        {/* Celestial Meridian Degree Circle */}
        <circle cx="120" cy="122" r="56" fill="none" stroke={p.ink} strokeWidth="2.2" />
        <circle cx="120" cy="122" r="48" fill="none" stroke={p.brass} strokeWidth="1" strokeDasharray="4 4" />

        {/* Dual Inclined Apollo Orbital Trajectory Ellipses */}
        <ellipse
          cx="120"
          cy="122"
          rx="66"
          ry="23"
          transform="rotate(-28 120 122)"
          fill="none"
          stroke={p.ink}
          strokeWidth="2"
        />
        <ellipse
          cx="120"
          cy="122"
          rx="66"
          ry="23"
          transform="rotate(28 120 122)"
          fill="none"
          stroke={p.brass}
          strokeWidth="1.8"
        />

        {/* Equatorial Telemetry Baseline */}
        <line x1="52" y1="122" x2="188" y2="122" stroke={p.ink} strokeWidth="1.6" />

        {/* Central Prime Meridian Spire (Hoover Dam Star-Map Axis) */}
        <polygon points="120,46 128,122 120,192 112,122" fill={p.ink} />
        <polygon points="120,56 124,122 120,178 116,122" fill={p.brass} />

        {/* Orbital Intercept Vector Nodes */}
        <circle cx="120" cy="122" r="9" fill={p.accent} />
        <circle cx="120" cy="122" r="3.5" fill={p.cutout} />
        <circle cx="68" cy="94" r="4" fill={p.accent} />
        <circle cx="172" cy="150" r="4" fill={p.ink} />

        {/* Base Saturn V Calibration Blocks Flanking Meridian Axis */}
        <g transform="translate(54, 182)">
          <rect x="0" y="0" width="44" height="8" fill={p.ink} />
          <rect x="14" y="0" width="16" height="8" fill={p.cutout} />
          <rect x="0" y="0" width="44" height="8" fill="none" stroke={p.ink} strokeWidth="1.4" />
        </g>
        <g transform="translate(142, 182)">
          <rect x="0" y="0" width="44" height="8" fill={p.ink} />
          <rect x="14" y="0" width="16" height="8" fill={p.cutout} />
          <rect x="0" y="0" width="44" height="8" fill="none" stroke={p.ink} strokeWidth="1.4" />
        </g>
      </svg>
    );
  }

  // TALOS: Hoover winged cast-bronze guardian monolith + faceted stealth shield + Saturn V central telemetry column + Vermilion Mach dart
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Talos Industries primary emblem">
      {showGrid && <ConstructionOverlay />}
      {/* Faceted Octagonal Civic Shield Perimeter */}
      <polygon
        points="76,26 164,26 210,72 210,152 120,216 30,152 30,72"
        fill="none"
        stroke={p.ink}
        strokeWidth="2.6"
      />
      <polygon
        points="80,34 160,34 202,76 202,148 120,206 38,148 38,76"
        fill="none"
        stroke={p.brass}
        strokeWidth="1.25"
      />

      {/* Bilateral Hoover-Dam Stepped Bronze Guardian Wings */}
      {/* Left Wing */}
      <polygon points="48,78 104,78 104,166 86,154 86,96 48,96" fill={p.ink} />
      <polygon points="58,104 80,104 80,148 58,132" fill={p.brass} />
      <polygon points="48,112 54,112 54,128 48,124" fill={p.ink} />

      {/* Right Wing */}
      <polygon points="192,78 136,78 136,166 154,154 154,96 192,96" fill={p.ink} />
      <polygon points="182,104 160,104 160,148 182,132" fill={p.brass} />
      <polygon points="192,112 186,112 186,128 192,124" fill={p.ink} />

      {/* Central Supersonic Mach Dart & Saturn V Roll Column */}
      <polygon points="120,42 136,76 120,68 104,76" fill={p.accent} />

      {/* Central Telemetry Monolith Column */}
      <rect x="110" y="78" width="20" height="106" fill="none" stroke={p.ink} strokeWidth="2" />
      <rect x="110" y="78" width="10" height="26" fill={p.ink} />
      <rect x="120" y="104" width="10" height="26" fill={p.ink} />
      <rect x="110" y="130" width="10" height="26" fill={p.ink} />
      <rect x="120" y="156" width="10" height="28" fill={p.ink} />

      {/* Horizontal Apollo Reticle Crossbar */}
      <line x1="68" y1="62" x2="172" y2="62" stroke={p.brass} strokeWidth="1.6" />
      <circle cx="120" cy="130" r="5" fill={p.accent} />
    </svg>
  );
}

/**
 * 2. HORIZONTAL LOCKUPS (520x120)
 * Architectural emblem + custom stepped wordmark + division baseline
 */
export function HorizontalLockup({
  brand,
  tone = "adaptive",
  className = "w-full h-auto",
}: EmblemProps) {
  const p = resolvePalette(tone);

  const meta = {
    altair: {
      word: "ALTAIR",
      sub: "AERONAUTICS CORPORATION",
      code: "SYS // 01",
    },
    meridian: {
      word: "MERIDIAN",
      sub: "DEFENSE SYSTEMS",
      code: "C2 // 02",
    },
    talos: {
      word: "TALOS",
      sub: "HEAVY INDUSTRIES",
      code: "IND // 03",
    },
  }[brand];

  return (
    <svg
      viewBox="0 0 540 120"
      className={className}
      role="img"
      aria-label={`${meta.word} ${meta.sub} horizontal lockup`}
    >
      {/* Left Framed Emblem Box */}
      <g transform="translate(6, 6) scale(0.45)">
        <PrimaryEmblem brand={brand} tone={tone} />
      </g>

      {/* Vertical Architectural Divider with Vermilion Fiducial */}
      <line x1="128" y1="16" x2="128" y2="104" stroke={p.brass} strokeWidth="1.5" />
      <rect x="125" y="16" width="6" height="14" fill={p.accent} />

      {/* Custom Monumental Wordmark */}
      <text
        x="146"
        y="68"
        fill={p.ink}
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="700"
        fontSize="58"
        letterSpacing="8"
      >
        {meta.word}
      </text>

      {/* Stepped Art Deco Rule */}
      <line x1="148" y1="80" x2="524" y2="80" stroke={p.ink} strokeWidth="1.75" />
      <line x1="148" y1="84" x2="468" y2="84" stroke={p.brass} strokeWidth="1" />
      <rect x="476" y="78" width="48" height="5" fill={p.accent} />

      {/* Sub-entity & Telemetry Index */}
      <text
        x="148"
        y="102"
        fill={p.ink}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="12.5"
        letterSpacing="2.8"
      >
        {meta.sub}
      </text>
      <text
        x="524"
        y="102"
        textAnchor="end"
        fill={p.brass}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="500"
        fontSize="11"
        letterSpacing="1.5"
      >
        {meta.code}
      </text>
    </svg>
  );
}

/**
 * 3. AIRFRAME & VEHICLE STENCIL MARKS (440x160)
 * High-contrast MIL-STD / Saturn V roll-block hull markings for drones, airframes & robotic chassis
 */
export function VehicleStencilMark({
  brand,
  tone = "adaptive",
  className = "w-full h-auto",
}: EmblemProps) {
  const p = resolvePalette(tone);

  return (
    <svg
      viewBox="0 0 440 160"
      className={className}
      role="img"
      aria-label={`${brand.toUpperCase()} vehicle hull stencil mark`}
    >
      {/* Corner Fiducial Brackets (Airframe Inspection Zone) */}
      <path d="M12 32 V12 H32" fill="none" stroke={p.ink} strokeWidth="2.5" />
      <path d="M408 12 H428 V32" fill="none" stroke={p.ink} strokeWidth="2.5" />
      <path d="M12 128 V148 H32" fill="none" stroke={p.ink} strokeWidth="2.5" />
      <path d="M408 148 H428 V128" fill="none" stroke={p.ink} strokeWidth="2.5" />

      {/* Left Optical Roll-Calibration Block (Saturn V Heritage) */}
      <g transform="translate(28, 32)">
        <rect x="0" y="0" width="36" height="96" fill="none" stroke={p.ink} strokeWidth="2" />
        <rect x="0" y="0" width="18" height="24" fill={p.ink} />
        <rect x="18" y="24" width="18" height="24" fill={p.ink} />
        <rect x="0" y="48" width="18" height="24" fill={p.ink} />
        <rect x="18" y="72" width="18" height="24" fill={p.ink} />
      </g>

      {/* Brand-Specific Low-Observable Tactical Glyph */}
      {brand === "altair" && (
        <g transform="translate(80, 32)">
          <polygon points="48,6 92,86 68,86 48,50 28,86 4,86" fill={p.ink} />
          {/* Stencil Cut Bridges */}
          <rect x="45" y="4" width="6" height="86" fill={p.cutout} />
          <polygon points="48,22 56,42 48,62 40,42" fill={p.accent} />
        </g>
      )}

      {brand === "meridian" && (
        <g transform="translate(80, 32)">
          <circle cx="48" cy="48" r="38" fill="none" stroke={p.ink} strokeWidth="5" strokeDasharray="52 8" />
          <line x1="4" y1="48" x2="92" y2="48" stroke={p.ink} strokeWidth="3" />
          <polygon points="48,4 55,48 48,92 41,48" fill={p.accent} />
          <circle cx="48" cy="48" r="7" fill={p.cutout} stroke={p.ink} strokeWidth="2.5" />
        </g>
      )}

      {brand === "talos" && (
        <g transform="translate(80, 32)">
          <polygon points="20,10 76,10 92,34 92,66 48,92 4,66 4,34" fill="none" stroke={p.ink} strokeWidth="4.5" />
          <polygon points="22,28 42,28 42,72 22,58" fill={p.ink} />
          <polygon points="74,28 54,28 54,72 74,58" fill={p.ink} />
          <polygon points="48,16 56,34 48,80 40,34" fill={p.accent} />
        </g>
      )}

      {/* Stencil Typography Block */}
      <g transform="translate(190, 36)">
        <text
          x="0"
          y="12"
          fill={p.accent}
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          fontSize="11.5"
          letterSpacing="2.4"
        >
          {brand === "altair"
            ? "NO STEP // LO-AIRFRAME"
            : brand === "meridian"
              ? "C2 NODE // RF-SILENT"
              : "AUTONOMOUS // ARMED BAY"}
        </text>
        <text
          x="0"
          y="62"
          fill={p.ink}
          fontFamily="Barlow Condensed, sans-serif"
          fontWeight="700"
          fontSize="54"
          letterSpacing="6"
        >
          {brand.toUpperCase()}
        </text>
        {/* Stencil Bridges Cut Across Wordmark */}
        <line x1="0" y1="42" x2="220" y2="42" stroke={p.cutout} strokeWidth="2.2" />

        <line x1="0" y1="74" x2="222" y2="74" stroke={p.ink} strokeWidth="2" />
        <text
          x="0"
          y="91"
          fill={p.ink}
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          fontSize="12"
          letterSpacing="2"
        >
          {brand === "altair"
            ? "US // ALT-X01A // BLK-IV"
            : brand === "meridian"
              ? "US // MRDN-ORB // NET-07"
              : "US // TLS-SYS09 // LOT-12"}
        </text>
      </g>
    </svg>
  );
}

/**
 * 4. CIRCULAR MISSION SEALS (260x260)
 * Apollo Mission Patch x Hoover Dam Cast-Bronze Astronomical Medallion
 */
export function MissionSeal({
  brand,
  tone = "adaptive",
  showGrid = false,
  className = "w-full h-full",
}: EmblemProps) {
  const uid = useId();
  const topArcId = `seal-top-${uid}`;
  const bottomArcId = `seal-bot-${uid}`;
  const p = resolvePalette(tone);

  const labels = {
    altair: {
      top: "ALTAIR AERONAUTICS * UNITED STATES",
      bottom: "AUTONOMY * INTELLIGENCE * STEALTH",
      serial: "APOLLO-DECO // SEAL I",
    },
    meridian: {
      top: "MERIDIAN DEFENSE * MISSION CONTROL",
      bottom: "ORBITAL * TACTICAL * AUTONOMOUS",
      serial: "STAR-MAP // SEAL II",
    },
    talos: {
      top: "TALOS HEAVY INDUSTRIES * FOUNDRY 01",
      bottom: "ROBOTICS * COMMAND * DETERRENCE",
      serial: "SENTINEL // SEAL III",
    },
  }[brand];

  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <svg viewBox="0 0 260 260" className={className} role="img" aria-label={`${brand} circular mission seal`}>
      <defs>
        <path id={topArcId} d="M 32,130 A 98,98 0 1,1 228,130" />
        <path id={bottomArcId} d="M 228,130 A 98,98 0 1,1 32,130" />
      </defs>

      {showGrid && <ConstructionOverlay viewBoxSize={260} />}

      {/* Outer Stepped Medallion Rim */}
      <circle cx="130" cy="130" r="122" fill="none" stroke={p.ink} strokeWidth="3" />
      <circle cx="130" cy="130" r="115" fill="none" stroke={p.brass} strokeWidth="1.4" />
      <circle cx="130" cy="130" r="84" fill="none" stroke={p.ink} strokeWidth="2" />
      <circle cx="130" cy="130" r="78" fill="none" stroke={p.brass} strokeWidth="1" />

      {/* 36 Ten-Degree Celestial Compass Ticks */}
      {ticks.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const major = deg % 30 === 0;
        const rInner = major ? 109 : 112;
        const rOuter = 115;
        return (
          <line
            key={deg}
            x1={(130 + Math.cos(rad) * rInner).toFixed(2)}
            y1={(130 + Math.sin(rad) * rInner).toFixed(2)}
            x2={(130 + Math.cos(rad) * rOuter).toFixed(2)}
            y2={(130 + Math.sin(rad) * rOuter).toFixed(2)}
            stroke={major ? p.ink : p.brass}
            strokeWidth={major ? "2" : "1"}
          />
        );
      })}

      {/* Perimeter Curved Inscriptions */}
      <text
        fill={p.ink}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="10.2"
        letterSpacing="2.2"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {labels.top}
        </textPath>
      </text>
      <text
        fill={p.brass}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="9.8"
        letterSpacing="2.1"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          {labels.bottom}
        </textPath>
      </text>

      {/* East/West Vermilion Calibration Diamonds */}
      <polygon points="32,125 37,130 32,135 27,130" fill={p.accent} />
      <polygon points="228,125 233,130 228,135 223,130" fill={p.accent} />

      {/* Inner Apollo Trajectory Vector + Brand Relief */}
      <ellipse
        cx="130"
        cy="130"
        rx="68"
        ry="24"
        transform="rotate(-24 130 130)"
        fill="none"
        stroke={p.brass}
        strokeWidth="1.3"
      />

      {brand === "altair" && (
        <g>
          <polygon points="130,66 180,156 154,156 130,116 106,156 80,156" fill={p.ink} />
          <polygon points="130,86 134,108 156,112 134,116 130,138 126,116 104,112 126,108" fill={p.accent} />
          <rect x="98" y="166" width="64" height="8" fill={p.ink} />
          <rect x="114" y="166" width="16" height="8" fill={p.cutout} />
          <rect x="146" y="166" width="16" height="8" fill={p.cutout} />
        </g>
      )}

      {brand === "meridian" && (
        <g>
          <ellipse
            cx="130"
            cy="130"
            rx="68"
            ry="24"
            transform="rotate(24 130 130)"
            fill="none"
            stroke={p.ink}
            strokeWidth="1.5"
          />
          <line x1="62" y1="130" x2="198" y2="130" stroke={p.ink} strokeWidth="1.4" />
          <polygon points="130,62 138,130 130,198 122,130" fill={p.ink} />
          <circle cx="130" cy="130" r="9" fill={p.accent} />
          <circle cx="130" cy="130" r="3.5" fill={p.cutout} />
        </g>
      )}

      {brand === "talos" && (
        <g>
          <polygon points="74,94 118,94 118,168 98,154 98,110 74,110" fill={p.ink} />
          <polygon points="186,94 142,94 142,168 162,154 162,110 186,110" fill={p.ink} />
          <polygon points="130,64 144,92 130,84 116,92" fill={p.accent} />
          <rect x="123" y="94" width="14" height="80" fill={p.brass} />
          <rect x="123" y="94" width="7" height="26" fill={p.ink} />
          <rect x="130" y="120" width="7" height="26" fill={p.ink} />
          <rect x="123" y="146" width="7" height="28" fill={p.ink} />
        </g>
      )}
    </svg>
  );
}

/**
 * Dispatcher helper for rendering any of the 4 variants cleanly
 */
export function BrandMarkByVariant({
  brand,
  variant,
  tone = "adaptive",
  showGrid = false,
  className,
}: {
  brand: BrandId;
  variant: MarkVariant;
  tone?: MarkTone;
  showGrid?: boolean;
  className?: string;
}) {
  switch (variant) {
    case "emblem":
      return <PrimaryEmblem brand={brand} tone={tone} showGrid={showGrid} className={className} />;
    case "lockup":
      return <HorizontalLockup brand={brand} tone={tone} className={className} />;
    case "stencil":
      return <VehicleStencilMark brand={brand} tone={tone} className={className} />;
    case "seal":
      return <MissionSeal brand={brand} tone={tone} showGrid={showGrid} className={className} />;
  }
}

/**
 * Era Synthesis Architectural Diagrams (1960s NASA vs 1930s American Art Deco)
 */
export function NasaApolloDiagram() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full h-auto"
      role="img"
      aria-label="1960s NASA Saturn V roll pattern and orbital trajectory telemetry diagram"
    >
      {/* Ruled Telemetry Frame */}
      <rect x="8" y="8" width="404" height="184" fill="none" stroke="var(--studio-ink)" strokeWidth="1.6" />
      <line x1="148" y1="8" x2="148" y2="192" stroke="var(--studio-rule-strong)" strokeWidth="1" />

      {/* Left: Saturn V Stage Roll-Calibration Cylinder Schematic */}
      <g transform="translate(28, 24)">
        <rect x="20" y="12" width="56" height="128" fill="none" stroke="var(--studio-ink)" strokeWidth="2" />
        {/* Black & White Optical Tracking Roll Blocks */}
        <rect x="20" y="12" width="14" height="32" fill="var(--studio-ink)" />
        <rect x="48" y="12" width="14" height="32" fill="var(--studio-ink)" />
        <rect x="34" y="56" width="14" height="28" fill="var(--studio-ink)" />
        <rect x="62" y="56" width="14" height="28" fill="var(--studio-ink)" />
        <rect x="20" y="96" width="28" height="44" fill="var(--studio-ink)" />
        <line x1="8" y1="56" x2="88" y2="56" stroke="var(--studio-accent)" strokeWidth="1.5" />
        <text
          x="48"
          y="156"
          textAnchor="middle"
          fill="var(--studio-ink)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="600"
        >
          STAGE S-II ROLL
        </text>
      </g>

      {/* Right: Lunar/Orbital Trans-Injection Trajectory & Reticle */}
      <g transform="translate(168, 24)">
        <circle cx="60" cy="76" r="38" fill="none" stroke="var(--studio-ink)" strokeWidth="1.5" />
        <circle cx="196" cy="48" r="16" fill="none" stroke="var(--studio-brass)" strokeWidth="1.5" />
        {/* Free-Return Figure-8 Trajectory */}
        <path
          d="M 60,38 C 122,22 164,74 196,64 C 220,57 220,35 196,32 C 156,28 112,118 60,114"
          fill="none"
          stroke="var(--studio-accent)"
          strokeWidth="2"
        />
        {/* Optical Reticle Crosshair */}
        <line x1="22" y1="76" x2="98" y2="76" stroke="var(--studio-ink)" strokeWidth="1" />
        <line x1="60" y1="38" x2="60" y2="114" stroke="var(--studio-ink)" strokeWidth="1" />
        <circle cx="60" cy="76" r="4" fill="var(--studio-accent)" />
        <text
          x="4"
          y="14"
          fill="var(--studio-muted)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
        >
          FIG 1.1 // APOLLO TLI TRAJECTORY & RETICLE
        </text>
        <text
          x="4"
          y="156"
          fill="var(--studio-ink)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="600"
        >
          AZIMUTH 072.0 DEG // DELTA-V +3,050 M/S
        </text>
      </g>
    </svg>
  );
}

export function ArtDecoMonumentDiagram() {
  const burstAngles = [-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75];
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full h-auto"
      role="img"
      aria-label="1930s American Art Deco stepped ziggurat elevation and celestial sunburst diagram"
    >
      {/* Stepped Double-Rule Architectural Border */}
      <rect x="8" y="8" width="404" height="184" fill="none" stroke="var(--studio-ink)" strokeWidth="1.6" />
      <rect x="13" y="13" width="394" height="174" fill="none" stroke="var(--studio-brass)" strokeWidth="1" />

      {/* Chrysler Sunburst Rays */}
      {burstAngles.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const x1 = 210 + Math.cos(rad) * 34;
        const y1 = 152 + Math.sin(rad) * 34;
        const x2 = 210 + Math.cos(rad) * 116;
        const y2 = 152 + Math.sin(rad) * 116;
        return (
          <line
            key={deg}
            x1={x1.toFixed(2)}
            y1={Math.max(22, y1).toFixed(2)}
            x2={x2.toFixed(2)}
            y2={Math.max(22, y2).toFixed(2)}
            stroke="var(--studio-brass)"
            strokeWidth={deg % 30 === 0 ? "2" : "1"}
          />
        );
      })}

      {/* Stepped Ziggurat Monument Elevation (Rockefeller / Hoover Pylon) */}
      <path
        d="M 118,166 V 134 H 146 V 104 H 174 V 72 H 196 V 42 H 224 V 72 H 246 V 104 H 274 V 134 H 302 V 166 Z"
        fill="var(--studio-surface)"
        stroke="var(--studio-ink)"
        strokeWidth="2.2"
      />
      <path
        d="M 156,166 V 116 H 184 V 84 H 203 V 54 H 217 V 84 H 236 V 116 H 264 V 166"
        fill="none"
        stroke="var(--studio-brass)"
        strokeWidth="1.4"
      />
      <polygon points="210,30 216,58 210,166 204,58" fill="var(--studio-accent)" />

      <text
        x="24"
        y="32"
        fill="var(--studio-muted)"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9.5"
      >
        FIG 1.2 // STEPPED ZIGGURAT & SUNBURST RATIO
      </text>
      <text
        x="210"
        y="181"
        textAnchor="middle"
        fill="var(--studio-ink)"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9.5"
        fontWeight="600"
      >
        BILATERAL SYMMETRY // 4PX ARCHITECTURAL SETBACKS
      </text>
    </svg>
  );
}
