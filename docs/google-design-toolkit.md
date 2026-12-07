# Google Design Toolkit Resources

All 11 resources referenced for this project are installed or cataloged here so both local editors (Cursor Desktop, Claude Code, Antigravity) and Cloud Agents have direct access.

## Installed Agent Skills (`.agents/skills/`)

Auto-discovered by Cursor Desktop, Cloud Agents, and other Agent Skills-compatible clients:

1. **Gemini Frontend Design** (`gemini-frontend-design`)
   - Source: https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design
   - Path: `.agents/skills/gemini-frontend-design/`
2. **/extract-design-md** (`stitch::extract-design-md`)
   - Source: https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-design/skills/extract-design-md
   - Path: `.agents/skills/stitch-extract-design-md/`
3. **/enhance-prompt** (`enhance-prompt`)
   - Source: https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-utilities/skills/enhance-prompt
   - Path: `.agents/skills/enhance-prompt/`
4. **/modern-web-guidance** (`modern-web-guidance`)
   - Source: https://github.com/GoogleChrome/modern-web-guidance
   - Path: `.agents/skills/modern-web-guidance/`
   - CLI: `npx -y modern-web-guidance@latest search "<query>"` (Node 22+)
5. **/a11y-debugging** (`a11y-debugging`)
   - Source: https://github.com/ChromeDevTools/chrome-devtools-mcp/tree/main/skills/a11y-debugging
   - Path: `.agents/skills/a11y-debugging/`
   - MCP: Configured in `.cursor/mcp.json` (`chrome-devtools-mcp@latest`)

## DESIGN.md Tooling & Reference

6. **DESIGN.md Specification & CLI** (`@google/design.md`)
   - Source: https://github.com/google-labs-code/design.md
   - Installed as a devDependency (`npm run design:lint`, `npm run design:export:css`, `npm run design:export:dtcg`, `npm run design:spec`)
7. **Atmospheric Glass Reference** (`DESIGN.md` example)
   - Source: https://github.com/google-labs-code/design.md/blob/main/examples/atmospheric-glass/DESIGN.md
   - Local copy: `docs/examples/atmospheric-glass-DESIGN.md`

## Prompting, Visual Identity & Responsive Web Guides

8. **Nano Banana Prompting Guide** (AI image generation)
   - https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
9. **Veo 3.1 Prompting Guide** (AI video generation)
   - https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1
10. **Google's AI-Era Visual Identity** (brand & design thinking)
    - https://design.google/library/google-ai-era-visual-identity
11. **Learn Responsive Design** (web.dev free course)
    - https://web.dev/learn/design

## Optional Stitch MCP Setup

If you want to push/pull designs directly with Google Stitch, add a `stitch` server entry to your global `~/.cursor/mcp.json` with a Stitch API key from https://stitch.withgoogle.com:

```json
{
  "mcpServers": {
    "stitch": {
      "url": "https://stitch.googleapis.com/mcp",
      "headers": {
        "X-Goog-Api-Key": "${env:STITCH_API_KEY}"
      }
    }
  }
}
```
