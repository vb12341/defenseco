---
version: alpha
name: Sovereign Monolith (1960s NASA x American Art Deco)
description: Luxury civic-aerospace brand system uniting 1930s Rockefeller and Hoover Dam cast-bronze monumentality with 1960s Apollo night-launch rigor.
colors:
  background: "#060709"
  on-background: "#F2EFE9"
  surface: "#060709"
  surface-dim: "#040507"
  surface-bright: "#161B24"
  surface-container-lowest: "#040507"
  surface-container-low: "#0B0E13"
  surface-container: "#10141C"
  surface-container-high: "#171D27"
  surface-container-highest: "#202734"
  on-surface: "#F2EFE9"
  on-surface-variant: "#9BA3AE"
  outline: "#5A6472"
  outline-variant: "#1E2530"
  primary: "#C5A059"
  on-primary: "#060709"
  primary-container: "#241D10"
  on-primary-container: "#E2C381"
  secondary: "#C83219"
  on-secondary: "#FFFFFF"
  secondary-container: "#38100A"
  on-secondary-container: "#FFB4A6"
  tertiary: "#1E4477"
  on-tertiary: "#FAF8F4"
  tertiary-container: "#0E223D"
  on-tertiary-container: "#B6D4FF"
  error: "#E04F3E"
  on-error: "#060709"
  inverse-surface: "#F2EFE9"
  inverse-on-surface: "#060709"
  obsidian-void: "#060709"
  bronze-cast: "#C5A059"
  brass-burnished: "#E2C381"
  bronze-deep: "#7A5C22"
  bone-limestone: "#F2EFE9"
  alabaster-sheet: "#FAF8F4"
  limestone-rule: "#CFC9BC"
  vermilion-vector: "#E24329"
  nominal-telemetry: "#3CA885"
typography:
  display-colossal:
    fontFamily: Antonio
    fontSize: 136px
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: 0.06em
  display-monument:
    fontFamily: Antonio
    fontSize: 88px
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: 0.06em
  headline-chapter:
    fontFamily: Antonio
    fontSize: 56px
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: 0.05em
  headline-architectural:
    fontFamily: Jost
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0.14em
  body-editorial:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  telemetry-header:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.16em
  telemetry-data:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.05em
rounded:
  none: 0px
  step: 6px
spacing:
  hairline: 1px
  unit: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  2xl: 96px
  3xl: 144px
  gutter: 48px
  container-max: 1440px
components:
  cta-sovereign:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.telemetry-header}"
    rounded: "{rounded.none}"
    height: 52px
    padding: 16px
  cta-sovereign-hover:
    backgroundColor: "{colors.brass-burnished}"
    textColor: "{colors.obsidian-void}"
  cta-mission:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.telemetry-header}"
    rounded: "{rounded.none}"
    height: 52px
    padding: 16px
  monolith-spread:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.bone-limestone}"
    rounded: "{rounded.none}"
    padding: "{spacing.2xl}"
  heraldry-plinth:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.bronze-cast}"
    typography: "{typography.headline-architectural}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  trajectory-callout:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.vermilion-vector}"
    typography: "{typography.telemetry-data}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  telemetry-go-indicator:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.nominal-telemetry}"
    typography: "{typography.telemetry-header}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  letterhead-sheet:
    backgroundColor: "{colors.bone-limestone}"
    textColor: "{colors.obsidian-void}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  letterhead-seal-caption:
    backgroundColor: "{colors.alabaster-sheet}"
    textColor: "{colors.bronze-deep}"
    typography: "{typography.telemetry-header}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  spec-cell-limestone:
    backgroundColor: "{colors.limestone-rule}"
    textColor: "{colors.obsidian-void}"
    typography: "{typography.telemetry-data}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
---

# Sovereign Monolith Design System

## Overview

**Sovereign Monolith** (`DCO-STD-002`) is a museum-grade civic-aerospace brand architecture uniting **1930s American Art Deco monumentality** (30 Rockefeller Center, Hoover Dam's cast-bronze *Winged Figures of the Republic*, William Van Alen's Chrysler sunburst spire) with **1960s NASA Apollo & Lockheed Skunk Works operational rigor** (Saturn V night rollouts under xenon searchlights, `MSC Form 29` flight plans, and `NASA S-66-6048` orbital mechanics plots).

Rather than presenting a busy SaaS interface of widgets, cards, and toggles, Sovereign Monolith behaves like an architectural monument and a bound luxury monograph. Full-bleed chiaroscuro spreads, sculpted multi-layered cast-bronze heraldry, colossal condensed typography, and precision telemetry trajectories command undivided authority across **Autonomous Systems**, **Defense Intelligence & C2**, and **Stealth Aerospace**.

## Colors

Chromatic discipline follows an **80 / 12 / 5 / 3** ratio anchored in radar-absorbent Obsidian, Bone Limestone, Cast Architectural Bronze, and surgical International Vermilion vectors.

- **Obsidian Void (`#060709`) & Hematite Plinth (`#0B0E13`, `#10141C`):** Matte radar-absorbent airframe skin, polished black granite skyscraper bases, and orbital night sky.
- **Cast Architectural Bronze (`#C5A059`) & Burnished 24k Brass (`#E2C381`):** Primary sovereign metal reserved for multi-layered heraldic crests, stepped ziggurat borders, foil-edged calling cards, and monumental numerals (`8.2:1` and `11.8:1` contrast against Obsidian).
- **Bone White / Indiana Limestone (`#F2EFE9`) & Alabaster (`#FAF8F4`):** Primary monograph display ink on dark spreads (`17.6:1` contrast) and uncoated 100% cotton rag stationery stock on light print artifacts.
- **Deep Patina Bronze (`#7A5C22`):** Engraved bronze metadata and seal impressions on `#F2EFE9` Bone White paper (`5.4:1` WCAG AA contrast).
- **International Vermilion (`#D9381E` / `#EF4A2E`):** Used exclusively for `S-66-6048` primary orbital vectors, classification stamps, and high-priority mission markers.

## Typography

- **Colossal Condensed Art Deco Display (`Antonio`, 700 Bold, `clamp(4.5rem, 11vw, 9.5rem)`):** Soaring vertical stature inspired by 30 Rockefeller Plaza stone piers and Saturn V vertical airframe block markings. Always uppercase with tight `0.88` to `0.96` leading and `+0.05em` to `+0.06em` architectural tracking.
- **Geometric Commemorative Capitals (`Jost`, 600/700, `+0.14em` to `+0.22em` tracking):** Pure Paul Renner *Futura*-lineage geometry with razor-sharp apexes and circular bowls for airframe titles, engraved bronze plaques, and sovereign lockups.
- **Monograph Grotesque (`IBM Plex Sans`, 400/500):** Crisp editorial prose constrained to `60ch` for effortless legibility.
- **Draftsman Telemetry (`IBM Plex Mono`, 500/600, `tabular-nums`):** Reserved for `MSC Form 29` ruled specification cells, geodetic coordinates, orbital burn parameters, and classification headers.

## Layout

- **Full-Bleed Editorial Spreads:** Every chapter occupies its own commanding horizontal and vertical stage (`min-height: 92vh` to `100dvh`) separated by full-bleed `1px` load-bearing gunmetal hairlines (`#1E2530`) and Saturn V photogrammetric roll-calibration strips (`4 : 1 : 2 : 1 : 8` black-and-bone proportions).
- **Bilateral Monumental Symmetry & Asymmetric Monograph Plates:** Hero monuments and sovereign heraldic crests lock onto a strict central spire axis, alternating with asymmetric Pentagram-grade photographic and typographic spreads with generous architectural negative space (`64px` to `144px` vertical breathing room).

## Elevation & Depth

- **Chiaroscuro Light & Planar Relief:** Blur-heavy SaaS drop shadows and frosted glassmorphism are prohibited. Depth arises from silver-gelatin chiaroscuro photography, stepped double-rule bronze keylines, recessed gunmetal plinths, and crisp hard-edged physical paper shadows on print artifacts.

## Shapes

- **Orthogonal `0px` Rigor & Stepped Ziggurat Setbacks:** Zero pill shapes (`9999px`) and zero soft rounded cards. Frames use razor-sharp `90°` corners or multi-tiered Art Deco stepped ziggurat setbacks (`6px` architectural corner notches), while circles appear solely in celestial star-maps, orbital reticles, and sovereign seals.

## Components

- **Heroic Identity Monograph Chapters:** Full-width chapters presenting each candidate prime (**VANGUARD**, **COLUMBIA**, **HYPERION**) with a sculptural multi-layered cast-bronze SVG crest, airframe hull stencil, circular sovereign medallion, and technical capability specification block.
- **NASA `S-66-6048` Orbital & C2 Trajectory Plate:** Full-width mathematical vector diagram pairing solid International Vermilion active flight paths, dashed contingency trajectories, and orthogonal leader callouts.
- **Tactile & Live Sovereign Collateral:** Studio photography of 600gsm brass-edged obsidian calling cards and blind-debossed dossiers paired alongside razor-sharp, live-rendered US Letter (`8.5 x 11 in`) correspondence, obverse/reverse calling plates (`3.5 x 2.0 in`), and `MSC Form 29` classified briefing covers.

## Do's and Don'ts

- **Do** treat every viewport like a museum plate in an architectural monograph: colossal display scale, sculptural multi-tiered SVG heraldry, and deep radar-absorbent Obsidian space.
- **Don't** clutter screens with SaaS tab bars, checkbox toolbars, 3-column comparison widget cages, or wireframe 2-line icons.
- **Do** articulate SVG crests with parallel fluted eagle feathers (`30°` and `45°` sweep), stepped Chrysler sunburst arches, fluted central spires, and Saturn V photogrammetric calibration bars.
- **Don't** use Gatsby party filigree, steampunk gears, faux coffee-stained paper, or neon cyberpunk glows.
