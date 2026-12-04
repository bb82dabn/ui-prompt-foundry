# Contributing to UI Prompt Foundry

Thanks for helping improve UI Prompt Foundry.

## Development setup

Requirements: Node.js 22.12+.

```bash
npm install
npm run dev
```

## Before opening a pull request

Run the same checks CI runs:

```bash
npm run typecheck
npm test
npm run build
npm run test:mcp
```

## Guidelines

- Keep changes focused. One concern per pull request.
- Do not add a dependency unless the standard library or an existing dependency cannot do the job. Explain new dependencies in the PR.
- Keep the prompt engine deterministic. It must not make network calls or depend on a model provider.
- Preserve existing behavior unless the change is explicitly about that behavior.
- Add or update tests for engine logic and catalog changes.
- Keep catalog entries consistent in shape with their neighbors (ids, labels, groups, prompt fragments).

## Catalog changes

The catalog lives in `src/config/`. When adding a preset, category, screen type, style, layout, or option:

1. Use a stable, lowercase, hyphenated `id`.
2. Write a concrete `promptFragment`/`description` — specific guidance, not adjectives.
3. Add it to the relevant exported array.
4. Run `npm test`; the catalog integrity tests will catch duplicates and malformed entries.

## Commit style

Use short imperative subjects, for example:

- `feat(mcp): add list_options section filter`
- `fix(engine): clamp preset search limit`
- `docs: clarify OpenCode MCP setup`

## Reporting bugs

Open an issue with the bug report template, including:

- what you expected,
- what happened,
- the exact command or tool call,
- Node version and OS.
