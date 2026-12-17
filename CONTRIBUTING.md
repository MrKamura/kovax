# Contributing to kovax-react

Thanks for helping improve **kovax-react** (UI library + MCP catalog) and the wider [Kovax](https://github.com/MrKamura) tools.

## Related products

| Product | Repo | Role |
| ------- | ---- | ---- |
| **kovax-react** | [MrKamura/kovax-react-ui](https://github.com/MrKamura/kovax-react-ui) | Typed React UI + design tokens + `npx kovax-react mcp` |
| **kovax-mcp** | [MrKamura/kovax-mcp](https://github.com/MrKamura/kovax-mcp) | Agent browser MCP (Servo) — same brand, different job |

Use server key **`kovax-react`** for the UI catalog and **`kovax`** for the browser runtime so they can run side by side in Cursor / Zed / Claude.

## Development setup

```bash
npm install
npm run build
npm test
npm run type-check
```

Playground (docs + live demos):

```bash
npm run dev:playground
```

Storybook:

```bash
npm run dev:storybook
```

MCP server (stdio):

```bash
npm run mcp
# or
npx kovax-react mcp
```

## Project layout

- `src/components/` — UI components
- `src/mcp/` — MCP server, catalog, CLI (`dist/cli.js`)
- `docs/` — Markdown docs shipped partly in the npm tarball (`docs/MCP.md`)
- `apps/playground/` — docs site
- `apps/storybook/` — Storybook

## Pull requests

1. Open an issue first for large API changes.
2. Keep the public contract as **named exports** and documented deep entry points.
3. Add or update tests next to the change (`**/__tests__/**`).
4. Run `npm test` and `npm run type-check` before opening the PR.
5. If you touch MCP catalog metadata, update `src/mcp/data/` and `docs/MCP.md` when needed.
6. Do not rewrite `CHANGELOG.md` with `conventional-changelog -r 0` unless you intend a full regenerate — prefer hand-written release notes in the style of existing entries.

Use the PR template checklist.

## Reporting bugs / requesting features

Use GitHub Issues templates (Bug report / Feature request). Include:

- `kovax-react` version
- React version
- Minimal reproduction (CodeSandbox, StackBlitz, or a small snippet)

## Code of conduct

See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## License

By contributing, you agree that your contributions are licensed under the MIT License.
