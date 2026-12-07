/**
 * Precision MSC Form 29 / NASA S-66-6048 Trajectory & Streamline Setback Schematic
 * Pure orthogonal vector geometry: International Vermilion primary flight path,
 * dashed black contingency return path, solar reference datum, and Chrysler setback spire ratio.
 */
export function ApolloTrajectoryPoster() {
  return (
    <figure className="trajectory-poster">
      <div className="trajectory-header-grid">
        <div>
          <span className="mono-cell-key">CHART REF</span>
          <strong className="mono-cell-val">MSC-AM-69 // S-66-6048</strong>
        </div>
        <div>
          <span className="mono-cell-key">PROFILE</span>
          <strong className="mono-cell-val">BOOST-GLIDE &amp; FREE RETURN</strong>
        </div>
        <div>
          <span className="mono-cell-key">DATUM</span>
          <strong className="mono-cell-val">CAPE CANAVERAL // PAD 39A</strong>
        </div>
        <div className="vermilion-cell">
          <span className="mono-cell-key">FLIGHT VECTOR</span>
          <strong className="mono-cell-val">NOMINAL GO</strong>
        </div>
      </div>

      <svg
        viewBox="0 0 860 390"
        fill="none"
        role="img"
        aria-label="Apollo Moderne orbital boost-glide and circumlunar free-return vector chart"
        className="trajectory-svg"
      >
        {/* Subtle 40px Photogrammetric Coordinate Grid */}
        {Array.from({ length: 21 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={30 + i * 40}
            y1="24"
            x2={30 + i * 40}
            y2="354"
            stroke="#0A0B0D"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="30"
            y1={24 + i * 41}
            x2="830"
            y2={24 + i * 41}
            stroke="#0A0B0D"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        ))}

        {/* Principal Horizon Axis */}
        <line x1="48" y1="224" x2="790" y2="224" stroke="#8E96A0" strokeWidth="1" strokeDasharray="3 3" />

        {/* Solar Vector Reference (NASA S-66-6048 homage) */}
        <g transform="translate(744, 68)">
          <circle cx="0" cy="0" r="18" stroke="#0A0B0D" strokeWidth="1.5" fill="#F7F7F5" />
          <line x1="-12" y1="-12" x2="12" y2="12" stroke="#0A0B0D" strokeWidth="1" />
          <line x1="-15" y1="-4" x2="4" y2="15" stroke="#0A0B0D" strokeWidth="1" />
          <line x1="-4" y1="-15" x2="15" y2="4" stroke="#0A0B0D" strokeWidth="1" />
          <line x1="-54" y1="0" x2="-24" y2="0" stroke="#0A0B0D" strokeWidth="1.25" />
          <polygon points="-24,0 -31,-3.5 -31,3.5" fill="#0A0B0D" />
          <text
            x="-92"
            y="-8"
            fill="#0A0B0D"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.3"
          >
            SOLAR DATUM
          </text>
        </g>

        {/* Earth Departure Body & Low-Earth Parking Orbit */}
        <circle cx="152" cy="224" r="54" stroke="#14365D" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx="152" cy="224" r="34" fill="#14365D" />
        <path d="M132 197 A34 34 0 0 1 182 240 L152 224 Z" fill="#0A0B0D" opacity="0.32" />
        <line x1="152" y1="158" x2="152" y2="290" stroke="#0A0B0D" strokeWidth="1" />
        <line x1="86" y1="224" x2="218" y2="224" stroke="#0A0B0D" strokeWidth="1" />

        {/* High Apogee / Target Rendezvous Well */}
        <circle cx="678" cy="184" r="42" stroke="#0A0B0D" strokeWidth="1.25" strokeDasharray="4 4" />
        <circle cx="678" cy="184" r="18" fill="#F7F7F5" stroke="#0A0B0D" strokeWidth="2" />
        <circle cx="678" cy="184" r="4" fill="#0A0B0D" />

        {/* Dashed Contingency Free-Return Trajectory (Black) */}
        <path
          d="M 184 268 C 330 330, 560 302, 706 214 C 748 188, 742 140, 694 134 C 546 116, 332 148, 174 188"
          stroke="#0A0B0D"
          strokeWidth="1.75"
          strokeDasharray="7 5"
        />

        {/* Primary Powered & Boost-Glide Trajectory Vector (International Vermilion) */}
        <path
          d="M 152 170 C 266 86, 488 86, 664 166"
          stroke="#E0351B"
          strokeWidth="3.25"
        />
        <polygon points="442,102 429,98 431,108" fill="#E0351B" />

        {/* Apogee Capture Loop */}
        <path
          d="M 664 166 C 708 184, 704 212, 666 206 C 534 186, 344 238, 198 244"
          stroke="#E0351B"
          strokeWidth="2"
        />

        {/* Critical Inflection Waypoints + Orthogonal Leader Callouts */}
        {/* Point 1: Boost Insertion */}
        <circle cx="152" cy="170" r="4.5" fill="#E0351B" stroke="#F7F7F5" strokeWidth="1.5" />
        <polyline points="152,170 126,118 72,118" stroke="#0A0B0D" strokeWidth="1.1" />
        <text x="72" y="110" fill="#0A0B0D" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" letterSpacing="1.1">
          STAGE S-IVB TLI BURN
        </text>
        <text x="72" y="132" fill="#434A54" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="0.8">
          V = 10,840 M/S
        </text>

        {/* Point 2: Midcourse Streamline Glide */}
        <circle cx="386" cy="99" r="4.5" fill="#E0351B" stroke="#F7F7F5" strokeWidth="1.5" />
        <polyline points="386,99 406,58 538,58" stroke="#0A0B0D" strokeWidth="1.1" />
        <text x="412" y="50" fill="#0A0B0D" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" letterSpacing="1.1">
          TRANSLUNAR / HIGH-MACH COAST
        </text>

        {/* Point 3: Zenith Orbit Insertion */}
        <circle cx="664" cy="166" r="4.5" fill="#E0351B" stroke="#F7F7F5" strokeWidth="1.5" />
        <polyline points="664,166 704,118 812,118" stroke="#0A0B0D" strokeWidth="1.1" />
        <text x="708" y="110" fill="#E0351B" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" letterSpacing="1.1">
          APOGEE LOCK 000 DEG
        </text>

        {/* Point 4: Free-Return Contingency */}
        <circle cx="484" cy="291" r="4" fill="#0A0B0D" />
        <polyline points="484,291 512,330 668,330" stroke="#0A0B0D" strokeWidth="1.1" />
        <text x="518" y="323" fill="#0A0B0D" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" letterSpacing="1.1">
          FREE-RETURN CONTINGENCY ARC
        </text>

        {/* Left Architectural Inset: Chrysler Spire / Saturn V Taper Ratio */}
        <g transform="translate(46, 262)">
          <rect x="0" y="0" width="174" height="76" fill="#FFFFFF" stroke="#0A0B0D" strokeWidth="1.25" />
          <polygon points="28,10 34,32 40,66 16,66 22,32" fill="#0A0B0D" />
          <polygon points="28,8 30,66 26,66" fill="#E0351B" />
          <text x="52" y="25" fill="#0A0B0D" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" letterSpacing="1">
            CONICAL SETBACK LAW
          </text>
          <text x="52" y="42" fill="#434A54" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="0.6">
            NIROSTA CROWN 1930
          </text>
          <text x="52" y="57" fill="#434A54" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="0.6">
            SATURN V FRUSTUM 1969
          </text>
        </g>
      </svg>
    </figure>
  );
}
