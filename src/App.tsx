import { useEffect, useState } from "react";
import { BrandMarkByVariant, PrimaryEmblem } from "./components/BrandMarks";
import { EraSynthesisSection } from "./components/EraSynthesisSection";
import { IdentityProposalsSection } from "./components/IdentityProposalsSection";
import { SpecimenSection } from "./components/SpecimenSection";
import { StationerySection } from "./components/StationerySection";
import { BRAND_PROPOSALS, type BrandId, type MarkVariant } from "./data/brands";

type ColorSchemeSetting = "system" | "light" | "dark";

function readInitialScheme(): ColorSchemeSetting {
  if (typeof window === "undefined") return "system";
  try {
    const val = localStorage.getItem("color-scheme");
    if (val === "light" || val === "dark") return val;
  } catch {
    // Ignore storage errors
  }
  return "system";
}

function getSystemIsDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function App() {
  const [activeBrand, setActiveBrand] = useState<BrandId>("altair");
  const [heroVariant, setHeroVariant] = useState<MarkVariant>("lockup");
  const [heroGrid, setHeroGrid] = useState<boolean>(true);
  const [schemeSetting, setSchemeSetting] = useState<ColorSchemeSetting>(readInitialScheme);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemIsDark);

  const resolvedDark = schemeSetting === "system" ? systemDark : schemeSetting === "dark";
  const brand = BRAND_PROPOSALS[activeBrand];

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mql.addEventListener("change", onSystemChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        if (e.newValue === "light" || e.newValue === "dark") {
          setSchemeSetting(e.newValue);
        } else {
          setSchemeSetting("system");
        }
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mql.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", schemeSetting === "system" ? "light dark" : schemeSetting);
    }
    try {
      if (schemeSetting === "system") {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", schemeSetting);
      }
    } catch {
      // Ignore storage errors
    }
  }, [schemeSetting]);

  // Two-state header toggle per Modern Web Guidance:
  // Target = opposite of currently rendered scheme; if target matches system preference, clear stored override.
  const handleHeaderQuickToggle = () => {
    const target: "light" | "dark" = resolvedDark ? "light" : "dark";
    const sysCurrent: "light" | "dark" = getSystemIsDark() ? "dark" : "light";
    if (target === sysCurrent) {
      setSchemeSetting("system");
    } else {
      setSchemeSetting(target);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--studio-bg)] text-[var(--studio-ink)]">
      {/* Compact Single-Line Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--studio-rule-strong)] bg-[var(--studio-surface)]">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-6">
          {/* Brand Wordmark (Noticeably Stronger Visual Presence) */}
          <a
            href="#top"
            className="flex items-center gap-3 text-[var(--studio-ink)] no-underline"
          >
            <span className="inline-block h-9 w-9 shrink-0">
              <PrimaryEmblem brand={activeBrand} />
            </span>
            <span className="font-monument text-[24px] leading-none font-bold tracking-[0.06em] sm:text-[26px]">
              {brand.fullName}
            </span>
          </a>

          {/* Single-Line Desktop Navigation */}
          <nav aria-label="Studio sections" className="hidden items-center gap-7 md:flex">
            <a
              href="#synthesis"
              className="text-[14px] font-medium text-[var(--studio-muted)] transition-colors duration-150 hover:text-[var(--studio-ink)]"
            >
              Era Synthesis
            </a>
            <a
              href="#identities"
              className="text-[14px] font-medium text-[var(--studio-muted)] transition-colors duration-150 hover:text-[var(--studio-ink)]"
            >
              Name Proposals
            </a>
            <a
              href="#specimen"
              className="text-[14px] font-medium text-[var(--studio-muted)] transition-colors duration-150 hover:text-[var(--studio-ink)]"
            >
              Palette & Type
            </a>
            <a
              href="#stationery"
              className="text-[14px] font-medium text-[var(--studio-muted)] transition-colors duration-150 hover:text-[var(--studio-ink)]"
            >
              Stationery Suite
            </a>
          </nav>

          {/* Compact Surface Mode Control */}
          <button
            type="button"
            onClick={handleHeaderQuickToggle}
            className="cursor-pointer border border-[var(--studio-rule-strong)] bg-[var(--studio-surface-low)] px-3.5 py-2 font-telemetry text-[13px] font-medium text-[var(--studio-ink)] transition-colors duration-150 hover:bg-[var(--studio-ink)] hover:text-[var(--studio-surface)]"
          >
            {resolvedDark ? "Limestone Mode" : "Obsidian Mode"}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Opening Monumental Studio Stage */}
        <section className="border-b border-[var(--studio-rule-strong)] py-7 md:py-9">
          <div className="mx-auto max-w-[1360px] px-6">
            {/* Full-Width Architectural Headline */}
            <div className="max-w-[1040px]">
              <h1 className="font-monument text-[clamp(3rem,5.6vw,4.75rem)] leading-[0.94] font-bold tracking-[0.03em] text-[var(--studio-ink)]">
                Civic Astronautics Identity Studio
              </h1>
              <p className="mt-3 max-w-[62ch] text-[17px] leading-[1.5] text-[var(--studio-muted)]">
                Compare three candidate aerospace names, geometric vector marks, telemetry tokens, and executive stationery uniting 1960s Apollo rigor with American Art Deco.
              </p>
            </div>

            {/* Connected 3-Candidate Live Studio Selector */}
            <div className="mt-6">
              <div
                role="radiogroup"
                aria-label="Select candidate company identity"
                className="grid grid-cols-1 border border-[var(--studio-rule-strong)] bg-[var(--studio-surface)] sm:grid-cols-3"
              >
                {(["altair", "meridian", "talos"] as const).map((id, idx) => {
                  const candidate = BRAND_PROPOSALS[id];
                  const selected = activeBrand === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setActiveBrand(id)}
                      className={`relative flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 ${
                        idx < 2
                          ? "border-b border-[var(--studio-rule-strong)] sm:border-r sm:border-b-0"
                          : ""
                      } ${
                        selected
                          ? "bg-[var(--studio-surface-low)] text-[var(--studio-ink)]"
                          : "text-[var(--studio-muted)] hover:bg-[var(--studio-surface-low)]/50 hover:text-[var(--studio-ink)]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-block h-10 w-10 shrink-0">
                          <PrimaryEmblem brand={id} />
                        </span>
                        <div>
                          <div className="font-monument text-[24px] leading-none font-bold tracking-[0.04em] text-[var(--studio-ink)]">
                            {candidate.fullName}
                          </div>
                          <div className="mt-1 text-[14px] leading-snug text-[var(--studio-muted)]">
                            {candidate.centerOfGravity}
                          </div>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-3 w-3 shrink-0 border border-[var(--studio-ink)] ${
                          selected ? "bg-[var(--studio-accent)]" : "bg-transparent"
                        }`}
                      />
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

            {/* Wide Interactive Workbench Stage (Visible Above the Fold) */}
            <div className="deco-double-frame mt-6 grid grid-cols-1 bg-[var(--studio-surface)] lg:grid-cols-12">
              {/* Left 7 Cols: Live Vector Inspection Canvas */}
              <div className=" flex flex-col justify-between border-b border-[var(--studio-rule-strong)] p-6 md:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--studio-rule)] pb-4">
                  <div
                    role="tablist"
                    aria-label="Active candidate mark view"
                    className="inline-flex flex-wrap gap-1"
                  >
                    {(
                      [
                        { id: "lockup", label: "Horizontal Lockup" },
                        { id: "emblem", label: "Primary Emblem" },
                        { id: "stencil", label: "Vehicle Stencil" },
                        { id: "seal", label: "Mission Seal" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`hero-tab-${tab.id}`}
                        aria-selected={heroVariant === tab.id}
                        onClick={() => setHeroVariant(tab.id)}
                        className={`cursor-pointer px-3 py-2 text-[14px] font-medium transition-colors duration-150 ${
                          heroVariant === tab.id
                            ? "text-[var(--studio-ink)]"
                            : "text-[var(--studio-muted)] hover:text-[var(--studio-ink)]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 font-telemetry text-[13px] font-medium text-[var(--studio-ink)] select-none">
                    <input
                      type="checkbox"
                      checked={heroGrid}
                      onChange={(e) => setHeroGrid(e.target.checked)}
                      className="h-4 w-4 cursor-pointer"
                    />
                    <span>Apollo Reticle Grid</span>
                  </label>
                </div>

                <div
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${heroVariant}`}
                  className="telemetry-grid-bg my-4 flex min-h-[210px] items-center justify-center border border-[var(--studio-rule)] bg-[var(--studio-surface-low)]/40 p-5 sm:min-h-[228px]"
                >
                  <div
                    className={
                      heroVariant === "lockup"
                        ? "w-full max-w-[470px]"
                        : heroVariant === "stencil"
                          ? "w-full max-w-[420px]"
                          : "h-[196px] w-[196px]"
                    }
                  >
                    <BrandMarkByVariant
                      brand={activeBrand}
                      variant={heroVariant}
                      showGrid={heroGrid}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-telemetry text-[13px] text-[var(--studio-muted)]">
                  <span>ENTITY: {brand.legalEntity}</span>
                  <span>STENCIL: {brand.stencilCode}</span>
                </div>
              </div>

              {/* Right 5 Cols: Active Candidate Strategic Dossier */}
              <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
                <div>
                  <h2 className="font-monument text-[36px] leading-[1.05] font-semibold tracking-[0.02em] text-[var(--studio-ink)]">
                    {brand.fullName}
                  </h2>
                  <p className="mt-3 text-base leading-[1.6] text-[var(--studio-ink)]">
                    {brand.positioningSummary}
                  </p>

                  <dl className="mt-6 space-y-4 border-t border-[var(--studio-rule)] pt-5 text-base leading-[1.55]">
                    <div>
                      <dt className="font-telemetry text-[13px] font-semibold text-[var(--studio-brass)]">
                        Historical Lineage
                      </dt>
                      <dd className="mt-1 text-[var(--studio-muted)]">{brand.etymology}</dd>
                    </div>
                    <div>
                      <dt className="font-telemetry text-[13px] font-semibold text-[var(--studio-brass)]">
                        Vector Construction
                      </dt>
                      <dd className="mt-1 text-[var(--studio-muted)]">{brand.emblemArchitecture}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href="#stationery"
                    className="inline-flex h-11 items-center justify-center bg-[var(--studio-accent)] px-6 font-telemetry text-[13px] font-semibold text-[#FAF8F4] no-underline transition-colors duration-150 hover:bg-[var(--color-on-primary-container)]"
                  >
                    Preview {brand.shortName} Stationery & Dossier
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Design Language & Era Synthesis */}
        <EraSynthesisSection
          activeBrand={activeBrand}
          activeScheme={schemeSetting}
          onSelectScheme={setSchemeSetting}
        />

        {/* Section 2: 3 Company Name & Emblem Proposals */}
        <IdentityProposalsSection
          activeBrand={activeBrand}
          onSelectBrand={setActiveBrand}
        />

        {/* Section 3: Color, Material & Typography Specimen */}
        <SpecimenSection activeBrand={activeBrand} />

        {/* Section 4: Stationery & Collateral Suite */}
        <StationerySection
          activeBrand={activeBrand}
          onSelectBrand={setActiveBrand}
        />
      </main>

      {/* Architectural Stepped Footer */}
      <footer className="border-t-2 border-[var(--studio-ink)] bg-[var(--studio-surface)] py-10">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <span className="inline-block h-8 w-8 shrink-0">
              <PrimaryEmblem brand={activeBrand} />
            </span>
            <div>
              <div className="font-monument text-[20px] leading-none font-bold tracking-[0.06em] text-[var(--studio-ink)]">
                CIVIC ASTRONAUTICS DESIGN SYSTEM
              </div>
              <div className="mt-1 font-telemetry text-[13px] text-[var(--studio-muted)]">
                1960S APOLLO FLIGHT-MANUAL RIGOR X AMERICAN ART DECO MONUMENTALITY
              </div>
            </div>
          </div>

          <div className="font-telemetry text-[13px] text-[var(--studio-muted)]">
            SOURCE OF TRUTH: DESIGN.MD // ACTIVE CANDIDATE: {brand.shortName}
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
