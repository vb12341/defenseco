# defenseco

Aerospace & defense brand identity, `DESIGN.md` design system, stationery collateral, and flagship landing page.

## Homepage

Run `npm ci` with Node 22.13+ and `npm run dev`. The page uses the
[Bright Apollo direction](https://www.figma.com/design/2Q0kvLfI0H47OP8vbvYV2p?node-id=6-409)
with local fonts and artwork.

Place `stratosphere.mp4` and `stratosphere-poster.png` in `public/media/` and restart
Vite or rebuild. The site detects each file at startup. Without the film, the page
shows the poster or the Figma gantry plate without playback controls.

- `npm run build` type-checks and builds the production site. `npm run preview` serves it locally.
- `npm test` runs desktop and mobile Playwright checks with installed Chrome and FFmpeg
  (libx264). It uses a short test clip under `build/fixtures/`, never the production media.
  Check the final film's framing and playback separately in the production preview.

## Design Toolkit Setup

This repository comes pre-configured with Google's agent design toolkit:

- **Agent Skills** (`.agents/skills/`): `gemini-frontend-design`, `stitch-extract-design-md`, `enhance-prompt`, `modern-web-guidance`, and `a11y-debugging`
- **DESIGN.md CLI** (`@google/design.md`): lint, diff, and export design tokens to Tailwind CSS or DTCG JSON
- **Chrome DevTools MCP** (`.cursor/mcp.json`): live browser inspection and accessibility auditing
- **Reference Guides** (`docs/google-design-toolkit.md` and `docs/examples/atmospheric-glass-DESIGN.md`)

## Commands

```bash
npm install
npm run design:lint:example   # Validate the included reference DESIGN.md
npm run design:lint           # Validate the project's DESIGN.md once created
npm run design:export:css     # Export DESIGN.md tokens to Tailwind v4 @theme CSS
```
