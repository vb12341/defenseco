---
version: alpha
name: Civic Astronautics (1960s NASA x American Art Deco)
description: Monumental American civic-aerospace design system fusing 1960s Apollo flight-manual precision with 1930s Art Deco architectural geometry.
colors:
  background: "#F4F1EA"
  on-background: "#111317"
  surface: "#F4F1EA"
  surface-bright: "#FAF8F4"
  surface-dim: "#E4DECF"
  surface-container-lowest: "#FAF8F4"
  surface-container-low: "#ECE7DC"
  surface-container: "#E5DFD2"
  surface-container-high: "#DCD4C4"
  surface-container-highest: "#CFC6B4"
  on-surface: "#111317"
  on-surface-variant: "#434852"
  outline: "#6E737D"
  outline-variant: "#C4BDAE"
  primary: "#B83216"
  on-primary: "#FAF8F4"
  primary-container: "#F7DFD9"
  on-primary-container: "#5C1405"
  secondary: "#785822"
  on-secondary: "#FAF8F4"
  secondary-container: "#EFE3CA"
  on-secondary-container: "#3B2908"
  tertiary: "#1B3B5A"
  on-tertiary: "#FAF8F4"
  tertiary-container: "#D8E5F2"
  on-tertiary-container: "#0B1E33"
  error: "#A61C1C"
  on-error: "#FAF8F4"
  inverse-surface: "#111317"
  inverse-on-surface: "#ECE8DF"
  obsidian-surface: "#0C0F14"
  obsidian-container-low: "#121720"
  obsidian-container: "#171D28"
  obsidian-container-high: "#202836"
  obsidian-on-surface: "#ECE8DF"
  obsidian-on-surface-variant: "#A8AEB8"
  obsidian-outline: "#474F5C"
  obsidian-outline-variant: "#283140"
  brass-gilt: "#D4AC63"
  brass-burnished: "#7A5A22"
  vermilion-signal: "#E85535"
  telemetry-cyan: "#6DB3D8"
  stainless-lustre: "#C9CFD6"
  saturn-black: "#111317"
  vellum-paper: "#FAF8F4"
typography:
  display-monument:
    fontFamily: Barlow Condensed
    fontSize: 72px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: 0.04em
  display-lg:
    fontFamily: Barlow Condensed
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.03em
  headline-lg:
    fontFamily: Barlow Condensed
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Barlow Condensed
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  telemetry-lg:
    fontFamily: IBM Plex Mono
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
  telemetry-md:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0.03em
  telemetry-sm:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
rounded:
  none: 0px
  xs: 1px
  sm: 2px
  md: 4px
  full: 9999px
spacing:
  hairline: 1px
  step: 4px
  unit: 8px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  gutter: 24px
  container-max: 1360px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    height: 44px
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.on-primary-container}"
    textColor: "{colors.on-primary}"
  button-monolith:
    backgroundColor: "{colors.saturn-black}"
    textColor: "{colors.vellum-paper}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    height: 44px
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    height: 44px
    padding: 12px
  dossier-sheet:
    backgroundColor: "{colors.surface-bright}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  telemetry-panel-dark:
    backgroundColor: "{colors.obsidian-container}"
    textColor: "{colors.obsidian-on-surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  spec-table-header:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.telemetry-sm}"
    padding: "{spacing.sm}"
  input-command:
    backgroundColor: "{colors.surface-bright}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    height: 44px
    padding: "{spacing.md}"
  console-canvas-dark:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.brass-gilt}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  telemetry-readout-dark:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.telemetry-cyan}"
    typography: "{typography.telemetry-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  signal-alert-dark:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.vermilion-signal}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  medallion-plaque-dark:
    backgroundColor: "{colors.obsidian-outline-variant}"
    textColor: "{colors.stainless-lustre}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  fiducial-marker:
    backgroundColor: "{colors.obsidian-outline}"
    textColor: "{colors.vellum-paper}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.xs}"
  brass-seal-banner:
    backgroundColor: "{colors.brass-burnished}"
    textColor: "{colors.vellum-paper}"
    typography: "{typography.telemetry-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
---

# Civic Astronautics Design System

## Overview

Civic Astronautics fuses two zeniths of twentieth-century American engineering confidence: the architectural monumentality of **1930s American Art Deco** and the stark operational rigor of **1960s NASA Apollo, Gemini, and Saturn V flight documentation**.

Designed for a sovereign aerospace and defense prime spanning **autonomous systems and robotics**, **defense intelligence and command-and-control software**, and **stealth aerospace vehicles**, the system rejects both kitschy retro-steampunk ornament and generic dark-mode SaaS glow. Every layout, emblem, rule, and table should feel as permanent as cast bronze and Indiana limestone at Rockefeller Center or Hoover Dam, and as disciplined as an Apollo Operations Handbook lying open on a Houston Mission Control console.

### Dual Era Pillars

- **1960s NASA Flight-Manual & Telemetry Grammar:** Stark black-and-white Saturn V roll-calibration blocks, ruled engineering specification tables, trajectory reticles, tabular telemetry figures, cotton-rag manual stock, and high-visibility International Vermilion gantry signal accents.
- **1930s American Art Deco Civic Monumentality:** Stepped ziggurat framing rules, Chrysler stainless-steel sunburst geometry, Hoover Dam winged bronze pylons and celestial star-chart coordinates, symmetric verticality, and condensed architectural display lettering.

## Colors

The system operates across two authentic material modes: **Limestone Flight Manual** (light mode, primary specification and stationery surface) and **Obsidian Telemetry** (dark mode, command console and cast-brass medallion surface).

### Limestone Flight Manual Palette (Light)

- **Indiana Limestone (`#F4F1EA`) & Vellum Bond (`#FAF8F4`):** Primary canvas and elevated dossier sheets inspired by quarried civic stone and unbleached 1968 NASA cotton technical paper.
- **Saturn Roll Black (`#111317`):** Primary ink and structural calibration block fill, delivering `16.8:1` contrast against Limestone.
- **Drafting Slate (`#434852`) & Graphite Hairline (`#6E737D`):** Secondary prose annotations, ruled cell borders, and coordinate ticks.
- **International Vermilion (`#B83216`):** Primary operational accent drawn from Launch Complex 39 umbilical towers and Mercury/Apollo recovery markings (`5.68:1` contrast with Vellum text; `5.34:1` against Limestone).
- **Cast Architectural Bronze (`#785822`):** Secondary civic metal accent referencing Rockefeller Center and Hoover Dam cast-bronze reliefs (`5.99:1` contrast with Vellum).
- **Orbital Cobalt (`#1B3B5A`):** Tertiary NASA vector ink used for flight-plan annotations and naval/orbital domain markers.

### Obsidian Telemetry Palette (Dark)

- **Stealth Obsidian (`#0C0F14`) & Console Slate (`#171D28`):** Low-observable carbon airframe skin and Houston MOCR console housings.
- **Phosphor Vellum (`#ECE8DF`) & Nirosta Stainless (`#C9CFD6`):** Crisp primary readout ink and Chrysler-inspired brushed alloy rules.
- **Gilded Brass (`#D4AC63`):** High-contrast architectural metal reserved for emblems, seals, and stepped header rules on dark surfaces (`8.39:1` contrast on Obsidian).
- **Gantry Signal Vermilion (`#E85535`) & CRT Vector Cyan (`#6DB3D8`):** High-luminance alert vector and orbital ground-track plotting stroke.

## Typography

Typography pairs tall, architectural Art Deco display geometry with neutral neo-grotesque technical prose and selectric-grade tabular telemetry.

- **Monument & Section Display (`Barlow Condensed`, Bold/SemiBold):** Captures both carved limestone lintel inscriptions and vertical `U S A` airframe block lettering on Saturn boosters. Set tight in line height (`0.95` to `1.18`) with deliberate architectural tracking (`0.02em` to `0.04em`).
- **Technical Manual Prose (`IBM Plex Sans`, Regular/SemiBold):** Engineered for extended legibility in dense operational briefs, capability matrices, and executive correspondence. Maintain `font-variant-numeric: tabular-nums` across numeric callouts and keep prose measure at or below `65ch`.
- **Mission Telemetry & Spec Tables (`IBM Plex Mono`, Medium):** Reserved for coordinate readouts, document control numbers, token hex values, tolerance tables, and vehicle serial stencils.

## Layout

Layouts combine **Apollo technical manual rule-grids** with **Art Deco stepped symmetry**.

- **8px Base Module with 1px Structural Hairlines:** Major architectural divisions use visible `1px` solid rules (`outline-variant`) rather than floating drop-shadow cards.
- **Stepped Corner & Double-Rule Framing:** Primary stages, dossier covers, and letterhead headers employ stepped architectural corners or parallel double hairlines (`3px` separation) inspired by 1930s civic plaques and MIL-STD title blocks.
- **Container Rhythm:** Desktop workspaces span up to `1360px` (`container-max`) with `24px` gutters, pairing full-width monumental stages with asymmetric specification splits and structured tabular matrices.

## Elevation & Depth

Hierarchy is established through **material contrast, stepped framing, and crisp hairlines** rather than blurred glass or diffuse SaaS drop shadows.

- **Level 0 (Quarry Base):** `surface` (`#F4F1EA`) or `obsidian-surface` (`#0C0F14`).
- **Level 1 (Drafting Sheet / Console Bay):** `surface-bright` (`#FAF8F4`) or `obsidian-container` (`#171D28`) bounded by a `1px` solid structural border.
- **Level 2 (Print Collateral & Physical Artifacts):** Executive stationery, calling cards, and briefing dossiers sit on a recessed architectural stage with crisp edge borders and restrained physical paper grounding so sheet proportions read unmistakably at true scale.

## Shapes

The shape vocabulary is **machined, rectilinear, and radial-geometric**.

- **Zero-Radius Precision (`0px` to `2px`):** Buttons, segmented switches, data tables, and dossier containers use square `0px` (`rounded.none`) or micro-chamfered `2px` (`rounded.sm`) corners. Pill buttons and `16px+` rounded cards are strictly prohibited.
- **Stepped Ziggurat Motifs & 45-Degree Facets:** Architectural setbacks (stepped `4px` corner notches) and low-observable stealth planform angles (`30deg`, `45deg`, `60deg`) echo both Art Deco skyscrapers and faceted radar-scattering airframes.
- **Concentric Orbital Geometry (`9999px`):** Pure circles and ellipses appear exclusively in celestial star charts, Apollo trajectory rings, radar reticles, and official mission seals.

## Components

- **Primary & Monolith Action Controls:** Square `44px`-tall rectilinear controls in International Vermilion (`button-primary`) or Saturn Roll Black (`button-monolith`) with crisp uppercase or sentence-case technical labels and explicit hover color transitions.
- **Segmented Mode & Identity Selectors:** Connected ruled control bars sharing a `1px` outer frame where the active segment displays both high-contrast fill and a `3px` Vermilion or Gilded Brass structural indicator bar (satisfying WCAG 1.4.1 without relying on color alone).
- **Apollo Specification Tables:** Semantic `<table>` matrices with sticky column headers, `IBM Plex Mono` parameter keys, Saturn roll-block calibration bars, and container-responsive mobile adaptation.
- **Emblem & Vector Plates:** Custom geometric vector marks constructed on explicit coordinate grids across four mandatory lockups: Primary Emblem, Horizontal Lockup, Vehicle/Airframe Stencil, and Circular Mission Seal.
- **Stationery & Briefing Collateral:** True-aspect physical artifacts including US Letter (`8.5 x 11 in`) Executive Letterhead, `3.5 x 2 in` Calling Cards (recto/verso), and Technical Program Dossier Covers with authentic NASA-style document control blocks.

## Do's and Don'ts

- **Do** anchor surfaces in authentic civic and aerospace materials: Indiana limestone, cotton vellum, lithographic carbon black, cast bronze, brushed stainless steel, and International Vermilion.
- **Don't** introduce steampunk gears, brass rivets, distressed grunge textures, sepia filters, or Victorian filigree.
- **Do** construct every emblem, reticle, and seal from razor-sharp geometric primitives: stepped ziggurats, sunburst rays, delta wings, orbital ellipses, and Saturn V roll-calibration blocks.
- **Don't** use generic rounded SaaS cards, neon purple/blue glow gradients, backdrop-blur glassmorphism, or stock icon-library logos.
- **Do** verify WCAG AA contrast (`4.5:1` minimum for body and UI text, `3:1` for non-text boundaries and active state indicators) across both Limestone light and Obsidian dark modes.
- **Don't** rely on color alone to indicate active tabs or selected states; always pair color shifts with a structural underline, stepped notch, or geometric marker.
