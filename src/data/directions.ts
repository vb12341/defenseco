import ironcrownDesignMd from '../../brand-directions/ironcrown-aerospace/DESIGN.md?raw';
import vanguardDesignMd from '../../brand-directions/vanguard-republic/DESIGN.md?raw';
import sovereignDesignMd from '../../brand-directions/sovereign-atlas/DESIGN.md?raw';

export type BrandId = 'ironcrown' | 'vanguard' | 'sovereign';

export interface Swatch {
  name: string;
  token: string;
  hex: string;
  role: string;
  material: string;
  contrastPair: string;
  contrastRatio: string;
}

export interface BrandDirection {
  id: BrandId;
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  eraReference: string;
  summary: string;
  mode: 'dark' | 'light';
  domain: string;
  headquarters: string;
  cageCode: string;
  motto: string;
  heroHeadline: string;
  heroSubcopy: string;
  heroCta: string;
  designMdPath: string;
  designMdRaw: string;
  tokens: {
    surface: string;
    surfaceElevated: string;
    surfacePlate: string;
    primary: string;
    onPrimary: string;
    secondary: string;
    onSecondary: string;
    neutral: string;
    muted: string;
    outline: string;
    foilHighlight: string;
    paperBg: string;
    paperInk: string;
    paperMuted: string;
    paperRule: string;
  };
  swatches: Swatch[];
  pillars: Array<{
    title: string;
    detail: string;
  }>;
  stationery: {
    memoDate: string;
    memoNumber: string;
    memoTo: string;
    memoFrom: string;
    memoSubject: string;
    memoParagraphs: string[];
    signatoryName: string;
    signatoryTitle: string;
    cardEmail: string;
    cardPhone: string;
    dossierTitle: string;
    dossierSubtitle: string;
    dossierSerial: string;
    plateModel: string;
    plateContract: string;
    patchUnit: string;
  };
}

export const BRAND_DIRECTIONS: BrandDirection[] = [
  {
    id: 'ironcrown',
    name: 'Ironcrown Aerospace',
    shortName: 'Ironcrown',
    legalName: 'IRONCROWN AEROSPACE CORPORATION',
    tagline: 'Monumental basalt, cast foundry brass, and Chrysler-era stepped stealth geometry.',
    eraReference: 'Chrysler Building spire, Hoover Dam bronze reliefs, and machined stealth airframes.',
    summary:
      'Built for autonomous strike platforms, resilient command software, and low-observable hardware. Deep basalt surfaces frame burnished brass emblems with zero soft edges.',
    mode: 'dark',
    domain: 'ironcrown.us',
    headquarters: 'Arlington, Virginia · Wichita, Kansas',
    cageCode: 'CAGE 9IC41',
    motto: 'Built in Steel. Commanded at Speed.',
    heroHeadline: 'Sovereign airpower forged for the autonomous era',
    heroSubcopy:
      'Autonomous airframes and resilient battle-management intelligence engineered in America for contested skies.',
    heroCta: 'Request capabilities brief',
    designMdPath: 'brand-directions/ironcrown-aerospace/DESIGN.md',
    designMdRaw: ironcrownDesignMd,
    tokens: {
      surface: '#0B0D10',
      surfaceElevated: '#14181F',
      surfacePlate: '#1C212A',
      primary: '#C8A252',
      onPrimary: '#0B0D10',
      secondary: '#9E2A2B',
      onSecondary: '#F3EFE6',
      neutral: '#F3EFE6',
      muted: '#A8A297',
      outline: '#3D3526',
      foilHighlight: '#E6CA82',
      paperBg: '#F6F3EC',
      paperInk: '#121417',
      paperMuted: '#57534A',
      paperRule: '#B6954B',
    },
    swatches: [
      {
        name: 'Obsidian Basalt',
        token: 'colors.surface',
        hex: '#0B0D10',
        role: 'Primary architectural ground',
        material: 'Radar-absorbent carbon and dark volcanic basalt',
        contrastPair: 'Warm Alabaster',
        contrastRatio: '17.1:1 AAA',
      },
      {
        name: 'Hammered Graphite',
        token: 'colors.surface-elevated',
        hex: '#14181F',
        role: 'Elevated panels and specification trays',
        material: 'Brushed dark iron plate',
        contrastPair: 'Warm Alabaster',
        contrastRatio: '15.2:1 AAA',
      },
      {
        name: 'Foundry Brass',
        token: 'colors.primary',
        hex: '#C8A252',
        role: 'Primary emblem, stepped rules, primary actions',
        material: 'Cast architectural bronze and gilded brass',
        contrastPair: 'Obsidian Basalt',
        contrastRatio: '8.3:1 AAA',
      },
      {
        name: 'Signal Crimson',
        token: 'colors.secondary',
        hex: '#9E2A2B',
        role: 'Tactical accent and operational priority',
        material: 'Aviation enamel and ordnance lacquer',
        contrastPair: 'Warm Alabaster',
        contrastRatio: '6.7:1 AA+',
      },
      {
        name: 'Warm Alabaster',
        token: 'colors.neutral',
        hex: '#F3EFE6',
        role: 'Primary text and engraved typography',
        material: 'Heavy cotton correspondence stock',
        contrastPair: 'Obsidian Basalt',
        contrastRatio: '17.1:1 AAA',
      },
      {
        name: 'Weathered Pewter',
        token: 'colors.muted',
        hex: '#A8A297',
        role: 'Secondary metadata and captions',
        material: 'Milled alloy lettering',
        contrastPair: 'Obsidian Basalt',
        contrastRatio: '7.6:1 AAA',
      },
    ],
    pillars: [
      {
        title: 'Autonomous Airframes',
        detail: 'Attritable and high-endurance unmanned aircraft designed for rapid domestic manufacturing.',
      },
      {
        title: 'Contested Command Core',
        detail: 'Edge intelligence software that coordinates swarms cleanly through jammed and denied environments.',
      },
      {
        title: 'Stealth Industrial Craft',
        detail: 'Faceted composite architecture with field-serviceable modular payloads and open mission interfaces.',
      },
    ],
    stationery: {
      memoDate: 'December 8, 2026',
      memoNumber: 'MEMO IC-26-041',
      memoTo: 'Office of the Under Secretary of Defense for Research and Engineering',
      memoFrom: 'Office of the Chief Executive, Ironcrown Aerospace',
      memoSubject: 'Readiness Assessment for Autonomous Wingman Production Block I',
      memoParagraphs: [
        'Ironcrown Aerospace has completed full flight-envelope verification for our Block I autonomous wingman airframe and distributed mission autonomy suite across four contested electromagnetic test ranges.',
        'All primary structural tooling, composite layups, and edge avionics boards are produced exclusively within our Wichita and Arlington facilities, delivering sustained monthly airframe output without foreign sub-tier bottlenecks.',
        'Enclosed is the complete technical dossier outlining interoperability with existing joint command networks, hardware data-plate standards, and field deployment timelines for fiscal year 2027.',
      ],
      signatoryName: 'Val Blavatnik',
      signatoryTitle: 'Founder & Chief Executive',
      cardEmail: 'executive@ironcrown.us',
      cardPhone: '+1 (703) 555-0148',
      dossierTitle: 'Autonomous Wingman & Command Architecture',
      dossierSubtitle: 'Program Capability Briefing · Block I Production Standard',
      dossierSerial: 'DOC-IC-041-US',
      plateModel: 'IC-9X STEALTH AUTONOMOUS AIRFRAME',
      plateContract: 'PRIME SPEC · MIL-STD-810H · LOT 04',
      patchUnit: 'IRONCROWN FLIGHT TEST DIVISION',
    },
  },
  {
    id: 'vanguard',
    name: 'Vanguard Republic',
    shortName: 'Vanguard',
    legalName: 'VANGUARD REPUBLIC WORKS, INC.',
    tagline: 'Daylight federal limestone, dense carbon ink, and international vermilion speedlines.',
    eraReference: 'Hoover Dam limestone pylons, 1936 Curtiss-Wright posters, and American civic modernism.',
    summary:
      'Rejects generic dark-mode tech clichés in favor of monumental daylight clarity. Heavy limestone surfaces, black carbon typography, and bold aviation vermilion command instant authority.',
    mode: 'light',
    domain: 'vanguardrepublic.us',
    headquarters: 'Washington, D.C. · Dayton, Ohio',
    cageCode: 'CAGE 7VR36',
    motto: 'American Industry. Unrivaled Reach.',
    heroHeadline: 'American industrial might for autonomous defense',
    heroSubcopy:
      'High-volume unmanned systems and theater-wide command intelligence built with federal clarity and speed.',
    heroCta: 'Review system architecture',
    designMdPath: 'brand-directions/vanguard-republic/DESIGN.md',
    designMdRaw: vanguardDesignMd,
    tokens: {
      surface: '#F4F0E6',
      surfaceElevated: '#FBF9F4',
      surfacePlate: '#E8E1D3',
      primary: '#B83222',
      onPrimary: '#FBF9F4',
      secondary: '#14171A',
      onSecondary: '#F4F0E6',
      neutral: '#14171A',
      muted: '#4E565E',
      outline: '#C9BFA9',
      foilHighlight: '#8A6A2C',
      paperBg: '#FBF9F4',
      paperInk: '#14171A',
      paperMuted: '#4E565E',
      paperRule: '#B83222',
    },
    swatches: [
      {
        name: 'Federal Limestone',
        token: 'colors.surface',
        hex: '#F4F0E6',
        role: 'Primary daylight ground across web and print',
        material: 'Carved civic travertine and archival rag paper',
        contrastPair: 'Carbon Ink',
        contrastRatio: '16.1:1 AAA',
      },
      {
        name: 'Polished Chalk',
        token: 'colors.surface-elevated',
        hex: '#FBF9F4',
        role: 'Elevated correspondence and briefing sheets',
        material: 'Smooth cotton letterhead stock',
        contrastPair: 'Carbon Ink',
        contrastRatio: '17.4:1 AAA',
      },
      {
        name: 'International Vermilion',
        token: 'colors.primary',
        hex: '#B83222',
        role: 'Primary mark accent, speedlines, and calls to action',
        material: 'High-visibility aviation lacquer',
        contrastPair: 'Polished Chalk',
        contrastRatio: '5.6:1 AA+',
      },
      {
        name: 'Carbon Ink',
        token: 'colors.neutral',
        hex: '#14171A',
        role: 'Primary typography, structural rules, dark lockups',
        material: 'Lithographic press ink and blackened steel',
        contrastPair: 'Federal Limestone',
        contrastRatio: '16.1:1 AAA',
      },
      {
        name: 'Burnished Brass',
        token: 'colors.accent-brass',
        hex: '#8A6A2C',
        role: 'Embossed seals and secondary commemorative accents',
        material: 'Aged civic bronze hardware',
        contrastPair: 'Polished Chalk',
        contrastRatio: '4.7:1 AA',
      },
      {
        name: 'Steel Pewter',
        token: 'colors.muted',
        hex: '#4E565E',
        role: 'Supporting technical metadata and footnotes',
        material: 'Drafting graphite and brushed aluminum',
        contrastPair: 'Federal Limestone',
        contrastRatio: '6.6:1 AA+',
      },
    ],
    pillars: [
      {
        title: 'Arsenal-Scale Robotics',
        detail: 'Modular ground and aerial vehicles engineered for rapid industrial surge production.',
      },
      {
        title: 'Unified Theater Picture',
        detail: 'Deterministic command software that fuses sensor tracks into crisp operator decisions.',
      },
      {
        title: 'Open Federal Standards',
        detail: 'Built from day one for joint-force integration, sovereign supply chains, and zero vendor lock.',
      },
    ],
    stationery: {
      memoDate: 'December 8, 2026',
      memoNumber: 'MEMO VR-26-108',
      memoTo: 'Joint Autonomous Systems Acquisition Directorate',
      memoFrom: 'Executive Office, Vanguard Republic Works',
      memoSubject: 'Dayton Foundry Expansion and Multi-Domain Command Suite Delivery',
      memoParagraphs: [
        'Vanguard Republic Works is pleased to report the commissioning of Assembly Hall Three in Dayton, expanding domestic production capacity for our autonomous reconnaissance and logistics airframes.',
        'Alongside hardware delivery, release 2.4 of the Republic Command Network establishes sub-second multi-sensor correlation across air, maritime, and ground units with full human-on-the-loop auditability.',
        'We welcome your engineering delegation for an on-site flight demonstration and factory inspection during the first quarter of 2027.',
      ],
      signatoryName: 'Val Blavatnik',
      signatoryTitle: 'Founder & Chief Executive',
      cardEmail: 'office@vanguardrepublic.us',
      cardPhone: '+1 (202) 555-0192',
      dossierTitle: 'Republic Autonomous Industrial Plan',
      dossierSubtitle: 'Multi-Domain Production & Command Briefing · Edition IV',
      dossierSerial: 'DOC-VR-108-US',
      plateModel: 'VR-36 MODULAR RECONNAISSANCE SYSTEM',
      plateContract: 'FEDERAL WORKS SPEC · DAYTON PLANT 03',
      patchUnit: 'VANGUARD FLIGHT OPERATIONS',
    },
  },
  {
    id: 'sovereign',
    name: 'Sovereign Atlas',
    shortName: 'Sovereign',
    legalName: 'SOVEREIGN ATLAS DEFENSE SYSTEMS',
    tagline: 'Midnight admiralty navy, gilded nickel-gold, and oxidized copper verdigris.',
    eraReference: 'Empire State nickel-bronze murals, transatlantic aeronautical charts, and naval command seals.',
    summary:
      'Anchored in strategic intelligence, multi-domain C2, and long-range autonomous maritime and air fleets. Rich admiralty navy paired with gilded steel and Statue-of-Liberty verdigris conveys calm statecraft.',
    mode: 'dark',
    domain: 'sovereignatlas.us',
    headquarters: 'Annapolis, Maryland · San Diego, California',
    cageCode: 'CAGE 5SA29',
    motto: 'Clarity Across Every Domain.',
    heroHeadline: 'Strategic intelligence across sea, air, and orbit',
    heroSubcopy:
      'Command software and long-range autonomous fleets engineered for persistent deterrence and calm decision dominance.',
    heroCta: 'Schedule strategic briefing',
    designMdPath: 'brand-directions/sovereign-atlas/DESIGN.md',
    designMdRaw: sovereignDesignMd,
    tokens: {
      surface: '#0B1622',
      surfaceElevated: '#122335',
      surfacePlate: '#1B3147',
      primary: '#D4AF63',
      onPrimary: '#0B1622',
      secondary: '#4C9A8A',
      onSecondary: '#0B1622',
      neutral: '#EFECE4',
      muted: '#9BB0C4',
      outline: '#2A4560',
      foilHighlight: '#EDD18F',
      paperBg: '#F4F1EA',
      paperInk: '#0D1B2A',
      paperMuted: '#465B70',
      paperRule: '#A68846',
    },
    swatches: [
      {
        name: 'Admiralty Navy',
        token: 'colors.surface',
        hex: '#0B1622',
        role: 'Primary sovereign ground',
        material: 'Deep marine steel and midnight chart linen',
        contrastPair: 'Archival Parchment',
        contrastRatio: '15.4:1 AAA',
      },
      {
        name: 'Deep Steel Slate',
        token: 'colors.surface-elevated',
        hex: '#122335',
        role: 'Command surfaces and dossier panels',
        material: 'Naval bulkhead steel',
        contrastPair: 'Archival Parchment',
        contrastRatio: '13.1:1 AAA',
      },
      {
        name: 'Gilded Nickel-Gold',
        token: 'colors.primary',
        hex: '#D4AF63',
        role: 'Primary seal metal, meridians, primary actions',
        material: 'Empire State lobby nickel-gold relief',
        contrastPair: 'Admiralty Navy',
        contrastRatio: '9.0:1 AAA',
      },
      {
        name: 'Patina Verdigris',
        token: 'colors.secondary',
        hex: '#4C9A8A',
        role: 'Secondary telemetry and oxidized copper accent',
        material: 'Weathered American architectural copper',
        contrastPair: 'Admiralty Navy',
        contrastRatio: '5.8:1 AA+',
      },
      {
        name: 'Archival Parchment',
        token: 'colors.neutral',
        hex: '#EFECE4',
        role: 'Primary typography and chart markings',
        material: 'Cotton hydrographic chart stock',
        contrastPair: 'Admiralty Navy',
        contrastRatio: '15.4:1 AAA',
      },
      {
        name: 'Slate Mist',
        token: 'colors.muted',
        hex: '#9BB0C4',
        role: 'Secondary labels and coordinate captions',
        material: 'Engraved silver-blue ink',
        contrastPair: 'Admiralty Navy',
        contrastRatio: '8.1:1 AAA',
      },
    ],
    pillars: [
      {
        title: 'Multi-Domain Command Grid',
        detail: 'Unified intelligence picture linking orbital feeds, maritime drones, and high-altitude assets.',
      },
      {
        title: 'Persistent Autonomous Fleets',
        detail: 'Long-endurance unmanned air and surface craft built for wide-area patrol and deterrence.',
      },
      {
        title: 'Assured Sovereign Architecture',
        detail: 'Cryptographically verified mission planning engineered for allied defense commands.',
      },
    ],
    stationery: {
      memoDate: 'December 8, 2026',
      memoNumber: 'MEMO SA-26-019',
      memoTo: 'Commander, Joint Maritime & Aerospace Intelligence Directorate',
      memoFrom: 'Office of Strategic Programs, Sovereign Atlas Defense Systems',
      memoSubject: 'Atlas Meridian C2 Integration and Autonomous Patrol Fleet Evaluation',
      memoParagraphs: [
        'Sovereign Atlas Defense Systems submits this operational summary following thirty consecutive days of autonomous maritime-air coordination exercises conducted off the Southern California test corridor.',
        'The Atlas Meridian command layer maintained continuous track custody across forty-eight unmanned vehicles while operating under simulated satellite denial and intermittent acoustic links.',
        'Enclosed documentation details deployment readiness, security accreditation architecture, and joint command center onboarding milestones.',
      ],
      signatoryName: 'Val Blavatnik',
      signatoryTitle: 'Founder & Chief Executive',
      cardEmail: 'command@sovereignatlas.us',
      cardPhone: '+1 (410) 555-0164',
      dossierTitle: 'Atlas Meridian Strategic Command',
      dossierSubtitle: 'Multi-Domain Intelligence & Fleet Doctrine · Volume II',
      dossierSerial: 'DOC-SA-019-US',
      plateModel: 'SA-7M MARITIME COMMAND NODE',
      plateContract: 'NAVAL & AIR SPEC · ANNAPOLIS LABS',
      patchUnit: 'SOVEREIGN ATLAS COMMAND GROUP',
    },
  },
];
