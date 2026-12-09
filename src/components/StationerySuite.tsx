import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { BrandDirection } from '../data/directions';
import { BrandEmblem } from './BrandMarks';

type StationeryTab = 'letterhead' | 'cards' | 'dossier' | 'hardware';

function getInitialStationeryTab(): StationeryTab {
  if (typeof window === 'undefined') return 'letterhead';
  const param = new URLSearchParams(window.location.search).get('stationery');
  if (param === 'letterhead' || param === 'cards' || param === 'dossier' || param === 'hardware') {
    return param;
  }
  return 'letterhead';
}

export function StationerySuite({ brand }: { brand: BrandDirection }) {
  const [activeTab, setActiveTab] = useState<StationeryTab>(getInitialStationeryTab);

  const tabs: Array<{ id: StationeryTab; label: string }> = [
    { id: 'letterhead', label: 'Executive letterhead' },
    { id: 'cards', label: 'Business cards' },
    { id: 'dossier', label: 'Briefing dossier' },
    { id: 'hardware', label: 'Data plate & patch' },
  ];

  const t = brand.tokens;
  const s = brand.stationery;
  const cardBackBg = brand.mode === 'light' ? '#14171A' : t.surface;
  const cardBackAccent = brand.mode === 'light' ? '#D4AF63' : t.primary;
  const cardBackInk = '#F5F2EB';

  return (
    <section
      aria-labelledby="stationery-heading"
      className="py-14 border-t"
      style={{ borderColor: 'var(--brand-outline)' }}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8 no-print">
        <div className="max-w-[64ch]">
          <h2 id="stationery-heading" className="type-heading" style={{ color: 'var(--brand-neutral)' }}>
            Stationery, Print Collateral &amp; Hardware Marks
          </h2>
          <p className="type-body mt-2" style={{ color: 'var(--brand-muted)' }}>
            Physical touchpoints designed as one unbroken lineage, from heavy cotton correspondence and Pentagon briefing covers to riveted airframe data plates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="type-sm inline-flex items-center gap-2 px-4 py-2.5 border cursor-pointer self-start lg:self-auto deco-transition"
          style={{
            borderColor: 'var(--brand-outline)',
            color: 'var(--brand-neutral)',
            backgroundColor: 'var(--brand-surface-elevated)',
          }}
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print specimen sheet</span>
        </button>
      </div>

      {/* Accessible tablist for physical artifacts */}
      <div
        role="tablist"
        aria-label="Stationery artifacts"
        className="flex overflow-x-auto border-b mb-10 no-print"
        style={{ borderColor: 'var(--brand-outline)' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`stationery-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="studio-tab type-body px-5 py-3.5 shrink-0 cursor-pointer font-medium"
            style={{
              color: activeTab === tab.id ? 'var(--brand-neutral)' : 'var(--brand-muted)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel 1: Executive Letterhead */}
      <div
        role="tabpanel"
        aria-labelledby="stationery-tab-letterhead"
        hidden={activeTab !== 'letterhead'}
      >
        <div className="flex justify-center">
          <div
            className="w-full max-w-[740px] paper-grain border relative p-8 sm:p-14 shadow-2xl"
            style={{
              backgroundColor: t.paperBg,
              color: t.paperInk,
              borderColor: 'rgba(20,23,26,0.18)',
            }}
          >
            {/* Outer & inner Art Deco correspondence border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-5 border"
              style={{ borderColor: t.paperRule, opacity: 0.45 }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 sm:inset-6 border"
              style={{ borderColor: t.paperInk, opacity: 0.14 }}
            />

            {/* Masthead */}
            <div className="relative z-10 flex flex-col items-center text-center pb-7 border-b" style={{ borderColor: t.paperRule }}>
              <BrandEmblem
                brandId={brand.id}
                color={t.paperInk}
                accent={t.paperRule}
                size={58}
              />
              <div
                className="font-display mt-3 tracking-[0.22em]"
                style={{ fontSize: '1.35rem', color: t.paperInk }}
              >
                {brand.legalName}
              </div>
              <div
                className="type-sm mt-1 tracking-[0.12em] uppercase"
                style={{ color: t.paperMuted }}
              >
                {brand.headquarters}
              </div>
            </div>

            {/* Memorandum Header Block */}
            <div
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 py-5 border-b type-sm tabular"
              style={{ borderColor: 'rgba(20,23,26,0.16)' }}
            >
              <div>
                <span className="font-semibold" style={{ color: t.paperMuted }}>Date: </span>
                <span>{s.memoDate}</span>
              </div>
              <div className="sm:text-right">
                <span className="font-semibold" style={{ color: t.paperMuted }}>Reference: </span>
                <span>{s.memoNumber}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold" style={{ color: t.paperMuted }}>To: </span>
                <span>{s.memoTo}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold" style={{ color: t.paperMuted }}>From: </span>
                <span>{s.memoFrom}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold" style={{ color: t.paperMuted }}>Subject: </span>
                <span className="font-semibold">{s.memoSubject}</span>
              </div>
            </div>

            {/* Body with subtle blind-deboss watermark */}
            <div className="relative z-10 py-8 space-y-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 opacity-[0.055]"
              >
                <BrandEmblem brandId={brand.id} color={t.paperInk} size={180} variant="stencil" />
              </div>

              {s.memoParagraphs.map((para, idx) => (
                <p key={idx} className="type-body max-w-[60ch] relative z-10" style={{ color: t.paperInk }}>
                  {para}
                </p>
              ))}

              {/* Signature block */}
              <div className="pt-6 relative z-10">
                <div
                  className="font-display italic"
                  style={{ fontSize: '1.65rem', color: t.paperInk }}
                >
                  {s.signatoryName}
                </div>
                <div className="w-44 h-px my-2" style={{ backgroundColor: t.paperRule }} />
                <div className="type-sm font-semibold" style={{ color: t.paperInk }}>
                  {s.signatoryName}
                </div>
                <div className="type-sm" style={{ color: t.paperMuted }}>
                  {s.signatoryTitle}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              className="relative z-10 pt-4 border-t flex flex-wrap items-center justify-between gap-2 type-sm tabular"
              style={{ borderColor: t.paperRule, color: t.paperMuted }}
            >
              <span>{brand.domain}</span>
              <span>{brand.cageCode}</span>
              <span>United States of America</span>
            </div>
          </div>
        </div>
      </div>

      {/* Panel 2: Business Cards (Front & Back) */}
      <div
        role="tabpanel"
        aria-labelledby="stationery-tab-cards"
        hidden={activeTab !== 'cards'}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-[980px] mx-auto">
          {/* Front Card — Heavy Cotton Letterpress */}
          <div className="space-y-3">
            <div
              className="aspect-[3.5/2] w-full paper-grain border relative p-7 sm:p-8 flex flex-col justify-between shadow-2xl"
              style={{
                backgroundColor: t.paperBg,
                color: t.paperInk,
                borderColor: 'rgba(20,23,26,0.2)',
              }}
            >
              {/* Stepped Art Deco corner brackets */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
                viewBox="0 0 350 200"
                preserveAspectRatio="none"
              >
                <rect x="10" y="10" width="330" height="180" fill="none" stroke={t.paperRule} strokeWidth="1" strokeOpacity="0.65" />
                <path d="M10 26 H26 V10 M324 10 V26 H340 M10 174 H26 V190 M324 190 V174 H340" fill="none" stroke={t.paperRule} strokeWidth="1.5" />
              </svg>

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <BrandEmblem brandId={brand.id} color={t.paperInk} accent={t.paperRule} size={46} />
                  <div>
                    <div className="font-display tracking-[0.16em]" style={{ fontSize: '1.05rem', color: t.paperInk }}>
                      {brand.name.toUpperCase()}
                    </div>
                    <div className="type-sm" style={{ color: t.paperMuted }}>
                      {brand.cageCode}
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-4 pt-4">
                <div>
                  <div className="font-display" style={{ fontSize: '1.25rem', color: t.paperInk }}>
                    {s.signatoryName}
                  </div>
                  <div className="type-sm font-medium" style={{ color: t.paperRule }}>
                    {s.signatoryTitle}
                  </div>
                </div>

                <div className="text-right type-sm tabular" style={{ color: t.paperMuted }}>
                  <div>{s.cardEmail}</div>
                  <div>{s.cardPhone}</div>
                  <div>{brand.domain}</div>
                </div>
              </div>
            </div>
            <p className="type-sm text-center" style={{ color: 'var(--brand-muted)' }}>
              Front: 600gsm cotton rag, letterpress ink with metallic corner fillets (3.5 × 2 in)
            </p>
          </div>

          {/* Back Card — Full-Bleed Foil & Art Deco Guilloché */}
          <div className="space-y-3">
            <div
              className="aspect-[3.5/2] w-full border relative p-7 sm:p-8 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden"
              style={{
                backgroundColor: cardBackBg,
                color: cardBackInk,
                borderColor: cardBackAccent,
              }}
            >
              {/* Geometric Art Deco sunburst linework */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
                viewBox="0 0 350 200"
                preserveAspectRatio="none"
              >
                <g stroke={cardBackAccent} strokeOpacity="0.16" strokeWidth="1">
                  <line x1="175" y1="100" x2="0" y2="0" />
                  <line x1="175" y1="100" x2="70" y2="0" />
                  <line x1="175" y1="100" x2="140" y2="0" />
                  <line x1="175" y1="100" x2="210" y2="0" />
                  <line x1="175" y1="100" x2="280" y2="0" />
                  <line x1="175" y1="100" x2="350" y2="0" />
                  <line x1="175" y1="100" x2="350" y2="65" />
                  <line x1="175" y1="100" x2="350" y2="135" />
                  <line x1="175" y1="100" x2="350" y2="200" />
                  <line x1="175" y1="100" x2="280" y2="200" />
                  <line x1="175" y1="100" x2="210" y2="200" />
                  <line x1="175" y1="100" x2="140" y2="200" />
                  <line x1="175" y1="100" x2="70" y2="200" />
                  <line x1="175" y1="100" x2="0" y2="200" />
                  <line x1="175" y1="100" x2="0" y2="135" />
                  <line x1="175" y1="100" x2="0" y2="65" />
                </g>
                <rect x="12" y="12" width="326" height="176" fill="none" stroke={cardBackAccent} strokeWidth="1.2" strokeOpacity="0.7" />
                <rect x="18" y="18" width="314" height="164" fill="none" stroke={cardBackAccent} strokeWidth="0.7" strokeOpacity="0.4" />
              </svg>

              <div className="relative z-10 flex flex-col items-center">
                <BrandEmblem brandId={brand.id} color={cardBackAccent} accent={t.secondary} size={76} />
                <div
                  className="font-display mt-3 tracking-[0.16em]"
                  style={{ fontSize: '0.95rem', color: cardBackInk }}
                >
                  {brand.motto}
                </div>
              </div>
            </div>
            <p className="type-sm text-center" style={{ color: 'var(--brand-muted)' }}>
              Reverse: Deep dyed board with hot-stamped metallic foil sunburst &amp; crest
            </p>
          </div>
        </div>
      </div>

      {/* Panel 3: Briefing Dossier Cover */}
      <div
        role="tabpanel"
        aria-labelledby="stationery-tab-dossier"
        hidden={activeTab !== 'dossier'}
      >
        <div className="flex justify-center">
          <div
            className="w-full max-w-[540px] aspect-[8.5/11] border relative flex overflow-hidden shadow-2xl"
            style={{
              backgroundColor: brand.mode === 'light' ? '#14171A' : t.surfaceElevated,
              color: '#F4F0E6',
              borderColor: t.primary,
            }}
          >
            {/* Architectural Deco Spine Bar */}
            <div
              className="w-12 sm:w-14 shrink-0 border-r flex flex-col items-center justify-between py-8"
              style={{
                backgroundColor: brand.mode === 'light' ? t.primary : t.surface,
                borderColor: t.primary,
              }}
            >
              <div className="w-1.5 h-16" style={{ backgroundColor: brand.mode === 'light' ? '#FBF9F4' : t.primary }} />
              <div
                className="type-sm tabular tracking-[0.2em] font-medium"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  color: brand.mode === 'light' ? '#FBF9F4' : t.primary,
                }}
              >
                {s.dossierSerial}
              </div>
              <div className="w-1.5 h-16" style={{ backgroundColor: brand.mode === 'light' ? '#FBF9F4' : t.primary }} />
            </div>

            {/* Cover Face */}
            <div className="flex-1 p-8 sm:p-12 flex flex-col justify-between relative">
              {/* Top & Bottom stepped gold/vermilion borders */}
              <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'rgba(244,240,230,0.22)' }}>
                <span className="font-display tracking-[0.18em] type-sm" style={{ color: t.foilHighlight }}>
                  {brand.name.toUpperCase()}
                </span>
                <span className="type-sm tabular" style={{ color: 'rgba(244,240,230,0.72)' }}>
                  2026
                </span>
              </div>

              {/* Center Medallion + Monumental Title */}
              <div className="my-auto py-8 flex flex-col items-center text-center">
                <div
                  className="p-6 border mb-8"
                  style={{ borderColor: t.foilHighlight }}
                >
                  <BrandEmblem
                    brandId={brand.id}
                    color={t.foilHighlight}
                    accent={brand.mode === 'light' ? t.primary : t.secondary}
                    size={104}
                  />
                </div>

                <h3
                  className="font-display leading-[1.12]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', color: '#F4F0E6' }}
                >
                  {s.dossierTitle}
                </h3>

                <div className="w-20 h-0.5 my-5" style={{ backgroundColor: t.primary }} />

                <p className="type-body max-w-[34ch]" style={{ color: 'rgba(244,240,230,0.78)' }}>
                  {s.dossierSubtitle}
                </p>
              </div>

              {/* Bottom Emboss Bar */}
              <div
                className="pt-4 border-t flex items-center justify-between gap-2 type-sm tabular"
                style={{ borderColor: 'rgba(244,240,230,0.22)', color: 'rgba(244,240,230,0.72)' }}
              >
                <span>{brand.headquarters}</span>
                <span>{brand.cageCode}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel 4: Hardware Data Plate & Flight Patch */}
      <div
        role="tabpanel"
        aria-labelledby="stationery-tab-hardware"
        hidden={activeTab !== 'hardware'}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-[1000px] mx-auto">
          {/* Riveted Anodized Airframe Data Plate */}
          <div className="lg:col-span-7 space-y-3">
            <div
              className="relative border-2 p-7 sm:p-9 shadow-2xl"
              style={{
                background:
                  brand.mode === 'light'
                    ? 'linear-gradient(135deg, #25292E 0%, #16191D 52%, #23272C 100%)'
                    : `linear-gradient(135deg, ${t.surfacePlate} 0%, ${t.surface} 55%, ${t.surfaceElevated} 100%)`,
                borderColor: t.foilHighlight,
                color: '#F3EFE6',
              }}
            >
              {/* Four corner rivets */}
              {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`absolute ${pos} w-3.5 h-3.5 rounded-full border`}
                  style={{
                    borderColor: t.foilHighlight,
                    background: 'radial-gradient(circle at 35% 35%, #d6cbb2, #3c362a)',
                  }}
                />
              ))}

              <div className="border p-5 sm:p-6" style={{ borderColor: 'rgba(230,202,130,0.45)' }}>
                <div className="flex items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'rgba(230,202,130,0.35)' }}>
                  <div className="flex items-center gap-3.5">
                    <BrandEmblem brandId={brand.id} color={t.foilHighlight} size={46} variant="stencil" />
                    <div>
                      <div className="font-display tracking-[0.18em]" style={{ fontSize: '1.05rem', color: t.foilHighlight }}>
                        {brand.legalName}
                      </div>
                      <div className="type-sm tabular" style={{ color: 'rgba(243,239,230,0.78)' }}>
                        {s.plateModel}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 type-sm tabular">
                  <div>
                    <div style={{ color: 'rgba(243,239,230,0.6)' }}>Specification</div>
                    <div className="font-medium mt-0.5">{s.plateContract}</div>
                  </div>
                  <div>
                    <div style={{ color: 'rgba(243,239,230,0.6)' }}>Cage &amp; Serial</div>
                    <div className="font-medium mt-0.5">{brand.cageCode} · SN-2026-0041</div>
                  </div>
                  <div className="col-span-2 pt-2 border-t flex items-center justify-between" style={{ borderColor: 'rgba(230,202,130,0.28)' }}>
                    <span className="tracking-[0.12em] uppercase" style={{ color: t.foilHighlight }}>
                      Manufactured in the United States of America
                    </span>
                    <span style={{ color: 'rgba(243,239,230,0.72)' }}>28V DC</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="type-sm text-center" style={{ color: 'var(--brand-muted)' }}>
              Laser-etched black anodized aluminum airframe &amp; server chassis identification plate
            </p>
          </div>

          {/* Woven Art Deco Squadron Patch */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-3">
            <div
              className="w-64 h-64 flex flex-col items-center justify-center relative p-6 text-center shadow-2xl"
              style={{
                backgroundColor: cardBackBg,
                clipPath:
                  'polygon(28% 2%, 72% 2%, 98% 28%, 98% 72%, 72% 98%, 28% 98%, 2% 72%, 2% 28%)',
              }}
            >
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
                viewBox="0 0 256 256"
              >
                <polygon
                  points="72,6 184,6 250,72 250,184 184,250 72,250 6,184 6,72"
                  fill="none"
                  stroke={cardBackAccent}
                  strokeWidth="6"
                />
                <polygon
                  points="76,16 180,16 240,76 240,180 180,240 76,240 16,180 16,76"
                  fill="none"
                  stroke={t.secondary}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center">
                <BrandEmblem brandId={brand.id} color={cardBackAccent} accent={t.secondary} size={102} />
                <div
                  className="font-display mt-3 tracking-[0.14em]"
                  style={{ fontSize: '0.82rem', color: cardBackInk }}
                >
                  {s.patchUnit}
                </div>
                <div className="type-sm tabular mt-0.5" style={{ color: cardBackAccent }}>
                  USA · 2026
                </div>
              </div>
            </div>
            <p className="type-sm text-center" style={{ color: 'var(--brand-muted)' }}>
              Merrowed-edge octagonal flight test &amp; engineering patch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
