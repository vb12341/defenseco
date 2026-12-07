import { SOVEREIGN_IDENTITIES, type BrandId } from "../data/brands";
import { HullStencilPlate, SovereignCrest, SovereignSeal } from "./SovereignHeraldry";

interface TitanChaptersSectionProps {
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
}

const TITAN_ORDER: BrandId[] = ["vanguard", "columbia", "hyperion"];

export function TitanChaptersSection({
  activeBrand,
  onSelectBrand,
}: TitanChaptersSectionProps) {
  return (
    <section id="heraldry" className="scroll-mt-16 bg-[#060709]">
      {/* Opening Heraldry Monograph Banner */}
      <div className="border-b border-[#1E2530] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
          <h2 className="font-colossal max-w-[18ch] text-[clamp(3.75rem,8.5vw,7.5rem)] leading-[0.88] font-bold tracking-[0.04em] text-[#F2EFE9]">
            Three Sovereign Defense Identities
          </h2>
          <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.65] text-[#9BA3AE]">
            Presented as full-scale architectural chapters rather than competing dashboard cards. Each candidate commands a bespoke cast-bronze vector crest, Mach-5 fuselage stencil, and sovereign vault seal spanning autonomy, C2 intelligence, and stealth flight.
          </p>
        </div>
      </div>

      {/* Three Full-Viewport Heroic Chapters */}
      {TITAN_ORDER.map((id, index) => {
        const titan = SOVEREIGN_IDENTITIES[id];
        const isSelected = activeBrand === id;
        const crestLeft = index % 2 === 0;

        return (
          <article
            key={id}
            id={`chapter-${id}`}
            className="fluted-obsidian-bg relative border-b border-[#1E2530] py-24 md:py-36"
          >
            <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
              {/* Top MSC Form 29 Architectural Chapter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#1E2530] py-3.5 font-telemetry text-[12px] tracking-[0.16em]">
                <div className="flex items-center gap-4">
                  {/* Saturn V Stage-Band Indicator (1, 2, or 3 Bands) */}
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: titan.stageBands }).map((_, bIdx) => (
                      <span key={bIdx} className="inline-block h-3.5 w-2 bg-[#C5A059]" />
                    ))}
                  </span>
                  <span className="text-[#C5A059]">{titan.monographIndex}</span>
                </div>
                <span className="text-[#9BA3AE]">{titan.legalTitle}</span>
              </div>

              {/* Colossal Full-Width Titan Wordmark */}
              <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <h3 className="font-colossal text-[clamp(4.5rem,11vw,9.5rem)] leading-[0.84] font-bold tracking-[0.06em] text-[#F2EFE9]">
                  {titan.name}
                </h3>
                <p className="max-w-[38ch] font-futura text-[18px] leading-[1.35] font-medium tracking-[0.12em] text-[#C5A059]">
                  {titan.directorateSubtitle}
                </p>
              </div>

              {/* Main Heroic Spread: Sculptural 400-lb Crest Plinth + Editorial & Secondary Plates */}
              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
                {/* Sculptural Primary Crest Plinth (6 Cols) */}
                <div
                  className={`ziggurat-plinth orbital-reticle-bg flex flex-col justify-between p-8 sm:p-12 lg:col-span-6 ${
                    crestLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center justify-between font-telemetry text-[11px] tracking-[0.16em] text-[#9BA3AE]">
                    <span>PRIMARY HANGAR PORTAL CREST</span>
                    <span className="text-[#C5A059]">ORTHOGRAPHIC 1:1</span>
                  </div>

                  <div className="my-8 flex items-center justify-center">
                    <div className="aspect-square w-full max-w-[390px]">
                      <SovereignCrest brand={id} surface="obsidian" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#1E2530] pt-4 font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                    <span>CAST ARCHITECTURAL BRONZE (#C5A059)</span>
                    <span className="text-[#D9381E]">{titan.airframeCallsign}</span>
                  </div>
                </div>

                {/* Narrative, Hull Stencil, and Vault Seal Column (6 Cols) */}
                <div
                  className={`flex flex-col justify-between gap-8 lg:col-span-6 ${
                    crestLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div>
                    <p className="text-[22px] leading-[1.45] font-medium text-[#F2EFE9]">
                      {titan.headlineThesis}
                    </p>
                    <p className="mt-4 max-w-[60ch] text-base leading-[1.65] text-[#9BA3AE]">
                      {titan.provenanceNarrative}
                    </p>
                    <p className="mt-4 max-w-[60ch] border-l-2 border-[#C5A059] pl-4 text-[15px] leading-[1.6] text-[#C5A059]">
                      {titan.heraldryDescription}
                    </p>
                  </div>

                  {/* Secondary Marks: Mach-5 Hull Stencil + Circular Vault Seal */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                    <div className="flex flex-col justify-between border border-[#1E2530] bg-[#0B0E13] p-5 sm:col-span-8">
                      <HullStencilPlate brand={id} />
                      <div className="mt-3 font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                        LOW-OBSERVABLE FUSELAGE STENCIL
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-between border border-[#1E2530] bg-[#0B0E13] p-5 sm:col-span-4">
                      <div className="h-32 w-32">
                        <SovereignSeal brand={id} surface="obsidian" />
                      </div>
                      <div className="mt-3 text-center font-telemetry text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                        VAULT MEDALLION
                      </div>
                    </div>
                  </div>

                  {/* Single Sovereign Action to Commission on Live Stationery */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E2530] pt-6">
                    <a
                      href="#collateral"
                      onClick={() => onSelectBrand(id)}
                      className={`inline-flex h-13 items-center justify-center px-7 font-telemetry text-[12px] font-semibold tracking-[0.16em] no-underline transition-colors duration-150 ${
                        isSelected
                          ? "bg-[#C5A059] text-[#060709] hover:bg-[#E2C381]"
                          : "border border-[#C5A059] bg-transparent text-[#F2EFE9] hover:bg-[#C5A059] hover:text-[#060709]"
                      }`}
                    >
                      {isSelected
                        ? `${titan.name} COMMISSIONED ON STATIONERY`
                        : `COMMISSION ${titan.name} FOR STATIONERY SUITE`}
                    </a>
                    <span className="font-telemetry text-[12px] tracking-[0.14em] text-[#9BA3AE]">
                      {titan.hullStencil}
                    </span>
                  </div>
                </div>
              </div>

              {/* Full-Width MSC Form 29 Three-Domain Performance Strip */}
              <div className="mt-12 grid grid-cols-1 border border-[#1E2530] bg-[#0B0E13] md:grid-cols-3">
                {titan.capabilities.map((cap, cIdx) => (
                  <div
                    key={cap.code}
                    className={`flex flex-col justify-between p-6 sm:p-7 ${
                      cIdx < 2 ? "border-b border-[#1E2530] md:border-r md:border-b-0" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-telemetry text-[11px] tracking-[0.16em]">
                        <span className="text-[#C5A059]">{cap.code}</span>
                        <span className="text-[#3CA885]">NOMINAL // GO</span>
                      </div>
                      <h4 className="mt-3 font-futura text-[18px] font-semibold tracking-[0.1em] text-[#F2EFE9]">
                        {cap.domain}
                      </h4>
                      <p className="mt-2 text-[15px] leading-[1.55] text-[#9BA3AE]">
                        {cap.specification}
                      </p>
                    </div>
                    <div className="mt-6 flex items-baseline justify-between border-t border-[#1E2530] pt-3 font-telemetry">
                      <span className="text-[11px] tracking-[0.14em] text-[#9BA3AE]">
                        {cap.metricLabel}
                      </span>
                      <span className="text-[16px] font-semibold tracking-[0.08em] text-[#F2EFE9]">
                        {cap.metricValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
