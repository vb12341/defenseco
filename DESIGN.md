---
version: alpha
name: Apollo Moderne
description: Daylight American aerospace identity uniting 1960s NASA Saturn V and MSC Form 29 flight-manual starkness with 1930s Chrysler Nirosta stainless steel and Raymond Loewy Streamline Moderne.
colors:
  background: "#F7F7F5"
  on-background: "#0A0B0D"
  surface: "#F7F7F5"
  surface-pure: "#FFFFFF"
  surface-vellum: "#F1EFEA"
  surface-steel: "#E4E7EB"
  on-surface: "#0A0B0D"
  on-surface-variant: "#434A54"
  inverse-surface: "#0A0B0D"
  inverse-on-surface: "#F7F7F5"
  primary: "#0A0B0D"
  on-primary: "#F7F7F5"
  secondary: "#14365D"
  on-secondary: "#F7F7F5"
  tertiary: "#B8250E"
  on-tertiary: "#FFFFFF"
  vermilion-signal: "#E0351B"
  nirosta-silver: "#8E96A0"
  nirosta-bright: "#C8CFD6"
  cobalt-stratosphere: "#14365D"
  titanium-white: "#F7F7F5"
  inconel-black: "#0A0B0D"
  outline: "#8E96A0"
  outline-strong: "#0A0B0D"
  error: "#B8250E"
  on-error: "#FFFFFF"
typography:
  display-poster:
    fontFamily: Jost
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.02em
  display-airframe:
    fontFamily: Jost
    fontSize: 64px
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: 0.14em
  headline-lg:
    fontFamily: Jost
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Jost
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Jost
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  telemetry-md:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
  telemetry-sm:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.08em
rounded:
  none: 0px
  chamfer: 2px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  poster: 112px
  margin-desktop: 48px
components:
  button-primary:
    backgroundColor: "{colors.inconel-black}"
    textColor: "{colors.titanium-white}"
    typography: "{typography.telemetry-md}"
    rounded: "{rounded.none}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.cobalt-stratosphere}"
    textColor: "{colors.titanium-white}"
  button-vermilion:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.telemetry-md}"
    rounded: "{rounded.none}"
    padding: 16px
  poster-plate-light:
    backgroundColor: "{colors.titanium-white}"
    textColor: "{colors.inconel-black}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  poster-plate-cobalt:
    backgroundColor: "{colors.cobalt-stratosphere}"
    textColor: "{colors.titanium-white}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  poster-plate-inconel:
    backgroundColor: "{colors.inconel-black}"
    textColor: "{colors.titanium-white}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  stationery-letterhead:
    backgroundColor: "{colors.surface-vellum}"
    textColor: "{colors.outline-strong}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  flight-plan-sheet:
    backgroundColor: "{colors.surface-pure}"
    textColor: "{colors.inconel-black}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  hull-plate-nirosta:
    backgroundColor: "{colors.surface-steel}"
    textColor: "{colors.inconel-black}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.chamfer}"
    padding: "{spacing.md}"
  hull-plate-bevel:
    backgroundColor: "{colors.nirosta-bright}"
    textColor: "{colors.inconel-black}"
  telemetry-caption:
    backgroundColor: "{colors.inconel-black}"
    textColor: "{colors.nirosta-silver}"
    typography: "{typography.telemetry-sm}"
  trajectory-accent-bar:
    backgroundColor: "{colors.vermilion-signal}"
    height: 4px
---

# APOLLO MODERNE Design System

## Overview

**APOLLO MODERNE** is a museum-grade American aerospace identity and visual monograph system uniting **1960s NASA Saturn V & MSC Form 29 Flight Manual Starkness** with **1930s Chrysler Nirosta Stainless Steel & Raymond Loewy Streamline Moderne**.

Designed as the daylight architectural counterpart to nocturnal command interfaces, Apollo Moderne rejects cramped SaaS dashboard chrome, soft rounded cards, and decorative clutter. Instead, it treats every viewport and printed sheet as a monumental exhibition poster or precision flight artifact: sun-drenched Titanium Dioxide White airframes against Stratospheric Kodachrome Cobalt skies, asymmetric Matte Inconel Carbon Black photogrammetric roll blocks, riveted brushed Nirosta stainless-steel hull plates, and razor-sharp International Vermilion trajectory vectors.

## Colors

The palette draws directly from physical aerospace coatings, austenitic stainless alloys, daylight reversal film, and NASA flight-operations lithography.

- **Titanium Dioxide White (`#F7F7F5`):** Reflective cryogenic airframe lacquer and heavy cotton vellum stock; serves as the primary daylight canvas (`19.1:1` contrast against Matte Inconel Black).
- **Matte Inconel Carbon Black (`#0A0B0D`):** X-15 thermal-radiative alloy and Saturn V photogrammetric tracking paint; anchors monumental typography, hairlines, roll-pattern blocks, and night-intercept fuselage surfaces.
- **Brushed Nirosta Stainless Silver (`#8E96A0`):** Austenitic KA2 stainless steel immortalized on William Van Alen's 1930 Chrysler Building crown; governs machined hull plates, structural rules, and brushed hardware surfaces.
- **Stratospheric Kodachrome Cobalt (`#14365D`):** High-altitude 1968 daylight Kodachrome sky and blueprint lithography; used for full-bleed orbital identity plates and interactive selection states (`11.5:1` contrast with `#F7F7F5`).
- **International Vermilion (`#E0351B` / `#B8250E`):** Launch Complex 39A gantry steel, supersonic tail-fin cheatlines, and `NASA S-66-6048` primary flight vectors; deployed with surgical scarcity for high-voltage focal cues, enamel crest inlays, and range-safety stamps.

## Typography

Apollo Moderne enforces a strict **two-typeface architecture** pairing pure geometric display construction with tabular flight-controller telemetry:

- **Geometric Airframe & Editorial Sans (`Jost`):** Engineered in homage to Paul Renner's 1927 *Futura*—the commemorative and airframe typeface of Apollo and Saturn V. Oversized poster headlines (`display-poster`) command full-bleed spreads, wide-tracked capitals (`display-airframe`) anchor `U S A` fuselage slabs and sovereign wordmarks (`REPUBLIC`, `ZENITH`, `CORSAIR`), and Regular/Medium weights carry crisp, legible long-form monograph prose (`<= 62ch`).
- **Flight Telemetry Monospace (`IBM Plex Mono`):** Configured with `tabular-nums` and `slashed-zero` for `MSC Form 29` document control cells, geodetic coordinates, station numbers, `ΔV` trajectory callouts, and airframe hull-plate serials.

## Layout & Spacing

Layouts follow **Poster-Scale Exhibition Pacing** rather than SaaS multi-card grids:

- **Full-Bleed Architectural Spreads:** Major chapters alternate cleanly across Daylight Titanium (`#F7F7F5`), Stratospheric Cobalt (`#14365D`), and Matte Inconel (`#0A0B0D`) surfaces separated by **Saturn V Photogrammetric Roll-Pattern Bars** (asymmetric black-and-white optical tracking blocks).
- **Asymmetric Structural Framing:** Load-bearing `1px` and `2px` hairlines divide spreads into monumental visual stages and disciplined `MSC Form 29` specification blocks without drop-shadowed card islands.
- **Generous Gallery Breathing Room:** Desktop outer margins (`48px`) and poster vertical intervals (`64px`–`112px`) ensure emblems, airframe tail fins, and vellum stationery breathe like museum plates.

## Elevation & Depth

Apollo Moderne achieves depth through **Material Contrast, Ruled Containment, and Photographic Chiaroscuro** rather than soft SaaS blur shadows:

- **Zero Soft UI Drop Shadows:** Interface panels rely on crisp `1px`–`2px` `#0A0B0D` or `#8E96A0` structural borders and tonal steps (`#FFFFFF` pure albedo sheet over `#F7F7F5` titanium ground).
- **Physical Artifact Tangibility:** Brushed Nirosta steel plates use directional linear metallic sheen and countersunk rivet geometry; cotton vellum letterhead and duplex calling cards sit on crisp architectural cast-shadow planes.

## Shapes

Every contour obeys supersonic aerodynamics and architectural draftsmanship:

- **Orthogonal `0px` Corners:** Standard across poster frames, `MSC Form 29` telemetry cells, calling cards, and segmented controls.
- **Stepped Art Deco Ziggurat Notches & Swept `30°–45°` Chines:** Reserved for sovereign emblems, cotton vellum letterhead borders, stainless hull plaques, and autonomous delta-wing vertical stabilizers.
- **Zero Pill Shapes:** `9999px` capsule buttons and `16px+` rounded SaaS cards are strictly prohibited.

## Components

### Sovereign Identity Plates

Each candidate aerospace identity (`REPUBLIC`, `ZENITH`, `CORSAIR`) is presented as a full-width poster spread pairing an intricate bilateral Streamline-Deco vector crest, wide-tracked geometric wordmark, orthographic `24 × 24` construction grid, and bespoke airframe tail-fin livery.

### Segmented Specimen Controls

Mode and candidate selection (`REPUBLIC` / `ZENITH` / `CORSAIR`) uses a single connected orthogonal segmented bar with crisp `1px` rules and solid `#0A0B0D` or `#14365D` active inversion—never clusters of detached pill buttons.

### Airframe Hull Plates & Livery Elevations

Vector orthographic elevations depict autonomous delta-wing vertical stabilizers and Saturn-class booster stages alongside riveted Nirosta KA2 stainless-steel manufacturer data plates inlaid with International Vermilion vitreous enamel.

### MSC Form 29 Stationery & Flight Plans

Physical collateral renders US Letter (`8.5 × 11 in`) cotton vellum letterhead, Apollo-grade mission flight plan covers, and `3.5 × 2.0 in` duplex calling cards in true print proportions with compartmentalized specification headers.

## Do's and Don'ts

- **Do** build poster-scale spreads with monumental geometric typography, full-bleed Kodachrome plates, and asymmetric Saturn V black-and-white framing.
- **Don't** build cramped SaaS comparison dashboards, multi-tab admin toolbars, nested card cages, or pill-shaped category badges.
- **Do** deploy International Vermilion (`#E0351B`) with surgical restraint on primary flight vectors, tail-fin speed stripes, and enamel emblem cores.
- **Don't** use 1920s speakeasy Gatsby curls, faux-aged coffee stains, CRT scanlines, or `transition: all` animations.
- **Do** maintain WCAG AA contrast across all Titanium, Cobalt, and Inconel surfaces and honor `prefers-reduced-motion`.
