import { useRef, useState } from 'react';
import { Download, Grid } from 'lucide-react';
import type { BrandDirection, BrandId } from '../data/directions';

interface EmblemProps {
  brandId: BrandId;
  color: string;
  accent?: string;
  size?: number;
  variant?: 'primary' | 'stencil';
  className?: string;
}

export function BrandEmblem({
  brandId,
  color,
  accent,
  size = 96,
  variant = 'primary',
  className = '',
}: EmblemProps) {
  const secondary = variant === 'stencil' ? color : (accent ?? color);

  if (brandId === 'ironcrown') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ironcrown Aerospace emblem"
        className={className}
      >
        {/* Outer stepped Art Deco shield frame */}
        <polygon
          points="80,8 134,30 144,54 144,108 118,140 80,152 42,140 16,108 16,54 26,30"
          stroke={color}
          strokeWidth="2.2"
        />
        <polygon
          points="80,15 128,35 137,56 137,104 114,133 80,144 46,133 23,104 23,56 32,35"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />

        {/* Chrysler crown sunburst ribs */}
        <path
          d="M36 74 C36 46 56 28 80 28 C104 28 124 46 124 74"
          stroke={color}
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        <path
          d="M46 76 C46 54 61 38 80 38 C99 38 114 54 114 76"
          stroke={color}
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
        <line x1="80" y1="18" x2="80" y2="30" stroke={color} strokeWidth="2" />
        <line x1="56" y1="26" x2="62" y2="38" stroke={color} strokeWidth="1.4" />
        <line x1="104" y1="26" x2="98" y2="38" stroke={color} strokeWidth="1.4" />
        <line x1="36" y1="42" x2="46" y2="51" stroke={color} strokeWidth="1.4" />
        <line x1="124" y1="42" x2="114" y2="51" stroke={color} strokeWidth="1.4" />

        {/* Central faceted stealth delta spearhead */}
        <polygon points="80,26 118,104 80,90" fill={color} />
        <polygon points="80,26 42,104 80,90" fill={color} fillOpacity="0.72" />
        <polygon points="80,44 96,94 80,86 64,94" fill={secondary} fillOpacity={variant === 'stencil' ? '0.25' : '0.92'} />

        {/* Horizontal speed-fins & stepped ziggurat base */}
        <rect x="26" y="108" width="108" height="3.2" fill={color} />
        <rect x="38" y="116" width="84" height="3.2" fill={color} />
        <rect x="52" y="124" width="56" height="3.2" fill={color} />
        <polygon points="66,132 94,132 80,141" fill={color} />
      </svg>
    );
  }

  if (brandId === 'vanguard') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Vanguard Republic emblem"
        className={className}
      >
        {/* Architectural framing ring & horizon bar */}
        <circle cx="80" cy="76" r="56" stroke={color} strokeWidth="1.4" strokeOpacity="0.38" />
        <circle cx="80" cy="76" r="48" stroke={color} strokeWidth="0.9" strokeOpacity="0.25" />

        {/* Twin aerodynamic Curtiss-Wright triple wings */}
        <polygon points="71,56 12,56 24,66 71,66" fill={color} />
        <polygon points="89,56 148,56 136,66 89,66" fill={color} />

        <polygon points="71,71 22,71 33,80 71,80" fill={color} />
        <polygon points="89,71 138,71 127,80 89,80" fill={color} />

        <polygon points="71,85 36,85 45,93 71,93" fill={secondary} />
        <polygon points="89,85 124,85 115,93 89,93" fill={secondary} />

        {/* Monumental central Hoover-Dam fluted pylon */}
        <polygon points="80,16 91,34 91,126 69,126 69,34" fill={color} />
        <line x1="80" y1="24" x2="80" y2="120" stroke={secondary} strokeWidth="2.4" />
        <line x1="74.5" y1="38" x2="74.5" y2="120" stroke="#FBF9F4" strokeOpacity="0.45" strokeWidth="1.1" />
        <line x1="85.5" y1="38" x2="85.5" y2="120" stroke="#FBF9F4" strokeOpacity="0.45" strokeWidth="1.1" />

        {/* Geometric apex chevron star */}
        <polygon
          points="80,26 83.5,35.5 93,38 83.5,40.5 80,50 76.5,40.5 67,38 76.5,35.5"
          fill={secondary}
        />

        {/* Stepped federal plinth */}
        <rect x="46" y="128" width="68" height="4" fill={color} />
        <rect x="34" y="136" width="92" height="4.5" fill={color} />
        <rect x="58" y="144" width="44" height="3" fill={secondary} />
      </svg>
    );
  }

  /* Sovereign Atlas — Gilded Command Astrolabe */
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sovereign Atlas emblem"
      className={className}
    >
      {/* Double-ruled Art Deco octagon seal */}
      <polygon
        points="54,14 106,14 146,54 146,106 106,146 54,146 14,106 14,54"
        stroke={color}
        strokeWidth="2.2"
      />
      <polygon
        points="57,21 103,21 139,57 139,103 103,139 57,139 21,103 21,57"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.55"
      />

      {/* Cardinal bastion ticks */}
      <rect x="78" y="8" width="4" height="14" fill={color} />
      <rect x="78" y="138" width="4" height="14" fill={color} />
      <rect x="8" y="78" width="14" height="4" fill={color} />
      <rect x="138" y="78" width="14" height="4" fill={color} />

      {/* Transatlantic meridian globe */}
      <circle cx="80" cy="80" r="42" stroke={color} strokeWidth="1.8" />
      <ellipse cx="80" cy="80" rx="22" ry="42" stroke={secondary} strokeWidth="1.4" />
      <ellipse cx="80" cy="80" rx="42" ry="18" stroke={secondary} strokeWidth="1.2" strokeOpacity="0.85" />
      <line x1="34" y1="80" x2="126" y2="80" stroke={color} strokeWidth="1.4" />

      {/* Central vertical command spear & swept flukes */}
      <polygon points="80,22 88,74 80,66 72,74" fill={color} />
      <polygon points="80,138 87,86 80,94 73,86" fill={color} />
      <polygon points="80,66 106,80 80,94 54,80" stroke={color} strokeWidth="1.8" fill={secondary} fillOpacity={variant === 'stencil' ? '0.2' : '0.35'} />
      <polygon points="80,72 88,80 80,88 72,80" fill={color} />
    </svg>
  );
}

interface LockupProps {
  brand: BrandDirection;
  color: string;
  mutedColor: string;
  accentColor: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

export function HorizontalLockupSvg({
  brand,
  color,
  mutedColor,
  accentColor,
  svgRef,
}: LockupProps) {
  const parts = brand.name.toUpperCase().split(' ');
  const primaryWord = parts[0];
  const secondaryWord = parts.slice(1).join(' ');

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 540 140"
      className="w-full max-w-[500px] h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${brand.name} horizontal wordmark lockup`}
    >
      <g transform="translate(8, 10) scale(0.75)">
        <BrandEmblemInner brandId={brand.id} color={color} accent={accentColor} />
      </g>

      <line x1="148" y1="28" x2="148" y2="112" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
      <line x1="153" y1="40" x2="153" y2="100" stroke={accentColor} strokeWidth="1.5" />

      <text
        x="176"
        y="76"
        fill={color}
        fontFamily="Marcellus, Georgia, serif"
        fontSize="40"
        letterSpacing="6"
      >
        {primaryWord}
      </text>
      <text
        x="178"
        y="104"
        fill={mutedColor}
        fontFamily="Jost, sans-serif"
        fontSize="14"
        fontWeight="500"
        letterSpacing="7.5"
      >
        {secondaryWord || 'DEFENSE SYSTEMS'}
      </text>
    </svg>
  );
}

function BrandEmblemInner({
  brandId,
  color,
  accent,
}: {
  brandId: BrandId;
  color: string;
  accent: string;
}) {
  if (brandId === 'ironcrown') {
    return (
      <>
        <polygon
          points="80,8 134,30 144,54 144,108 118,140 80,152 42,140 16,108 16,54 26,30"
          stroke={color}
          strokeWidth="2.2"
        />
        <polygon
          points="80,15 128,35 137,56 137,104 114,133 80,144 46,133 23,104 23,56 32,35"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <path
          d="M36 74 C36 46 56 28 80 28 C104 28 124 46 124 74"
          stroke={color}
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        <polygon points="80,26 118,104 80,90" fill={color} />
        <polygon points="80,26 42,104 80,90" fill={color} fillOpacity="0.72" />
        <polygon points="80,44 96,94 80,86 64,94" fill={accent} fillOpacity="0.92" />
        <rect x="26" y="108" width="108" height="3.2" fill={color} />
        <rect x="38" y="116" width="84" height="3.2" fill={color} />
        <rect x="52" y="124" width="56" height="3.2" fill={color} />
        <polygon points="66,132 94,132 80,141" fill={color} />
      </>
    );
  }

  if (brandId === 'vanguard') {
    return (
      <>
        <circle cx="80" cy="76" r="56" stroke={color} strokeWidth="1.4" strokeOpacity="0.38" />
        <polygon points="71,56 12,56 24,66 71,66" fill={color} />
        <polygon points="89,56 148,56 136,66 89,66" fill={color} />
        <polygon points="71,71 22,71 33,80 71,80" fill={color} />
        <polygon points="89,71 138,71 127,80 89,80" fill={color} />
        <polygon points="71,85 36,85 45,93 71,93" fill={accent} />
        <polygon points="89,85 124,85 115,93 89,93" fill={accent} />
        <polygon points="80,16 91,34 91,126 69,126 69,34" fill={color} />
        <line x1="80" y1="24" x2="80" y2="120" stroke={accent} strokeWidth="2.4" />
        <polygon
          points="80,26 83.5,35.5 93,38 83.5,40.5 80,50 76.5,40.5 67,38 76.5,35.5"
          fill={accent}
        />
        <rect x="46" y="128" width="68" height="4" fill={color} />
        <rect x="34" y="136" width="92" height="4.5" fill={color} />
        <rect x="58" y="144" width="44" height="3" fill={accent} />
      </>
    );
  }

  return (
    <>
      <polygon
        points="54,14 106,14 146,54 146,106 106,146 54,146 14,106 14,54"
        stroke={color}
        strokeWidth="2.2"
      />
      <polygon
        points="57,21 103,21 139,57 139,103 103,139 57,139 21,103 21,57"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <rect x="78" y="8" width="4" height="14" fill={color} />
      <rect x="78" y="138" width="4" height="14" fill={color} />
      <rect x="8" y="78" width="14" height="4" fill={color} />
      <rect x="138" y="78" width="14" height="4" fill={color} />
      <circle cx="80" cy="80" r="42" stroke={color} strokeWidth="1.8" />
      <ellipse cx="80" cy="80" rx="22" ry="42" stroke={accent} strokeWidth="1.4" />
      <ellipse cx="80" cy="80" rx="42" ry="18" stroke={accent} strokeWidth="1.2" strokeOpacity="0.85" />
      <line x1="34" y1="80" x2="126" y2="80" stroke={color} strokeWidth="1.4" />
      <polygon points="80,22 88,74 80,66 72,74" fill={color} />
      <polygon points="80,138 87,86 80,94 73,86" fill={color} />
      <polygon points="80,66 106,80 80,94 54,80" stroke={color} strokeWidth="1.8" fill={accent} fillOpacity="0.35" />
      <polygon points="80,72 88,80 80,88 72,80" fill={color} />
    </>
  );
}

function downloadSvgElement(svgEl: SVGSVGElement | null, filename: string) {
  if (!svgEl) return;
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgEl);
  if (!source.includes('xmlns=')) {
    source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function LogoSystemSection({ brand }: { brand: BrandDirection }) {
  const [showGrid, setShowGrid] = useState(false);
  const [surfaceMode, setSurfaceMode] = useState<'primary' | 'inverted' | 'foil'>('primary');
  const lockupRef = useRef<SVGSVGElement | null>(null);
  const emblemStageRef = useRef<HTMLDivElement | null>(null);

  const stageStyle = (() => {
    if (surfaceMode === 'inverted') {
      return {
        bg: brand.tokens.paperBg,
        fg: brand.tokens.paperInk,
        muted: brand.tokens.paperMuted,
        accent: brand.tokens.primary,
      };
    }
    if (surfaceMode === 'foil') {
      return {
        bg: brand.mode === 'light' ? '#14171A' : '#08090C',
        fg: brand.tokens.foilHighlight,
        muted: brand.tokens.primary,
        accent: brand.tokens.secondary,
      };
    }
    return {
      bg: brand.tokens.surfaceElevated,
      fg: brand.mode === 'light' ? brand.tokens.neutral : brand.tokens.primary,
      muted: brand.tokens.muted,
      accent: brand.mode === 'light' ? brand.tokens.primary : brand.tokens.secondary,
    };
  })();

  const handleDownloadEmblem = () => {
    const svg = emblemStageRef.current?.querySelector('svg') ?? null;
    downloadSvgElement(svg, `${brand.id}-emblem.svg`);
  };

  return (
    <section aria-labelledby="logo-system-heading" className="py-14 border-t" style={{ borderColor: 'var(--brand-outline)' }}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-8">
        <div className="max-w-[62ch]">
          <h2 id="logo-system-heading" className="type-heading" style={{ color: 'var(--brand-neutral)' }}>
            Logo Architecture &amp; Vector Marks
          </h2>
          <p className="type-body mt-2" style={{ color: 'var(--brand-muted)' }}>
            Precision-constructed vector insignia engineered to read cleanly from a 16-millimeter avionics bezel stamp to a carved headquarters lobby wall.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            role="tablist"
            aria-label="Logo surface finish"
            className="inline-flex border"
            style={{ borderColor: 'var(--brand-outline)' }}
          >
            {(
              [
                ['primary', 'Standard'],
                ['inverted', 'Cotton stock'],
                ['foil', 'Metallic foil'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={surfaceMode === key}
                onClick={() => setSurfaceMode(key)}
                className="studio-tab type-sm px-3.5 py-2 cursor-pointer"
                style={{
                  color: surfaceMode === key ? 'var(--brand-neutral)' : 'var(--brand-muted)',
                  backgroundColor: surfaceMode === key ? 'var(--brand-surface-plate)' : 'transparent',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => setShowGrid((prev) => !prev)}
            className="type-sm inline-flex items-center gap-2 px-3.5 py-2 border cursor-pointer deco-transition"
            style={{
              borderColor: showGrid ? 'var(--brand-primary)' : 'var(--brand-outline)',
              color: showGrid ? 'var(--brand-primary)' : 'var(--brand-muted)',
              backgroundColor: 'transparent',
            }}
          >
            <Grid className="w-4 h-4" aria-hidden="true" />
            <span>{showGrid ? 'Hide clear-space grid' : 'Show clear-space grid'}</span>
          </button>
        </div>
      </div>

      {/* Primary Lockup + Emblem Specimen Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Horizontal Lockup Stage */}
        <div
          className="lg:col-span-8 relative border p-8 sm:p-12 flex flex-col justify-between min-h-[290px] deco-transition"
          style={{
            backgroundColor: stageStyle.bg,
            borderColor: 'var(--brand-outline)',
          }}
        >
          {showGrid && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(200,162,82,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,162,82,0.18) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
          )}

          <div className="relative z-10 flex items-center justify-between">
            <span className="type-sm font-medium" style={{ color: stageStyle.muted }}>
              Primary horizontal lockup
            </span>
            <button
              type="button"
              onClick={() => downloadSvgElement(lockupRef.current, `${brand.id}-lockup.svg`)}
              className="type-sm inline-flex items-center gap-1.5 cursor-pointer deco-transition hover:opacity-80"
              style={{ color: stageStyle.fg }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export SVG</span>
            </button>
          </div>

          <div className="relative z-10 my-6 flex items-center justify-center">
            <HorizontalLockupSvg
              brand={brand}
              color={stageStyle.fg}
              mutedColor={stageStyle.muted}
              accentColor={stageStyle.accent}
              svgRef={lockupRef}
            />
          </div>

          <div
            className="relative z-10 pt-4 border-t flex flex-wrap justify-between gap-2 type-sm tabular"
            style={{
              borderColor: surfaceMode === 'inverted' ? 'rgba(20,23,26,0.14)' : 'rgba(255,255,255,0.12)',
              color: stageStyle.muted,
            }}
          >
            <span>Clear space: 1x emblem height on all sides</span>
            <span>Min print width: 32 mm</span>
          </div>
        </div>

        {/* Standalone Emblem & Stencil Stack */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div
            ref={emblemStageRef}
            className="relative border p-7 flex flex-col items-center justify-between flex-1 min-h-[210px] deco-transition"
            style={{
              backgroundColor: stageStyle.bg,
              borderColor: 'var(--brand-outline)',
            }}
          >
            {showGrid && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(200,162,82,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,162,82,0.22) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
            )}

            <div className="relative z-10 w-full flex items-center justify-between">
              <span className="type-sm font-medium" style={{ color: stageStyle.muted }}>
                Primary crest
              </span>
              <button
                type="button"
                onClick={handleDownloadEmblem}
                className="type-sm inline-flex items-center gap-1.5 cursor-pointer deco-transition hover:opacity-80"
                style={{ color: stageStyle.fg }}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>SVG</span>
              </button>
            </div>

            <div className="relative z-10 my-4">
              <BrandEmblem
                brandId={brand.id}
                color={stageStyle.fg}
                accent={stageStyle.accent}
                size={120}
              />
            </div>

            <span className="relative z-10 type-sm" style={{ color: stageStyle.muted }}>
              Symmetrical bilateral construction
            </span>
          </div>

          <div
            className="border p-6 flex items-center justify-between gap-4 deco-transition"
            style={{
              backgroundColor: 'var(--brand-surface-plate)',
              borderColor: 'var(--brand-outline)',
            }}
          >
            <div>
              <p className="type-sm font-medium" style={{ color: 'var(--brand-neutral)' }}>
                Single-color hardware stencil
              </p>
              <p className="type-sm mt-1" style={{ color: 'var(--brand-muted)' }}>
                Laser-etched airframe &amp; wax seal mark
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <BrandEmblem brandId={brand.id} color="var(--brand-neutral)" size={52} variant="stencil" />
              <BrandEmblem brandId={brand.id} color="var(--brand-primary)" size={28} variant="stencil" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
