---
version: alpha
name: Ironcrown Aerospace
description: Art Deco American Greatness identity rooted in cast foundry brass, obsidian basalt, and Chrysler-era stepped geometry for autonomous defense hardware and stealth command systems.
colors:
  primary: "#C8A252"
  on-primary: "#0B0D10"
  secondary: "#9E2A2B"
  on-secondary: "#F3EFE6"
  surface: "#0B0D10"
  surface-elevated: "#14181F"
  surface-plate: "#1C212A"
  neutral: "#F3EFE6"
  muted: "#A8A297"
  outline: "#3D3526"
typography:
  display-xl:
    fontFamily: Marcellus
    fontSize: 64px
    fontWeight: "400"
    lineHeight: 68px
    letterSpacing: -0.02em
  heading-lg:
    fontFamily: Marcellus
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 38px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Jost
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  label-sm:
    fontFamily: Jost
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
    letterSpacing: 0.04em
rounded:
  none: 0px
  xs: 2px
  sm: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: 12px
  button-tactical:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: 12px
  surface-panel:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.none}"
    padding: 24px
  data-plate:
    backgroundColor: "{colors.surface-plate}"
    textColor: "{colors.neutral}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 16px
  muted-caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label-sm}"
  border-rule:
    backgroundColor: "{colors.outline}"
    textColor: "{colors.neutral}"
  page-canvas:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral}"
---

## Overview

Ironcrown Aerospace channels the monumental industrial confidence of the 1930s American Machine Age into autonomous airframes, stealth command software, and sovereign defense systems. Inspired by the Chrysler Building crown, Hoover Dam bronze reliefs, and machined stealth facets, every surface feels cast, milled, and enduring.

## Colors

The palette pairs deep basalt darks with burnished foundry brass and a restrained crimson reserve.

- **Obsidian Basalt (#0B0D10):** Primary architectural canvas suggesting radar-absorbent carbon and dark stone.
- **Hammered Graphite (#14181F):** Elevated surface for specification plates and stationery trays.
- **Foundry Brass (#C8A252):** Primary metallic accent for emblems, stepped fillets, and primary actions.
- **Signal Crimson (#9E2A2B):** Secondary operational accent reserved for mission status and critical callouts.
- **Warm Alabaster (#F3EFE6):** High-contrast bone white for primary typography and engraved rules.

## Typography

Two disciplined typefaces govern the entire identity without a third monospace family.

- **Marcellus** carries monumental headlines, engraved wordmarks, and formal stationery headers.
- **Jost** delivers geometric 1930s modernist clarity across body copy, technical data, and tabular numerals (`font-variant-numeric: tabular-nums`).

## Layout

Layouts follow a strict symmetrical axis anchored by stepped horizontal rules and generous vertical breathing room. Content aligns to an 8px spatial unit with clean architectural divisions rather than nested cards.

## Elevation & Depth

Depth is expressed through stepped metal-like borders, double-hairline brass framing, and subtle shifts between basalt, graphite, and gunmetal planes rather than blurred drop shadows.

## Shapes

Corners stay razor-sharp (`0px` to `2px`) with stepped Art Deco chamfers reserved for emblems, frames, and embossed stationery borders.

## Motion & Micro-interaction

Transitions are deliberate and mechanical: brisk `180ms` ease-out reveals using `opacity` and `transform`, never bouncy springs or idle loops. All motion respects `prefers-reduced-motion`.

## Voice & Content Strategy

Declarative, composed, and sovereign. Copy speaks in concrete engineering and strategic outcomes without Silicon Valley buzzwords or hype.

## Components

- Primary actions render as solid Foundry Brass rectangles with sharp corners and Obsidian Basalt ink.
- Operational callouts use Signal Crimson with Warm Alabaster ink.
- Specification panels pair Hammered Graphite surfaces with 1px oxidized bronze outlines and stepped corner ticks.

## Do's and Don'ts

- Do anchor layouts with symmetrical brass hairlines and generous basalt negative space.
- Do use tabular numerals in Jost for coordinates, serial numbers, and performance figures.
- Don't introduce neon glows, soft rounded pill badges, or purple gradients.
