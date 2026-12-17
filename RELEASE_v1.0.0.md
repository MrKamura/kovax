# kovax-react 1.0.0

First stable release. Named exports and deep entry points are the public contract. Component colors follow **ThemeProvider** via **themeToken**. An **MCP server** for AI assistants ships in the same npm package.

## Install

```bash
npm install kovax-react
```

npm: https://www.npmjs.com/package/kovax-react

## MCP (no separate download)

The MCP server is **not** a separate binary or package. It is included in `kovax-react`:

```bash
npx -y kovax-react mcp
```

Cursor / Claude — use server key **`kovax-react`**:

```json
{
  "mcpServers": {
    "kovax-react": {
      "command": "npx",
      "args": ["-y", "kovax-react", "mcp"]
    }
  }
}
```

Zed — `context_servers` in settings.json:

```json
{
  "context_servers": {
    "kovax-react": {
      "command": "npx",
      "args": ["-y", "kovax-react", "mcp"],
      "env": {}
    }
  }
}
```

Tools: `list_components`, `get_component`, `list_tokens`, `get_token`, `search_examples`, `get_example`.

Guide: [docs/MCP.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/MCP.md) · Playground: [Documentation → MCP](https://mrkamura.github.io/kovax-react-ui/)

## Highlights

- Stable named API + deep entry points (`kovax-react/layout`, `/server`, `/mcp`, …)
- themeToken / ThemeProvider dark mode across components
- MCP catalog of **31** components (curated; not every public export)

## Links

- Changelog: [CHANGELOG.md](https://github.com/MrKamura/kovax-react-ui/blob/master/CHANGELOG.md)
- Playground: https://mrkamura.github.io/kovax-react-ui/
- Storybook: https://mrkamura.github.io/kovax-react-ui/storybook/
