export type BrandId = "altair" | "meridian" | "talos";

export type MarkVariant = "emblem" | "lockup" | "stencil" | "seal";

export interface BrandProposal {
  id: BrandId;
  shortName: string;
  fullName: string;
  legalEntity: string;
  divisionLine: string;
  stencilCode: string;
  sealPerimeterTop: string;
  sealPerimeterBottom: string;
  etymology: string;
  centerOfGravity: string;
  positioningSummary: string;
  emblemArchitecture: string;
  domainEmphasis: {
    autonomy: string;
    intelligence: string;
    stealth: string;
  };
  stationery: {
    docControlId: string;
    hqFacility: string;
    hqAddressLine1: string;
    hqAddressLine2: string;
    coordinates: string;
    domain: string;
    executiveName: string;
    executiveTitle: string;
    executivePhone: string;
    letterSubject: string;
    letterSalutation: string;
    letterParagraph1: string;
    letterParagraph2: string;
    letterClosingRole: string;
    dossierCode: string;
    dossierProgramTitle: string;
    dossierSubtitle: string;
    dossierContractRef: string;
    dossierClearance: string;
    dossierModules: [string, string, string];
  };
}

export const BRAND_PROPOSALS: Record<BrandId, BrandProposal> = {
  altair: {
    id: "altair",
    shortName: "ALTAIR",
    fullName: "Altair Aeronautics",
    legalEntity: "ALTAIR AERONAUTICS CORPORATION",
    divisionLine: "AUTONOMOUS & STEALTH FLIGHT SYSTEMS",
    stencilCode: "US // ALTAIR // X-01A",
    sealPerimeterTop: "ALTAIR AERONAUTICS CORPORATION",
    sealPerimeterBottom: "AUTONOMY * INTELLIGENCE * STEALTH",
    etymology:
      "Alpha Aquilae, brightest navigational star in the Eagle constellation on Hoover Dam's 1935 celestial star map, paired with NASA's Apollo-derived lunar lander lineage.",
    centerOfGravity: "Stealth Aerospace & High-Mach Autonomous Airframes",
    positioningSummary:
      "Commands immediate sovereign airframe authority. Twin chevron 'A' terminals frame a 6-letter architectural wordmark built for swept delta wings, low-observable fuselages, and Pentagon program briefings.",
    emblemArchitecture:
      "Chrysler-inspired radial sunburst arch crowning a 45-degree swept lambda-delta eagle planform, anchored by an 8-point Apollo celestial reticle and Saturn V roll-calibration blocks.",
    domainEmphasis: {
      autonomy: "Attritable collaborative combat aircraft and Mach-class unmanned interceptors.",
      intelligence: "Onboard edge sensor fusion and GPS-denied celestial-inertial guidance.",
      stealth: "Faceted low-observable airframes, serpentined intakes, and thermal signature suppression.",
    },
    stationery: {
      docControlId: "ALT-DIR-68-014",
      hqFacility: "PLANT 01 // EL SEGUNDO FLIGHT WORKS",
      hqAddressLine1: "1960 IMPERIAL HIGHWAY, BUILDING 4",
      hqAddressLine2: "EL SEGUNDO, CALIFORNIA 90245",
      coordinates: "33.9192 N / 118.4165 W",
      domain: "altairaero.com",
      executiveName: "V. R. VANCE",
      executiveTitle: "Chief Engineer, Flight & Autonomous Systems",
      executivePhone: "+1 (310) 555-0194",
      letterSubject: "PROGRAM DIRECTIVE: X-01A LOW-OBSERVABLE AUTONOMOUS TESTBED",
      letterSalutation: "To the Joint Program Directorate:",
      letterParagraph1:
        "Static wind-tunnel verification and hardware-in-the-loop guidance trials for the X-01A airframe concluded ahead of schedule at Plant 01. Across forty-two simulated contested sorties, onboard inertial-celestial navigation maintained sub-meter track lock without external satellite links.",
      letterParagraph2:
        "Flight-article composite skins and mission command consoles are cleared for range integration next quarter. Detailed radar cross-section plots, autonomous wingman handoff protocols, and safety telemetry tolerances accompany this memorandum in Dossier SNA-ALT-04.",
      letterClosingRole: "Office of the Chief Engineer",
      dossierCode: "SNA-ALT-04 // REV B",
      dossierProgramTitle: "LOW-OBSERVABLE AUTONOMOUS INTERCEPT ARCHITECTURE",
      dossierSubtitle:
        "Integrated airframe aerodynamics, edge sensor fusion, and resilient command telemetry for contested airspace.",
      dossierContractRef: "AF-SYS-2026-0118",
      dossierClearance: "PROGRAM TECHNICAL BRIEFING // DISTRIBUTION A",
      dossierModules: [
        "X-01A Swept Lambda-Delta Unmanned Airframe",
        "Celestial-Inertial & RF-Silent Guidance Core",
        "Multi-Ship Tactical Command & Telemetry Mesh",
      ],
    },
  },
  meridian: {
    id: "meridian",
    shortName: "MERIDIAN",
    fullName: "Meridian Defense",
    legalEntity: "MERIDIAN DEFENSE SYSTEMS INC.",
    divisionLine: "COMMAND, INTELLIGENCE & AUTONOMOUS FLEETS",
    stencilCode: "US // MRDN-C2 // ORB-07",
    sealPerimeterTop: "MERIDIAN DEFENSE SYSTEMS",
    sealPerimeterBottom: "ORBITAL * TACTICAL * AUTONOMOUS",
    etymology:
      "Named for Oskar Hansen's cast-bronze astronomical meridian monument at Hoover Dam and the orbital ground-track plotters of NASA Houston Mission Control.",
    centerOfGravity: "Battlespace Intelligence, C2 Software & Swarm Orchestration",
    positioningSummary:
      "Projects deterministic global coordination. Upright 'M' and 'N' pillars flank a central 'I' meridian axis, uniting multi-domain C2 software with autonomous aerial, maritime, and ground platforms.",
    emblemArchitecture:
      "Stepped Rockefeller ziggurat portal framing dual Gemini/Apollo orbital inclination ellipses, pierced by a cast-brass prime meridian spire and Saturn roll-pattern fiducial quadrants.",
    domainEmphasis: {
      autonomy: "Heterogeneous drone and robotic fleet tasking across air, sea, and ground theaters.",
      intelligence: "Deterministic multi-sensor track synthesis and real-time theater command consoles.",
      stealth: "Low-probability-of-intercept mesh waveforms and passive electro-optical reconnaissance.",
    },
    stationery: {
      docControlId: "MRD-MOCR-69-108",
      hqFacility: "MERIDIAN HOUSE // ARLINGTON & CAPE CANAVERAL",
      hqAddressLine1: "1400 WILSON BOULEVARD, SUITE 1100",
      hqAddressLine2: "ARLINGTON, VIRGINIA 22209",
      coordinates: "38.8951 N / 77.0714 W",
      domain: "meridiandefense.com",
      executiveName: "E. K. CALDWELL",
      executiveTitle: "Director, Mission Control & Intelligence Architecture",
      executivePhone: "+1 (703) 555-0168",
      letterSubject: "THEATER INTEGRATION: UNIFIED MULTI-DOMAIN AUTONOMOUS COMMAND LATTICE",
      letterSalutation: "Members of the Defense Science & Acquisition Board:",
      letterParagraph1:
        "Field evaluation of Meridian Operating Release 4.2 demonstrated deterministic command continuity across twelve dispersed unmanned aerial and surface vehicles under active electronic jamming. Track correlation latency stayed below eighteen milliseconds from orbital cue to terminal tasking.",
      letterParagraph2:
        "Unlike fragmented legacy consoles, our architecture binds vehicle flight-control firmware, passive sensor fusion, and low-signature airframes under a single verifiable mission timeline. Enclosed specifications detail deployment footprints for forward command elements.",
      letterClosingRole: "Directorate of Mission Systems",
      dossierCode: "MOCR-MRD-09 // REV A",
      dossierProgramTitle: "MULTI-DOMAIN COMMAND & AUTONOMOUS FLEET TELEMETRY",
      dossierSubtitle:
        "Deterministic theater intelligence, low-intercept communications, and coordinated unmanned vehicle operations.",
      dossierContractRef: "OSD-C2-2026-0402",
      dossierClearance: "SYSTEMS ARCHITECTURE HANDBOOK // DISTRIBUTION A",
      dossierModules: [
        "Unified Theater Track & Sensor Synthesis Engine",
        "Attritable Aerial & Surface Swarm Tasking Bus",
        "Low-Intercept Optical & RF Relay Payloads",
      ],
    },
  },
  talos: {
    id: "talos",
    shortName: "TALOS",
    fullName: "Talos Industries",
    legalEntity: "TALOS HEAVY INDUSTRIES INC.",
    divisionLine: "AUTONOMOUS ROBOTICS & SOVEREIGN DETERRENCE",
    stencilCode: "US // TALOS // SYS-09",
    sealPerimeterTop: "TALOS HEAVY INDUSTRIES",
    sealPerimeterBottom: "ROBOTICS * COMMAND * AEROSPACE",
    etymology:
      "Recalls both the mythic autonomous guardian forged in cast bronze (echoing Rockefeller Center's heroic reliefs) and America's 1960s supersonic ramjet defense program.",
    centerOfGravity: "Autonomous Robotics, Scaled Production & Sovereign Deterrence",
    positioningSummary:
      "Compact 5-letter industrial punch built to stencil cleanly onto robotic hulls, mobile launch canisters, and stealth airframes. Balances civic-monumental permanence with rapid manufacturing muscle.",
    emblemArchitecture:
      "Hoover-inspired bilateral winged bronze sentinel monolith forming a faceted stealth shield, bisected by a Saturn V calibration column and crowned with an International Vermilion Mach vector.",
    domainEmphasis: {
      autonomy: "High-rate production of autonomous air, ground, and maritime defense robotics.",
      intelligence: "Hardened tactical fire-control software and distributed perimeter sentinel networks.",
      stealth: "High-speed low-RCS strike vehicles and armored mobile launch architectures.",
    },
    stationery: {
      docControlId: "TLS-IND-67-052",
      hqFacility: "FOUNDRY 01 // HUNTSVILLE PROPULSION & ROBOTICS",
      hqAddressLine1: "4800 BRADFORD DRIVE, COMPLEX C",
      hqAddressLine2: "HUNTSVILLE, ALABAMA 35805",
      coordinates: "34.7304 N / 86.5861 W",
      domain: "talosindustries.com",
      executiveName: "H. S. LOCKWOOD",
      executiveTitle: "Managing Partner, Autonomous Platforms & Production",
      executivePhone: "+1 (256) 555-0142",
      letterSubject: "PRODUCTION READINESS: SERIES-9 AUTONOMOUS PERIMETER & AIR VEHICLES",
      letterSalutation: "Office of the Under Secretary for Acquisition & Sustainment:",
      letterParagraph1:
        "Tooling commissioning at Foundry 01 is complete, establishing domestic capacity for forty autonomous air and ground sentinel units per month using unified avionics harnesses and modular propulsion bays. Every vehicle ships pre-integrated with deterministic fleet C2 telemetry.",
      letterParagraph2:
        "Sovereign deterrence requires systems engineered for high-rate manufacturability as rigorously as aerodynamic stealth. Accompanying technical plates document environmental qualification results, airframe stencil standards, and field maintenance intervals.",
      letterClosingRole: "Foundry 01 Program Office",
      dossierCode: "FND-TLS-12 // REV C",
      dossierProgramTitle: "SCALED AUTONOMOUS PLATFORMS & STEALTH FLIGHT SYSTEMS",
      dossierSubtitle:
        "Modular unmanned robotics, unified fire-control telemetry, and high-rate sovereign manufacturing.",
      dossierContractRef: "AMC-ROB-2026-0891",
      dossierClearance: "ENGINEERING QUALIFICATION MANUAL // DISTRIBUTION A",
      dossierModules: [
        "Series-9 Modular Autonomous Air & Ground Chassis",
        "Distributed Sentinel C2 & Fire-Control Kernel",
        "Low-Observable Supersonic Airframe Structures",
      ],
    },
  },
};

export interface ColorSwatchSpec {
  token: string;
  cssVar: string;
  name: string;
  hex: string;
  group: "limestone" | "obsidian" | "signal";
  origin: string;
  contrastVsVellum: string;
  contrastVsObsidian: string;
}

export const COLOR_SWATCHES: ColorSwatchSpec[] = [
  {
    token: "background",
    cssVar: "--color-background",
    name: "Indiana Limestone",
    hex: "#F4F1EA",
    group: "limestone",
    origin: "30 Rockefeller Plaza quarried stone & Apollo manual sheet",
    contrastVsVellum: "1.07:1",
    contrastVsObsidian: "16.0:1",
  },
  {
    token: "surface-bright",
    cssVar: "--color-surface-bright",
    name: "Apollo Vellum Bond",
    hex: "#FAF8F4",
    group: "limestone",
    origin: "1968 SNA-8-D-027 cotton rag flight handbook stock",
    contrastVsVellum: "1.00:1",
    contrastVsObsidian: "17.1:1",
  },
  {
    token: "surface-container",
    cssVar: "--color-surface-container",
    name: "Quarry Travertine",
    hex: "#E5DFD2",
    group: "limestone",
    origin: "Stepped architectural relief & spec-table header fill",
    contrastVsVellum: "1.22:1",
    contrastVsObsidian: "13.9:1",
  },
  {
    token: "saturn-black",
    cssVar: "--color-saturn-black",
    name: "Saturn Roll Black",
    hex: "#111317",
    group: "limestone",
    origin: "Saturn V optical roll-calibration blocks & India ink",
    contrastVsVellum: "16.8:1",
    contrastVsObsidian: "1.02:1",
  },
  {
    token: "obsidian-surface",
    cssVar: "--color-obsidian-surface",
    name: "Stealth Obsidian",
    hex: "#0C0F14",
    group: "obsidian",
    origin: "Low-observable carbon skin & Houston MOCR console bay",
    contrastVsVellum: "17.1:1",
    contrastVsObsidian: "1.00:1",
  },
  {
    token: "obsidian-container",
    cssVar: "--color-obsidian-container",
    name: "Anodized Console Slate",
    hex: "#171D28",
    group: "obsidian",
    origin: "Flight director instrument bezel & radar housing",
    contrastVsVellum: "14.6:1",
    contrastVsObsidian: "1.17:1",
  },
  {
    token: "brass-gilt",
    cssVar: "--color-brass-gilt",
    name: "Gilded Civic Brass",
    hex: "#D4AC63",
    group: "obsidian",
    origin: "Hoover Dam star-chart inlays & Rockefeller cast reliefs",
    contrastVsVellum: "1.98:1",
    contrastVsObsidian: "8.39:1",
  },
  {
    token: "stainless-lustre",
    cssVar: "--color-stainless-lustre",
    name: "Nirosta Stainless",
    hex: "#C9CFD6",
    group: "obsidian",
    origin: "Chrysler spire crown alloy & X-15 thermal skin",
    contrastVsVellum: "1.46:1",
    contrastVsObsidian: "11.4:1",
  },
  {
    token: "primary",
    cssVar: "--color-primary",
    name: "International Vermilion",
    hex: "#B83216",
    group: "signal",
    origin: "Launch Complex 39 umbilical gantry & recovery markings",
    contrastVsVellum: "5.68:1",
    contrastVsObsidian: "3.01:1",
  },
  {
    token: "vermilion-signal",
    cssVar: "--color-vermilion-signal",
    name: "Gantry Signal Orange",
    hex: "#E85535",
    group: "signal",
    origin: "High-luminance dark-console alert & Mach vector stroke",
    contrastVsVellum: "3.45:1",
    contrastVsObsidian: "4.95:1",
  },
  {
    token: "secondary",
    cssVar: "--color-secondary",
    name: "Cast Architectural Bronze",
    hex: "#785822",
    group: "signal",
    origin: "Oxidized civic monument bronze for light-mode seals",
    contrastVsVellum: "5.99:1",
    contrastVsObsidian: "2.85:1",
  },
  {
    token: "tertiary",
    cssVar: "--color-tertiary",
    name: "Orbital Cobalt",
    hex: "#1B3B5A",
    group: "signal",
    origin: "Apollo trajectory chart ink & naval-orbital telemetry",
    contrastVsVellum: "10.9:1",
    contrastVsObsidian: "1.57:1",
  },
];

export interface TypographyScaleRow {
  token: string;
  role: string;
  family: string;
  size: string;
  weight: string;
  lineHeight: string;
  tracking: string;
}

export const TYPOGRAPHY_SCALE_ROWS: TypographyScaleRow[] = [
  {
    token: "display-monument",
    role: "Architectural Masthead & Dossier Title",
    family: "Barlow Condensed",
    size: "72px",
    weight: "700",
    lineHeight: "0.95",
    tracking: "0.04em",
  },
  {
    token: "display-lg",
    role: "Major Section Monument Heading",
    family: "Barlow Condensed",
    size: "52px",
    weight: "700",
    lineHeight: "1.00",
    tracking: "0.03em",
  },
  {
    token: "headline-lg",
    role: "Identity Plate & Subsystem Heading",
    family: "Barlow Condensed",
    size: "36px",
    weight: "600",
    lineHeight: "1.08",
    tracking: "0.02em",
  },
  {
    token: "headline-md",
    role: "Specification Group Heading",
    family: "Barlow Condensed",
    size: "24px",
    weight: "600",
    lineHeight: "1.18",
    tracking: "0.02em",
  },
  {
    token: "body-md",
    role: "Flight-Manual Narrative & Correspondence",
    family: "IBM Plex Sans",
    size: "16px",
    weight: "400",
    lineHeight: "1.60",
    tracking: "0em",
  },
  {
    token: "telemetry-md",
    role: "Coordinates, Control IDs & Spec Cells",
    family: "IBM Plex Mono",
    size: "14px",
    weight: "500",
    lineHeight: "1.45",
    tracking: "0.03em",
  },
  {
    token: "telemetry-sm",
    role: "Fiducial Callouts & Token References",
    family: "IBM Plex Mono",
    size: "13px",
    weight: "500",
    lineHeight: "1.40",
    tracking: "0.04em",
  },
];
