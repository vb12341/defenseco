export type IdentityId = 'republic' | 'zenith' | 'corsair';

export interface AerospaceIdentity {
  id: IdentityId;
  name: string;
  fullLegalName: string;
  divisionLine: string;
  posterHeadline: string;
  polarity: 'titanium' | 'cobalt' | 'inconel';
  tailCode: string;
  vehicleDesignation: string;
  boosterStageCode: string;
  contractCode: string;
  cageCode: string;
  emblemTitle: string;
  emblemGeometryNote: string;
  rationale: string;
  heritageLineage: string;
  flightPlanMission: string;
  flightPlanTitle: string;
  flightPlanSubtitle: string;
  letterheadRecipient: string;
  letterheadSubject: string;
  letterheadParagraphOne: string;
  letterheadParagraphTwo: string;
  signatoryName: string;
  signatoryTitle: string;
  callsign: string;
  directorate: string;
  facilityOrigin: string;
  coordinates: string;
  domainUrl: string;
}

export const IDENTITIES: Record<IdentityId, AerospaceIdentity> = {
  republic: {
    id: 'republic',
    name: 'REPUBLIC',
    fullLegalName: 'REPUBLIC AEROSPACE CORPORATION',
    divisionLine: 'AUTONOMOUS SUPERSONIC AIRFRAMES & DETERRENCE PRODUCTION',
    posterHeadline: 'Thunderous industrial scale built for supersonic air dominance',
    polarity: 'titanium',
    tailCode: 'RP-69A',
    vehicleDesignation: 'YF-109A THUNDERSTREAK AUTONOMOUS',
    boosterStageCode: 'STAGE S-IB // RP-04',
    contractCode: 'NAS9-14020',
    cageCode: '88412',
    emblemTitle: 'The Thunderbolt Streamline Wing',
    emblemGeometryNote: '24 x 24 ORTHOGRAPHIC GRID // 32 DEG SWEPT BLADES // MACH DART AXIS',
    rationale:
      'Commands instant sovereign recognition on sunlit titanium wings and factory hangar doors. Five razor-tapered parallel flight blades flank a central Mach-cone fuselage spear split by an International Vermilion vector channel.',
    heritageLineage:
      'Synthesizes Republic Aviation heavy-metal airframe production, 1930s US Army Air Corps poster heraldry, and Raymond Loewy Pennsylvania Railroad S1 duplex locomotive speed-lines with Saturn V optical roll calibration.',
    flightPlanMission: 'AS-209 // SUPERSONIC DASH',
    flightPlanTitle: 'AUTONOMOUS HIGH-MACH INTERCEPT & RANGE VERIFICATION',
    flightPlanSubtitle: 'FLIGHT TEST OPERATIONS PLAN // EDWARDS SOUTH BASE TO PACIFIC CORRIDOR',
    letterheadRecipient: 'OFFICE OF STRATEGIC AUTONOMY, WRIGHT-PATTERSON FLIGHT DIRECTORATE',
    letterheadSubject: 'FLIGHT READINESS CERTIFICATION: YF-109A BLOCK II AUTONOMOUS WING',
    letterheadParagraphOne:
      'Static structural load testing and high-dynamic-pressure wind tunnel runs for the YF-109A autonomous airframe concluded at 14:20 UTC with zero structural deviation across the Nirosta leading-edge assembly. All twelve flight-test articles are cleared for supersonic corridor trials.',
    letterheadParagraphTwo:
      'Photogrammetric roll-calibration markings and optical telemetry transponders conform to MSC Form 29 range tracking tolerances. Captive-carry release and Mach 2.4 supercruise verification commence on the primary Mojave test range at dawn.',
    signatoryName: 'H. A. KARTVELI',
    signatoryTitle: 'Chief Airframe Architect, Flight Test Division',
    callsign: 'THUNDER-ACTUAL',
    directorate: 'HIGH-MACH AIRFRAMES',
    facilityOrigin: 'FARMINGDALE, NY · EDWARDS, CA',
    coordinates: '34.9054 N // 117.8839 W',
    domainUrl: 'REPUBLICAERO.US',
  },
  zenith: {
    id: 'zenith',
    name: 'ZENITH',
    fullLegalName: 'ZENITH ORBITAL SYSTEMS INC.',
    divisionLine: 'CISLUNAR PROPULSION, ORBITAL LOGISTICS & SPACE DOMAIN COMMAND',
    posterHeadline: 'Celestial precision from the launch gantry to high orbital apogee',
    polarity: 'cobalt',
    tailCode: 'ZN-506',
    vehicleDesignation: 'ZV-5 ORBITAL TRANSFER VEHICLE',
    boosterStageCode: 'STAGE S-IVB // ZN-09',
    contractCode: 'MSC-68-0506',
    cageCode: '91044',
    emblemTitle: 'The Chrysler Sunburst & Zenith Reticle',
    emblemGeometryNote: '24 x 24 ORTHOGRAPHIC GRID // 7-TIER SUNBURST ARCH // 000 DEG AZIMUTH LOCK',
    rationale:
      'Unites the highest point in the celestial sphere with the gleaming Nirosta stainless-steel pinnacle of Manhattan. Terraced chevron arches radiate inside a 360-degree Apollo optical tracking ring crowned by a vermilion apogee lock.',
    heritageLineage:
      'Draws directly from William Van Alen 1930 Nirosta stainless Chrysler spire fenestration, Oskar J. W. Hansen Hoover Dam celestial star-map geometry, and Manned Spacecraft Center translunar trajectory plotting.',
    flightPlanMission: 'ZV-506 // APOGEE INSERTION',
    flightPlanTitle: 'CISLUNAR FREE-RETURN & AUTONOMOUS RENDEZVOUS PROFILE',
    flightPlanSubtitle: 'ORBITAL OPERATIONS HANDBOOK // CAPE CANAVERAL COMPLEX 39 TO HIGH APOGEE',
    letterheadRecipient: 'DIRECTORATE OF SPACE FLIGHT OPERATIONS, CAPE CANAVERAL RANGE COMMAND',
    letterheadSubject: 'TRANSLUNAR INJECTION GUIDANCE LOCK & STAGE S-IVB CRYOGENIC HOLD',
    letterheadParagraphOne:
      'Integrated guidance-and-navigation simulations for the ZV-5 autonomous orbital transfer stage achieved sub-milliradian star-tracker lock across forty-eight consecutive orbital revolutions. Cryogenic boil-off across the titanium-white albedo tank skin remains 18 percent below baseline.',
    letterheadParagraphTwo:
      'Range safety command destruct receivers, Nirosta umbilical disconnect manifolds, and dual-redundant optical docking reticles are Flight Ready for Pad 39A rollout at 05:00 EST.',
    signatoryName: 'G. M. LOWE',
    signatoryTitle: 'Director of Orbital Guidance & Control',
    callsign: 'ZENITH-FLIGHT',
    directorate: 'ORBITAL & CISLUNAR',
    facilityOrigin: 'CAPE CANAVERAL, FL · HUNTSVILLE, AL',
    coordinates: '28.6084 N // 80.6043 W',
    domainUrl: 'ZENITHORBITAL.US',
  },
  corsair: {
    id: 'corsair',
    name: 'CORSAIR',
    fullLegalName: 'CORSAIR DEFENSE DYNAMICS',
    divisionLine: 'MARITIME AUTONOMOUS STRIKE, CARRIER AVIATION & FLEET C2',
    posterHeadline: 'Carrier-deck resilience paired with low-observable oceanic reach',
    polarity: 'inconel',
    tailCode: 'CV-14X',
    vehicleDesignation: 'XF8U-9 AUTONOMOUS FLEET INTERCEPTOR',
    boosterStageCode: 'BOOSTER RATO // CV-02',
    contractCode: 'NOa(s)-69-418',
    cageCode: '77309',
    emblemTitle: 'The Gull-Wing Mach Shield',
    emblemGeometryNote: '24 x 24 ORTHOGRAPHIC GRID // 38 DEG ANHEDRAL GULL WING // MACH DIAMOND CORE',
    rationale:
      'Translates the unmistakable inverted-gull-wing naval fighter silhouette into sharp Art Deco heraldry. Faceted stainless wings dip into twin structural knuckles before slicing skyward around an International Vermilion shockwave core.',
    heritageLineage:
      'Honors Vought Corsair carrier aviation heritage, Norman Bel Geddes streamlined transoceanic airliners, and X-15 Inconel thermal-radiative airframe skins engineered for extreme dynamic pressure.',
    flightPlanMission: 'CV-418 // MARITIME VECTOR',
    flightPlanTitle: 'CARRIER CATAPULT LAUNCH & OVER-THE-HORIZON SWARM RELAY',
    flightPlanSubtitle: 'NAVAL FLIGHT MANUAL // AUTONOMOUS MARITIME INTERCEPT & RECOVERY',
    letterheadRecipient: 'OFFICE OF NAVAL AIR WARFARE, PATUXENT RIVER TEST DIRECTORATE',
    letterheadSubject: 'SALT-FOG CORROSION & ZERO-VISIBILITY CARRIER ARRESTMENT TRIALS',
    letterheadParagraphOne:
      'Austenitic Nirosta KA2 hull fasteners and matte Inconel chine skins completed 1,200 hours of accelerated maritime salt-spray exposure without pitting or radar-scattering seam degradation. Folding gull-wing lock actuators cycled cleanly under 7.5G load.',
    letterheadParagraphTwo:
      'Automated optical meatball tracking and datalink-denied deck recovery achieved 100 percent arrestment accuracy across twenty-four twilight sea-state four approaches.',
    signatoryName: 'R. J. BEISEL',
    signatoryTitle: 'Vice President, Naval & Autonomous Strike',
    callsign: 'CORSAIR-LEAD',
    directorate: 'MARITIME STRIKE & C2',
    facilityOrigin: 'EL SEGUNDO, CA · PATUXENT RIVER, MD',
    coordinates: '38.2859 N // 76.4117 W',
    domainUrl: 'CORSAIRDEFENSE.US',
  },
};

export const IDENTITY_ORDER: IdentityId[] = ['republic', 'zenith', 'corsair'];
