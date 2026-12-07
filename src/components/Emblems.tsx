import type { IdentityId } from '../data/identities';

interface EmblemProps {
  id: IdentityId;
  tone?: 'on-light' | 'on-cobalt' | 'on-dark' | 'steel-enamel' | 'watermark';
  size?: number;
  className?: string;
}

function getPalette(tone: NonNullable<EmblemProps['tone']>) {
  switch (tone) {
    case 'on-cobalt':
      return {
        primary: '#F7F7F5',
        secondary: '#C8CFD6',
        accent: '#E0351B',
        cutout: '#14365D',
        grid: 'rgba(247, 247, 245, 0.24)',
      };
    case 'on-dark':
      return {
        primary: '#F7F7F5',
        secondary: '#8E96A0',
        accent: '#E0351B',
        cutout: '#0A0B0D',
        grid: 'rgba(247, 247, 245, 0.2)',
      };
    case 'steel-enamel':
      return {
        primary: '#0A0B0D',
        secondary: '#434A54',
        accent: '#E0351B',
        cutout: '#D6DBE0',
        grid: 'rgba(10, 11, 13, 0.2)',
      };
    case 'watermark':
      return {
        primary: '#0A0B0D',
        secondary: '#0A0B0D',
        accent: '#0A0B0D',
        cutout: '#F7F7F5',
        grid: '#0A0B0D',
      };
    case 'on-light':
    default:
      return {
        primary: '#0A0B0D',
        secondary: '#56606B',
        accent: '#E0351B',
        cutout: '#F7F7F5',
        grid: 'rgba(10, 11, 13, 0.16)',
      };
  }
}

export function ApolloModerneSpireMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="spire-mark"
    >
      <polygon points="32,2 37,24 48,32 39,32 35,18 32,6 29,18 25,32 16,32 27,24" fill="currentColor" />
      <polygon points="10,38 54,38 48,44 16,44" fill="currentColor" />
      <polygon points="18,48 46,48 42,53 22,53" fill="currentColor" opacity="0.72" />
      <polygon points="32,12 34.8,44 29.2,44" fill="#E0351B" />
      <rect x="18" y="57" width="8" height="4" fill="currentColor" />
      <rect x="28" y="57" width="8" height="4" fill="#E0351B" />
      <rect x="38" y="57" width="8" height="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Intricate bilateral Streamline Moderne + 1960s NASA vector crests
 * Constructed on a 240 x 240 (24 x 24 x 10) orthographic grid.
 */
export function IdentityEmblem({ id, tone = 'on-light', size = 220, className }: EmblemProps) {
  const c = getPalette(tone);

  if (id === 'republic') {
    // REPUBLIC: Five-tier Raymond Loewy / Federal Eagle swept speed-blades + Mach-cone fuselage spire + Saturn V roll plinth
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        role="img"
        aria-label="Republic Aerospace Thunderbolt Streamline Wing emblem"
        className={className}
      >
        {/* Subtle outer aerodynamic Mach diamond datum */}
        <polygon
          points="120,10 226,96 120,228 14,96"
          stroke={c.secondary}
          strokeWidth="1.5"
          opacity="0.45"
        />

        {/* Tier 1 (Upper Wide Swept Leading Blades - Left & Right) */}
        <polygon points="12,72 103,72 95,86 24,86" fill={c.primary} />
        <polygon points="228,72 137,72 145,86 216,86" fill={c.primary} />

        {/* Tier 2 Blades */}
        <polygon points="28,93 101,93 94,106 40,106" fill={c.primary} />
        <polygon points="212,93 139,93 146,106 200,106" fill={c.primary} />

        {/* Tier 3 Blades (Nirosta Stainless Mid-Chord Fluting) */}
        <polygon points="44,113 99,113 93,125 56,125" fill={c.secondary} />
        <polygon points="196,113 141,113 147,125 184,125" fill={c.secondary} />

        {/* Tier 4 Blades */}
        <polygon points="60,132 98,132 93,143 72,143" fill={c.primary} />
        <polygon points="180,132 142,132 147,143 168,143" fill={c.primary} />

        {/* Tier 5 Inner Strake Blades */}
        <polygon points="76,150 98,150 95,160 86,160" fill={c.secondary} />
        <polygon points="164,150 142,150 145,160 154,160" fill={c.secondary} />

        {/* Central Streamline Fuselage / Chrysler Spire Shaft */}
        <polygon
          points="120,16 136,68 134,176 106,176 104,68"
          fill={c.primary}
        />
        {/* Brushed Nirosta Inner Shoulder Facets */}
        <polygon points="120,28 130,70 128,172 123,172 123,48" fill={c.secondary} />
        <polygon points="120,28 110,70 112,172 117,172 117,48" fill={c.secondary} />

        {/* International Vermilion Supersonic Trajectory Spear */}
        <polygon points="120,8 125.5,58 123.5,184 116.5,184 114.5,58" fill={c.accent} />

        {/* Stepped Art Deco Tail Pylon */}
        <polygon points="92,182 148,182 142,194 98,194" fill={c.primary} />

        {/* Saturn V Photogrammetric Roll-Calibration Base */}
        <rect x="74" y="202" width="22" height="12" fill={c.primary} />
        <rect x="99" y="202" width="12" height="12" stroke={c.primary} strokeWidth="2" fill={c.cutout} />
        <rect x="114" y="202" width="12" height="12" fill={c.accent} />
        <rect x="129" y="202" width="12" height="12" stroke={c.primary} strokeWidth="2" fill={c.cutout} />
        <rect x="144" y="202" width="22" height="12" fill={c.primary} />
      </svg>
    );
  }

  if (id === 'zenith') {
    // ZENITH: Chrysler Spire 7-Facet Sunburst Crown + 360-deg Apollo Azimuth Reticle + Vermilion Zenith Beacon
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        role="img"
        aria-label="Zenith Orbital Chrysler Sunburst and Zenith Reticle emblem"
        className={className}
      >
        {/* Outer 360-deg Apollo Optical Tracking Ring */}
        <circle cx="120" cy="124" r="96" stroke={c.primary} strokeWidth="3" />
        <circle
          cx="120"
          cy="124"
          r="86"
          stroke={c.secondary}
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />

        {/* 90-degree Azimuth Vernier Crosshairs */}
        <line x1="120" y1="12" x2="120" y2="36" stroke={c.accent} strokeWidth="3.5" />
        <line x1="12" y1="124" x2="36" y2="124" stroke={c.primary} strokeWidth="3" />
        <line x1="204" y1="124" x2="228" y2="124" stroke={c.primary} strokeWidth="3" />
        <line x1="120" y1="210" x2="120" y2="230" stroke={c.primary} strokeWidth="3" />

        {/* Radiating Celestial Starburst Vectors */}
        <line x1="120" y1="138" x2="54" y2="66" stroke={c.secondary} strokeWidth="1.75" />
        <line x1="120" y1="138" x2="186" y2="66" stroke={c.secondary} strokeWidth="1.75" />
        <line x1="120" y1="138" x2="40" y2="100" stroke={c.secondary} strokeWidth="1.5" />
        <line x1="120" y1="138" x2="200" y2="100" stroke={c.secondary} strokeWidth="1.5" />

        {/* Outer Stepped Chrysler Sunburst Arch (Tier 3) */}
        <polygon
          points="120,44 156,88 184,158 164,158 144,104 120,72 96,104 76,158 56,158 84,88"
          fill={c.primary}
        />

        {/* Mid Nirosta Stainless Terraced Crown (Tier 2) */}
        <polygon
          points="120,66 146,106 162,158 146,158 134,118 120,94 106,118 94,158 78,158 94,106"
          fill={c.secondary}
        />

        {/* Inner Spire & Fenestration Triangles (Tier 1) */}
        <polygon points="120,16 128,88 134,166 106,166 112,88" fill={c.primary} />
        {/* Chrysler Triangular Clerestory Cutouts */}
        <polygon points="120,56 124,76 116,76" fill={c.cutout} />
        <polygon points="120,84 125,104 115,104" fill={c.cutout} />
        <polygon points="120,112 126,132 114,132" fill={c.cutout} />

        {/* International Vermilion Orbital Zenith Spire & Apogee Node */}
        <polygon points="120,26 123,166 117,166" fill={c.accent} />
        <circle cx="120" cy="24" r="6.5" fill={c.accent} stroke={c.cutout} strokeWidth="2" />

        {/* Orbital Horizon Bar & Saturn V Roll Datum */}
        <rect x="48" y="166" width="144" height="8" fill={c.primary} />
        <rect x="70" y="180" width="26" height="10" fill={c.primary} />
        <rect x="100" y="180" width="16" height="10" fill={c.secondary} />
        <rect x="120" y="180" width="20" height="10" fill={c.accent} />
        <rect x="144" y="180" width="26" height="10" fill={c.primary} />
      </svg>
    );
  }

  // CORSAIR: Inverted-Gull Aerodynamic Interceptor Wing + Fluted Nirosta Shield + Vermilion Mach Shockwave Diamond
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      role="img"
      aria-label="Corsair Defense Gull-Wing Mach Shield emblem"
      className={className}
    >
      {/* Stepped Art Deco Octagonal Radar Frame */}
      <polygon
        points="76,18 164,18 220,66 220,162 164,220 76,220 20,162 20,66"
        stroke={c.secondary}
        strokeWidth="2"
        opacity="0.55"
      />

      {/* Inverted-Gull Primary Swept Wings (Anhedral Dip -> 38-deg Dihedral Tip Climb) */}
      <polygon
        points="12,62 78,108 108,88 108,106 76,128 18,86"
        fill={c.primary}
      />
      <polygon
        points="228,62 162,108 132,88 132,106 164,128 222,86"
        fill={c.primary}
      />

      {/* Secondary Parallel Gull-Wing Feather Blades */}
      <polygon
        points="24,96 76,135 106,115 106,130 76,150 32,116"
        fill={c.secondary}
      />
      <polygon
        points="216,96 164,135 134,115 134,130 164,150 208,116"
        fill={c.secondary}
      />

      {/* Tertiary High-Speed Chine Strakes */}
      <polygon
        points="42,128 78,156 106,138 106,151 78,170 50,146"
        fill={c.primary}
      />
      <polygon
        points="198,128 162,156 134,138 134,151 162,170 190,146"
        fill={c.primary}
      />

      {/* Central Fluted Heraldic Fuselage Shield */}
      <polygon
        points="120,24 148,54 144,174 120,204 96,174 92,54"
        fill={c.primary}
      />
      {/* Machined Nirosta Vertical Flutes inside Shield */}
      <rect x="102" y="58" width="5" height="110" fill={c.cutout} opacity="0.85" />
      <rect x="112" y="48" width="4" height="128" fill={c.secondary} />
      <rect x="124" y="48" width="4" height="128" fill={c.secondary} />
      <rect x="133" y="58" width="5" height="110" fill={c.cutout} opacity="0.85" />

      {/* International Vermilion Mach Shockwave Diamond */}
      <polygon points="120,42 137,98 120,158 103,98" fill={c.accent} />
      <polygon points="120,66 127,98 120,132 113,98" fill={c.cutout} />

      {/* Saturn V Asymmetric Photogrammetric Roll Bar */}
      <rect x="64" y="208" width="32" height="10" fill={c.primary} />
      <rect x="100" y="208" width="14" height="10" fill={c.accent} />
      <rect x="118" y="208" width="22" height="10" fill={c.secondary} />
      <rect x="144" y="208" width="32" height="10" fill={c.primary} />
    </svg>
  );
}

/**
 * 24 x 24 Orthographic Construction Blueprint showing Apollo optical grid,
 * angle callouts, and bilateral symmetry axis (X = 12).
 */
export function ConstructionBlueprint({
  id,
  polarity,
}: {
  id: IdentityId;
  polarity: 'titanium' | 'cobalt' | 'inconel';
}) {
  const tone =
    polarity === 'cobalt' ? 'on-cobalt' : polarity === 'inconel' ? 'on-dark' : 'on-light';
  const strokeMain = polarity === 'titanium' ? '#0A0B0D' : '#F7F7F5';
  const gridStroke =
    polarity === 'titanium' ? 'rgba(10,11,13,0.12)' : 'rgba(247,247,245,0.15)';
  const labelColor = polarity === 'titanium' ? '#434A54' : '#C8CFD6';

  const angleLabel =
    id === 'republic' ? 'SWEEP 32.0 DEG' : id === 'zenith' ? 'APEX 000.0 DEG' : 'DIHEDRAL 38.0 DEG';

  return (
    <div className="blueprint-frame">
      <svg viewBox="0 0 320 320" fill="none" role="img" aria-label={`${id} orthographic construction grid`}>
        {/* 12x12 Major Orthographic Grid */}
        {Array.from({ length: 13 }).map((_, i) => {
          const pos = 40 + i * 20;
          return (
            <g key={i}>
              <line x1={pos} y1="40" x2={pos} y2="280" stroke={gridStroke} strokeWidth="1" />
              <line x1="40" y1={pos} x2="280" y2={pos} stroke={gridStroke} strokeWidth="1" />
            </g>
          );
        })}

        {/* Outer Calibration Border */}
        <rect x="40" y="40" width="240" height="240" stroke={strokeMain} strokeWidth="1.5" opacity="0.5" />

        {/* Bilateral Symmetry Axis X = 12 & Horizon Datum Y = 12 */}
        <line
          x1="160"
          y1="20"
          x2="160"
          y2="300"
          stroke="#E0351B"
          strokeWidth="1.25"
          strokeDasharray="5 4"
        />
        <line
          x1="20"
          y1="160"
          x2="300"
          y2="160"
          stroke={strokeMain}
          strokeWidth="1"
          strokeDasharray="3 4"
          opacity="0.45"
        />

        {/* Circumscribed Optical Tracking Circle */}
        <circle
          cx="160"
          cy="160"
          r="108"
          stroke={strokeMain}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.4"
        />

        {/* Embedded Emblem in 240x240 Grid */}
        <g transform="translate(40, 40)">
          <IdentityEmblem id={id} tone={tone} size={240} />
        </g>

        {/* Corner Registration Crosshairs */}
        {[
          [40, 40],
          [280, 40],
          [40, 280],
          [280, 280],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.5" fill="#E0351B" />
          </g>
        ))}

        {/* Technical Dimension Readouts */}
        <text x="44" y="31" fill={labelColor} fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.2">
          AXIS X=12.0
        </text>
        <text x="196" y="31" fill="#E0351B" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.2">
          {angleLabel}
        </text>
        <text x="44" y="298" fill={labelColor} fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.2">
          GRID 24x24 MOD
        </text>
        <text x="206" y="298" fill={labelColor} fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.2">
          TOL +/-0.01MM
        </text>
      </svg>
    </div>
  );
}
