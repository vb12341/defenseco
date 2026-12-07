import { useState } from "react";
import { BRAND_PROPOSALS, type BrandId, type MarkVariant } from "../data/brands";
import { BrandMarkByVariant, PrimaryEmblem } from "./BrandMarks";

interface IdentityProposalsSectionProps {
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
}

const BRAND_ORDER: BrandId[] = ["altair", "meridian", "talos"];

const VARIANT_OPTIONS: { id: MarkVariant; label: string }[] = [
  { id: "emblem", label: "Primary Emblem" },
  { id: "lockup", label: "Horizontal Lockup" },
  { id: "stencil", label: "Airframe Stencil" },
  { id: "seal", label: "Mission Seal" },
];

export function IdentityProposalsSection({
  activeBrand,
  onSelectBrand,
}: IdentityProposalsSectionProps) {
  const [matrixVariant, setMatrixVariant] = useState<MarkVariant>("emblem");
  const [showConstruction, setShowConstruction] = useState<boolean>(false);

  return (
    <section
      id="identities"
      className="scroll-mt-16 border-b border-[var(--studio-rule-strong)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[64ch]">
            <h2 className="font-monument text-[36px] leading-[1.08] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              Three Sovereign Name & Mark Proposals
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[var(--studio-muted)]">
              Each candidate spans autonomous robotics, battlespace C2 software, and stealth aerospace within one shared Civic Astronautics language, tilting strategic gravity so leadership can select the sharpest posture.
            </p>
          </div>

          {/* Mark Variant & Grid Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Inspect mark format across all three proposals"
              className="inline-flex overflow-x-auto border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
            >
              {VARIANT_OPTIONS.map((opt) => {
                const isSelected = matrixVariant === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    id={`matrix-tab-${opt.id}`}
                    aria-selected={isSelected}
                    onClick={() => setMatrixVariant(opt.id)}
                    className={`cursor-pointer px-3.5 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                      isSelected
                        ? "bg-[var(--studio-surface-low)] text-[var(--studio-ink)]"
                        : "text-[var(--studio-muted)] hover:text-[var(--studio-ink)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2.5 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] px-3.5 py-2.5 text-[14px] font-medium text-[var(--studio-ink)] select-none">
              <input
                type="checkbox"
                checked={showConstruction}
                onChange={(e) => setShowConstruction(e.target.checked)}
                className="h-4 w-4 cursor-pointer"
              />
              <span>Construction Grid</span>
            </label>
          </div>
        </div>

        {/* Side-by-Side 3-Proposal Comparison Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`matrix-tab-${matrixVariant}`}
          className="mt-10 grid grid-cols-1 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] lg:grid-cols-3"
        >
          {BRAND_ORDER.map((id, idx) => {
            const item = BRAND_PROPOSALS[id];
            const isActive = activeBrand === id;
            return (
              <article
                key={id}
                className={`flex flex-col justify-between p-6 md:p-8 ${
                  idx < 2
                    ? "border-b border-[var(--studio-rule-strong)] lg:border-r lg:border-b-0"
                    : ""
                } ${isActive ? "bg-[var(--studio-surface)]" : "bg-[var(--studio-surface-low)]/45"}`}
              >
                <div>
                  {/* Top Active Bar & Title */}
                  <div className="flex items-baseline justify-between gap-3 border-b border-[var(--studio-rule)] pb-4">
                    <h3 className="font-monument text-[28px] leading-[1.1] font-bold tracking-[0.04em] text-[var(--studio-ink)]">
                      {item.fullName}
                    </h3>
                    <span className="font-telemetry text-[13px] font-medium text-[var(--studio-brass)]">
                      {item.shortName}
                    </span>
                  </div>

                  {/* Vector Specimen Stage */}
                  <div className="telemetry-grid-bg relative my-6 flex min-h-[240px] items-center justify-center border border-[var(--studio-rule)] bg-[var(--studio-surface)] p-6">
                    <div
                      className={
                        matrixVariant === "lockup" || matrixVariant === "stencil"
                          ? "w-full max-w-[360px]"
                          : "h-[188px] w-[188px]"
                      }
                    >
                      <BrandMarkByVariant
                        brand={id}
                        variant={matrixVariant}
                        showGrid={showConstruction}
                      />
                    </div>
                  </div>

                  {/* Strategic Center of Gravity */}
                  <p className="font-telemetry text-[13px] font-medium text-[var(--studio-accent)]">
                    {item.centerOfGravity}
                  </p>
                  <p className="mt-3 text-base leading-[1.6] text-[var(--studio-ink)]">
                    {item.positioningSummary}
                  </p>

                  {/* 3-Domain Breakdown */}
                  <dl className="mt-6 space-y-3 border-t border-[var(--studio-rule)] pt-4 text-base leading-[1.55]">
                    <div>
                      <dt className="font-telemetry text-[13px] font-semibold text-[var(--studio-muted)]">
                        Autonomous Systems
                      </dt>
                      <dd className="mt-0.5 text-[var(--studio-ink)]">{item.domainEmphasis.autonomy}</dd>
                    </div>
                    <div>
                      <dt className="font-telemetry text-[13px] font-semibold text-[var(--studio-muted)]">
                        Defense Intelligence & C2
                      </dt>
                      <dd className="mt-0.5 text-[var(--studio-ink)]">{item.domainEmphasis.intelligence}</dd>
                    </div>
                    <div>
                      <dt className="font-telemetry text-[13px] font-semibold text-[var(--studio-muted)]">
                        Stealth Aerospace
                      </dt>
                      <dd className="mt-0.5 text-[var(--studio-ink)]">{item.domainEmphasis.stealth}</dd>
                    </div>
                  </dl>
                </div>

                {/* Activate Proposal Action */}
                <div className="mt-8 border-t border-[var(--studio-rule)] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectBrand(id)}
                    aria-pressed={isActive}
                    className={`w-full cursor-pointer px-4 py-3 font-telemetry text-[13px] font-semibold transition-colors duration-150 ${
                      isActive
                        ? "bg-[var(--studio-accent)] text-[#FAF8F4]"
                        : "border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] text-[var(--studio-ink)] hover:bg-[var(--studio-ink)] hover:text-[var(--studio-surface)]"
                    }`}
                  >
                    {isActive
                      ? `ACTIVE IN STUDIO: ${item.shortName}`
                      : `LOAD ${item.shortName} ACROSS STUDIO`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete 4-Lockup Plate Strip for Active Identity */}
        <div className="mt-12 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] p-6 md:p-8">
          <div className="flex flex-col gap-2 border-b border-[var(--studio-rule)] pb-5 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              Complete Vector Mark Sheet: {BRAND_PROPOSALS[activeBrand].fullName}
            </h3>
            <span className="font-telemetry text-[13px] text-[var(--studio-muted)]">
              4 REQUIRED LOCKUPS // PURE GEOMETRIC SVG PRIMITIVES
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="flex flex-col justify-between border border-[var(--studio-rule)] p-5">
              <div className="flex h-[168px] items-center justify-center">
                <div className="h-[144px] w-[144px]">
                  <BrandMarkByVariant brand={activeBrand} variant="emblem" showGrid={showConstruction} />
                </div>
              </div>
              <div className="mt-4 border-t border-[var(--studio-rule)] pt-3">
                <p className="font-telemetry text-[13px] font-semibold text-[var(--studio-ink)]">
                  Primary Architectural Emblem
                </p>
                <p className="mt-1 text-[14px] text-[var(--studio-muted)]">
                  Podiums, building reliefs, and executive flags.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[var(--studio-rule)] p-5">
              <div className="flex h-[168px] items-center justify-center">
                <BrandMarkByVariant brand={activeBrand} variant="lockup" className="w-full h-auto" />
              </div>
              <div className="mt-4 border-t border-[var(--studio-rule)] pt-3">
                <p className="font-telemetry text-[13px] font-semibold text-[var(--studio-ink)]">
                  Horizontal Masthead Lockup
                </p>
                <p className="mt-1 text-[14px] text-[var(--studio-muted)]">
                  Web navigation, letterhead headers, and C2 consoles.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[var(--studio-rule)] p-5">
              <div className="flex h-[168px] items-center justify-center">
                <BrandMarkByVariant brand={activeBrand} variant="stencil" className="w-full h-auto" />
              </div>
              <div className="mt-4 border-t border-[var(--studio-rule)] pt-3">
                <p className="font-telemetry text-[13px] font-semibold text-[var(--studio-ink)]">
                  Airframe & Hull Stencil
                </p>
                <p className="mt-1 text-[14px] text-[var(--studio-muted)]">
                  Low-observable wings, robotic chassis, and flight cases.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[var(--studio-rule)] p-5">
              <div className="flex h-[168px] items-center justify-center">
                <div className="h-[148px] w-[148px]">
                  <BrandMarkByVariant brand={activeBrand} variant="seal" showGrid={showConstruction} />
                </div>
              </div>
              <div className="mt-4 border-t border-[var(--studio-rule)] pt-3">
                <p className="font-telemetry text-[13px] font-semibold text-[var(--studio-ink)]">
                  Circular Mission Seal
                </p>
                <p className="mt-1 text-[14px] text-[var(--studio-muted)]">
                  Program dossiers, cast-bronze plaques, and flight patches.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Comparative Evaluation Matrix Table */}
        <div className="mt-12">
          <h3
            id="founder-decision-matrix-heading"
            className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]"
          >
            Founder Comparative Selection Matrix
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="founder-decision-matrix-heading"
            className="spec-table-region mt-4"
          >
            <table className="spec-table text-base">
              <thead>
                <tr className="font-telemetry text-[13px]">
                  <th scope="col">Candidate</th>
                  <th scope="col">Civic & Apollo Etymology</th>
                  <th scope="col">Lead Strategic Gravity</th>
                  <th scope="col">Wordmark Geometry</th>
                  <th scope="col">Hull Stencil Code</th>
                </tr>
              </thead>
              <tbody>
                {BRAND_ORDER.map((id) => {
                  const row = BRAND_PROPOSALS[id];
                  return (
                    <tr key={id}>
                      <th scope="row">
                        <div className="flex items-center gap-3">
                          <span className="inline-block h-7 w-7 shrink-0">
                            <PrimaryEmblem brand={id} />
                          </span>
                          <span>{row.fullName}</span>
                        </div>
                      </th>
                      <td data-col-label="Civic & Apollo Etymology">{row.etymology}</td>
                      <td data-col-label="Lead Strategic Gravity">{row.centerOfGravity}</td>
                      <td data-col-label="Wordmark Geometry">{row.emblemArchitecture}</td>
                      <td data-col-label="Hull Stencil Code" className="font-telemetry text-[13px]">
                        {row.stencilCode}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
