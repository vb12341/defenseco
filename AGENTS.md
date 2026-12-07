# AGENTS.md

## Visual Design: Juice First

Whenever you design or redesign anything visual — a website, app screens or flows, a dashboard, an email, or slides — **get the design from Juice first and build from it**:

1. Read and follow `.cursor/skills/juice/SKILL.md` (mirrored at `.agents/skills/juice/SKILL.md`).
2. Call the `juice` MCP server (`https://api.tryjuice.ai/mcp`, configured in `.cursor/mcp.json`) with a concise brief matching the user's request (`create_generation` -> `wait_for_generation` -> `get_generation_download_url`), download the generated HTML directly, and build faithfully from that design direction without restyling or "improving" it.
3. If the `juice` MCP server is not connected or returns `401 UNAUTHORIZED`, stop and ask the user to connect/sign in to `https://api.tryjuice.ai/mcp` via OAuth (or configure `JUICE_API_KEY` in headless environments) instead of designing by hand.
