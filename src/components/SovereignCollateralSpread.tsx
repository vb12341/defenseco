import { SOVEREIGN_IDENTITIES, type BrandId } from "../data/brands";
import {
  HullStencilPlate,
  SovereignCrest,
  SovereignHorizontalLockup,
  SovereignSeal,
} from "./SovereignHeraldry";

interface SovereignCollateralSpreadProps {
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
}

export function SovereignCollateralSpread({
  activeBrand,
  onSelectBrand,
}: SovereignCollateralSpreadProps) {
  const titan = SOVEREIGN_IDENTITIES[activeBrand];
  const col = titan.collateral;

  return (
    <section id="collateral" className="scroll-mt-16 bg-[#060709] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        {/* Heading & Sovereign Identity Selector */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[64ch]">
            <h2 className="font-colossal text-[clamp(3.5rem,7.8vw,6.75rem)] leading-[0.88] font-bold tracking-[0.04em] text-[#F2EFE9]">
              Sovereign Stationery & Flight Dossiers
            </h2>
            <p className="mt-6 text-[18px] leading-[1.65] text-[#9BA3AE]">
              Physical artifacts engineered as precision instruments: 120gsm Bone Limestone archival cotton letterhead, 600gsm duplex obsidian calling plates with 24k brass foil edges, and 350gsm buckram Apollo program dossiers.
            </p>
          </div>

          {/* Minimalist Architectural Identity Switcher */}
          <div
            role="radiogroup"
            aria-label="Select sovereign identity for collateral preview"
            className="inline-flex max-w-full border border-[#C5A059] bg-[#0B0E13]"
          >
            {(["vanguard", "columbia", "hyperion"] as const).map((id, idx) => {
              const checked = activeBrand === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => onSelectBrand(id)}
                  className={`cursor-pointer px-3 py-3 font-futura text-[12px] font-bold tracking-[0.12em] transition-colors duration-150 sm:px-5 sm:py-3.5 sm:text-[13px] sm:tracking-[0.18em] ${
                    idx < 2 ? "border-r border-[#C5A059]/40" : ""
                  } ${
                    checked
                      ? "bg-[#C5A059] text-[#060709]"
                      : "text-[#F2EFE9] hover:bg-[#141922]"
                  }`}
                >
                  {SOVEREIGN_IDENTITIES[id].name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Art-Directed Studio Flat-Lay Photograph */}
        <figure className="m-0 mt-14 border border-[#1E2530] bg-[#0B0E13]">
          <div className="overflow-hidden border-b border-[#1E2530]">
            <img
              src="/images/monolith-stationery-flatlay.jpg"
              alt="Studio flat-lay on black granite featuring brass-edged obsidian volumes, blind-debossed bone cotton letterhead, and a classified dossier with vermilion ribbon"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 font-telemetry text-[11px] tracking-[0.16em] text-[#9BA3AE]">
            <span>MATERIAL STUDY // 600GSM OBSIDIAN BOARD · 24K FOIL EDGE · 120GSM COTTON RAG</span>
            <span className="text-[#C5A059]">ACTIVE COMMISSION: {titan.legalTitle}</span>
          </figcaption>
        </figure>

        {/* Live Print-Proportioned US Letter Spread: Bone White Directive + Obsidian Buckram Dossier */}
        <div className="mt-16 grid grid-cols-1 gap-12 xl:grid-cols-2">
          {/* 1. US LETTER EXECUTIVE & PROGRAM DIRECTIVE (Bone Limestone #F2EFE9) */}
          <div>
            <div className="mb-4 flex items-baseline justify-between font-telemetry text-[12px] tracking-[0.14em]">
              <span className="text-[#F2EFE9]">01 // US LETTER DIRECTIVE (8.5 X 11 IN)</span>
              <span className="text-[#C5A059]">BONE LIMESTONE COTTON (#F2EFE9)</span>
            </div>

            <div className="border border-[#1E2530] bg-[#0B0E13] p-6 sm:p-10">
              <div className="paper-limestone-sheet relative mx-auto flex aspect-[8.5/11] w-full max-w-[600px] flex-col justify-between bg-[#F2EFE9] p-6 text-[#060709] shadow-[0_24px_60px_rgba(0,0,0,0.7)] sm:p-9">
                {/* Outer 1.5pt Obsidian Perimeter Rule with Stepped Ziggurat Top Notches */}
                <div className="relative flex h-full flex-col justify-between border-[1.5px] border-[#060709] p-5 sm:p-6">
                  {/* Top-Left & Top-Right Stepped Corner Accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[1.5px] -left-[1.5px] h-3 w-3 border-r-[1.5px] border-b-[1.5px] border-[#060709] bg-[#F2EFE9]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[1.5px] -right-[1.5px] h-3 w-3 border-b-[1.5px] border-l-[1.5px] border-[#060709] bg-[#F2EFE9]"
                  />

                  {/* Subtle Blind-Debossed Crest Watermark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 bottom-12 h-48 w-48 opacity-[0.06]"
                  >
                    <SovereignCrest brand={activeBrand} surface="limestone" />
                  </div>

                  <div>
                    {/* Three-Cell MSC Form 29 Header Block */}
                    <div className="grid grid-cols-12 border-b-[1.5px] border-[#060709] pb-3.5">
                      <div className="col-span-12 pr-3 sm:col-span-7 sm:border-r sm:border-[#B7AFA0]">
                        <SovereignHorizontalLockup brand={activeBrand} surface="limestone" />
                      </div>
                      <div className="col-span-12 mt-2 flex flex-col justify-between pl-0 font-telemetry text-[9px] leading-[1.45] text-[#22262E] sm:col-span-5 sm:mt-0 sm:pl-3">
                        <div className="font-semibold text-[#060709]">{col.originHeader}</div>
                        <div>{col.addressLine}</div>
                        <div className="text-[#7A5C22]">{col.geodetic}</div>
                        <div className="mt-1 flex justify-between border-t border-[#CFC9BC] pt-1 text-[#060709]">
                          <span>REF: {col.docRef}</span>
                          <span className="font-semibold text-[#D9381E]">PAGE 01/01</span>
                        </div>
                      </div>
                    </div>

                    {/* Correspondence Body */}
                    <div className="mt-6">
                      <div className="font-telemetry text-[10.5px] font-semibold tracking-[0.08em] text-[#060709]">
                        {col.directiveSubject}
                      </div>

                      <p className="mt-5 text-[12.5px] font-semibold text-[#060709]">
                        {col.directiveSalutation}
                      </p>

                      <p className="mt-3.5 text-[12px] leading-[1.65] text-[#1A1E24]">
                        {col.directiveBody1}
                      </p>

                      <p className="mt-3.5 text-[12px] leading-[1.65] text-[#1A1E24]">
                        {col.directiveBody2}
                      </p>

                      {/* Engraved Sign-Off & Patina Bronze Medallion */}
                      <div className="mt-8 flex items-end justify-between gap-4">
                        <div>
                          <div className="font-futura text-[15px] font-bold tracking-[0.18em] text-[#060709]">
                            {col.officerName}
                          </div>
                          <div className="mt-1 h-[1px] w-44 bg-[#7A5C22]" />
                          <div className="mt-1.5 text-[11px] font-semibold text-[#060709]">
                            {col.officerRankRole}
                          </div>
                          <div className="font-telemetry text-[9.5px] tracking-[0.08em] text-[#5A6472]">
                            {col.officerCallsign} · {titan.legalTitle}
                          </div>
                        </div>

                        <div className="h-16 w-16 shrink-0">
                          <SovereignSeal brand={activeBrand} surface="limestone" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Saturn V Photogrammetric Calibration Footer */}
                  <div className="relative z-10 flex items-center justify-between border-t-[1.5px] border-[#060709] pt-2.5 font-telemetry text-[8.5px] tracking-[0.12em] text-[#22262E]">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="inline-block h-2.5 w-7 bg-[#060709]" />
                      <span className="inline-block h-2.5 w-2 border border-[#060709]" />
                      <span className="inline-block h-2.5 w-4 bg-[#060709]" />
                      <span className="inline-block h-2.5 w-3 bg-[#D9381E]" />
                    </div>
                    <span>DCO FORM 01 // {col.domain.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CLASSIFIED APOLLO FLIGHT & PROGRAM DOSSIER (350gsm Obsidian Buckram) */}
          <div>
            <div className="mb-4 flex items-baseline justify-between font-telemetry text-[12px] tracking-[0.14em]">
              <span className="text-[#F2EFE9]">02 // TECHNICAL BRIEFING DOSSIER (350GSM BUCKRAM)</span>
              <span className="text-[#C5A059]">HOT-STAMPED CAST BRONZE FOIL</span>
            </div>

            <div className="border border-[#1E2530] bg-[#0B0E13] p-6 sm:p-10">
              <div className="relative mx-auto flex aspect-[8.5/11] w-full max-w-[600px] overflow-hidden border border-[#C5A059]/60 bg-[#060709] text-[#F2EFE9] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                {/* Spine with Saturn V Self-Indexing Stage Stripes (1, 2, or 3 Bands) */}
                <div className="flex w-8 shrink-0 flex-col justify-between border-r border-[#C5A059]/45 bg-[#0B0E13] py-8 items-center">
                  <div className="space-y-2" aria-hidden="true">
                    {Array.from({ length: titan.stageBands }).map((_, sIdx) => (
                      <div key={sIdx} className="h-3 w-8 bg-[#F2EFE9]" />
                    ))}
                    <div className="h-2 w-8 bg-[#D9381E]" />
                  </div>
                  <div
                    className="font-telemetry text-[9px] tracking-[0.22em] text-[#C5A059]"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {col.dossierProgramCode} // {titan.name}
                  </div>
                </div>

                {/* Main Dossier Face */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  {/* Ruled Bronze-Keylined Program Title Block */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-[#C5A059]/55 bg-[#0B0E13] p-3 font-telemetry text-[9.5px] tracking-[0.14em]">
                      <div>
                        <div className="text-[#C5A059]">{col.dossierProgramCode}</div>
                        <div className="mt-0.5 text-[#9BA3AE]">{col.dossierEdition}</div>
                      </div>
                      <span className="border border-[#D9381E] px-2.5 py-1 font-semibold text-[#D9381E]">
                        {col.dossierClearanceStamp}
                      </span>
                    </div>

                    {/* Centerpiece Sculpted Cast-Bronze Crest */}
                    <div className="my-7 flex justify-center">
                      <div className="h-48 w-48 sm:h-56 sm:w-56">
                        <SovereignCrest brand={activeBrand} surface="obsidian" />
                      </div>
                    </div>

                    {/* Monumental Program Designation */}
                    <div className="border-t border-b border-[#C5A059]/45 py-5 text-center">
                      <div className="font-futura text-[11px] font-semibold tracking-[0.24em] text-[#C5A059]">
                        {titan.legalTitle}
                      </div>
                      <div className="mt-2.5 font-colossal text-[26px] leading-[0.98] font-bold tracking-[0.05em] text-[#F2EFE9] sm:text-[31px]">
                        {col.dossierDesignation}
                      </div>
                      <p className="mx-auto mt-2.5 max-w-[44ch] text-[12px] leading-[1.5] text-[#9BA3AE]">
                        {col.dossierSubtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Telemetry Custody Footer */}
                  <div className="flex items-center justify-between font-telemetry text-[9.5px] tracking-[0.14em] text-[#9BA3AE]">
                    <span>{col.geodetic}</span>
                    <span className="text-[#C5A059]">COPY 01 OF 12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. 600GSM BRASS-EDGED CALLING CARDS (3.5 X 2.0 IN OBVERSE & REVERSE) + HULL PLATE */}
        <div className="mt-14 border border-[#1E2530] bg-[#0B0E13] p-8 sm:p-10">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2 font-telemetry text-[12px] tracking-[0.14em]">
            <span className="text-[#F2EFE9]">
              03 // 600GSM DUPLEX CALLING PLATES (3.5 X 2.0 IN) & MACHINED HULL BADGE
            </span>
            <span className="text-[#E2C381]">24K BURNISHED BRASS FOIL EDGE-PAINTING</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* OBVERSE: Matte Obsidian + 24k Brass Edge + Stamped Crest */}
            <div className="flex flex-col justify-between">
              <div className="relative mx-auto flex aspect-[1.75/1] w-full max-w-[430px] flex-col justify-between border-2 border-[#E2C381] bg-[#060709] p-6 text-[#F2EFE9] shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
                {/* Four 3mm Corner Crosshair Ticks */}
                <span className="absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-[#C5A059]" />
                <span className="absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-[#C5A059]" />
                <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#C5A059]" />
                <span className="absolute right-3 bottom-3 h-2.5 w-2.5 border-r border-b border-[#C5A059]" />

                <div className="my-auto flex flex-col items-center text-center">
                  <div className="h-16 w-16">
                    <SovereignCrest brand={activeBrand} surface="obsidian" />
                  </div>
                  <div className="mt-3 font-futura text-[20px] font-bold tracking-[0.26em] text-[#E2C381]">
                    {titan.name}
                  </div>
                  <div className="mt-1 font-telemetry text-[8.5px] tracking-[0.18em] text-[#9BA3AE]">
                    {titan.directorateSubtitle}
                  </div>
                </div>
              </div>
              <div className="mt-3 text-center font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                OBVERSE // HOT-STAMPED BRONZE ON 600GSM OBSIDIAN
              </div>
            </div>

            {/* REVERSE: Bone Limestone MSC Form 29 Personnel Spec Grid */}
            <div className="flex flex-col justify-between">
              <div className="paper-limestone-sheet relative mx-auto flex aspect-[1.75/1] w-full max-w-[430px] flex-col justify-between border-2 border-[#C5A059] bg-[#F2EFE9] p-5 text-[#060709] shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <div className="flex items-start justify-between border-b-[1.5px] border-[#060709] pb-2.5">
                  <div>
                    <div className="font-futura text-[16px] font-bold tracking-[0.16em] text-[#060709]">
                      {col.officerName}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#22262E]">
                      {col.officerRankRole}
                    </div>
                  </div>
                  <span className="border border-[#D9381E] px-2 py-0.5 font-telemetry text-[9.5px] font-semibold tracking-[0.12em] text-[#D9381E]">
                    {col.sectorCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 py-2 font-telemetry text-[9.5px]">
                  <div>
                    <span className="text-[#5A6472]">CALLSIGN // </span>
                    <span className="font-semibold text-[#060709]">{col.officerCallsign}</span>
                  </div>
                  <div>
                    <span className="text-[#5A6472]">COMMS // </span>
                    <span className="font-semibold text-[#060709]">{col.directComms}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#5A6472]">SECURE // </span>
                    <span className="font-semibold text-[#7A5C22]">
                      {col.officerName.split(" ").pop()?.toLowerCase()}@{col.domain}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#CFC9BC] pt-2 font-telemetry text-[9px] text-[#434852]">
                  <span>{col.geodetic}</span>
                  <span className="font-semibold text-[#060709]">{col.docRef}</span>
                </div>
              </div>
              <div className="mt-3 text-center font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                REVERSE // MSC FORM 29 PERSONNEL CREDENTIAL
              </div>
            </div>

            {/* AIRFRAME TITANIUM STENCIL PLATE */}
            <div className="flex flex-col justify-between">
              <div className="mx-auto flex aspect-[1.75/1] w-full max-w-[430px] items-center justify-center border border-[#263040] bg-[#080A0E] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
                <HullStencilPlate brand={activeBrand} />
              </div>
              <div className="mt-3 text-center font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                AIRFRAME // LASER-ETCHED ANODIZED TITANIUM
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
