export type BrandId = "vanguard" | "columbia" | "hyperion";

export interface TitanCapability {
  code: string;
  domain: string;
  specification: string;
  metricLabel: string;
  metricValue: string;
}

export interface SovereignIdentity {
  id: BrandId;
  stageBands: 1 | 2 | 3;
  monographIndex: string;
  name: string;
  fullName: string;
  legalTitle: string;
  directorateSubtitle: string;
  headlineThesis: string;
  provenanceNarrative: string;
  heraldryDescription: string;
  hullStencil: string;
  airframeCallsign: string;
  sealTopInscription: string;
  sealBottomInscription: string;
  capabilities: [TitanCapability, TitanCapability, TitanCapability];
  collateral: {
    docRef: string;
    originHeader: string;
    addressLine: string;
    geodetic: string;
    domain: string;
    officerName: string;
    officerRankRole: string;
    officerCallsign: string;
    directComms: string;
    sectorCode: string;
    directiveSubject: string;
    directiveSalutation: string;
    directiveBody1: string;
    directiveBody2: string;
    dossierProgramCode: string;
    dossierDesignation: string;
    dossierSubtitle: string;
    dossierEdition: string;
    dossierClearanceStamp: string;
  };
}

export const SOVEREIGN_IDENTITIES: Record<BrandId, SovereignIdentity> = {
  vanguard: {
    id: "vanguard",
    stageBands: 1,
    monographIndex: "CHAPTER I // AUTONOMY & ORBITAL REACH",
    name: "VANGUARD",
    fullName: "Vanguard Astronautics",
    legalTitle: "VANGUARD ASTRONAUTICS CORPORATION",
    directorateSubtitle: "AUTONOMOUS AIRFRAMES · ORBITAL SYSTEMS · DETERRENCE",
    headlineThesis: "Built for the leading edge of contested skies and cislunar orbit.",
    provenanceNarrative:
      "Carries the lineage of America's earliest orbital satellite Vanguard program into an era of autonomous air dominance. Twin 45-degree 'V' and 'A' apexes lock the wordmark onto Mach-5 fuselages and 400-pound cast-bronze hangar portals with equal authority.",
    heraldryDescription:
      "Seven-tier Chrysler Nirosta sunburst crown behind a fourteen-feather 30-degree Federal Moderne eagle span, split by a fluted orbital ascent spire, 72-tick degree ring, and Saturn V photogrammetric roll plinth.",
    hullStencil: "U S A  //  VNGD-01  //  BLK-IV",
    airframeCallsign: "PAD 39A · X-47V",
    sealTopInscription: "VANGUARD ASTRONAUTICS CORPORATION",
    sealBottomInscription: "AUTONOMY * INTELLIGENCE * STEALTH",
    capabilities: [
      {
        code: "SYS-01",
        domain: "Autonomous Combat Airframes",
        specification: "Collaborative Mach-class unmanned wingmen engineered for zero-link sortie execution.",
        metricLabel: "COMBAT RADIUS",
        metricValue: "2,400 NM",
      },
      {
        code: "SYS-02",
        domain: "Inertial & Celestial C2 Core",
        specification: "Deterministic multi-ship tasking and optical star-tracker navigation in GPS-denied theater.",
        metricLabel: "TRACK LOCK",
        metricValue: "0.008 SEC",
      },
      {
        code: "SYS-03",
        domain: "Low-Observable Structures",
        specification: "Monolithic carbon-titanium airframes with serpentine intakes and thermal plume suppression.",
        metricLabel: "RCS SIGNATURE",
        metricValue: "CLASS V-LO",
      },
    ],
    collateral: {
      docRef: "VNG-MSC-69-014",
      originHeader: "ORIGIN // CAPE CANAVERAL · EL SEGUNDO",
      addressLine: "LAUNCH COMPLEX ROAD 39, PLANT 01",
      geodetic: "28.6084 N · 80.6043 W",
      domain: "vanguardastro.com",
      officerName: "R. K. CALLOWAY",
      officerRankRole: "Chief Engineer, Flight & Autonomous Vehicles",
      officerCallsign: "FLIGHT // DIR-01",
      directComms: "+1 (321) 555-0194",
      sectorCode: "SEC-A1",
      directiveSubject: "FLIGHT READINESS DIRECTIVE: X-47V AUTONOMOUS NIGHT ROLLOUT",
      directiveSalutation: "To the Sovereign Acquisition & Range Directorate:",
      directiveBody1:
        "Full-scale radar cross-section verification and xenon night-pad integration for Flight Article X-47V concluded at 0340 UTC without anomaly. Across sixty-four autonomous intercept profiles under active electromagnetic denial, celestial-inertial guidance held sub-meter formation geometry.",
      directiveBody2:
        "Production composite tooling at Plant 01 is cleared for Lot II airframe fabrication. Enclosed MSC Form 29 schedules establish flight-test corridors, telemetry encryption keys, and stage-separation photogrammetry tolerances.",
      dossierProgramCode: "PRG // AS-509-V",
      dossierDesignation: "X-47V AUTONOMOUS INTERCEPT & ORBITAL RELAY ARCHITECTURE",
      dossierSubtitle: "Aerodynamic planform geometry, zero-link swarm tasking, and low-observable propulsion.",
      dossierEdition: "EDITION 04 // REV B",
      dossierClearanceStamp: "APPROVED FOR BRIEFING // VNG-REL",
    },
  },
  columbia: {
    id: "columbia",
    stageBands: 2,
    monographIndex: "CHAPTER II // CIVIC COMMAND & THEATER INTELLIGENCE",
    name: "COLUMBIA",
    fullName: "Columbia Sovereign",
    legalTitle: "COLUMBIA SOVEREIGN SYSTEMS INC.",
    directorateSubtitle: "THEATER COMMAND · ORBITAL INTELLIGENCE · AUTONOMOUS FLEETS",
    headlineThesis: "The classical emblem of the Republic, recast for multi-domain command.",
    provenanceNarrative:
      "Unites the sculptural personification of the Republic across 1930s Federal Triangle monuments with CSM-107 Columbia, the Apollo 11 Command Module that navigated humanity's first lunar return. Projects unshakable institutional permanence across defense intelligence and autonomous fleet orchestration.",
    heraldryDescription:
      "Inspired by Oskar Hansen's Winged Figures of the Republic at Hoover Dam: twin soaring vertical nine-feather bronze wings flanking a stepped Rockefeller ziggurat spire, dual S-66-6048 orbital ellipses, and a thirteen-point sovereign star.",
    hullStencil: "U S A  //  CLMB-C2  //  MCC-07",
    airframeCallsign: "MCC-H · CSM-107",
    sealTopInscription: "COLUMBIA SOVEREIGN SYSTEMS",
    sealBottomInscription: "COMMAND * INTELLIGENCE * REPUBLIC",
    capabilities: [
      {
        code: "C2-01",
        domain: "Unified Theater Command OS",
        specification: "Sub-second sensor-to-effector synthesis binding orbital reconnaissance to unmanned surface and air fleets.",
        metricLabel: "FUSION LATENCY",
        metricValue: "11.4 MS",
      },
      {
        code: "C2-02",
        domain: "Distributed Autonomous Swarms",
        specification: "Attritable aerial, maritime, and ground robotics coordinated over low-probability-of-intercept optical links.",
        metricLabel: "FLEET SCALE",
        metricValue: "256 NODES",
      },
      {
        code: "C2-03",
        domain: "Strategic Reconnaissance Platforms",
        specification: "High-altitude long-endurance stealth collectors providing persistent all-weather theater custody.",
        metricLabel: "ON-STATION",
        metricValue: "96 HOURS",
      },
    ],
    collateral: {
      docRef: "CLM-MOCR-69-107",
      originHeader: "ORIGIN // WASHINGTON, D.C. · HOUSTON",
      addressLine: "1600 CONSTITUTION ARCH, SUITE 900",
      geodetic: "38.8921 N · 77.0241 W",
      domain: "columbiasovereign.com",
      officerName: "E. M. ALDRIDGE",
      officerRankRole: "Director, Mission Control & Intelligence Systems",
      officerCallsign: "MOCR // C2-07",
      directComms: "+1 (202) 555-0168",
      sectorCode: "SEC-C2",
      directiveSubject: "THEATER ARCHITECTURE MEMORANDUM: RELEASE 7.0 MULTI-DOMAIN COMMAND",
      directiveSalutation: "Members of the Joint Requirements & Intelligence Council:",
      directiveBody1:
        "Operational trials across Indo-Pacific maritime and high-altitude test ranges confirmed deterministic track custody across one hundred eighty autonomous aerial and surface nodes. Even under severed satellite uplinks, regional command consoles preserved continuous fire-control authority.",
      directiveBody2:
        "Sovereign deterrence demands software engineered with the same structural permanence as civic stone and flight hardware. Accompanying orbital plots and interface plates document full deployment readiness for forward headquarters.",
      dossierProgramCode: "PRG // CSM-107-C",
      dossierDesignation: "MULTI-DOMAIN BATTLE MANAGEMENT & AUTONOMOUS FLEET LATTICE",
      dossierSubtitle: "Orbital-to-tactical sensor synthesis, resilient mesh waveforms, and deterministic C2 consoles.",
      dossierEdition: "EDITION 02 // REV A",
      dossierClearanceStamp: "APPROVED FOR BRIEFING // CLM-REL",
    },
  },
  hyperion: {
    id: "hyperion",
    stageBands: 3,
    monographIndex: "CHAPTER III // SKUNK WORKS STEALTH & ROBOTIC FOUNDRIES",
    name: "HYPERION",
    fullName: "Hyperion Heavy Industries",
    legalTitle: "HYPERION HEAVY INDUSTRIES CORP.",
    directorateSubtitle: "STEALTH AEROSPACE · HYPERSONICS · AUTONOMOUS ROBOTICS",
    headlineThesis: "High-observation Titan engineering forged at industrial scale.",
    provenanceNarrative:
      "Named for the Titan of celestial observation and high-altitude light, echoing both Saturn heavy-lift propulsion and the shadowy rigor of Palmdale black-hangar skunk works. Engineered for founders building hard industrial capacity alongside Mach-5 stealth platforms.",
    heraldryDescription:
      "Stepped octagonal titanium vault bezel framing an eleven-rib fluted stealth delta-eagle monolith, crowned by 15-degree solar radar rays, a Saturn V photogrammetric launch column, and an International Vermilion shockwave chevron.",
    hullStencil: "U S A  //  HYPN-X5  //  PLT-42",
    airframeCallsign: "PLANT 42 · MACH 5.2",
    sealTopInscription: "HYPERION HEAVY INDUSTRIES CORP.",
    sealBottomInscription: "STEALTH * HYPERSONICS * ROBOTICS",
    capabilities: [
      {
        code: "HYP-01",
        domain: "Hypersonic & Stealth Airframes",
        specification: "Reusable high-Mach strike and reconnaissance aircraft built from additively milled refractory alloys.",
        metricLabel: "CRUISE REGIME",
        metricValue: "MACH 5.2",
      },
      {
        code: "HYP-02",
        domain: "Autonomous Robotic Foundries",
        specification: "Automated airframe and unmanned ground-vehicle cells delivering rapid wartime production surge.",
        metricLabel: "UNIT CADENCE",
        metricValue: "48 / MONTH",
      },
      {
        code: "HYP-03",
        domain: "Onboard Terminal Guidance C2",
        specification: "Thermal-hardened edge autonomy and passive RF homing immune to theater electronic countermeasures.",
        metricLabel: "CEP ACCURACY",
        metricValue: "< 0.4 M",
      },
    ],
    collateral: {
      docRef: "HYP-PLT42-68-088",
      originHeader: "ORIGIN // PALMDALE PLANT 42 · HUNTSVILLE",
      addressLine: "2500 EAST AVENUE P, HANGAR BAY 09",
      geodetic: "34.6294 N · 118.0844 W",
      domain: "hyperionheavy.com",
      officerName: "H. V. LOCKWOOD",
      officerRankRole: "Managing Director, Stealth & Robotic Production",
      officerCallsign: "SKUNK // BAY-09",
      directComms: "+1 (661) 555-0142",
      sectorCode: "SEC-X5",
      directiveSubject: "COMMISSIONING REPORT: HANGAR BAY 09 HYPERSONIC & ROBOTIC CELL",
      directiveSalutation: "Office of the Under Secretary for Research & Engineering:",
      directiveBody1:
        "Hot-structure thermal qualification and autonomous robotic wing-skin milling at Hangar Bay 09 achieved full rate readiness this week. Refractory leading-edge assemblies endured sustained Mach 5.2 arc-jet enthalpy profiles with zero structural delamination.",
      directiveBody2:
        "By unifying airframe metallurgy, unmanned chassis manufacturing, and terminal guidance firmware inside one vertically integrated prime, Hyperion compresses multi-year acquisition cycles into ninety-day flight spirals.",
      dossierProgramCode: "PRG // HYP-X5-09",
      dossierDesignation: "HIGH-MACH LOW-OBSERVABLE AIRFRAME & ROBOTIC PRODUCTION SYSTEM",
      dossierSubtitle: "Refractory titanium airframes, automated foundry cells, and passive terminal guidance.",
      dossierEdition: "EDITION 07 // REV C",
      dossierClearanceStamp: "APPROVED FOR BRIEFING // HYP-REL",
    },
  },
};

export interface MaterialSlab {
  name: string;
  token: string;
  hex: string;
  proportion: string;
  provenance: string;
  textHex: string;
}

export const MONOLITH_SLABS: MaterialSlab[] = [
  {
    name: "Obsidian Void",
    token: "--color-obsidian-void",
    hex: "#060709",
    proportion: "68% FIELD",
    provenance: "Radar-absorbent airframe skin, polished black granite base, night rollout sky.",
    textHex: "#F2EFE9",
  },
  {
    name: "Bone Limestone",
    token: "--color-bone-limestone",
    hex: "#F2EFE9",
    proportion: "12% PAPER & INK",
    provenance: "30 Rockefeller Plaza Indiana limestone & 120gsm cotton Apollo flight-plan stock.",
    textHex: "#060709",
  },
  {
    name: "Gunmetal Structure",
    token: "--color-outline-variant",
    hex: "#1E2530",
    proportion: "12% HAIRLINE GRID",
    provenance: "Load-bearing 1px structural bays, Nirosta shadow mullions, and MOCR bezels.",
    textHex: "#F2EFE9",
  },
  {
    name: "Cast Architectural Bronze",
    token: "--color-bronze-cast",
    hex: "#C5A059",
    proportion: "5% HERALDRY",
    provenance: "Hoover Dam winged guardian reliefs, builder plaques, and 24k card edge foil.",
    textHex: "#060709",
  },
  {
    name: "International Vermilion",
    token: "--color-vermilion-vector",
    hex: "#D9381E",
    proportion: "3% VECTOR SIGNAL",
    provenance: "Pad 39A umbilical tower steel, NASA S-66-6048 trajectory curve, and briefing stamps.",
    textHex: "#FAF8F4",
  },
];
