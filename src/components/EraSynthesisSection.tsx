import type { BrandId } from "../data/brands";
import { BRAND_PROPOSALS } from "../data/brands";
import { ArtDecoMonumentDiagram, HorizontalLockup, NasaApolloDiagram } from "./BrandMarks";

interface EraSynthesisSectionProps {
  activeBrand: BrandId;
  activeScheme: "system" | "light" | "dark";
  onSelectScheme: (scheme: "system" | "light" | "dark") => void;
}

export function EraSynthesisSection({
  activeBrand,
  activeScheme,
  onSelectScheme,
}: EraSynthesisSectionProps) {
  const brand = BRAND_PROPOSALS[activeBrand];

  return (
    <section
      id="synthesis"
      className="scroll-mt-16 border-b border-[var(--studio-rule-strong)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="max-w-[65ch]">
          <h2 className="font-monument text-[36px] leading-[1.08] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
            Apollo Flight Rigor Meets Civic Art Deco
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-[var(--studio-muted)]">
            Two moments of peak American engineering optimism anchor this system: the cast-bronze and Indiana limestone monuments of the 1930s and the unornamented trajectory manuals of 1960s Saturn and Apollo missions.
          </p>
        </div>

        {/* Side-by-Side Architectural & Technical Breakdown */}
        <div className="mt-10 grid grid-cols-1 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] lg:grid-cols-2">
          {/* Left Column: 1960s NASA */}
          <div className="border-b border-[var(--studio-rule-strong)] p-6 md:p-8 lg:border-r lg:border-b-0">
            <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              1960s NASA Flight-Manual Grammar
            </h3>
            <p className="mt-2 max-w-[60ch] text-base leading-[1.6] text-[var(--studio-muted)]">
              Derived from Apollo Operations Handbooks (SNA-8-D-027), Saturn V optical tracking paint schemes, and Houston Mission Control plotting consoles.
            </p>
            <div className="mt-6 bg-[var(--studio-surface-low)] p-4">
              <NasaApolloDiagram />
            </div>
            <ul className="mt-6 space-y-3 border-t border-[var(--studio-rule)] pt-5 text-base leading-[1.6] text-[var(--studio-ink)]">
              <li>
                <strong className="font-semibold">Saturn V Roll Calibration:</strong> Alternating carbon-black and vellum-white blocks provide unmistakable optical tracking markers on vehicles, stencils, and dossier spines.
              </li>
              <li>
                <strong className="font-semibold">Ruled Specification Matrices:</strong> Information lives inside visible 1px orthogonal rule grids with tabular telemetry figures rather than floating drop-shadow cards.
              </li>
              <li>
                <strong className="font-semibold">International Vermilion Signal:</strong> Launch Complex 39 gantry vermilion acts as the sole high-priority action and vector callout hue.
              </li>
            </ul>
          </div>

          {/* Right Column: 1930s American Art Deco */}
          <div className="p-6 md:p-8">
            <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              1930s American Art Deco Monumentality
            </h3>
            <p className="mt-2 max-w-[60ch] text-base leading-[1.6] text-[var(--studio-muted)]">
              Grounded in Rockefeller Center limestone reliefs, Chrysler Building Nirosta stainless sunbursts, and Oskar Hansen's celestial star map at Hoover Dam.
            </p>
            <div className="mt-6 bg-[var(--studio-surface-low)] p-4">
              <ArtDecoMonumentDiagram />
            </div>
            <ul className="mt-6 space-y-3 border-t border-[var(--studio-rule)] pt-5 text-base leading-[1.6] text-[var(--studio-ink)]">
              <li>
                <strong className="font-semibold">Stepped Ziggurat Framing:</strong> Double-hairline rules and 4px architectural setbacks frame emblems, executive letterheads, and command headers without Victorian ornament.
              </li>
              <li>
                <strong className="font-semibold">Civic Metals & Quarried Stone:</strong> Cast bronze, gilded brass, and brushed stainless pair with warm-cool Indiana limestone instead of sepia grunge or neon glow.
              </li>
              <li>
                <strong className="font-semibold">Condensed Vertical Authority:</strong> Tall geometric capitals echo carved civic lintels and vertical airframe block lettering alike.
              </li>
            </ul>
          </div>
        </div>

        {/* Dual Material Surface Comparator: Limestone Flight Manual vs Obsidian Telemetry */}
        <div className="mt-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                Dual Surface Architecture: Limestone Manual & Obsidian Console
              </h3>
              <p className="mt-1 max-w-[62ch] text-base leading-[1.6] text-[var(--studio-muted)]">
                Inspect how {brand.fullName} resolves simultaneously across daytime cotton-vellum documentation and low-ambient command telemetry, or pin either surface across the entire studio.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Pin studio surface mode"
              className="inline-flex border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
            >
              {(
                [
                  { id: "light", label: "Limestone Manual" },
                  { id: "dark", label: "Obsidian Telemetry" },
                  { id: "system", label: "System Auto" },
                ] as const
              ).map((mode) => {
                const selected = activeScheme === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectScheme(mode.id)}
                    className={`relative cursor-pointer px-4 py-2.5 text-[14px] font-medium transition-colors duration-150 ${
                      selected
                        ? "bg-[var(--studio-ink)] text-[var(--studio-surface)]"
                        : "text-[var(--studio-ink)] hover:bg-[var(--studio-surface-low)]"
                    }`}
                  >
                    {mode.label}
                    {selected && (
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

          <div className="mt-6 grid grid-cols-1 border border-[var(--studio-rule-strong)] md:grid-cols-2">
            {/* Pinned Light Plate */}
            <div className="surface-plate-limestone border-b border-[#6E737D] p-6 md:border-r md:border-b-0 md:p-8">
              <div className="flex items-center justify-between border-b border-[#C4BDAE] pb-4">
                <span className="font-telemetry text-[13px] font-medium text-[#434852]">
                  SURFACE A // LIMESTONE FLIGHT MANUAL (#FAF8F4)
                </span>
                <span className="font-telemetry text-[13px] font-semibold text-[#B83216]">
                  16.8:1 INK CONTRAST
                </span>
              </div>
              <div className="my-6">
                <HorizontalLockup brand={activeBrand} tone="light-paper" className="max-w-[400px] h-auto" />
              </div>
              <p className="max-w-[54ch] text-base leading-[1.6] text-[#434852]">
                Primary surface for technical whitepapers, acquisition proposals, print stationery, and daylight engineering documentation.
              </p>
            </div>

            {/* Pinned Dark Plate */}
            <div className="surface-plate-obsidian p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-[#283140] pb-4">
                <span className="font-telemetry text-[13px] font-medium text-[#A8AEB8]">
                  SURFACE B // OBSIDIAN TELEMETRY & BRASS (#0C0F14)
                </span>
                <span className="font-telemetry text-[13px] font-semibold text-[#D4AC63]">
                  8.39:1 BRASS CONTRAST
                </span>
              </div>
              <div className="my-6">
                <HorizontalLockup brand={activeBrand} tone="dark-plate" className="max-w-[400px] h-auto" />
              </div>
              <p className="max-w-[54ch] text-base leading-[1.6] text-[#A8AEB8]">
                Primary surface for command-and-control consoles, anodized executive calling cards, mission seals, and classified program briefings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
