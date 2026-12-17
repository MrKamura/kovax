# kovax-react 1.0: stable API, themeToken dark mode, and an MCP server

**kovax-react 1.0.0** is the first stable release. If you last looked at **0.8**, three things changed: component colors follow **ThemeProvider**, there is an **MCP server** so assistants can read the real API, and the public contract is **named exports** plus the deep entry points.

Cover image to upload: `docs/cover.webp` in the repo (`https://raw.githubusercontent.com/MrKamura/kovax-react-ui/master/docs/cover.webp`).

- npm: [kovax-react@1.0.0](https://www.npmjs.com/package/kovax-react)
- Repo: [github.com/MrKamura/kovax-react-ui](https://github.com/MrKamura/kovax-react-ui)
- Playground: [mrkamura.github.io/kovax-react-ui](https://mrkamura.github.io/kovax-react-ui/)
- Storybook: [mrkamura.github.io/kovax-react-ui/storybook](https://mrkamura.github.io/kovax-react-ui/storybook/)
- MCP guide: [docs/MCP.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/MCP.md)

## Everything since 0.8.0

- **0.9.0.** `kovax-react/mcp` — six tools for components, tokens, and examples.
- **0.9.1.** `themeToken` in component styles (dark mode actually recolors the UI), Input split, focus-ring fix.
- **1.0.0.** Stable named API. MCP catalog of **31** components. The published MCP entry does not import `ts-morph`.

```bash
npm install kovax-react@1.0.0
```

Peers: **React 18 or 19**. Optional: `react-day-picker`, `react-hook-form`, `@tanstack/react-form`, Tailwind v4.

Installing the package also installs `@modelcontextprotocol/sdk` and `zod`, because the MCP CLI ships in the same package.

## Dark mode through themeToken

Before **0.9.1**, many components painted with a static hex from the light palette (`colors.primary[500]`). **ThemeProvider** could swap CSS variables, and the button stayed blue.

Styles now call **themeToken**, which returns a CSS variable with a hex fallback:

```tsx
import { Button, ThemeProvider } from "kovax-react";

export function App() {
  return (
    <ThemeProvider>
      <Button variant="solid" color="primary">
        Save
      </Button>
    </ThemeProvider>
  );
}
```

The Button background is `var(--kx-color-primary-500, #3b82f6)`. Light, dark, and custom palettes on **ThemeProvider** recolor it.

```tsx
import { themeToken } from "kovax-react";

<div
  style={{
    background: themeToken("primary.500"),
    padding: themeToken("spacing.md"),
    borderRadius: themeToken("borderRadius.md"),
  }}
/>
```

Tailwind v4 utilities from **0.8** (`bg-kx-primary-500`, `p-kx-md`) still read those same variables. Guide: [TAILWIND.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/TAILWIND.md).

## MCP server

There is **no separate MCP download** — it ships inside `kovax-react` on npm:

```bash
npx -y kovax-react mcp
```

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

- `list_components` — catalog, optional `category` filter
- `get_component` — props, types, related examples
- `list_tokens` — token categories
- `get_token` — one token, for example `colors.primary.500`
- `search_examples` — examples by query
- `get_example` — one example, including source

The catalog has **31** names: Button, Input, Textarea, Select, Checkbox, Radio, Switch, FormControl, Modal, Dialog, Popover, Tooltip, Toast, Menu, Tabs, Accordion, Collapsible, Pagination, Alert, Table, DataTable, Avatar, Badge, Progress, Skeleton, DatePicker, Box, Stack, Text, Heading, ThemeProvider.

It is not the full public API. `HStack`, `Grid`, `IconButton`, `DateRangePicker`, and `Link` are real exports and are not in the catalog. Progress components are `LinearProgress` and `CircularProgress`; the catalog entry is named **Progress**.

`ts-morph` stays a devDependency. Importing `kovax-react/mcp` does not load it.

## What 1.0 means

```ts
import { Box, Button, Input, ThemeProvider, themeToken } from "kovax-react";
```

Deep imports stay supported: `kovax-react/layout`, `kovax-react/server`, `kovax-react/tailwind`, `kovax-react/react-hook-form`, `kovax-react/tanstack-form`, `kovax-react/mcp`, and the per-component entries.

Named exports are the contract. Do not default-import `Box` or `Stack`.

Previous write-up: [kovax-react 0.8](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/blog/dev-to-v0.8.md). History: [CHANGELOG.md](https://github.com/MrKamura/kovax-react-ui/blob/master/CHANGELOG.md).
