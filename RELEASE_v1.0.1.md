# kovax-react 1.0.1

Patch release: Table compound API context fix, plus clearer MCP setup docs (Cursor / Zed / Claude).

## Install

```bash
npm install kovax-react@1.0.1
```

## Fixes

* **Table** — `Table.Root` now wraps children in `TableChromeContext.Provider`, so `Table.Thead` and siblings no longer throw `must be used within Table`. Chrome props on Root: `variant`, `size`, `striped`, `stickyHeader`.

## Docs

* MCP: no separate download; `npx -y kovax-react mcp`
* Cursor / Claude: server key `kovax-react`
* Zed: `context_servers` in settings.json
* GitHub About, homepage, topics

## MCP (unchanged runtime)

```bash
npx -y kovax-react mcp
```

Full changelog: [CHANGELOG.md](https://github.com/MrKamura/kovax-react-ui/blob/master/CHANGELOG.md)
