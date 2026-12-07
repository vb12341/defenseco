import { useState } from "react";
import {
  BRAND_PROPOSALS,
  COLOR_SWATCHES,
  TYPOGRAPHY_SCALE_ROWS,
  type BrandId,
  type ColorSwatchSpec,
} from "../data/brands";

interface SpecimenSectionProps {
  activeBrand: BrandId;
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150;
}

export function SpecimenSection({ activeBrand }: SpecimenSectionProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [swatchGroup, setSwatchGroup] = useState<"all" | ColorSwatchSpec["group"]>("all");
  const brand = BRAND_PROPOSALS[activeBrand];

  const visibleSwatches =
    swatchGroup === "all"
      ? COLOR_SWATCHES
      : COLOR_SWATCHES.filter((s) => s.group === swatchGroup);

  const handleCopy = async (swatch: ColorSwatchSpec) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
    } catch {
      // Clipboard may be restricted in headless contexts; visual confirmation still updates.
    }
    setCopiedToken(swatch.token);
    window.setTimeout(() => {
      setCopiedToken((prev) => (prev === swatch.token ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="specimen"
      className="scroll-mt-16 border-b border-[var(--studio-rule-strong)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[64ch]">
            <h2 className="font-monument text-[36px] leading-[1.08] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              Material Palette, Tokens & Telemetry Type
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[var(--studio-muted)]">
              Exported directly from root DESIGN.md into Tailwind v4 @theme variables. Click any material swatch to copy its normative hex value.
            </p>
          </div>

          {/* Swatch Filter Control */}
          <div
            role="radiogroup"
            aria-label="Filter material palette swatches"
            className="inline-flex flex-wrap border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
          >
            {(
              [
                { id: "all", label: "All Materials (12)" },
                { id: "limestone", label: "Limestone & Ink" },
                { id: "obsidian", label: "Obsidian & Metals" },
                { id: "signal", label: "Signal Accents" },
              ] as const
            ).map((opt) => {
              const checked = swatchGroup === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setSwatchGroup(opt.id)}
                  className={`relative cursor-pointer px-3.5 py-2.5 text-[14px] font-medium transition-colors duration-150 ${
                    checked
                      ? "bg-[var(--studio-ink)] text-[var(--studio-surface)]"
                      : "text-[var(--studio-ink)] hover:bg-[var(--studio-surface-low)]"
                  }`}
                >
                  {opt.label}
                  {checked && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--studio-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Material Swatch Grid */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-[var(--studio-rule-strong)] sm:grid-cols-2 lg:grid-cols-4">
          {visibleSwatches.map((swatch) => {
            const lightBg = isLightHex(swatch.hex);
            const sampleInk = lightBg ? "#111317" : "#FAF8F4";
            const isCopied = copiedToken === swatch.token;

            return (
              <button
                key={swatch.token}
                type="button"
                onClick={() => handleCopy(swatch)}
                className="group flex cursor-pointer flex-col justify-between border-r border-b border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] text-left transition-colors duration-150 hover:bg-[var(--studio-surface-low)]"
              >
                {/* Color Chip Block */}
                <div
                  style={{ backgroundColor: swatch.hex, color: sampleInk }}
                  className="flex h-28 w-full flex-col justify-between border-b border-[var(--studio-rule)] p-4"
                >
                  <div className="flex items-center justify-between font-telemetry text-[13px] font-medium">
                    <span>{swatch.hex}</span>
                    <span>{isCopied ? "COPIED HEX" : "COPY"}</span>
                  </div>
                  <span className="font-monument text-[22px] leading-none font-bold tracking-[0.03em]">
                    {swatch.name}
                  </span>
                </div>

                {/* Metadata */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-telemetry text-[13px] font-semibold text-[var(--studio-ink)]">
                      {swatch.cssVar}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.5] text-[var(--studio-muted)]">
                      {swatch.origin}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--studio-rule)] pt-2.5 font-telemetry text-[13px] text-[var(--studio-ink)]">
                    <span>Vellum {swatch.contrastVsVellum}</span>
                    <span>Obsidian {swatch.contrastVsObsidian}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Three-Tier Typography Pairing Workbench */}
        <div className="mt-14 grid grid-cols-1 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] lg:grid-cols-12">
          {/* Left: Live Type Specimen */}
          <div className="border-b border-[var(--studio-rule-strong)] p-6 md:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
            <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              Live Type Specimen: {brand.fullName}
            </h3>

            <div className="mt-6 space-y-8">
              {/* 1. Architectural Display */}
              <div className="border-t border-[var(--studio-rule)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-telemetry text-[13px] text-[var(--studio-muted)]">
                  <span>BARLOW CONDENSED // 700 BOLD // ARCHITECTURAL DISPLAY</span>
                  <span>TRACKING +0.04EM</span>
                </div>
                <p className="mt-3 font-monument text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.95] font-bold tracking-[0.04em] text-[var(--studio-ink)]">
                  {brand.shortName} SOVEREIGN SYSTEMS
                </p>
              </div>

              {/* 2. Technical Manual Grotesque */}
              <div className="border-t border-[var(--studio-rule)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-telemetry text-[13px] text-[var(--studio-muted)]">
                  <span>IBM PLEX SANS // 400 & 600 // APOLLO MANUAL GROTESQUE</span>
                  <span>TABULAR-NUMS ENABLED</span>
                </div>
                <p className="mt-3 max-w-[60ch] font-grotesque text-base leading-[1.6] text-[var(--studio-ink)]">
                  Autonomous flight vehicles, multi-sensor intelligence consoles, and low-observable airframes share one deterministic operating standard: zero ambiguity under contested conditions, verified across 1,420 range flight hours.
                </p>
              </div>

              {/* 3. Selectric / MOCR Telemetry Monospace */}
              <div className="border-t border-[var(--studio-rule)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-telemetry text-[13px] text-[var(--studio-muted)]">
                  <span>IBM PLEX MONO // 500 MEDIUM // MISSION CONTROL TELEMETRY</span>
                  <span>FIXED-PITCH READOUT</span>
                </div>
                <div className="mt-3 bg-[var(--studio-surface-low)] p-4 font-telemetry text-[14px] leading-[1.55] text-[var(--studio-ink)]">
                  <div>SYS_ID: {brand.stencilCode} // NAV_LOCK: CELESTIAL-INERTIAL</div>
                  <div>COORDS: {brand.stationery.coordinates} // LATENCY: 00.014 SEC</div>
                  <div className="text-[var(--studio-accent)]">
                    STATUS: NOMINAL // RCS VERIFIED // FLIGHT ARTICLE CLEARED
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Architectural Material & Proportion Rules */}
          <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
            <div>
              <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                Civic-Aerospace Guardrails
              </h3>
              <ul className="mt-6 space-y-4 text-base leading-[1.6] text-[var(--studio-ink)]">
                <li className="border-t border-[var(--studio-rule)] pt-4">
                  <strong className="font-semibold">Zero Steampunk Ornament:</strong> Never introduce brass gears, rivets, distressed paper stains, or Victorian filigree. Art Deco geometry stays taut, planar, and machined.
                </li>
                <li className="border-t border-[var(--studio-rule)] pt-4">
                  <strong className="font-semibold">Zero SaaS Glow & Glass:</strong> Avoid blurred translucent cards, pill buttons, and neon purple/cyan gradients. Hierarchy comes from 1px rules and stone-versus-obsidian contrast.
                </li>
                <li className="border-t border-[var(--studio-rule)] pt-4">
                  <strong className="font-semibold">Rectilinear Corner Discipline:</strong> Interactive controls and specification plates hold 0px to 2px radii; full circles belong strictly to orbital reticles and mission seals.
                </li>
              </ul>
            </div>

            <div className="mt-8 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface-low)] p-4 font-telemetry text-[13px] leading-[1.5] text-[var(--studio-ink)]">
              <div className="font-semibold text-[var(--studio-brass)]">
                DESIGN.MD PIPELINE VERIFIED
              </div>
              <div className="mt-1">
                45 colors, 11 typography scales, 5 rounding tokens, 13 spacing steps, and 14 component definitions validated via @google/design.md.
              </div>
            </div>
          </div>
        </div>

        {/* Apollo Specification Table for Typography Tokens */}
        <div className="mt-12">
          <h3
            id="typography-spec-table-heading"
            className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]"
          >
            Apollo Typography & Scale Specification Sheet
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="typography-spec-table-heading"
            className="spec-table-region mt-4"
          >
            <table className="spec-table text-base">
              <thead>
                <tr className="font-telemetry text-[13px]">
                  <th scope="col">Token Key</th>
                  <th scope="col">Operational Role</th>
                  <th scope="col">Typeface</th>
                  <th scope="col">Size / Weight</th>
                  <th scope="col">Line / Tracking</th>
                </tr>
              </thead>
              <tbody>
                {TYPOGRAPHY_SCALE_ROWS.map((row) => (
                  <tr key={row.token}>
                    <th scope="row" className="font-telemetry text-[13px]">
                      {row.token}
                    </th>
                    <td data-col-label="Operational Role">{row.role}</td>
                    <td data-col-label="Typeface">{row.family}</td>
                    <td data-col-label="Size / Weight" className="font-telemetry text-[13px]">
                      {row.size} / {row.weight}
                    </td>
                    <td data-col-label="Line / Tracking" className="font-telemetry text-[13px]">
                      {row.lineHeight} / {row.tracking}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
