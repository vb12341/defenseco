import { SOVEREIGN_IDENTITIES, type BrandId } from "../data/brands";
import { ApolloTrajectorySchematic } from "./SovereignHeraldry";

export function OrbitalTypographySpread({ activeBrand }: { activeBrand: BrandId }) {
  const info = SOVEREIGN_IDENTITIES[activeBrand];

  return (
    <section id="orbital" className="scroll-mt-16 bg-[#060709] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <h2 className="font-colossal max-w-[18ch] text-[clamp(3.5rem,7.8vw,6.75rem)] leading-[0.9] font-bold tracking-[0.04em] text-[#F2EFE9]">
          Orbital Precision & Airframe Type
        </h2>
        <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.65] text-[#9BA3AE]">
          Modeled on NASA Manned Spacecraft Center chart S-66-6048 and the Paul Renner Futura inscriptions painted onto Saturn V boosters. Every line weight, burn duration, and glyph terminal answers to optical physics.
        </p>

        {/* Full-Width S-66-6048 Vector Trajectory Schematic */}
        <div className="mt-14">
          <ApolloTrajectorySchematic activeBrand={activeBrand} />
        </div>

        {/* Three-Tier Typography Monument */}
        <div className="mt-20 grid grid-cols-1 border border-[#1E2530] bg-[#0B0E13] lg:grid-cols-12">
          {/* Tier 1: Colossal Condensed Art Deco Display */}
          <div className="border-b border-[#1E2530] p-8 sm:p-12 lg:col-span-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-telemetry text-[11px] tracking-[0.16em] text-[#C5A059]">
              <span>TIER I // ANTONIO 700 BOLD // MONUMENTAL SKYSCRAPER & BOOSTER DISPLAY</span>
              <span>CLAMP(4.5REM, 11VW, 9.5REM) · TRACKING +0.06EM</span>
            </div>
            <div className="mt-6 font-colossal text-[clamp(3.75rem,9vw,7.75rem)] leading-[0.88] font-bold tracking-[0.06em] text-[#F2EFE9]">
              {info.name} SOVEREIGN FLIGHT
            </div>
          </div>

          {/* Tier 2: Geometric Airframe & Bronze Plaque Capitals (Futura/Jost) */}
          <div className="border-b border-[#1E2530] p-8 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="font-telemetry text-[11px] tracking-[0.16em] text-[#C5A059]">
              TIER II // JOST 700 // FUTURA AIRFRAME & PLAQUE INSCRIPTIONS
            </div>
            <div className="mt-6 font-futura text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-bold tracking-[0.22em] text-[#F2EFE9]">
              UNITED STATES
            </div>
            <div className="mt-2 font-futura text-[16px] font-semibold tracking-[0.18em] text-[#C5A059]">
              {info.legalTitle}
            </div>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.6] text-[#9BA3AE]">
              Circular bowls and razor-sharp apex vertices maintain optical clarity across telephoto range cameras, cast-bronze hangar lintels, and titanium builder plates.
            </p>
          </div>

          {/* Tier 3: Engineering Grotesque + Draftsman Telemetry */}
          <div className="p-8 sm:p-10 lg:col-span-6">
            <div className="font-telemetry text-[11px] tracking-[0.16em] text-[#C5A059]">
              TIER III // IBM PLEX SANS & IBM PLEX MONO // MSC FORM 29 TELEMETRY
            </div>
            <p className="mt-5 max-w-[54ch] text-base leading-[1.65] text-[#F2EFE9]">
              Inside technical directives and theater command consoles, neutral grotesque prose pairs with strict tabular numerals so operators scan burn residuals and sensor custody without eye fatigue.
            </p>
            <div className="mt-6 border border-[#1E2530] bg-[#060709] p-4 font-telemetry text-[13px] leading-[1.6] text-[#F2EFE9]">
              <div className="flex justify-between">
                <span className="text-[#9BA3AE]">GET 004:18:22</span>
                <span className="text-[#C5A059]">DELTA-V +3,140.8 M/S</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9BA3AE]">GEODETIC {info.collateral.geodetic}</span>
                <span className="text-[#D9381E]">LOCK CONFIRMED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
