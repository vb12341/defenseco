import { IDENTITIES, type IdentityId } from '../data/identities';
import { IdentityEmblem } from './Emblems';

export function DeltaTailFinLivery({ id }: { id: IdentityId }) {
  const identity = IDENTITIES[id];

  return (
    <figure className="livery-elevation-frame">
      <div className="livery-spec-strip">
        <span>ELEVATION A // AUTONOMOUS DELTA VERTICAL STABILIZER</span>
        <span>{identity.vehicleDesignation}</span>
        <span className="vermilion-text">TAIL {identity.tailCode}</span>
      </div>

      <svg
        viewBox="0 0 820 490"
        fill="none"
        role="img"
        aria-label={`${identity.name} autonomous supersonic delta-wing tail fin livery`}
        className="livery-svg"
      >
        {/* Subtle Orthographic Station Lines */}
        {[120, 260, 400, 540, 680].map((x) => (
          <g key={x}>
            <line
              x1={x}
              y1="28"
              x2={x}
              y2="452"
              stroke="#0A0B0D"
              strokeOpacity="0.08"
              strokeDasharray="4 4"
            />
            <text
              x={x + 5}
              y="446"
              fill="#56606B"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.8"
            >
              STA {x}
            </text>
          </g>
        ))}

        {/* Ground Tarmac Datum Line */}
        <line x1="36" y1="422" x2="788" y2="422" stroke="#0A0B0D" strokeWidth="1.5" />

        {/* Supersonic Exhaust Nozzle (Matte Inconel & Fluted Nirosta Petals) */}
        <polygon points="692,318 776,326 776,378 692,388" fill="#0A0B0D" />
        <line x1="700" y1="332" x2="772" y2="337" stroke="#8E96A0" strokeWidth="2" />
        <line x1="700" y1="346" x2="772" y2="349" stroke="#8E96A0" strokeWidth="2" />
        <line x1="700" y1="360" x2="772" y2="359" stroke="#8E96A0" strokeWidth="2" />
        <line x1="700" y1="374" x2="772" y2="370" stroke="#8E96A0" strokeWidth="2" />

        {/* Aft Chined Fuselage Body (Titanium Dioxide White #F7F7F5) */}
        <polygon
          points="48,368 210,322 702,310 702,394 128,394 48,382"
          fill="#FFFFFF"
          stroke="#0A0B0D"
          strokeWidth="2.25"
        />

        {/* Matte Inconel Anti-Glare Forward Chine & Ventral Thermal Strake */}
        <polygon points="48,368 210,322 254,321 158,354 48,376" fill="#0A0B0D" />
        <polygon points="310,394 702,394 690,406 336,406" fill="#0A0B0D" />

        {/* Raymond Loewy Streamline Moderne Dual Cheatline (Cobalt + Vermilion) */}
        <polygon points="88,374 702,352 702,364 84,380" fill="#14365D" />
        <polygon points="74,382 702,367 702,375 72,386" fill="#E0351B" />

        {/* Tall Swept Supersonic Vertical Stabilizer (42-deg Leading Edge) */}
        <polygon
          points="278,320 492,52 652,52 694,312"
          fill="#FFFFFF"
          stroke="#0A0B0D"
          strokeWidth="2.5"
        />

        {/* Saturn V Photogrammetric Leading-Edge Roll Blocks on Tail Fin */}
        <polygon points="492,52 522,52 464,125 434,125" fill="#0A0B0D" />
        <polygon points="404,162 434,162 396,210 366,210" fill="#0A0B0D" />

        {/* Top Fin Tip Fairing & Supersonic Pitot Boom */}
        <polygon points="492,52 652,52 656,72 476,72" fill="#0A0B0D" />
        <rect x="492" y="72" width="166" height="9" fill="#E0351B" />
        <line x1="432" y1="60" x2="494" y2="60" stroke="#0A0B0D" strokeWidth="2.5" />
        <circle cx="432" cy="60" r="2.5" fill="#E0351B" />

        {/* Rudder Hinge Seam & Brushed Nirosta Actuator Fairings */}
        <line x1="612" y1="81" x2="646" y2="312" stroke="#0A0B0D" strokeWidth="1.5" />
        <rect x="602" y="148" width="24" height="8" fill="#8E96A0" stroke="#0A0B0D" strokeWidth="1" />
        <rect x="618" y="246" width="26" height="8" fill="#8E96A0" stroke="#0A0B0D" strokeWidth="1" />

        {/* Rudder Photogrammetric Calibration Band */}
        <polygon points="625,168 669,168 674,198 630,198" fill="#0A0B0D" />
        <polygon points="635,224 677,224 680,242 638,242" fill="#14365D" />

        {/* Sovereign Emblem Emblazoned on Vertical Stabilizer */}
        <g transform="translate(468, 102)">
          <IdentityEmblem id={id} tone="on-light" size={136} />
        </g>

        {/* Tail Serial & Sovereign Wordmark on Fin Base */}
        <text
          x="426"
          y="272"
          fill="#0A0B0D"
          fontFamily="Jost, sans-serif"
          fontSize="24"
          fontWeight="800"
          letterSpacing="6"
        >
          {identity.name}
        </text>
        <text
          x="428"
          y="293"
          fill="#434A54"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="2.2"
        >
          {identity.tailCode} // AUTON
        </text>

        {/* Fuselage U S A Monumental Airframe Slab */}
        <text
          x="290"
          y="347"
          fill="#0A0B0D"
          fontFamily="Jost, sans-serif"
          fontSize="22"
          fontWeight="800"
          letterSpacing="8"
        >
          U S A
        </text>

        {/* Supersonic Intake Warning Triangle */}
        <polygon points="228,342 244,342 236,356" fill="#E0351B" />

        {/* Dimension Callout */}
        <line x1="492" y1="34" x2="652" y2="34" stroke="#0A0B0D" strokeWidth="1" />
        <line x1="492" y1="28" x2="492" y2="40" stroke="#0A0B0D" strokeWidth="1" />
        <line x1="652" y1="28" x2="652" y2="40" stroke="#0A0B0D" strokeWidth="1" />
        <text
          x="534"
          y="28"
          fill="#0A0B0D"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="1.2"
        >
          CHORD 2.84 M
        </text>
      </svg>
    </figure>
  );
}

export function SaturnBoosterLivery({ id }: { id: IdentityId }) {
  const identity = IDENTITIES[id];

  return (
    <figure className="livery-elevation-frame booster-frame">
      <div className="livery-spec-strip">
        <span>ELEVATION B // BOOSTER ROLL LIVERY</span>
        <span className="vermilion-text">{identity.boosterStageCode}</span>
      </div>

      <svg
        viewBox="0 0 360 490"
        fill="none"
        role="img"
        aria-label={`${identity.name} Saturn-class orbital booster roll-pattern livery`}
        className="livery-svg"
      >
        {/* Centerline Axis */}
        <line
          x1="180"
          y1="14"
          x2="180"
          y2="474"
          stroke="#E0351B"
          strokeWidth="1"
          strokeDasharray="5 4"
        />

        {/* Launch Escape / Nosecone Spire */}
        <polygon
          points="180,22 228,118 132,118"
          fill="#FFFFFF"
          stroke="#0A0B0D"
          strokeWidth="2.25"
        />
        <polygon points="180,22 195,52 165,52" fill="#0A0B0D" />
        <rect x="132" y="110" width="96" height="8" fill="#E0351B" />

        {/* Conical Frustum Payload Fairing */}
        <polygon
          points="132,118 228,118 248,186 112,186"
          fill="#FFFFFF"
          stroke="#0A0B0D"
          strokeWidth="2.25"
        />
        <g transform="translate(152, 124)">
          <IdentityEmblem id={id} tone="on-light" size={56} />
        </g>

        {/* Upper Saturn V Photogrammetric Roll-Pattern Ring (S-IVB Homage) */}
        <rect x="112" y="186" width="136" height="34" fill="#FFFFFF" stroke="#0A0B0D" strokeWidth="2.25" />
        <rect x="112" y="186" width="34" height="34" fill="#0A0B0D" />
        <rect x="180" y="186" width="34" height="34" fill="#0A0B0D" />

        {/* Main Cryogenic Albedo Cylinder with Vertical U S A Airframe Slab */}
        <rect x="112" y="220" width="136" height="156" fill="#FFFFFF" stroke="#0A0B0D" strokeWidth="2.25" />

        {/* Brushed Nirosta Longitudinal Stringer Ribs */}
        <line x1="136" y1="220" x2="136" y2="376" stroke="#8E96A0" strokeWidth="1" />
        <line x1="224" y1="220" x2="224" y2="376" stroke="#8E96A0" strokeWidth="1" />

        {/* Vertical Monumental U S A Slab */}
        <text
          x="156"
          y="264"
          fill="#E0351B"
          fontFamily="Jost, sans-serif"
          fontSize="26"
          fontWeight="800"
        >
          U
        </text>
        <text
          x="158"
          y="304"
          fill="#E0351B"
          fontFamily="Jost, sans-serif"
          fontSize="26"
          fontWeight="800"
        >
          S
        </text>
        <text
          x="156"
          y="344"
          fill="#E0351B"
          fontFamily="Jost, sans-serif"
          fontSize="26"
          fontWeight="800"
        >
          A
        </text>

        {/* Vertical Sovereign Identity Stencil on Starboard Tank Wall */}
        <g transform="translate(204, 298) rotate(-90)">
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#0A0B0D"
            fontFamily="Jost, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="4"
          >
            {identity.name}
          </text>
        </g>

        {/* Fluted Nirosta Interstage Skirt (Chrysler Spire Ribbing) */}
        <rect x="112" y="376" width="136" height="38" fill="#D6DBE0" stroke="#0A0B0D" strokeWidth="2.25" />
        {Array.from({ length: 11 }).map((_, idx) => (
          <line
            key={idx}
            x1={124 + idx * 11.2}
            y1="376"
            x2={124 + idx * 11.2}
            y2="414"
            stroke="#434A54"
            strokeWidth="1.5"
          />
        ))}

        {/* Lower S-IC Photogrammetric Roll-Pattern Skirt & Gimbal Nozzles */}
        <rect x="112" y="414" width="136" height="28" fill="#FFFFFF" stroke="#0A0B0D" strokeWidth="2.25" />
        <rect x="146" y="414" width="34" height="28" fill="#0A0B0D" />
        <rect x="214" y="414" width="34" height="28" fill="#0A0B0D" />

        {/* Twin Gimbal Engine Bells */}
        <polygon points="132,442 168,442 176,470 124,470" fill="#0A0B0D" />
        <polygon points="192,442 228,442 236,470 184,470" fill="#0A0B0D" />

        {/* Optical Tracking Callouts */}
        <text x="24" y="206" fill="#0A0B0D" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="0.8">
          ROLL BAND A
        </text>
        <text x="24" y="398" fill="#434A54" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="0.8">
          NIROSTA SKIRT
        </text>
      </svg>
    </figure>
  );
}

export function NirostaHullPlate({
  id,
  isSelected,
  onSelect,
}: {
  id: IdentityId;
  isSelected: boolean;
  onSelect: (id: IdentityId) => void;
}) {
  const identity = IDENTITIES[id];

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={isSelected}
      className={`nirosta-hull-plate ${isSelected ? 'is-selected' : ''}`}
    >
      <span className="rivet rivet-tl" aria-hidden="true" />
      <span className="rivet rivet-tr" aria-hidden="true" />
      <span className="rivet rivet-bl" aria-hidden="true" />
      <span className="rivet rivet-br" aria-hidden="true" />

      <div className="hull-plate-inner">
        <div className="hull-plate-emblem">
          <IdentityEmblem id={id} tone="steel-enamel" size={76} />
        </div>

        <div className="hull-plate-data">
          <div className="hull-plate-top-row">
            <span className="hull-spec-code">MIL-P-19834B // NIROSTA KA2</span>
            <span className="hull-cage">CAGE {identity.cageCode}</span>
          </div>
          <strong className="hull-wordmark">{identity.name}</strong>
          <span className="hull-legal">{identity.fullLegalName}</span>
          <div className="hull-plate-bottom-row">
            <span>CONTRACT {identity.contractCode}</span>
            <span className="hull-serial">SER // {identity.tailCode}-001</span>
          </div>
        </div>
      </div>
    </button>
  );
}
