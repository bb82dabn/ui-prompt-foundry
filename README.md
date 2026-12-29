# UI Prompt Foundry — UI design prompt generator and MCP server

[![CI](https://github.com/bb82dabn/ui-prompt-foundry/actions/workflows/ci.yml/badge.svg)](https://github.com/bb82dabn/ui-prompt-foundry/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D22.12-339933.svg)](package.json)
[![MCP](https://img.shields.io/badge/MCP-compatible-6f42c1.svg)](https://modelcontextprotocol.io)

Turn a rough UI idea into a design brief you can reuse in a coding assistant. Choose a screen, layout, density and accessibility requirements in the visual workbench or use the MCP server. Prompt generation runs locally without a model call.

[Quick start](#quick-start) · [MCP setup](#mcp-server) · [Docker](#docker) · [Contributing](#contributing)

## Try a design brief

For a broadcast control room, start with a desktop dashboard. Put the on-air status and current track first, keep the queue visible and require keyboard access to playback controls. Generate a brief, then change just the information density and compare the two layouts it describes.

## Why

Most "make it look better" prompts are too vague to produce a coherent result. UI Prompt Foundry makes the direction explicit before any code is written:

- **Specificity over vibes** — every prompt names layout, hierarchy, states, typography, color, motion, and responsive behavior.
- **Anti-slop defaults** — generic gradients, emoji-as-icons, glassmorphism, decorative blobs, and low-contrast text are called out and can be banned.
- **Preserve-what-works** — scope flags keep routes, APIs, state management, auth, copy, and component names intact unless you opt in.
- **Strength meter** — a 0–100 score shows which dimensions are underspecified, with actionable suggestions.
- **Visual previews** — wireframe and styled previews across 30+ screen templates make the options concrete.
- **Agent-ready** — the same engine is exposed as an MCP server so Claude, OpenCode, and other MCP clients can generate direction inline.

## What you get

| Surface | Description |
|---|---|
| Web workbench | React + Vite app with configuration panels, live previews, preset management, and copyable output |
| MCP server | Stdio MCP server with four read-only tools: `generate_prompt`, `recommend_presets`, `list_presets`, `list_options` |
| Catalog | 89 curated presets, 22 option sections, 117 app categories, 59 screen types, 100+ visual styles, and 66 layout patterns |
| Output modes | Paragraph, structured sections, or both |
| Docker image | Static nginx build of the web workbench |

## Quick start

Requirements: **Node.js 22.12+**.

```bash
git clone https://github.com/bb82dabn/ui-prompt-foundry.git
cd ui-prompt-foundry
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

### Build

```bash
npm run build        # web app -> dist/, MCP server -> dist-mcp/server.js
npm run build:web    # web app only
npm run build:mcp    # MCP server only
```

## MCP server

The MCP server is a single bundled file and makes no network calls. Build it, then register it with an MCP client.

### OpenCode

```json
{
  "mcp": {
    "ui_prompt_foundry": {
      "type": "local",
      "command": ["node", "/absolute/path/to/ui-prompt-foundry/dist-mcp/server.js"],
      "enabled": true,
      "timeout": 15000
    }
  }
}
```

### Claude Desktop / other MCP clients

```json
{
  "mcpServers": {
    "ui-prompt-foundry": {
      "command": "node",
      "args": ["/absolute/path/to/ui-prompt-foundry/dist-mcp/server.js"]
    }
  }
}
```

### Tools

| Tool | Arguments | Returns |
|---|---|---|
| `generate_prompt` | `presetId?`, `projectContext?`, `task?`, `overrides?`, `outputMode?` (`paragraph` \| `structured` \| `both`) | Generated prompt, structured sections, merged settings, strength score, ignored override keys |
| `recommend_presets` | `task`, `limit?` | Ranked presets with score and matched terms |
| `list_presets` | `query?`, `tags?`, `limit?` | Preset summaries, ranked by relevance |
| `list_options` | `section?` | Valid override ids for a section, or every section |

Example:

```json
{
  "name": "generate_prompt",
  "arguments": {
    "presetId": "premium-landing-conversion",
    "task": "a landing page for a calm productivity app",
    "outputMode": "paragraph"
  }
}
```

The server advertises all four tools as read-only and closed-world, so clients can call them without approval prompts.

## How it works

1. `src/config/` holds the catalog: app categories, screen types, styles, layouts, control options, defaults, and built-in presets.
2. `src/engine/promptEngine.ts` assembles the paragraph and structured prompt from resolved settings.
3. `src/engine/strengthMeter.ts` scores the settings and returns suggestions for weak dimensions.
4. `src/engine/foundryApi.ts` is the shared API used by both the web app and the MCP server.
5. `src/mcp/server.ts` exposes that API over stdio using the official MCP SDK.

## Project structure

```
src/
  components/        workbench UI (config, preview, output, shared)
  config/            catalog data and defaults
  engine/            prompt generation, strength meter, shared API
  mcp/               stdio MCP server
  store/             Zustand state
  types/             shared TypeScript types
scripts/             seed-image downloaders and MCP smoke test
public/seed-images/  local preview images with attribution
```

## Development

```bash
npm run dev          # Vite dev server
npm run typecheck    # tsc -b
npm test             # Vitest unit tests
npm run build        # typecheck + web build + MCP bundle
npm run test:mcp     # protocol smoke test against dist-mcp/server.js
```

## Docker

```bash
npm run build
docker build -t ui-prompt-foundry .
docker run --rm -p 8080:80 ui-prompt-foundry
```

Then open `http://localhost:8080`.

## Security

The MCP server is read-only, makes no network requests, and returns only text. See [SECURITY.md](SECURITY.md) for reporting and scope.

## Contributing

Issues and focused pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) © Brian Bouchard

## Seed image attribution

Preview seed images live in `public/seed-images/` and are used only to make the visual previews realistic. Per-image source and license details are in [`public/seed-images/ATTRIBUTION.md`](public/seed-images/ATTRIBUTION.md) and `manifest.json`. Unsplash images are used under the [Unsplash License](https://unsplash.com/license); they are not required by the MCP server.
