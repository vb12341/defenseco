import { useId } from "react";
import { SOVEREIGN_IDENTITIES, type BrandId } from "../data/brands";

export type HeraldrySurface = "obsidian" | "limestone";

interface CrestColors {
  ground: string;
  bronze: string;
  brass: string;
  ink: string;
  rule: string;
  vermilion: string;
}

function getColors(surface: HeraldrySurface): CrestColors {
  if (surface === "limestone") {
    return {
      ground: "#F2EFE9",
      bronze: "#7A5C22",
      brass: "#060709",
      ink: "#060709",
      rule: "#B7AFA0",
      vermilion: "#D9381E",
    };
  }
  return {
    ground: "#060709",
    bronze: "#C5A059",
    brass: "#E2C381",
    ink: "#F2EFE9",
    rule: "#2A3342",
    vermilion: "#D9381E",
  };
}

/**
 * Heroic 420x420 Sculptural Multi-Layered Art Deco & Apollo Heraldic Crests
 */
export function SovereignCrest({
  brand,
  surface = "obsidian",
  className = "w-full h-full",
}: {
  brand: BrandId;
  surface?: HeraldrySurface;
  className?: string;
}) {
  const c = getColors(surface);

  // 72 five-degree compass ticks
  const compassTicks = Array.from({ length: 72 }, (_, i) => i * 5);

  if (brand === "vanguard") {
    const sunburstAngles = [-75, -60, -45, -30, -15, 15, 30, 45, 60, 75];
    const featherSteps = [0, 1, 2, 3, 4, 5, 6];

    return (
      <svg
        viewBox="0 0 420 420"
        className={className}
        role="img"
        aria-label="Vanguard Astronautics sculptural cast-bronze Art Deco eagle and spire crest"
      >
        {/* Outer Stepped Art Deco Ziggurat Architectural Frame */}
        <path
          d="M 34,66 H 50 V 50 H 66 V 34 H 354 V 50 H 370 V 66 H 386 V 354 H 370 V 370 H 354 V 386 H 66 V 370 H 50 V 354 H 34 Z"
          fill="none"
          stroke={c.bronze}
          strokeWidth="2.2"
        />
        <path
          d="M 44,74 H 58 V 58 H 74 V 44 H 346 V 58 H 362 V 74 H 376 V 346 H 362 V 362 H 346 V 376 H 74 V 362 H 58 V 346 H 44 Z"
          fill="none"
          stroke={c.rule}
          strokeWidth="1"
        />

        {/* Four Corner Precision Datum Crosshairs */}
        {[
          [64, 64],
          [356, 64],
          [64, 356],
          [356, 356],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} stroke={c.bronze} strokeWidth="1.2">
            <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
            <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
          </g>
        ))}

        {/* Concentric 72-Tick Orbital Reticle Ring */}
        <circle cx="210" cy="204" r="142" fill="none" stroke={c.rule} strokeWidth="1" />
        <circle cx="210" cy="204" r="132" fill="none" stroke={c.bronze} strokeWidth="1.2" opacity="0.65" />
        {compassTicks.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const major = deg % 30 === 0;
          const r1 = major ? 132 : 137;
          const r2 = 142;
          return (
            <line
              key={deg}
              x1={(210 + Math.cos(rad) * r1).toFixed(2)}
              y1={(204 + Math.sin(rad) * r1).toFixed(2)}
              x2={(210 + Math.cos(rad) * r2).toFixed(2)}
              y2={(204 + Math.sin(rad) * r2).toFixed(2)}
              stroke={major ? c.brass : c.bronze}
              strokeWidth={major ? "1.8" : "0.8"}
              opacity={major ? "0.95" : "0.55"}
            />
          );
        })}

        {/* Chrysler Nirosta Nested Sunburst Crown */}
        <path d="M 118,184 A 92,92 0 0,1 302,184" fill="none" stroke={c.bronze} strokeWidth="2" />
        <path d="M 138,184 A 72,72 0 0,1 282,184" fill="none" stroke={c.brass} strokeWidth="1.2" />
        {sunburstAngles.map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const inner = 52;
          const outer = deg % 30 === 0 ? 122 : 104;
          const x1 = 210 + Math.cos(rad) * inner;
          const y1 = 188 + Math.sin(rad) * inner;
          const x2 = 210 + Math.cos(rad) * outer;
          const y2 = 188 + Math.sin(rad) * outer;
          return (
            <line
              key={deg}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={x2.toFixed(2)}
              y2={y2.toFixed(2)}
              stroke={deg % 30 === 0 ? c.brass : c.bronze}
              strokeWidth={deg % 30 === 0 ? "2.2" : "1.1"}
            />
          );
        })}

        {/* Multi-Feathered 30°/45° Federal Moderne Spread Eagle Wings (7 Beveled Blades Per Side) */}
        {featherSteps.map((idx) => {
          // Left Wing Feather Blade
          const lxOuter = 48 + idx * 18;
          const lxInner = lxOuter + 14;
          const lyTop = 148 + idx * 10;
          const lyBot = 224 + idx * 11;
          // Right Wing Mirrored Feather Blade
          const rxOuter = 372 - idx * 18;
          const rxInner = rxOuter - 14;

          return (
            <g key={idx}>
              <polygon
                points={`${lxOuter},${lyTop} ${lxInner},${lyTop + 8} ${lxInner},${lyBot} ${lxOuter},${lyBot - 12}`}
                fill={idx % 2 === 0 ? c.bronze : c.brass}
              />
              <line
                x1={lxOuter + 1}
                y1={lyTop + 1}
                x2={lxOuter + 1}
                y2={lyBot - 13}
                stroke={c.brass}
                strokeWidth="1"
              />
              <polygon
                points={`${rxOuter},${lyTop} ${rxInner},${lyTop + 8} ${rxInner},${lyBot} ${rxOuter},${lyBot - 12}`}
                fill={idx % 2 === 0 ? c.bronze : c.brass}
              />
              <line
                x1={rxOuter - 1}
                y1={lyTop + 1}
                x2={rxOuter - 1}
                y2={lyBot - 13}
                stroke={c.brass}
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Upper Swept Leading-Edge Wing Shoulders (45-Degree Aerodynamic Crest) */}
        <polygon points="44,142 178,182 178,196 58,160" fill={c.brass} />
        <polygon points="376,142 242,182 242,196 362,160" fill={c.brass} />

        {/* Central Fluted Heraldic Shield (5 Vertical Architectural Ribs) */}
        <polygon
          points="172,180 248,180 248,266 210,308 172,266"
          fill={c.ground}
          stroke={c.brass}
          strokeWidth="2.4"
        />
        {[-24, -12, 0, 12, 24].map((dx) => (
          <line
            key={dx}
            x1={210 + dx}
            y1="186"
            x2={210 + dx}
            y2={292 - Math.abs(dx) * 1.1}
            stroke={c.bronze}
            strokeWidth="3.5"
          />
        ))}

        {/* Central Fluted Orbital Ascent Spire (Split by Launch Channel) */}
        <polygon points="210,44 224,180 212,180 212,62" fill={c.brass} />
        <polygon points="210,44 196,180 208,180 208,62" fill={c.bronze} />

        {/* International Vermilion Mach-5 Apex Vector & Core Node */}
        <polygon points="210,36 225,84 210,72 195,84" fill={c.vermilion} />
        <polygon points="210,212 222,232 210,252 198,232" fill={c.vermilion} />

        {/* Saturn V Photogrammetric Roll-Calibration Base Plinth */}
        <g transform="translate(114, 326)">
          <rect x="0" y="0" width="192" height="22" fill={c.ground} stroke={c.bronze} strokeWidth="2" />
          <rect x="0" y="0" width="36" height="11" fill={c.ink} />
          <rect x="60" y="0" width="24" height="11" fill={c.ink} />
          <rect x="108" y="0" width="24" height="11" fill={c.ink} />
          <rect x="156" y="0" width="36" height="11" fill={c.ink} />
          <rect x="36" y="11" width="24" height="11" fill={c.bronze} />
          <rect x="84" y="11" width="24" height="11" fill={c.vermilion} />
          <rect x="132" y="11" width="24" height="11" fill={c.bronze} />
        </g>
      </svg>
    );
  }

  if (brand === "columbia") {
    // Hoover Dam Winged Figures of the Republic (Soaring Vertical 9-Feather Wings) + Celestial Star Map
    const wingColumns = [0, 1, 2, 3, 4, 5, 6, 7];

    return (
      <svg
        viewBox="0 0 420 420"
        className={className}
        role="img"
        aria-label="Columbia Sovereign Systems Hoover Dam winged guardian and celestial star-map crest"
      >
        {/* Stepped Rockefeller Sanctuary Arch */}
        <path
          d="M 48,376 V 96 H 72 V 72 H 100 V 48 H 320 V 72 H 348 V 96 H 372 V 376 Z"
          fill="none"
          stroke={c.bronze}
          strokeWidth="2.2"
        />
        <path
          d="M 58,366 V 106 H 82 V 82 H 110 V 58 H 310 V 82 H 338 V 106 H 362 V 366 Z"
          fill="none"
          stroke={c.rule}
          strokeWidth="1"
        />

        {/* Hoover Dam Terrazzo Star-Map Degree Circle & Inclined Apollo Orbits */}
        <circle cx="210" cy="214" r="126" fill="none" stroke={c.rule} strokeWidth="1.2" />
        <circle cx="210" cy="214" r="116" fill="none" stroke={c.bronze} strokeWidth="1.4" strokeDasharray="6 4" />

        <ellipse
          cx="210"
          cy="214"
          rx="136"
          ry="44"
          transform="rotate(-28 210 214)"
          fill="none"
          stroke={c.brass}
          strokeWidth="1.8"
        />
        <ellipse
          cx="210"
          cy="214"
          rx="136"
          ry="44"
          transform="rotate(28 210 214)"
          fill="none"
          stroke={c.bronze}
          strokeWidth="1.8"
        />

        {/* Twin Soaring Vertical Guardian Wings (Hoover Dam 30-ft Bronze Winged Figures Silhouette) */}
        {wingColumns.map((idx) => {
          // Left Vertical Wing Rib
          const lx = 78 + idx * 12;
          const yTop = 76 + idx * 14;
          const yBot = 298 - (7 - idx) * 8;
          // Right Mirrored Vertical Wing Rib
          const rx = 342 - idx * 12;

          return (
            <g key={idx}>
              <polygon
                points={`${lx},${yTop} ${lx + 9},${yTop + 10} ${lx + 9},${yBot} ${lx},${yBot - 8}`}
                fill={idx % 2 === 0 ? c.bronze : c.brass}
              />
              <polygon
                points={`${rx},${yTop} ${rx - 9},${yTop + 10} ${rx - 9},${yBot} ${rx},${yBot - 8}`}
                fill={idx % 2 === 0 ? c.bronze : c.brass}
              />
            </g>
          );
        })}

        {/* Central Stepped Ziggurat Spire & Celestial Meridian Axis */}
        <polygon points="210,42 226,318 212,318 212,58" fill={c.brass} />
        <polygon points="210,42 194,318 208,318 208,58" fill={c.bronze} />

        {/* Sovereign Starburst Medallion at Orbital Intersection */}
        <circle cx="210" cy="202" r="34" fill={c.ground} stroke={c.brass} strokeWidth="2.2" />
        <polygon
          points="210,162 217,194 250,202 217,210 210,242 203,210 170,202 203,194"
          fill={c.brass}
        />
        <polygon
          points="184,176 206,196 236,176 216,202 236,228 210,208 184,228 204,202"
          fill={c.bronze}
        />
        <circle cx="210" cy="202" r="9" fill={c.vermilion} />
        <circle cx="210" cy="202" r="3.5" fill={c.ground} />

        {/* Orbital Waypoint Datum Nodes */}
        <circle cx="92" cy="152" r="5" fill={c.vermilion} />
        <circle cx="328" cy="276" r="5" fill={c.brass} />

        {/* Two-Band Saturn V Photogrammetric Civic Pedestal */}
        <g transform="translate(106, 326)">
          <rect x="0" y="0" width="208" height="26" fill={c.ground} stroke={c.bronze} strokeWidth="2" />
          <rect x="0" y="0" width="208" height="8" fill={c.ink} />
          <rect x="52" y="0" width="26" height="8" fill={c.ground} />
          <rect x="130" y="0" width="26" height="8" fill={c.ground} />
          <rect x="0" y="16" width="208" height="10" fill={c.bronze} />
          <rect x="88" y="16" width="32" height="10" fill={c.vermilion} />
        </g>
      </svg>
    );
  }

  // HYPERION: Stepped Octagonal Titanium Vault Bezel + 13-Rib Fluted Stealth Delta Monolith + Solar Radar Crown
  const solarRays = Array.from({ length: 13 }, (_, i) => -90 + i * 15);
  const deltaRibs = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="img"
      aria-label="Hyperion Heavy Industries octagonal titanium vault and fluted stealth delta crest"
    >
      {/* Heavy Octagonal Bunker / Builder's Plaque Bezel */}
      <polygon
        points="122,32 298,32 388,122 388,298 298,388 122,388 32,298 32,122"
        fill="none"
        stroke={c.bronze}
        strokeWidth="2.6"
      />
      <polygon
        points="128,44 292,44 376,128 376,292 292,376 128,376 44,292 44,128"
        fill="none"
        stroke={c.brass}
        strokeWidth="1.1"
      />

      {/* Azimuth Calibration Circle */}
      <circle cx="210" cy="210" r="146" fill="none" stroke={c.rule} strokeWidth="1" />
      {compassTicks.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const major = deg % 15 === 0;
        const r1 = major ? 138 : 142;
        return (
          <line
            key={deg}
            x1={(210 + Math.cos(rad) * r1).toFixed(2)}
            y1={(210 + Math.sin(rad) * r1).toFixed(2)}
            x2={(210 + Math.cos(rad) * 146).toFixed(2)}
            y2={(210 + Math.sin(rad) * 146).toFixed(2)}
            stroke={major ? c.bronze : c.rule}
            strokeWidth={major ? "1.6" : "0.8"}
          />
        );
      })}

      {/* 15-Degree High-Observation Titan Solar Radar Sunburst */}
      {solarRays.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const x1 = 210 + Math.cos(rad) * 48;
        const y1 = 196 + Math.sin(rad) * 48;
        const x2 = 210 + Math.cos(rad) * 124;
        const y2 = 196 + Math.sin(rad) * 124;
        return (
          <line
            key={deg}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke={deg % 30 === 0 ? c.brass : c.bronze}
            strokeWidth={deg % 30 === 0 ? "2.2" : "1.1"}
            opacity="0.85"
          />
        );
      })}

      {/* Swept 45-Degree Stealth Lambda-Delta Planform Sculpted from 13 Fluted Titanium/Bronze Blades */}
      <polygon
        points="210,74 364,274 294,274 210,214 126,274 56,274"
        fill={c.ground}
        stroke={c.brass}
        strokeWidth="2.4"
      />
      {deltaRibs.map((n) => {
        if (n === 0) return null;
        const abs = Math.abs(n);
        const dir = Math.sign(n);
        const xStart = 210 + dir * (14 + (abs - 1) * 22);
        const yTop = 94 + abs * 24;
        const yBot = 266;
        return (
          <polygon
            key={n}
            points={`${xStart},${yTop} ${xStart + dir * 14},${yTop + 18} ${xStart + dir * 14},${yBot} ${xStart},${yBot}`}
            fill={abs % 2 === 1 ? c.bronze : c.brass}
          />
        );
      })}

      {/* Central Saturn V Photogrammetric Booster Monolith */}
      <rect x="196" y="88" width="28" height="218" fill={c.ground} stroke={c.brass} strokeWidth="2.2" />
      <rect x="196" y="88" width="14" height="44" fill={c.ink} />
      <rect x="210" y="132" width="14" height="44" fill={c.ink} />
      <rect x="196" y="176" width="14" height="44" fill={c.ink} />
      <rect x="210" y="220" width="14" height="44" fill={c.ink} />
      <rect x="196" y="264" width="28" height="42" fill={c.bronze} />

      {/* Hypersonic International Vermilion Shockwave Chevron */}
      <polygon points="210,48 242,102 210,84 178,102" fill={c.vermilion} />
      <polygon points="154,324 266,324 252,340 168,340" fill={c.ink} />
      <rect x="194" y="324" width="32" height="16" fill={c.vermilion} />
    </svg>
  );
}

/**
 * Sovereign Circular Cast-Bronze Vault Medallion Seal (300x300)
 */
export function SovereignSeal({
  brand,
  surface = "obsidian",
  className = "w-full h-full",
}: {
  brand: BrandId;
  surface?: HeraldrySurface;
  className?: string;
}) {
  const uid = useId();
  const topId = `monolith-seal-top-${uid}`;
  const botId = `monolith-seal-bot-${uid}`;
  const c = getColors(surface);
  const info = SOVEREIGN_IDENTITIES[brand];
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

  return (
    <svg viewBox="0 0 300 300" className={className} role="img" aria-label={`${info.fullName} sovereign medallion seal`}>
      <defs>
        <path id={topId} d="M 36,150 A 114,114 0 1,1 264,150" />
        <path id={botId} d="M 264,150 A 114,114 0 1,1 36,150" />
      </defs>

      <circle cx="150" cy="150" r="144" fill={c.ground} stroke={c.bronze} strokeWidth="3" />
      <circle cx="150" cy="150" r="136" fill="none" stroke={c.brass} strokeWidth="1.2" />
      <circle cx="150" cy="150" r="98" fill="none" stroke={c.bronze} strokeWidth="2" />

      {ticks.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const major = deg % 30 === 0;
        const r1 = major ? 128 : 132;
        return (
          <line
            key={deg}
            x1={(150 + Math.cos(rad) * r1).toFixed(2)}
            y1={(150 + Math.sin(rad) * r1).toFixed(2)}
            x2={(150 + Math.cos(rad) * 136).toFixed(2)}
            y2={(150 + Math.sin(rad) * 136).toFixed(2)}
            stroke={major ? c.brass : c.bronze}
            strokeWidth={major ? "2" : "0.9"}
          />
        );
      })}

      <text
        fill={c.brass}
        fontFamily="Jost, sans-serif"
        fontWeight="600"
        fontSize="11.2"
        letterSpacing="3.4"
      >
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          {info.sealTopInscription}
        </textPath>
      </text>

      <text
        fill={c.bronze}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="10"
        letterSpacing="2.6"
      >
        <textPath href={`#${botId}`} startOffset="50%" textAnchor="middle">
          {info.sealBottomInscription}
        </textPath>
      </text>

      <polygon points="36,144 42,150 36,156 30,150" fill={c.vermilion} />
      <polygon points="264,144 270,150 264,156 258,150" fill={c.vermilion} />

      {/* Nested Crest Relief Inside Medallion */}
      <g transform="translate(62, 62) scale(0.42)">
        <SovereignCrest brand={brand} surface={surface} />
      </g>
    </svg>
  );
}

/**
 * Operational Horizontal Lockup (for Letterhead MSC Form 29 & Navigation)
 */
export function SovereignHorizontalLockup({
  brand,
  surface = "obsidian",
  className = "w-full h-auto",
}: {
  brand: BrandId;
  surface?: HeraldrySurface;
  className?: string;
}) {
  const c = getColors(surface);
  const info = SOVEREIGN_IDENTITIES[brand];

  return (
    <svg
      viewBox="0 0 600 120"
      className={className}
      role="img"
      aria-label={`${info.legalTitle} horizontal lockup`}
    >
      <g transform="translate(4, 4) scale(0.266)">
        <SovereignCrest brand={brand} surface={surface} />
      </g>

      {/* Architectural Bronze Rule + Vermilion Datum */}
      <line x1="132" y1="14" x2="132" y2="106" stroke={c.bronze} strokeWidth="1.8" />
      <rect x="129" y="14" width="6" height="16" fill={c.vermilion} />

      {/* Wide-Tracked Futura/Jost Sovereign Wordmark */}
      <text
        x="154"
        y="66"
        fill={c.ink}
        fontFamily="Jost, sans-serif"
        fontWeight="700"
        fontSize="46"
        letterSpacing="11"
      >
        {info.name}
      </text>

      <line x1="154" y1="80" x2="588" y2="80" stroke={c.bronze} strokeWidth="1.4" />
      <rect x="536" y="77" width="52" height="6" fill={c.vermilion} />

      <text
        x="154"
        y="101"
        fill={c.bronze}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="11.5"
        letterSpacing="2.4"
      >
        {info.directorateSubtitle}
      </text>
    </svg>
  );
}

/**
 * Mach-5 Low-Observable Hull & Fuselage Stencil Plate (540x180)
 */
export function HullStencilPlate({
  brand,
  className = "w-full h-auto",
}: {
  brand: BrandId;
  className?: string;
}) {
  const info = SOVEREIGN_IDENTITIES[brand];

  return (
    <svg
      viewBox="0 0 540 180"
      className={className}
      role="img"
      aria-label={`${info.name} Mach-5 hull stencil`}
    >
      <rect x="2" y="2" width="536" height="176" fill="#080A0E" stroke="#263040" strokeWidth="1.5" />

      {/* Corner Fiducial Brackets */}
      <path d="M 16,38 V 16 H 38" fill="none" stroke="#C5A059" strokeWidth="2" />
      <path d="M 502,16 H 524 V 38" fill="none" stroke="#C5A059" strokeWidth="2" />
      <path d="M 16,142 V 164 H 38" fill="none" stroke="#C5A059" strokeWidth="2" />
      <path d="M 502,164 H 524 V 142" fill="none" stroke="#C5A059" strokeWidth="2" />

      {/* Left Saturn V Photogrammetric Roll Block */}
      <g transform="translate(32, 34)">
        <rect x="0" y="0" width="38" height="112" fill="none" stroke="#F2EFE9" strokeWidth="1.6" />
        <rect x="0" y="0" width="19" height="28" fill="#F2EFE9" />
        <rect x="19" y="28" width="19" height="28" fill="#F2EFE9" />
        <rect x="0" y="56" width="19" height="28" fill="#F2EFE9" />
        <rect x="19" y="84" width="19" height="28" fill="#D9381E" />
      </g>

      {/* Simplified High-Visibility Airframe Crest */}
      <g transform="translate(86, 26) scale(0.305)">
        <SovereignCrest brand={brand} surface="obsidian" />
      </g>

      {/* Airframe Stencil Lettering */}
      <g transform="translate(232, 42)">
        <text
          x="0"
          y="12"
          fill="#D9381E"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          fontSize="11"
          letterSpacing="2.8"
        >
          NO STEP // LO-SKIN // {info.airframeCallsign}
        </text>
        <text
          x="0"
          y="68"
          fill="#F2EFE9"
          fontFamily="Antonio, sans-serif"
          fontWeight="700"
          fontSize="58"
          letterSpacing="9"
        >
          {info.name}
        </text>
        {/* Stencil Cut Line */}
        <line x1="0" y1="45" x2="278" y2="45" stroke="#080A0E" strokeWidth="2.6" />
        <line x1="0" y1="82" x2="276" y2="82" stroke="#C5A059" strokeWidth="1.5" />
        <text
          x="0"
          y="102"
          fill="#9BA3AE"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="500"
          fontSize="12"
          letterSpacing="2.4"
        >
          {info.hullStencil}
        </text>
      </g>
    </svg>
  );
}

/**
 * Full-Width NASA S-66-6048 Inspired Orbital & Multi-Domain Trajectory Schematic
 */
export function ApolloTrajectorySchematic({ activeBrand }: { activeBrand: BrandId }) {
  const info = SOVEREIGN_IDENTITIES[activeBrand];

  return (
    <svg
      viewBox="0 0 1200 430"
      className="w-full h-auto"
      role="img"
      aria-label="NASA S-66-6048 inspired multi-domain orbital and autonomous intercept trajectory plot"
    >
      {/* Outer MSC Form 29 Spec Border */}
      <rect x="12" y="12" width="1176" height="406" fill="#07090D" stroke="#263040" strokeWidth="1.5" />
      <line x1="12" y1="54" x2="1188" y2="54" stroke="#263040" strokeWidth="1" />
      <line x1="340" y1="12" x2="340" y2="54" stroke="#263040" strokeWidth="1" />
      <line x1="840" y1="12" x2="840" y2="54" stroke="#263040" strokeWidth="1" />

      {/* Top Metadata Strip */}
      <text
        x="32"
        y="38"
        fill="#C5A059"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="12"
        letterSpacing="2.4"
      >
        DCO S-66-6048 // NOMINAL MISSION PROFILE
      </text>
      <text
        x="360"
        y="38"
        fill="#F2EFE9"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="500"
        fontSize="12"
        letterSpacing="2"
      >
        PRIME: {info.legalTitle}
      </text>
      <text
        x="1168"
        y="38"
        textAnchor="end"
        fill="#D9381E"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
        fontSize="12"
        letterSpacing="2.2"
      >
        VECTOR LOCK // GO
      </text>

      {/* Subtle Coordinate Crosshairs Across Field */}
      {[220, 480, 740, 1000].map((gx) =>
        [140, 260, 360].map((gy) => (
          <g key={`${gx}-${gy}`} stroke="#2A3342" strokeWidth="1">
            <line x1={gx - 5} y1={gy} x2={gx + 5} y2={gy} />
            <line x1={gx} y1={gy - 5} x2={gx} y2={gy + 5} />
          </g>
        )),
      )}

      {/* Hatched Keep-Out / Solar Reference Datum (Authentic S-66-6048 Motif) */}
      <g transform="translate(560, 118)">
        <circle cx="0" cy="0" r="26" fill="none" stroke="#5A6472" strokeWidth="1.2" />
        {[-16, -8, 0, 8, 16].map((dy) => (
          <line key={dy} x1="-18" y1={dy - 6} x2="18" y2={dy + 6} stroke="#5A6472" strokeWidth="1" />
        ))}
        <text
          x="38"
          y="4"
          fill="#9BA3AE"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
          letterSpacing="1.8"
        >
          DENIED RF / SOLAR DATUM
        </text>
      </g>

      {/* Left: Earth / Forward Operating Departure Orbit */}
      <g transform="translate(196, 268)">
        <circle cx="0" cy="0" r="78" fill="none" stroke="#C5A059" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="54" fill="#0D1118" stroke="#F2EFE9" strokeWidth="1.6" />
        <line x1="-94" y1="0" x2="94" y2="0" stroke="#2A3342" strokeWidth="1" />
        <line x1="0" y1="-94" x2="0" y2="94" stroke="#2A3342" strokeWidth="1" />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#F2EFE9"
          fontFamily="Jost, sans-serif"
          fontWeight="600"
          fontSize="12"
          letterSpacing="3"
        >
          LAUNCH DATUM
        </text>
      </g>

      {/* Right: Cislunar / Contested Objective Capture Ellipses */}
      <g transform="translate(972, 182)">
        <ellipse
          cx="0"
          cy="0"
          rx="112"
          ry="58"
          transform="rotate(-16)"
          fill="none"
          stroke="#C5A059"
          strokeWidth="1.6"
        />
        <circle cx="0" cy="0" r="34" fill="#0D1118" stroke="#F2EFE9" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="6" fill="#D9381E" />
        <text
          x="0"
          y="58"
          textAnchor="middle"
          fill="#C5A059"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
          letterSpacing="1.8"
        >
          TERMINAL CUSTODY ORBIT
        </text>
      </g>

      {/* Dashed Contingency / Autonomous Free-Return Trajectory */}
      <path
        d="M 258,218 C 460,92 740,76 998,128 C 1084,145 1088,224 988,242 C 742,286 488,366 254,322"
        fill="none"
        stroke="#5A6472"
        strokeWidth="1.6"
        strokeDasharray="7 6"
      />

      {/* Primary International Vermilion Powered / Hypersonic Trajectory Curve */}
      <path
        d="M 272,250 C 480,248 696,124 938,176"
        fill="none"
        stroke="#D9381E"
        strokeWidth="3.2"
      />

      {/* Orthogonal 90/45-Degree Leader Callouts + 3px Waypoint Nodes */}
      {/* Waypoint 1 */}
      <circle cx="272" cy="250" r="4.5" fill="#D9381E" />
      <polyline points="272,250 302,298 438,298" fill="none" stroke="#F2EFE9" strokeWidth="1" />
      <text x="308" y="291" fill="#F2EFE9" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" letterSpacing="1.5">
        01 // TRANS-INJECTION BURN
      </text>

      {/* Waypoint 2 */}
      <circle cx="598" cy="188" r="4.5" fill="#E2C381" />
      <polyline points="598,188 634,234 804,234" fill="none" stroke="#C5A059" strokeWidth="1" />
      <text x="640" y="227" fill="#E2C381" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" letterSpacing="1.5">
        02 // CELESTIAL SWARM HANDOFF
      </text>

      {/* Waypoint 3 */}
      <circle cx="848" cy="160" r="4.5" fill="#D9381E" />
      <polyline points="848,160 812,106 672,106" fill="none" stroke="#D9381E" strokeWidth="1" />
      <text x="674" y="99" fill="#D9381E" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" letterSpacing="1.5">
        03 // SILENT OPTICAL LOCK
      </text>

      {/* Bottom Saturn V Photogrammetric Calibration Scale */}
      <g transform="translate(32, 388)">
        <rect x="0" y="0" width="64" height="8" fill="#F2EFE9" />
        <rect x="80" y="0" width="32" height="8" fill="#C5A059" />
        <rect x="128" y="0" width="96" height="8" fill="#F2EFE9" />
        <rect x="240" y="0" width="24" height="8" fill="#D9381E" />
        <text x="284" y="8" fill="#9BA3AE" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" letterSpacing="2">
          SCALE 1:10,000 // ZERO GPS DEPENDENCY // ALL NUMERALS TABULAR
        </text>
      </g>
    </svg>
  );
}
