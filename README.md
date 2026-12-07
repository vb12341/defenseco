# defenseco

Aerospace & defense brand identity (`Civic Astronautics`: 1960s NASA x Iconic American Art Deco), `DESIGN.md` design system, stationery collateral, and Interactive Brand Identity Studio.

## Design System & Brand Identity Studio

- **Root `DESIGN.md`**: Normative design tokens (45 colors, 11 typography scales, 5 rounding tokens, 13 spacing tokens, 14 components) uniting 1960s Apollo flight-manual precision with 1930s American Art Deco architectural monumentality.
- **Three Candidate Sovereign Identities**:
  1. **Altair Aeronautics (`ALTAIR`)**: Stealth aerospace & high-Mach autonomous airframes
  2. **Meridian Defense (`MERIDIAN`)**: Battlespace intelligence, C2 software & swarm orchestration
  3. **Talos Industries (`TALOS`)**: Autonomous robotics, scaled production & sovereign deterrence
- **Interactive Brand Identity Studio** (`Vite + React + TypeScript + Tailwind v4`):
  - Era synthesis & dual surface modes (`Limestone Flight Manual` light and `Obsidian Telemetry` dark)
  - 12 custom mathematical geometric SVG marks (Primary Emblem, Horizontal Lockup, Airframe/Hull Stencil, Circular Mission Seal across all 3 candidates) with optional Apollo reticle construction grid
  - Interactive click-to-copy material swatches, contrast specs, and Apollo typography tables
  - True-proportion US Letter (`8.5 x 11 in`) Executive Letterhead, `3.5 x 2.0 in` Calling Cards (recto/verso), and Program Technical Briefing Dossier Cover switching live across all 3 candidate names

## Commands

```bash
npm install
npm run design:lint           # Validate root DESIGN.md (0 errors, 0 warnings)
npm run design:export:css     # Export DESIGN.md tokens to src/styles/design-tokens.css
npm run dev                   # Run Interactive Brand Identity Studio locally
npm run build                 # Typecheck and build production bundle
```
