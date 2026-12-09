import type { BrandDirection } from '../data/directions';

export function ColorTypeSpecimen({ brand }: { brand: BrandDirection }) {
  return (
    <section
      aria-labelledby="color-type-heading"
      className="py-14 border-t"
      style={{ borderColor: 'var(--brand-outline)' }}
    >
      <div className="max-w-[64ch] mb-10">
        <h2 id="color-type-heading" className="type-heading" style={{ color: 'var(--brand-neutral)' }}>
          Material Palette &amp; Monumental Typography
        </h2>
        <p className="type-body mt-2" style={{ color: 'var(--brand-muted)' }}>
          Drawn from physical architecture and aviation materials rather than software gradients. Every foreground and background pairing exceeds WCAG AA contrast standards.
        </p>
      </div>

      {/* Swatches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {brand.swatches.map((swatch) => (
          <div
            key={swatch.token}
            className="border flex flex-col justify-between deco-transition"
            style={{
              borderColor: 'var(--brand-outline)',
              backgroundColor: 'var(--brand-surface-elevated)',
            }}
          >
            <div
              className="h-24 w-full border-b relative"
              style={{
                backgroundColor: swatch.hex,
                borderColor: 'var(--brand-outline)',
              }}
            >
              <span
                className="absolute bottom-3 left-4 type-sm tabular font-medium px-2 py-0.5"
                style={{
                  backgroundColor: 'rgba(11, 13, 16, 0.72)',
                  color: '#F6F3EC',
                }}
              >
                {swatch.hex}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="type-body font-semibold" style={{ color: 'var(--brand-neutral)' }}>
                    {swatch.name}
                  </h3>
                  <span className="type-sm tabular" style={{ color: 'var(--brand-primary)' }}>
                    {swatch.contrastRatio}
                  </span>
                </div>
                <p className="type-sm mt-1" style={{ color: 'var(--brand-muted)' }}>
                  {swatch.material}
                </p>
              </div>

              <div
                className="pt-3 border-t flex items-center justify-between gap-2 type-sm"
                style={{ borderColor: 'var(--brand-outline)', color: 'var(--brand-muted)' }}
              >
                <span>{swatch.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strict 2-Font Typography Specimen */}
      <div
        className="border p-6 sm:p-10 deco-transition"
        style={{
          borderColor: 'var(--brand-outline)',
          backgroundColor: 'var(--brand-surface-elevated)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="type-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                Display &amp; Inscription Face: Marcellus
              </p>
              <p
                className="font-display mt-3 leading-[1.05]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)',
                  letterSpacing: '-0.02em',
                  color: 'var(--brand-neutral)',
                }}
              >
                {brand.name}
              </p>
              <p className="type-body mt-4 max-w-[46ch]" style={{ color: 'var(--brand-muted)' }}>
                Chiseled classical proportions with subtle flared terminals echo American federal stonework and 1930s bronze building inscriptions. Reserved for wordmarks, major headings, and formal stationery.
              </p>
            </div>

            <div
              className="pt-4 border-t font-display tracking-[0.14em] type-body"
              style={{ borderColor: 'var(--brand-outline)', color: 'var(--brand-neutral)' }}
            >
              ABCDEFGHIJKLMNOPQRSTUVWXYZ · 1928–2026
            </div>
          </div>

          <div
            className="lg:col-span-6 lg:border-l lg:pl-10 flex flex-col justify-between gap-6"
            style={{ borderColor: 'var(--brand-outline)' }}
          >
            <div>
              <p className="type-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                Geometric Body &amp; Technical Face: Jost
              </p>
              <p className="type-heading mt-3 font-sans font-medium" style={{ color: 'var(--brand-neutral)' }}>
                Precision autonomy across air, sea, and command networks.
              </p>
              <p className="type-body mt-4 max-w-[52ch]" style={{ color: 'var(--brand-muted)' }}>
                Modeled on 1930s Futura-era geometric sans-serif drafting plates, Jost pairs effortlessly with Marcellus across long-form technical briefs, UI controls, and tabular engineering specifications without adding a third font family.
              </p>
            </div>

            <div
              className="pt-4 border-t grid grid-cols-3 gap-4 type-sm tabular"
              style={{ borderColor: 'var(--brand-outline)', color: 'var(--brand-neutral)' }}
            >
              <div>
                <div style={{ color: 'var(--brand-muted)' }}>Heading scale</div>
                <div className="font-medium mt-0.5">34px / 1.18</div>
              </div>
              <div>
                <div style={{ color: 'var(--brand-muted)' }}>Body scale</div>
                <div className="font-medium mt-0.5">16px / 1.62</div>
              </div>
              <div>
                <div style={{ color: 'var(--brand-muted)' }}>Technical scale</div>
                <div className="font-medium mt-0.5">14px tabular</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
