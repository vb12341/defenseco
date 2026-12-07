import { useState } from "react";
import { BRAND_PROPOSALS, type BrandId } from "../data/brands";
import { HorizontalLockup, MissionSeal, PrimaryEmblem, VehicleStencilMark } from "./BrandMarks";

interface StationerySectionProps {
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
}

type CollateralFilter = "all" | "letterhead" | "cards" | "dossier";

export function StationerySection({
  activeBrand,
  onSelectBrand,
}: StationerySectionProps) {
  const [filter, setFilter] = useState<CollateralFilter>("all");
  const [dossierStock, setDossierStock] = useState<"obsidian" | "vellum">("obsidian");

  const brand = BRAND_PROPOSALS[activeBrand];
  const st = brand.stationery;

  const showLetterhead = filter === "all" || filter === "letterhead";
  const showCards = filter === "all" || filter === "cards";
  const showDossier = filter === "all" || filter === "dossier";

  return (
    <section id="stationery" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-6">
        {/* Section Heading & Live Company + Artifact Controls */}
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-[64ch]">
            <h2 className="font-monument text-[36px] leading-[1.08] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
              Executive Stationery & Program Dossiers
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[var(--studio-muted)]">
              True-proportion physical collateral rendered on US Letter (8.5 x 11 in) cotton vellum, anodized 3.5 x 2.0 in calling plates, and Apollo-class technical briefing covers. Switch candidate names to compare print presence live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Live 3-Brand Switcher Synced With Studio */}
            <div
              role="radiogroup"
              aria-label="Switch company name on stationery suite"
              className="inline-flex border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
            >
              {(["altair", "meridian", "talos"] as const).map((id) => {
                const selected = activeBrand === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectBrand(id)}
                    className={`relative cursor-pointer px-3.5 py-2.5 font-telemetry text-[13px] font-semibold transition-colors duration-150 ${
                      selected
                        ? "bg-[var(--studio-accent)] text-[#FAF8F4]"
                        : "text-[var(--studio-ink)] hover:bg-[var(--studio-surface-low)]"
                    }`}
                  >
                    {BRAND_PROPOSALS[id].shortName}
                  </button>
                );
              })}
            </div>

            {/* Artifact Filter */}
            <div
              role="radiogroup"
              aria-label="Filter collateral artifacts"
              className="inline-flex flex-wrap border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
            >
              {(
                [
                  { id: "all", label: "Full Suite" },
                  { id: "letterhead", label: "Letterhead" },
                  { id: "cards", label: "Calling Cards" },
                  { id: "dossier", label: "Dossier Cover" },
                ] as const
              ).map((item) => {
                const checked = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    onClick={() => setFilter(item.id)}
                    className={`relative cursor-pointer px-3.5 py-2.5 text-[14px] font-medium transition-colors duration-150 ${
                      checked
                        ? "bg-[var(--studio-ink)] text-[var(--studio-surface)]"
                        : "text-[var(--studio-ink)] hover:bg-[var(--studio-surface-low)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Physical Artifacts Stage */}
        <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-12">
          {/* ARTIFACT 1: US LETTER EXECUTIVE LETTERHEAD (8.5 x 11 in) */}
          {showLetterhead && (
            <div className={filter === "letterhead" ? "xl:col-span-8 xl:col-start-3" : "xl:col-span-6"}>
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                  Executive Letterhead (8.5 x 11 in Cotton Vellum)
                </h3>
                <span className="font-telemetry text-[13px] text-[var(--studio-muted)]">
                  120 GSM RAG // ENGRAVED BRONZE & CARBON INK
                </span>
              </div>

              <div className="telemetry-grid-bg border border-[var(--studio-rule-strong)] bg-[var(--studio-surface-low)] p-5 sm:p-8">
                {/* Physical Paper Sheet */}
                <div className="surface-plate-limestone relative mx-auto flex aspect-[8.5/11] w-full max-w-[620px] flex-col justify-between overflow-hidden border border-[#9A9384] bg-[#FAF8F4] p-6 text-[#111317] shadow-[0_12px_32px_rgba(12,15,20,0.16)] sm:p-10">
                  {/* Subtle Geometric Emblem Watermark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 bottom-14 h-52 w-52 opacity-[0.055]"
                  >
                    <PrimaryEmblem brand={activeBrand} tone="light-paper" />
                  </div>

                  {/* Top Stepped Art Deco & NASA Control Header */}
                  <div>
                    <div className="flex flex-col justify-between gap-4 border-b-2 border-[#111317] pb-4 sm:flex-row sm:items-start">
                      <div className="w-[240px] sm:w-[275px]">
                        <HorizontalLockup brand={activeBrand} tone="light-paper" />
                      </div>
                      <div className="text-left font-telemetry text-[10px] leading-[1.45] text-[#434852] sm:text-right">
                        <div className="font-semibold text-[#111317]">{st.hqFacility}</div>
                        <div>{st.hqAddressLine1}</div>
                        <div>{st.hqAddressLine2}</div>
                        <div className="text-[#785822]">{st.coordinates}</div>
                      </div>
                    </div>
                    {/* Secondary Brass Hairline & Document Control Row */}
                    <div className="mt-[3px] flex flex-wrap items-center justify-between gap-2 border-t border-b border-[#785822] py-1.5 font-telemetry text-[10px] text-[#111317]">
                      <span>DOC REF: {st.docControlId}</span>
                      <span>DATE: 07 DEC 2026</span>
                      <span className="font-semibold text-[#B83216]">UNCLASSIFIED // EXECUTIVE</span>
                    </div>

                    {/* Correspondence Body */}
                    <div className="mt-6 sm:mt-8">
                      <p className="font-telemetry text-[11px] font-semibold tracking-[0.04em] text-[#111317]">
                        {st.letterSubject}
                      </p>

                      <p className="mt-5 font-grotesque text-[13px] font-medium text-[#111317] sm:text-[13.5px]">
                        {st.letterSalutation}
                      </p>

                      <p className="mt-3.5 font-grotesque text-[12.5px] leading-[1.62] text-[#22262E] sm:text-[13px]">
                        {st.letterParagraph1}
                      </p>

                      <p className="mt-3.5 font-grotesque text-[12.5px] leading-[1.62] text-[#22262E] sm:text-[13px]">
                        {st.letterParagraph2}
                      </p>

                      {/* Engraved Sign-off */}
                      <div className="mt-7 flex items-end justify-between gap-4 pt-2">
                        <div>
                          <div className="font-monument text-[20px] tracking-[0.06em] text-[#111317]">
                            {st.executiveName}
                          </div>
                          <div className="mt-0.5 h-[1px] w-44 bg-[#785822]" />
                          <div className="mt-1.5 font-grotesque text-[11.5px] font-semibold text-[#111317]">
                            {st.executiveTitle}
                          </div>
                          <div className="font-telemetry text-[10px] text-[#434852]">
                            {st.letterClosingRole} // {brand.legalEntity}
                          </div>
                        </div>

                        <div className="h-14 w-14 shrink-0 opacity-90">
                          <MissionSeal brand={activeBrand} tone="light-paper" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Saturn V Optical Calibration Strip & Footer */}
                  <div className="relative z-10 border-t border-[#111317] pt-2.5">
                    <div className="flex items-center justify-between gap-3 font-telemetry text-[9.5px] text-[#434852]">
                      <span>{brand.legalEntity}</span>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="inline-block h-2 w-5 bg-[#111317]" />
                        <span className="inline-block h-2 w-2 border border-[#111317]" />
                        <span className="inline-block h-2 w-5 bg-[#111317]" />
                        <span className="inline-block h-2 w-3 bg-[#B83216]" />
                      </div>
                      <span>HTTPS://{st.domain.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ARTIFACT 3: MISSION / PROGRAM TECHNICAL BRIEFING DOSSIER COVER (8.5 x 11 in) */}
          {showDossier && (
            <div className={filter === "dossier" ? "xl:col-span-8 xl:col-start-3" : "xl:col-span-6"}>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                  Program Technical Briefing Dossier
                </h3>

                <div
                  role="radiogroup"
                  aria-label="Dossier cover stock"
                  className="inline-flex border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={dossierStock === "obsidian"}
                    onClick={() => setDossierStock("obsidian")}
                    className={`cursor-pointer px-2.5 py-1 font-telemetry text-[12px] font-medium transition-colors duration-150 ${
                      dossierStock === "obsidian"
                        ? "bg-[var(--studio-ink)] text-[var(--studio-surface)]"
                        : "text-[var(--studio-muted)] hover:text-[var(--studio-ink)]"
                    }`}
                  >
                    Obsidian Cover
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={dossierStock === "vellum"}
                    onClick={() => setDossierStock("vellum")}
                    className={`cursor-pointer px-2.5 py-1 font-telemetry text-[12px] font-medium transition-colors duration-150 ${
                      dossierStock === "vellum"
                        ? "bg-[var(--studio-ink)] text-[var(--studio-surface)]"
                        : "text-[var(--studio-muted)] hover:text-[var(--studio-ink)]"
                    }`}
                  >
                    Apollo Vellum
                  </button>
                </div>
              </div>

              <div className="telemetry-grid-bg border border-[var(--studio-rule-strong)] bg-[var(--studio-surface-low)] p-5 sm:p-8">
                <div
                  className={`relative mx-auto flex aspect-[8.5/11] w-full max-w-[620px] flex-col justify-between border p-6 shadow-[0_12px_32px_rgba(12,15,20,0.22)] sm:p-10 ${
                    dossierStock === "obsidian"
                      ? "surface-plate-obsidian border-[#474F5C] bg-[#0C0F14] text-[#ECE8DF]"
                      : "surface-plate-limestone border-[#6E737D] bg-[#FAF8F4] text-[#111317]"
                  }`}
                >
                  {/* Top Apollo Handbook Control Block + Saturn Roll Bar */}
                  <div>
                    <div
                      className={`flex items-center justify-between border-b pb-3 font-telemetry text-[10.5px] font-semibold ${
                        dossierStock === "obsidian"
                          ? "border-[#D4AC63] text-[#D4AC63]"
                          : "border-[#111317] text-[#111317]"
                      }`}
                    >
                      <span>{st.dossierCode}</span>
                      <span>CONTRACT {st.dossierContractRef}</span>
                    </div>

                    {/* Saturn V Optical Roll-Block Header Strip */}
                    <div
                      aria-hidden="true"
                      className={`mt-2.5 grid h-3.5 grid-cols-12 border ${
                        dossierStock === "obsidian" ? "border-[#ECE8DF]" : "border-[#111317]"
                      }`}
                    >
                      {Array.from({ length: 12 }, (_, idx) => (
                        <div
                          key={idx}
                          className={
                            idx === 11
                              ? dossierStock === "obsidian"
                                ? "bg-[#E85535]"
                                : "bg-[#B83216]"
                              : idx % 2 === 0
                                ? dossierStock === "obsidian"
                                  ? "bg-[#ECE8DF]"
                                  : "bg-[#111317]"
                                : "bg-transparent"
                          }
                        />
                      ))}
                    </div>

                    {/* Stepped Ziggurat Monumental Dossier Frame */}
                    <div
                      className={`mt-6 border p-5 sm:p-6 ${
                        dossierStock === "obsidian"
                          ? "border-[#283140] bg-[#121720]"
                          : "border-[#C4BDAE] bg-[#F4F1EA]"
                      }`}
                    >
                      <div className="flex items-center justify-between font-telemetry text-[10px]">
                        <span
                          className={
                            dossierStock === "obsidian" ? "text-[#A8AEB8]" : "text-[#434852]"
                          }
                        >
                          {brand.legalEntity}
                        </span>
                        <span
                          className={
                            dossierStock === "obsidian"
                              ? "font-semibold text-[#E85535]"
                              : "font-semibold text-[#B83216]"
                          }
                        >
                          VOL. I // SYSTEMS SPEC
                        </span>
                      </div>

                      {/* Centered Circular Mission Seal */}
                      <div className="my-6 flex justify-center">
                        <div className="h-36 w-36 sm:h-44 sm:w-44">
                          <MissionSeal
                            brand={activeBrand}
                            tone={dossierStock === "obsidian" ? "dark-plate" : "light-paper"}
                          />
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="font-monument text-[24px] leading-[1.04] font-bold tracking-[0.04em] sm:text-[28px]">
                          {st.dossierProgramTitle}
                        </div>
                        <p
                          className={`mx-auto mt-2.5 max-w-[46ch] font-grotesque text-[12px] leading-[1.5] ${
                            dossierStock === "obsidian" ? "text-[#A8AEB8]" : "text-[#434852]"
                          }`}
                        >
                          {st.dossierSubtitle}
                        </p>
                      </div>
                    </div>

                    {/* 3-Module Technical Contents Index */}
                    <div className="mt-5 space-y-2 font-telemetry text-[10.5px]">
                      {st.dossierModules.map((mod, idx) => (
                        <div
                          key={mod}
                          className={`flex items-center justify-between border-b pb-1.5 ${
                            dossierStock === "obsidian"
                              ? "border-[#283140] text-[#ECE8DF]"
                              : "border-[#DCD4C4] text-[#111317]"
                          }`}
                        >
                          <span>
                            SEC 0{idx + 1} // {mod}
                          </span>
                          <span
                            className={
                              dossierStock === "obsidian" ? "text-[#D4AC63]" : "text-[#785822]"
                            }
                          >
                            VERIFIED
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Distribution & Facility Block */}
                  <div
                    className={`border-t pt-3 font-telemetry text-[10px] ${
                      dossierStock === "obsidian"
                        ? "border-[#D4AC63] text-[#A8AEB8]"
                        : "border-[#111317] text-[#434852]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={
                          dossierStock === "obsidian"
                            ? "font-semibold text-[#ECE8DF]"
                            : "font-semibold text-[#111317]"
                        }
                      >
                        {st.dossierClearance}
                      </span>
                      <span>{st.coordinates}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ARTIFACT 2: CALLING CARDS (3.5 x 2.0 in Recto & Verso + Hull Stencil Plate) */}
          {showCards && (
            <div className="xl:col-span-12">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-monument text-[24px] leading-[1.18] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                  Executive Calling Cards (3.5 x 2.0 in Recto & Verso) & Vehicle Hull Plate
                </h3>
                <span className="font-telemetry text-[13px] text-[var(--studio-muted)]">
                  DUPLEX OBSIDIAN / COTTON RAG STOCK WITH FOIL-STAMPED BRASS
                </span>
              </div>

              <div className="telemetry-grid-bg grid grid-cols-1 gap-8 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface-low)] p-6 sm:p-8 lg:grid-cols-3">
                {/* CARD RECTO (FRONT): Anodized Obsidian & Gilded Brass */}
                <div className="flex flex-col justify-between">
                  <div className="surface-plate-obsidian relative mx-auto flex aspect-[1.75/1] w-full max-w-[420px] flex-col justify-between border border-[#D4AC63] bg-[#0C0F14] p-6 text-[#ECE8DF] shadow-[0_10px_28px_rgba(12,15,20,0.25)]">
                    {/* Inner Stepped Brass Corner Frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 border border-[#D4AC63]/55"
                    />
                    <div className="relative z-10 flex items-center justify-between font-telemetry text-[10px] text-[#D4AC63]">
                      <span>{brand.stencilCode}</span>
                      <span className="inline-block h-2 w-5 bg-[#E85535]" aria-hidden="true" />
                    </div>

                    <div className="relative z-10 my-auto flex items-center gap-4 py-2">
                      <div className="h-16 w-16 shrink-0">
                        <PrimaryEmblem brand={activeBrand} tone="dark-plate" />
                      </div>
                      <div>
                        <div className="font-monument text-[32px] leading-none font-bold tracking-[0.12em] text-[#ECE8DF]">
                          {brand.shortName}
                        </div>
                        <div className="mt-1.5 font-telemetry text-[10px] tracking-[0.14em] text-[#D4AC63]">
                          {brand.divisionLine}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between font-telemetry text-[9.5px] text-[#A8AEB8]">
                      <span>UNITED STATES OF AMERICA</span>
                      <span>{st.domain.toUpperCase()}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-center font-telemetry text-[13px] text-[var(--studio-muted)]">
                    Recto: Anodized Obsidian & Stamped Brass
                  </p>
                </div>

                {/* CARD VERSO (BACK): Cotton Vellum Apollo Specification Grid */}
                <div className="flex flex-col justify-between">
                  <div className="surface-plate-limestone relative mx-auto flex aspect-[1.75/1] w-full max-w-[420px] flex-col justify-between border border-[#6E737D] bg-[#FAF8F4] p-5 text-[#111317] shadow-[0_10px_28px_rgba(12,15,20,0.14)]">
                    <div className="flex items-start justify-between gap-3 border-b border-[#111317] pb-2.5">
                      <div>
                        <div className="font-monument text-[22px] leading-none font-bold tracking-[0.06em] text-[#111317]">
                          {st.executiveName}
                        </div>
                        <div className="mt-1 font-grotesque text-[11.5px] font-medium text-[#434852]">
                          {st.executiveTitle}
                        </div>
                      </div>
                      <div className="h-11 w-11 shrink-0">
                        <MissionSeal brand={activeBrand} tone="light-paper" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 py-2 font-telemetry text-[10px]">
                      <div>
                        <span className="text-[#6E737D]">DIRECT // </span>
                        <span className="font-semibold text-[#111317]">{st.executivePhone}</span>
                      </div>
                      <div>
                        <span className="text-[#6E737D]">NET // </span>
                        <span className="font-semibold text-[#B83216]">
                          {st.executiveName.split(" ").pop()?.toLowerCase()}@{st.domain}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-[#6E737D]">FACILITY // </span>
                        <span className="text-[#111317]">{st.hqFacility}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#C4BDAE] pt-2 font-telemetry text-[9.5px] text-[#434852]">
                      <span>GRID {st.coordinates}</span>
                      <span className="font-semibold text-[#785822]">{st.docControlId}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-center font-telemetry text-[13px] text-[var(--studio-muted)]">
                    Verso: Ruled Cotton Vellum Officer Telemetry
                  </p>
                </div>

                {/* VEHICLE / FLIGHT-CASE ALUMINUM ASSET PLATE */}
                <div className="flex flex-col justify-between">
                  <div className="mx-auto flex aspect-[1.75/1] w-full max-w-[420px] flex-col justify-center border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] p-4 shadow-[0_10px_28px_rgba(12,15,20,0.14)]">
                    <VehicleStencilMark brand={activeBrand} className="w-full h-auto" />
                  </div>
                  <p className="mt-3 text-center font-telemetry text-[13px] text-[var(--studio-muted)]">
                    Airframe & Autonomous Chassis Stencil Plate
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
