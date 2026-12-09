# defenseco — Art Deco Aerospace & Defense Brand Identity Studio

Interactive Brand Identity Studio comparing three **Art Deco American Greatness** brand directions for an autonomous systems, defense intelligence/C2, and stealth aerospace company.

## Three Brand Directions

| Direction | Aesthetic & Material Palette | Validated Spec |
|---|---|---|
| **Ironcrown Aerospace** | Obsidian Basalt (`#0B0D10`), Cast Foundry Brass (`#C8A252`), Signal Crimson (`#9E2A2B`) — Chrysler spire & stealth delta geometry | `brand-directions/ironcrown-aerospace/DESIGN.md` |
| **Vanguard Republic** | Federal Limestone (`#F4F0E6`), Carbon Ink (`#14171A`), International Vermilion (`#B83222`) — Hoover Dam pylons & Curtiss-Wright wings | `brand-directions/vanguard-republic/DESIGN.md` |
| **Sovereign Atlas** | Admiralty Navy (`#0B1622`), Gilded Nickel-Gold (`#D4AF63`), Patina Verdigris (`#4C9A8A`) — Empire State relief & transatlantic astrolabe | `brand-directions/sovereign-atlas/DESIGN.md` |

## What's Inside

- **Vector Logo Systems** — primary crests, horizontal lockups, single-color hardware stencils, clear-space grid toggle, surface finish switcher, and one-click `.svg` exports
- **Stationery & Physical Collateral** — US Letter executive letterhead, front/back heavy cotton & foil business cards, DoD program briefing dossier cover, riveted airframe data plate, and octagonal squadron patch (print-ready)
- **Material Palette & Typography** — verified WCAG AA/AAA contrast ratios and 2-font architectural specimen (`Marcellus` + `Jost` with tabular numerals)
- **Flagship Landing Page Preview** — opening-frame study for each direction
- **Google Design Toolkit** — `.agents/skills/` (`gemini-frontend-design`, `stitch-extract-design-md`, `enhance-prompt`, `modern-web-guidance`, `a11y-debugging`), `.cursor/mcp.json` (`chrome-devtools-mcp`), and `@google/design.md` linter

## Commands

```bash
npm install
npm run dev                  # Launch the Interactive Brand Identity Studio
npm run build                # Type-check and build production bundle
npm run design:lint:all      # Validate all 3 DESIGN.md specs (0 errors, 0 warnings)
```
