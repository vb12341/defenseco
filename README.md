# defenseco

Aerospace & defense brand identity, `DESIGN.md` design system, stationery collateral, and flagship landing page.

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
