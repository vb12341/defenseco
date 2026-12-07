import { useEffect, useState } from 'react';
import {
  IDENTITIES,
  IDENTITY_ORDER,
  type IdentityId,
} from './data/identities';
import {
  ApolloModerneSpireMark,
  ConstructionBlueprint,
  IdentityEmblem,
} from './components/Emblems';
import { ApolloTrajectoryPoster } from './components/TrajectoryDiagram';
import {
  DeltaTailFinLivery,
  NirostaHullPlate,
  SaturnBoosterLivery,
} from './components/AirframeLiveries';
import { StationerySuite } from './components/StationerySuite';

function SaturnRollDivider({ inverted = false }: { inverted?: boolean }) {
  return (
    <div
      className={`saturn-roll-divider ${inverted ? 'is-inverted' : ''}`}
      aria-hidden="true"
    >
      <span className="roll-seg seg-dark flex-5" />
      <span className="roll-seg seg-light flex-1" />
      <span className="roll-seg seg-dark flex-2" />
      <span className="roll-seg seg-vermilion flex-1" />
      <span className="roll-seg seg-light flex-8" />
      <span className="roll-seg seg-dark flex-3" />
      <span className="roll-seg seg-light flex-2" />
      <span className="roll-seg seg-dark flex-4" />
    </div>
  );
}

function CandidateSegmentedSwitch({
  activeId,
  onChange,
  ariaLabel,
}: {
  activeId: IdentityId;
  onChange: (id: IdentityId) => void;
  ariaLabel: string;
}) {
  return (
    <div className="segmented-switch" role="tablist" aria-label={ariaLabel}>
      {IDENTITY_ORDER.map((candidateId) => {
        const item = IDENTITIES[candidateId];
        const isActive = activeId === candidateId;
        return (
          <button
            key={candidateId}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(candidateId)}
            className={`segmented-option ${isActive ? 'is-active' : ''}`}
          >
            {item.name}
          </button>
        );
      })}
    </div>
  );
}

const MATERIAL_STANDARDS = [
  {
    name: 'Titanium Dioxide White',
    spec: 'FS-17925 // CRYOGENIC ALBEDO',
    hex: '#F7F7F5',
    bg: '#F7F7F5',
    fg: '#0A0B0D',
    role: 'Daylight fuselage skin and 100% cotton vellum stock',
  },
  {
    name: 'Matte Inconel Black',
    spec: 'FS-37038 // X-15 THERMAL ALLOY',
    hex: '#0A0B0D',
    bg: '#0A0B0D',
    fg: '#F7F7F5',
    role: 'Photogrammetric roll blocks, anti-glare cones, and primary ink',
  },
  {
    name: 'Brushed Nirosta Silver',
    spec: 'KA2 STAINLESS // CHRYSLER CROWN',
    hex: '#8E96A0',
    bg: '#8E96A0',
    fg: '#0A0B0D',
    role: 'Riveted airframe hull plates, fluted skirts, and structural rules',
  },
  {
    name: 'Stratospheric Cobalt',
    spec: 'KODACHROME II // ORBITAL SKY',
    hex: '#14365D',
    bg: '#14365D',
    fg: '#F7F7F5',
    role: 'High-altitude daylight sky plates and supersonic cheatlines',
  },
  {
    name: 'International Vermilion',
    spec: 'FS-18913 // PAD 39A & FLIGHT VECTOR',
    hex: '#E0351B',
    bg: '#E0351B',
    fg: '#FFFFFF',
    useFooterPlate: true,
    role: 'Launch gantry steel, primary trajectory paths, and enamel cores',
  },
];

export function App() {
  const [activeIdentity, setActiveIdentity] = useState<IdentityId>('republic');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleInspectIdentity = (id: IdentityId) => {
    setActiveIdentity(id);
    const el = document.getElementById('liveries');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="monograph-shell">
      {/* BORDERLESS MASTHEAD AT Y=0, SOLID SEPARATION ON SCROLL */}
      <header className={`masthead ${isScrolled ? 'is-scrolled' : ''}`}>
        <a href="#top" className="masthead-brand">
          <ApolloModerneSpireMark size={26} />
          <span className="masthead-wordmark">APOLLO MODERNE</span>
        </a>

        <nav className="masthead-nav" aria-label="Monograph sections">
          <a href="#synthesis">Synthesis</a>
          <a href="#identities">Identities</a>
          <a href="#liveries">Liveries &amp; Hulls</a>
          <a href="#collateral">Flight Collateral</a>
          <a href="#typography">Typography</a>
        </nav>
      </header>

      <main id="top">
        {/* SPREAD I: FULL-BLEED KODACHROME HERO POSTER + VERTICAL U S A PILASTER */}
        <section className="hero-poster" aria-label="Apollo Moderne Exhibition Monograph">
          {/* Asymmetric Left Saturn V Airframe Pilaster */}
          <aside className="hero-saturn-pilaster" aria-hidden="true">
            <div className="pilaster-roll-top">
              <span className="p-block dark" />
              <span className="p-block light" />
              <span className="p-block dark tall" />
            </div>
            <div className="pilaster-usa">
              <span>U</span>
              <span>S</span>
              <span>A</span>
            </div>
            <div className="pilaster-roll-bottom">
              <span className="p-block vermilion" />
              <span className="p-block dark" />
              <span className="p-block light" />
            </div>
          </aside>

          {/* Full-Bleed Sunlit Desert Tarmac & Stratospheric Cobalt Stage */}
          <div className="hero-visual-stage">
            <img
              src="/images/apollo-moderne-hero-vehicle.jpg"
              alt="Titanium-white and matte-black autonomous supersonic delta-wing aerospace vehicle on a sunlit desert salt flat beneath a deep cobalt sky"
              fetchPriority="high"
              width={1600}
              height={900}
              className="hero-kodachrome-img"
            />
            <div className="hero-sky-clearing">
              <div className="hero-copy-frame">
                <h1 className="hero-display-title">APOLLO MODERNE</h1>
                <div className="hero-vermilion-vector" aria-hidden="true" />
                <p className="hero-thesis">
                  Daylight American aerospace identity uniting 1930s Nirosta stainless
                  Streamline Moderne with 1960s Saturn V flight-manual precision.
                </p>
                <a href="#identities" className="hero-primary-cta">
                  Explore the Three Identities
                </a>
              </div>
            </div>
          </div>
        </section>

        <SaturnRollDivider />

        {/* SPREAD II: ARCHITECTURAL & HISTORICAL SYNTHESIS */}
        <section id="synthesis" className="spread spread-titanium">
          <div className="spread-container">
            <div className="synthesis-lead-grid">
              <div className="synthesis-editorial">
                <h2 className="poster-h2">
                  Daylight monumentality forged from American steel and orbital flight
                </h2>
                <p>
                  Two eras defined iconic American technical optimism: William Van Alen
                  gleaming Nirosta stainless-steel Chrysler crown alongside Raymond Loewy
                  streamlined locomotives in the 1930s, and NASA sunlit Saturn V boosters
                  paired with razor-sharp MSC Form 29 flight manuals in the 1960s.
                </p>
                <p>
                  Apollo Moderne fuses both disciplines into a sovereign aerospace visual
                  language. Reflective Titanium Dioxide White hulls, asymmetric Matte Inconel
                  optical tracking blocks, and brushed stainless hardware command daylight
                  authority without a single trace of corporate software clutter.
                </p>

                <ApolloTrajectoryPoster />
              </div>

              <figure className="synthesis-booster-plate">
                <img
                  src="/images/apollo-moderne-chrysler-booster.jpg"
                  alt="Low-angle daylight photograph of a titanium-white and matte-black orbital booster beside a vermilion launch tower against a deep cobalt sky"
                  loading="lazy"
                  width={960}
                  height={1280}
                />
                <figcaption className="plate-caption">
                  <span>PLATE 01 // PAD 39A DAYLIGHT MONUMENTALITY</span>
                  <span>NIROSTA RIBS · SATURN ROLL BLOCKS · VERMILION GANTRY</span>
                </figcaption>
              </figure>
            </div>

            {/* Full-Height Federal Standard Lacquer & Alloy Panels */}
            <div className="lacquer-standard-block">
              <h3 className="section-h3">
                Five physical aerospace coatings and alloys govern the entire system
              </h3>
              <div className="lacquer-slabs-grid">
                {MATERIAL_STANDARDS.map((mat) => (
                  <div
                    key={mat.hex}
                    className="lacquer-slab"
                    style={{ backgroundColor: mat.bg, color: mat.fg }}
                  >
                    <div className="lacquer-slab-top">
                      <strong className="lacquer-hex">{mat.hex}</strong>
                    </div>
                    <div
                      className={`lacquer-slab-Spec ${
                        mat.useFooterPlate ? 'has-solid-plate' : ''
                      }`}
                    >
                      <strong className="lacquer-name">{mat.name}</strong>
                      <span className="lacquer-code">{mat.spec}</span>
                      <p className="lacquer-role">{mat.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SaturnRollDivider inverted />

        {/* SPREAD III: THREE FULL-BLEED STREAMLINE-APOLLO IDENTITY PROPOSALS */}
        <section id="identities" className="identities-monograph-sequence">
          {IDENTITY_ORDER.map((id) => {
            const item = IDENTITIES[id];
            const emblemTone =
              item.polarity === 'cobalt'
                ? 'on-cobalt'
                : item.polarity === 'inconel'
                  ? 'on-dark'
                  : 'on-light';

            return (
              <article
                key={id}
                className={`identity-poster-plate polarity-${item.polarity}`}
              >
                <div className="spread-container">
                  {/* Giant Poster Wordmark Lockup with Loewy Speed Rules */}
                  <div className="identity-wordmark-banner">
                    <div className="loewy-speed-lines" aria-hidden="true">
                      <span />
                      <span className="vermilion-line" />
                      <span />
                    </div>
                    <h2 className="giant-wordmark">{item.name}</h2>
                    <div className="loewy-speed-lines" aria-hidden="true">
                      <span />
                      <span className="vermilion-line" />
                      <span />
                    </div>
                  </div>

                  {/* Asymmetric Poster Stage: Monumental Crest + 24x24 Grid + Monograph Thesis */}
                  <div className="identity-showcase-grid">
                    <div className="identity-crest-stage">
                      <div className="crest-hero-box">
                        <IdentityEmblem id={id} tone={emblemTone} size={248} />
                      </div>
                      <ConstructionBlueprint id={id} polarity={item.polarity} />
                    </div>

                    <div className="identity-narrative-col">
                      <h3 className="identity-poster-headline">{item.posterHeadline}</h3>
                      <p>{item.rationale}</p>
                      <p>{item.heritageLineage}</p>

                      <dl className="identity-telemetry-table">
                        <div>
                          <dt>Sovereign Entity</dt>
                          <dd>{item.fullLegalName}</dd>
                        </div>
                        <div>
                          <dt>Emblem Architecture</dt>
                          <dd>{item.emblemTitle}</dd>
                        </div>
                        <div>
                          <dt>Flagship Airframe</dt>
                          <dd>{item.vehicleDesignation}</dd>
                        </div>
                        <div>
                          <dt>Construction Spec</dt>
                          <dd>{item.emblemGeometryNote}</dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => handleInspectIdentity(id)}
                        className="poster-action-btn"
                      >
                        Load {item.name} on Airframe &amp; Flight Plan
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <SaturnRollDivider />

        {/* SPREAD IV: AUTONOMOUS AIRFRAME LIVERIES & BRUSHED NIROSTA HULL PLATES */}
        <section id="liveries" className="spread spread-titanium">
          <div className="spread-container">
            <div className="spread-header-bar">
              <div className="spread-header-copy">
                <h2 className="poster-h2">
                  Supersonic tail fins, roll-pattern boosters, and riveted stainless steel
                </h2>
                <p>
                  Switch candidate identities to inspect full-scale livery placement across
                  swept autonomous vertical stabilizers, cryogenic Saturn-class booster
                  interstages, and flush-riveted Nirosta KA2 hull plates.
                </p>
              </div>
              <CandidateSegmentedSwitch
                activeId={activeIdentity}
                onChange={setActiveIdentity}
                ariaLabel="Select identity for airframe liveries"
              />
            </div>

            {/* Orthographic Tail-Fin + Booster Livery Stage */}
            <div className="livery-hangar-grid">
              <DeltaTailFinLivery id={activeIdentity} />
              <SaturnBoosterLivery id={activeIdentity} />
            </div>

            {/* Brushed Nirosta Stainless Hull Plates & Macro Studio Plate */}
            <div className="hull-hardware-grid">
              <figure className="hull-macro-plate">
                <img
                  src="/images/apollo-moderne-hull-emblem.jpg"
                  alt="Macro studio photograph of a brushed Nirosta stainless-steel airframe hull plate with countersunk corner fasteners and an inlaid vermilion and black winged speed emblem"
                  loading="lazy"
                  width={1200}
                  height={900}
                />
                <figcaption className="plate-caption">
                  <span>PLATE 02 // FLUSH-RIVETED NIROSTA KA2 HULL EMBLEM</span>
                  <span>VITREOUS VERMILION ENAMEL &amp; ANODIZED INCONEL INLAY</span>
                </figcaption>
              </figure>

              <div className="hull-plaques-column">
                <h3 className="section-h3">
                  Machined stainless hull plates stamped to MIL-P-19834B flight spec
                </h3>
                <p>
                  Select any hull plate below to switch active airframe markings and physical
                  flight documentation across the monograph.
                </p>
                <div className="hull-plaques-stack">
                  {IDENTITY_ORDER.map((id) => (
                    <NirostaHullPlate
                      key={id}
                      id={id}
                      isSelected={activeIdentity === id}
                      onSelect={setActiveIdentity}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SaturnRollDivider inverted />

        {/* SPREAD V: APOLLO FLIGHT MANUAL & COTTON VELLUM STATIONERY SUITE */}
        <section id="collateral" className="spread spread-steel-drafting">
          <div className="spread-container">
            <div className="spread-header-bar">
              <div className="spread-header-copy">
                <h2 className="poster-h2">
                  Flight-ready cotton vellum, mission manuals, and anodized badges
                </h2>
                <p>
                  Physical artifacts follow 1969 Manned Spacecraft Center Form 29 compartmentalized
                  grids paired with stepped Art Deco ziggurat borders and vermilion edge-painting.
                </p>
              </div>
              <CandidateSegmentedSwitch
                activeId={activeIdentity}
                onChange={setActiveIdentity}
                ariaLabel="Select identity for flight manual and stationery"
              />
            </div>

            {/* Editorial Studio Overhead Flat-Lay Plate */}
            <figure className="manual-flatlay-banner">
              <img
                src="/images/apollo-moderne-flight-manual.jpg"
                alt="Overhead studio flat-lay on brushed stainless steel showing an open Apollo trajectory flight manual with vermilion flight curves beside stepped cotton vellum stationery"
                loading="lazy"
                width={1600}
                height={900}
              />
              <figcaption className="plate-caption">
                <span>PLATE 03 // DRAFTING TABLE EDITION</span>
                <span>120 GSM COTTON VELLUM · MSC FORM 29 TRAJECTORY FOLIO · MACHINED SCALE</span>
              </figcaption>
            </figure>

            {/* Live True-Proportion Letterhead, Flight Plan Cover & Duplex Calling Cards */}
            <StationerySuite id={activeIdentity} />
          </div>
        </section>

        <SaturnRollDivider />

        {/* SPREAD VI: MONUMENTAL TYPOGRAPHIC SPECIMEN & COLOPHON */}
        <section id="typography" className="spread spread-inconel">
          <div className="spread-container">
            <div className="type-specimen-grid">
              <div className="type-display-proof">
                <h2 className="poster-h2">
                  Geometric airframe capitals paired with flight-director telemetry
                </h2>
                <p>
                  Jost revives Paul Renner 1927 Futura geometry painted vertically onto
                  Saturn V stages and carved into 1930s civic portals. IBM Plex Mono locks
                  every burn duration, coordinate, and serial column into strict tabular alignment.
                </p>

                <div className="futura-alphabet-wall" aria-label="Jost geometric uppercase specimen">
                  <div className="alphabet-row">A B C D E F G H I J K L M</div>
                  <div className="alphabet-row">N O P Q R S T U V W X Y Z</div>
                  <div className="alphabet-digits">0 1 2 3 4 5 6 7 8 9 // U S A</div>
                </div>
              </div>

              <div className="type-telemetry-proof">
                <div className="telemetry-specimen-box">
                  <div className="ts-row">
                    <span className="ts-label">Primary Airframe Display</span>
                    <strong className="ts-jost-sample">SATURN // NIROSTA</strong>
                  </div>
                  <div className="ts-row">
                    <span className="ts-label">Tabular Flight Telemetry</span>
                    <code className="ts-mono-sample">
                      GET 102:45:40 · +10,840 M/S · AZ 000.0 DEG
                    </code>
                  </div>
                  <div className="ts-row">
                    <span className="ts-label">Active Monograph Selection</span>
                    <code className="ts-mono-sample vermilion-accent">
                      {IDENTITIES[activeIdentity].fullLegalName} ({IDENTITIES[activeIdentity].tailCode})
                    </code>
                  </div>
                </div>
              </div>
            </div>

            <footer className="monograph-colophon">
              <div className="colophon-brand">
                <ApolloModerneSpireMark size={24} />
                <strong>APOLLO MODERNE // EXHIBITION MONOGRAPH</strong>
              </div>
              <div className="colophon-meta">
                <span>REPUBLIC · ZENITH · CORSAIR</span>
                <span>DESIGN.MD VERIFIED SPEC</span>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
