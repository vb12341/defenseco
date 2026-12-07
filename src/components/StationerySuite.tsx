import { IDENTITIES, type IdentityId } from '../data/identities';
import { IdentityEmblem } from './Emblems';

export function StationerySuite({ id }: { id: IdentityId }) {
  const identity = IDENTITIES[id];

  return (
    <div className="collateral-stage-grid">
      {/* 1. US LETTER (8.5 x 11 in) COTTON VELLUM LETTERHEAD */}
      <article className="vellum-letterhead" aria-label={`${identity.name} cotton vellum letterhead`}>
        <div className="letterhead-ziggurat-frame">
          {/* MSC Form 29 3-Cell Ruled Header */}
          <header className="letterhead-msc-header">
            <div className="lh-brand-cell">
              <IdentityEmblem id={id} tone="on-light" size={46} />
              <div className="lh-brand-text">
                <strong className="lh-wordmark">{identity.name}</strong>
                <span className="lh-division">{identity.divisionLine}</span>
              </div>
            </div>
            <div className="lh-origin-cell">
              <span className="lh-key">ORIGIN // FACILITY</span>
              <span className="lh-val">{identity.facilityOrigin}</span>
              <span className="lh-val">{identity.coordinates}</span>
            </div>
            <div className="lh-doc-cell">
              <div>
                <span className="lh-key">DOC REF</span>
                <span className="lh-val">{identity.contractCode}</span>
              </div>
              <div>
                <span className="lh-key">SHEET</span>
                <span className="lh-val">01 OF 01</span>
              </div>
            </div>
          </header>

          {/* Correspondence Body */}
          <div className="letterhead-body">
            {/* Subtle Security Watermark */}
            <div className="letterhead-watermark" aria-hidden="true">
              <IdentityEmblem id={id} tone="watermark" size={250} />
            </div>

            <div className="lh-directive-meta">
              <div>
                <span className="lh-key">TO:</span> {identity.letterheadRecipient}
              </div>
              <div>
                <span className="lh-key">SUBJECT:</span>{' '}
                <strong className="lh-subject">{identity.letterheadSubject}</strong>
              </div>
            </div>

            <p>{identity.letterheadParagraphOne}</p>
            <p>{identity.letterheadParagraphTwo}</p>

            <div className="lh-signature-block">
              <div className="lh-sig-rule" />
              <strong>{identity.signatoryName}</strong>
              <span>{identity.signatoryTitle}</span>
              <span className="lh-sig-org">{identity.fullLegalName}</span>
            </div>
          </div>

          {/* Saturn V Photogrammetric Footer Calibration Bar */}
          <footer className="letterhead-footer">
            <div className="lh-roll-blocks" aria-hidden="true">
              <span className="rb-dark w-24" />
              <span className="rb-light w-8" />
              <span className="rb-vermilion w-14" />
              <span className="rb-light w-8" />
              <span className="rb-dark w-32" />
            </div>
            <span className="lh-footer-meta">
              MSC FORM 29-A // 100% COTTON VELLUM // {identity.domainUrl}
            </span>
          </footer>
        </div>
      </article>

      {/* RIGHT COLUMN: APOLLO FLIGHT PLAN COVER + DUPLEX CALLING CARDS */}
      <div className="collateral-right-stack">
        {/* 2. APOLLO-GRADE MSC FORM 29 MISSION FLIGHT PLAN COVER */}
        <article
          className="flight-plan-cover"
          aria-label={`${identity.name} Apollo-style Mission Flight Plan Cover`}
        >
          {/* Left Saturn V Spine Stage-Indexing Stripes */}
          <div className="fp-spine-rail" aria-hidden="true">
            <span className="spine-band" />
            <span className="spine-band" />
            <span className="spine-band vermilion" />
          </div>

          <div className="fp-content">
            <div className="fp-top-table">
              <div className="fp-cell">
                <span className="lh-key">MISSION</span>
                <strong>{identity.flightPlanMission}</strong>
              </div>
              <div className="fp-cell">
                <span className="lh-key">CONTRACT</span>
                <strong>{identity.contractCode}</strong>
              </div>
              <div className="fp-cell fp-stamp-cell">
                <span className="vermilion-stamp">FLIGHT READY // VERIFIED</span>
              </div>
            </div>

            <div className="fp-title-zone">
              <span className="fp-doc-series">FLIGHT OPERATIONS MANUAL // MSC FORM 29</span>
              <h4 className="fp-main-title">{identity.flightPlanTitle}</h4>
              <span className="fp-subtitle">{identity.flightPlanSubtitle}</span>
            </div>

            {/* Embedded Vector Seal & Orbital Arc */}
            <div className="fp-diagram-bay">
              <svg
                viewBox="0 0 420 150"
                fill="none"
                aria-hidden="true"
                className="fp-orbital-svg"
              >
                <line x1="16" y1="75" x2="404" y2="75" stroke="#8E96A0" strokeDasharray="3 3" />
                <circle cx="68" cy="75" r="28" stroke="#0A0B0D" strokeWidth="1.5" />
                <circle cx="68" cy="75" r="10" fill="#14365D" />
                <path
                  d="M 68 47 C 160 12, 276 14, 356 62"
                  stroke="#E0351B"
                  strokeWidth="2.5"
                />
                <path
                  d="M 68 103 C 166 138, 282 132, 356 88"
                  stroke="#0A0B0D"
                  strokeWidth="1.25"
                  strokeDasharray="5 4"
                />
                <circle cx="356" cy="75" r="16" stroke="#0A0B0D" strokeWidth="1.5" />
                <circle cx="356" cy="75" r="4" fill="#E0351B" />
              </svg>
              <div className="fp-seal-lockup">
                <IdentityEmblem id={id} tone="on-light" size={74} />
              </div>
            </div>

            <footer className="fp-bottom-bar">
              <span>{identity.fullLegalName}</span>
              <span>UNITED STATES OF AMERICA</span>
            </footer>
          </div>
        </article>

        {/* 3. DUPLEX CALLING CARDS (3.5 x 2.0 IN OBVERSE & REVERSE) */}
        <div className="calling-cards-pair">
          {/* OBVERSE: Matte Inconel Carbon Black + Brushed Silver & Vermilion Edge */}
          <article
            className="calling-card card-recto"
            aria-label={`${identity.name} Calling Card Obverse`}
          >
            <span className="crosshair ch-tl" aria-hidden="true" />
            <span className="crosshair ch-tr" aria-hidden="true" />
            <span className="crosshair ch-bl" aria-hidden="true" />
            <span className="crosshair ch-br" aria-hidden="true" />

            <IdentityEmblem id={id} tone="on-dark" size={62} />
            <strong className="card-recto-wordmark">{identity.name}</strong>
            <span className="card-recto-sub">UNITED STATES AEROSPACE</span>
          </article>

          {/* REVERSE: Titanium Cotton Vellum MSC Form 29 Personnel Grid */}
          <article
            className="calling-card card-verso"
            aria-label={`${identity.name} Calling Card Reverse`}
          >
            <div className="card-verso-top">
              <div>
                <strong className="verso-name">{identity.signatoryName}</strong>
                <span className="verso-role">{identity.signatoryTitle}</span>
              </div>
              <span className="verso-callsign">{identity.callsign}</span>
            </div>

            <div className="card-verso-grid">
              <div>
                <span className="lh-key">DIRECTORATE</span>
                <span className="verso-val">{identity.directorate}</span>
              </div>
              <div>
                <span className="lh-key">CAGE // CONTRACT</span>
                <span className="verso-val">{identity.cageCode}</span>
              </div>
              <div>
                <span className="lh-key">GEODETIC DATUM</span>
                <span className="verso-val">{identity.coordinates}</span>
              </div>
              <div>
                <span className="lh-key">DISPATCH</span>
                <span className="verso-val">{identity.domainUrl}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
