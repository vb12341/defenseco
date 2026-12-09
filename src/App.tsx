import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_DIRECTIONS, type BrandId } from './data/directions';
import { BrandEmblem, LogoSystemSection } from './components/BrandMarks';
import { StationerySuite } from './components/StationerySuite';
import { ColorTypeSpecimen } from './components/ColorTypeSpecimen';
import { HeroPreviewStage } from './components/HeroPreviewStage';
import { DesignMdPanel } from './components/DesignMdPanel';

type ViewMode = BrandId | 'compare';

function getInitialView(): ViewMode {
  if (typeof window === 'undefined') return 'ironcrown';
  const param = new URLSearchParams(window.location.search).get('dir');
  if (param === 'ironcrown' || param === 'vanguard' || param === 'sovereign' || param === 'compare') {
    return param;
  }
  return 'ironcrown';
}

export default function App() {
  const [view, setView] = useState<ViewMode>(getInitialView);

  const activeBrand = useMemo(() => {
    if (view === 'compare') return BRAND_DIRECTIONS[0];
    return BRAND_DIRECTIONS.find((d) => d.id === view) ?? BRAND_DIRECTIONS[0];
  }, [view]);

  const themeVars = {
    '--brand-surface': activeBrand.tokens.surface,
    '--brand-surface-elevated': activeBrand.tokens.surfaceElevated,
    '--brand-surface-plate': activeBrand.tokens.surfacePlate,
    '--brand-primary': activeBrand.tokens.primary,
    '--brand-on-primary': activeBrand.tokens.onPrimary,
    '--brand-secondary': activeBrand.tokens.secondary,
    '--brand-on-secondary': activeBrand.tokens.onSecondary,
    '--brand-neutral': activeBrand.tokens.neutral,
    '--brand-muted': activeBrand.tokens.muted,
    '--brand-outline': activeBrand.tokens.outline,
  } as React.CSSProperties;

  return (
    <div
      style={{
        ...themeVars,
        backgroundColor: 'var(--brand-surface)',
        color: 'var(--brand-neutral)',
      }}
      className="min-h-screen deco-transition"
    >
      {/* Single-line sticky studio header */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md no-print deco-transition"
        style={{
          borderColor: 'var(--brand-outline)',
          backgroundColor:
            activeBrand.mode === 'light'
              ? 'rgba(244, 240, 230, 0.92)'
              : activeBrand.id === 'sovereign'
                ? 'rgba(11, 22, 34, 0.92)'
                : 'rgba(11, 13, 16, 0.92)',
        }}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 sm:h-16 py-3 sm:py-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <BrandEmblem
              brandId={activeBrand.id}
              color="var(--brand-primary)"
              accent="var(--brand-secondary)"
              size={28}
            />
            <span
              className="font-display tracking-[0.04em]"
              style={{ fontSize: '1.2rem', color: 'var(--brand-neutral)' }}
            >
              Identity Studio
            </span>
          </div>

          <nav aria-label="Brand direction switcher" className="overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
            <div role="tablist" aria-label="Brand directions" className="flex items-center gap-1 sm:gap-2">
              {BRAND_DIRECTIONS.map((dir) => (
                <button
                  key={dir.id}
                  id={`dir-tab-${dir.id}`}
                  type="button"
                  role="tab"
                  aria-selected={view === dir.id}
                  onClick={() => setView(dir.id)}
                  className="studio-tab type-sm px-2.5 sm:px-4 h-10 sm:h-16 shrink-0 cursor-pointer font-medium"
                  style={{
                    color: view === dir.id ? 'var(--brand-neutral)' : 'var(--brand-muted)',
                  }}
                >
                  {dir.shortName}
                </button>
              ))}
              <button
                id="dir-tab-compare"
                type="button"
                role="tab"
                aria-selected={view === 'compare'}
                onClick={() => setView('compare')}
                className="studio-tab type-sm px-2.5 sm:px-4 h-10 sm:h-16 shrink-0 cursor-pointer font-medium"
                style={{
                  color: view === 'compare' ? 'var(--brand-neutral)' : 'var(--brand-muted)',
                }}
              >
                Compare all
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {view === 'compare' ? (
          <section aria-labelledby="compare-heading" className="py-10 sm:py-12">
            <div className="max-w-[66ch] mb-10">
              <h1
                id="compare-heading"
                className="font-display leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.35rem)',
                  letterSpacing: '-0.025em',
                  color: 'var(--brand-neutral)',
                }}
              >
                Three Art Deco Directions for American Aerospace
              </h1>
              <p className="type-body mt-3" style={{ color: 'var(--brand-muted)' }}>
                Each concept pairs a distinct 1930s American Machine Age material palette with custom vector insignia, executive stationery, and a validated DESIGN.md specification.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {BRAND_DIRECTIONS.map((dir) => (
                <article
                  key={dir.id}
                  className="border flex flex-col justify-between deco-transition"
                  style={{
                    backgroundColor: dir.tokens.surface,
                    color: dir.tokens.neutral,
                    borderColor: dir.tokens.outline,
                  }}
                >
                  <div className="p-7 sm:p-8 flex flex-col gap-6">
                    {/* Emblem + Name */}
                    <div className="flex flex-col items-center text-center pt-2 pb-6 border-b" style={{ borderColor: dir.tokens.outline }}>
                      <BrandEmblem
                        brandId={dir.id}
                        color={dir.mode === 'light' ? dir.tokens.neutral : dir.tokens.primary}
                        accent={dir.mode === 'light' ? dir.tokens.primary : dir.tokens.secondary}
                        size={92}
                      />
                      <h2
                        className="font-display mt-5 tracking-[0.06em]"
                        style={{ fontSize: '1.65rem', color: dir.tokens.neutral }}
                      >
                        {dir.name}
                      </h2>
                      <p className="type-sm mt-1.5" style={{ color: dir.tokens.primary }}>
                        {dir.motto}
                      </p>
                    </div>

                    {/* Material Color Bar */}
                    <div className="grid grid-cols-5 h-9 border" style={{ borderColor: dir.tokens.outline }}>
                      {dir.swatches.slice(0, 5).map((sw) => (
                        <div
                          key={sw.token}
                          title={`${sw.name} (${sw.hex})`}
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>

                    <p className="type-body" style={{ color: dir.tokens.muted }}>
                      {dir.summary}
                    </p>

                    {/* Mini Letterhead Preview Strip */}
                    <div
                      className="p-4 border flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: dir.tokens.paperBg,
                        color: dir.tokens.paperInk,
                        borderColor: dir.tokens.paperRule,
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BrandEmblem
                          brandId={dir.id}
                          color={dir.tokens.paperInk}
                          accent={dir.tokens.paperRule}
                          size={30}
                        />
                        <div className="truncate">
                          <div className="font-display type-sm tracking-[0.12em] truncate">
                            {dir.name.toUpperCase()}
                          </div>
                          <div className="type-sm tabular truncate" style={{ color: dir.tokens.paperMuted }}>
                            {dir.cageCode} · {dir.domain}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-7 sm:px-8 pb-8 pt-2">
                    <button
                      type="button"
                      onClick={() => setView(dir.id)}
                      className="w-full type-sm font-medium py-3.5 px-5 inline-flex items-center justify-center gap-2 cursor-pointer deco-transition"
                      style={{
                        backgroundColor: dir.tokens.primary,
                        color: dir.tokens.onPrimary,
                      }}
                    >
                      <span>Inspect full identity</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <div role="tabpanel" aria-labelledby={`dir-tab-${activeBrand.id}`}>
            {/* Monumental Direction Opening Stage */}
            <section className="py-12 sm:py-16">
              <div className="flex flex-col items-center text-center">
                <BrandEmblem
                  brandId={activeBrand.id}
                  color={activeBrand.mode === 'light' ? 'var(--brand-neutral)' : 'var(--brand-primary)'}
                  accent={activeBrand.mode === 'light' ? 'var(--brand-primary)' : 'var(--brand-secondary)'}
                  size={108}
                />

                <h1
                  className="font-display mt-6 leading-[0.98]"
                  style={{
                    fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)',
                    letterSpacing: '-0.025em',
                    color: 'var(--brand-neutral)',
                  }}
                >
                  {activeBrand.name}
                </h1>

                <p className="type-body mt-5 max-w-[58ch]" style={{ color: 'var(--brand-muted)' }}>
                  {activeBrand.summary}
                </p>

                <div className="w-full max-w-[680px] deco-rule mt-10" aria-hidden="true" />

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-[920px] text-left">
                  <div>
                    <div className="type-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                      Architectural lineage
                    </div>
                    <p className="type-sm mt-1" style={{ color: 'var(--brand-muted)' }}>
                      {activeBrand.eraReference}
                    </p>
                  </div>
                  <div>
                    <div className="type-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                      Corporate motto
                    </div>
                    <p className="type-sm mt-1" style={{ color: 'var(--brand-neutral)' }}>
                      {activeBrand.motto}
                    </p>
                  </div>
                  <div>
                    <div className="type-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                      Operating footprint
                    </div>
                    <p className="type-sm mt-1 tabular" style={{ color: 'var(--brand-muted)' }}>
                      {activeBrand.headquarters} · {activeBrand.cageCode}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <LogoSystemSection brand={activeBrand} />
            <StationerySuite brand={activeBrand} />
            <ColorTypeSpecimen brand={activeBrand} />
            <HeroPreviewStage brand={activeBrand} />
            <DesignMdPanel brand={activeBrand} />
          </div>
        )}
      </main>

      <footer
        className="border-t py-8 mt-8 no-print"
        style={{ borderColor: 'var(--brand-outline)' }}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 type-sm" style={{ color: 'var(--brand-muted)' }}>
          <span>defenseco Brand Identity Studio</span>
          <span>Select your winning direction to lock in DESIGN.md and build the flagship landing page.</span>
        </div>
      </footer>
    </div>
  );
}
