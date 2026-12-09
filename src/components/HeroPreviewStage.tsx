import { ArrowRight } from 'lucide-react';
import type { BrandDirection } from '../data/directions';
import { BrandEmblem } from './BrandMarks';

export function HeroPreviewStage({ brand }: { brand: BrandDirection }) {
  const t = brand.tokens;

  return (
    <section
      aria-labelledby="landing-preview-heading"
      className="py-14 border-t no-print"
      style={{ borderColor: 'var(--brand-outline)' }}
    >
      <div className="max-w-[64ch] mb-8">
        <h2 id="landing-preview-heading" className="type-heading" style={{ color: 'var(--brand-neutral)' }}>
          Flagship Landing Page Direction Preview
        </h2>
        <p className="type-body mt-2" style={{ color: 'var(--brand-muted)' }}>
          A live opening-screen study showing how this identity scales to a monumental full-bleed web hero before we build out the full multi-section landing page.
        </p>
      </div>

      {/* Framed Architectural Landing Page Viewport */}
      <div
        className="border overflow-hidden relative"
        style={{
          backgroundColor: t.surface,
          borderColor: 'var(--brand-outline)',
        }}
      >
        {/* Subtle Art Deco monumental backdrop geometry */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke={t.primary} strokeOpacity={brand.mode === 'light' ? '0.16' : '0.14'} fill="none">
            {/* Symmetrical Chrysler/Hoover sunburst & architectural pylon lines */}
            <circle cx="600" cy="540" r="240" strokeWidth="1" />
            <circle cx="600" cy="540" r="360" strokeWidth="1" />
            <circle cx="600" cy="540" r="490" strokeWidth="1" />
            <line x1="600" y1="540" x2="600" y2="0" strokeWidth="1.2" />
            <line x1="600" y1="540" x2="260" y2="0" strokeWidth="1" />
            <line x1="600" y1="540" x2="940" y2="0" strokeWidth="1" />
            <line x1="600" y1="540" x2="0" y2="140" strokeWidth="1" />
            <line x1="600" y1="540" x2="1200" y2="140" strokeWidth="1" />
            <path d="M120 620 V180 H180 V120 H240" strokeWidth="1" />
            <path d="M1080 620 V180 H1020 V120 H960" strokeWidth="1" />
          </g>
        </svg>

        {/* Borderless single-line mock site header */}
        <div
          className="relative z-10 px-6 sm:px-10 py-5 flex items-center justify-between border-b"
          style={{ borderColor: 'var(--brand-outline)' }}
        >
          <div className="flex items-center gap-3">
            <BrandEmblem brandId={brand.id} color={t.primary} accent={t.secondary} size={32} />
            <span
              className="font-display tracking-[0.16em]"
              style={{ fontSize: '1.1rem', color: t.neutral }}
            >
              {brand.name.toUpperCase()}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-7 type-sm" style={{ color: t.muted }}>
            <span>Systems</span>
            <span>Command</span>
            <span>Foundry</span>
            <span>Briefings</span>
          </div>
        </div>

        {/* Monumental Centered Opening Hero */}
        <div className="relative z-10 px-6 sm:px-12 py-16 sm:py-24 flex flex-col items-center text-center">
          <h3
            className="font-display max-w-[18ch] leading-[0.98]"
            style={{
              fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)',
              letterSpacing: '-0.025em',
              color: t.neutral,
            }}
          >
            {brand.heroHeadline}
          </h3>

          <p
            className="type-body mt-6 max-w-[48ch]"
            style={{ color: t.muted }}
          >
            {brand.heroSubcopy}
          </p>

          <div className="mt-9">
            <span
              className="type-sm font-medium inline-flex items-center gap-2.5 px-7 py-3.5"
              style={{
                backgroundColor: t.primary,
                color: t.onPrimary,
              }}
            >
              <span>{brand.heroCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Architectural Capabilities Strip below fold of preview */}
        <div
          className="relative z-10 grid grid-cols-1 md:grid-cols-3 border-t"
          style={{
            borderColor: 'var(--brand-outline)',
            backgroundColor: t.surfaceElevated,
          }}
        >
          {brand.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`p-7 sm:p-8 ${idx > 0 ? 'border-t md:border-t-0 md:border-l' : ''}`}
              style={{ borderColor: 'var(--brand-outline)' }}
            >
              <h4 className="font-display type-body font-normal" style={{ color: t.primary }}>
                {pillar.title}
              </h4>
              <p className="type-body mt-2" style={{ color: t.muted }}>
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
