import { useEffect, useState } from "react";
import { OrbitalTypographySpread } from "./components/OrbitalTypographySpread";
import { SaturnDivider } from "./components/SaturnDivider";
import { SovereignCollateralSpread } from "./components/SovereignCollateralSpread";
import { SovereignCrest } from "./components/SovereignHeraldry";
import { ThesisMonographSpread } from "./components/ThesisMonographSpread";
import { TitanChaptersSection } from "./components/TitanChaptersSection";
import { SOVEREIGN_IDENTITIES, type BrandId } from "./data/brands";

export function App() {
  const [activeBrand, setActiveBrand] = useState<BrandId>("vanguard");
  const [scrolled, setScrolled] = useState<boolean>(false);

  const activeTitan = SOVEREIGN_IDENTITIES[activeBrand];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#060709] text-[#F2EFE9]">
      {/* Borderless Top Masthead Over Hero -> Crisp Obsidian Separation Once Scrolled */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "border-b border-[#1E2530] bg-[#060709]/96"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 sm:px-12">
          {/* Sovereign Wordmark & Sculpted Crest */}
          <a
            href="#top"
            className="flex items-center gap-3.5 text-[#F2EFE9] no-underline"
          >
            <span className="inline-block h-9 w-9 shrink-0">
              <SovereignCrest brand={activeBrand} surface="obsidian" />
            </span>
            <span className="font-futura text-[18px] font-bold tracking-[0.24em] text-[#F2EFE9] sm:text-[20px]">
              {activeTitan.name}
            </span>
          </a>

          {/* Single-Line Monograph Navigation */}
          <nav aria-label="Monograph chapters" className="hidden items-center gap-8 md:flex">
            <a
              href="#thesis"
              className="text-[14px] font-medium text-[#9BA3AE] no-underline transition-colors duration-150 hover:text-[#F2EFE9]"
            >
              Architectural Thesis
            </a>
            <a
              href="#heraldry"
              className="text-[14px] font-medium text-[#9BA3AE] no-underline transition-colors duration-150 hover:text-[#F2EFE9]"
            >
              Sovereign Identities
            </a>
            <a
              href="#orbital"
              className="text-[14px] font-medium text-[#9BA3AE] no-underline transition-colors duration-150 hover:text-[#F2EFE9]"
            >
              Orbital & Type Spec
            </a>
            <a
              href="#collateral"
              className="text-[14px] font-medium text-[#9BA3AE] no-underline transition-colors duration-150 hover:text-[#F2EFE9]"
            >
              Stationery & Dossiers
            </a>
          </nav>

          {/* Direct Anchor to Active Collateral */}
          <a
            href="#collateral"
            className="border border-[#C5A059]/70 px-4 py-2 font-telemetry text-[11px] font-semibold tracking-[0.16em] text-[#E2C381] no-underline transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#060709]"
          >
            BRIEFING SUITE
          </a>
        </div>
      </header>

      <main id="top">
        {/* SPREAD 01: Full-Bleed Chiaroscuro Night-Launch Hero (100dvh, y = 0) */}
        <section className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#060709]">
          {/* Full-Bleed 1960s Xenon Night Rollout Plate */}
          <img
            src="/images/monolith-night-gantry.jpg"
            alt="Monolithic aerospace launch gantry and matte-black delta aircraft illuminated by diagonal xenon searchlights at night"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* High-Contrast Horizon Clearing (Preserves Xenon Beams Above, Effortless Contrast Below) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #060709 0%, rgba(6,7,9,0.92) 26%, rgba(6,7,9,0.32) 62%, rgba(6,7,9,0.58) 100%)",
            }}
          />

          {/* Lower-Horizon Monumental Typography Stage */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-14 sm:px-12 md:pb-20">
            <h1 className="font-colossal text-[clamp(4.5rem,11vw,9.5rem)] leading-[0.85] font-bold tracking-[0.05em] text-[#F2EFE9]">
              Sovereign Monolith
            </h1>

            <div className="mt-6 flex flex-col justify-between gap-8 border-t border-[#C5A059]/45 pt-6 md:flex-row md:items-end">
              <p className="max-w-[50ch] text-[18px] leading-[1.55] text-[#F2EFE9]/90">
                American civic Art Deco cast in architectural bronze, united with the orbital rigor of Apollo night launches across VANGUARD, COLUMBIA, and HYPERION.
              </p>

              <a
                href="#heraldry"
                className="inline-flex h-13 shrink-0 items-center justify-center bg-[#C5A059] px-8 font-telemetry text-[12px] font-semibold tracking-[0.18em] text-[#060709] no-underline transition-colors duration-150 hover:bg-[#E2C381]"
              >
                EXAMINE THE THREE IDENTITIES
              </a>
            </div>
          </div>
        </section>

        <SaturnDivider label="SECTION I // CIVIC ART DECO X APOLLO NIGHT LAUNCH" />

        {/* SPREAD 02: Architectural Thesis, Star-Chamber & Bronze Plaque Plates, Material Slabs */}
        <ThesisMonographSpread />

        <SaturnDivider label="SECTION II // SOVEREIGN HERALDRY & FULL-SCALE TITAN CHAPTERS" />

        {/* SPREADS 03-05: Three Full-Width Heroic Identity Chapters (VANGUARD, COLUMBIA, HYPERION) */}
        <TitanChaptersSection
          activeBrand={activeBrand}
          onSelectBrand={setActiveBrand}
        />

        <SaturnDivider label="SECTION III // NASA S-66-6048 TRAJECTORY & AIRFRAME TYPOGRAPHY" />

        {/* SPREAD 06: Orbital Trajectory Schematic & Three-Tier Typography Monument */}
        <OrbitalTypographySpread activeBrand={activeBrand} />

        <SaturnDivider label="SECTION IV // TACTILE COLLATERAL, CALLING PLATES & FLIGHT DOSSIERS" />

        {/* SPREAD 07: Studio Stationery Photography + Live Print-Proportioned Collateral */}
        <SovereignCollateralSpread
          activeBrand={activeBrand}
          onSelectBrand={setActiveBrand}
        />
      </main>

      {/* Monumental Colophon Footer */}
      <footer className="border-t border-[#C5A059]/45 bg-[#040507] py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-6 sm:px-12 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            <div className="h-14 w-14 shrink-0">
              <SovereignCrest brand={activeBrand} surface="obsidian" />
            </div>
            <div>
              <div className="font-futura text-[20px] font-bold tracking-[0.24em] text-[#F2EFE9]">
                SOVEREIGN MONOLITH
              </div>
              <div className="mt-1 font-telemetry text-[12px] tracking-[0.14em] text-[#C5A059]">
                COMMISSIONED CANDIDATE: {activeTitan.legalTitle}
              </div>
            </div>
          </div>

          <div className="font-telemetry text-[12px] tracking-[0.14em] text-[#9BA3AE]">
            DESIGN.MD CANONICAL EDITION // VANGUARD · COLUMBIA · HYPERION
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
