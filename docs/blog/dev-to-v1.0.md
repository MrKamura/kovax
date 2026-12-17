---
title: "kovax-react 1.0: stable API, themeToken dark mode, and an MCP server"
published: false
description: "kovax-react 1.0 since 0.8 — components follow ThemeProvider through themeToken, a Model Context Protocol server for Cursor and Claude, and a named-export public API."
tags: react, typescript, opensource, designsystem
canonical_url: https://github.com/MrKamura/kovax-react-ui
cover_image: https://raw.githubusercontent.com/MrKamura/kovax-react-ui/master/docs/cover.webp
---

**kovax-react 1.0.0** is the first stable release. If you last looked at **0.8**, three things changed: component colors follow **ThemeProvider**, there is an **MCP server** so assistants can read the real API, and the public contract is **named exports** plus the deep entry points.

- 📦 npm: [`kovax-react`](https://www.npmjs.com/package/kovax-react)
- 🧑‍💻 Repo: [github.com/MrKamura/kovax-react-ui](https://github.com/MrKamura/kovax-react-ui)
- 🧪 Playground: [mrkamura.github.io/kovax-react-ui](https://mrkamura.github.io/kovax-react-ui/)
- 📖 Storybook: [mrkamura.github.io/kovax-react-ui/storybook](https://mrkamura.github.io/kovax-react-ui/storybook/)
- 🤖 MCP guide: [docs/MCP.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/MCP.md)

---

## TL;DR — everything since 0.8.0

| Version | What shipped |
| --- | --- |
| **0.9.0** | **`kovax-react/mcp`** — six tools for components, tokens, and examples |
| **0.9.1** | **`themeToken`** in component styles (dark mode actually recolors the UI), Input split, focus-ring fix |
| **1.0.0** | Stable named API. MCP catalog of **31** components. The published MCP entry does not import **`ts-morph`** |

```bash
npm install kovax-react@1.0.0
```

Peers: **React 18 or 19**. Optional: **`react-day-picker`** (date pickers), **`react-hook-form`**, **`@tanstack/react-form`**, **Tailwind v4**.

Installing the package also installs **`@modelcontextprotocol/sdk`** and **`zod`**, because the MCP CLI ships in the same package.

---

## Dark mode: styles go through `themeToken`

Before **0.9.1**, many components painted with a static hex from the light palette (`colors.primary[500]`). **`ThemeProvider`** could swap CSS variables, and the button stayed blue.

Styles now call **`themeToken`**, which returns a CSS variable with a hex fallback:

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

`Button`’s background is `var(--kx-color-primary-500, #3b82f6)`. Light, dark, and custom palettes on **`ThemeProvider`** recolor it. The same path covers borders, text, alerts, toasts, inputs, and the rest of the styled set.

Use the helper yourself when you need a token outside a component:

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

---

## MCP server for assistants

**0.9** added a [Model Context Protocol](https://modelcontextprotocol.io/) server. **1.0** is the version to point Cursor or Claude at.

There is **no separate MCP download** — it ships inside `kovax-react` on npm:

```bash
npx -y kovax-react mcp
```

`~/.cursor/mcp.json` (use the key **`kovax-react`**):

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

| Tool | What it returns |
| --- | --- |
| `list_components` | Catalog, optional `category` filter |
| `get_component` | Props, types, related examples |
| `list_tokens` | Token categories |
| `get_token` | One token, e.g. `colors.primary.500` |
| `search_examples` | Examples by query |
| `get_example` | One example, including source |

Programmatic access, without starting the stdio server:

```ts
import { getAllComponents, extractTokens, getExample } from "kovax-react/mcp";

const forms = getAllComponents("Forms");
const tokens = extractTokens();
const login = getExample("login-form");
```

The catalog has **31** names: Button, Input, Textarea, Select, Checkbox, Radio, Switch, FormControl, Modal, Dialog, Popover, Tooltip, Toast, Menu, Tabs, Accordion, Collapsible, Pagination, Alert, Table, DataTable, Avatar, Badge, Progress, Skeleton, DatePicker, Box, Stack, Text, Heading, ThemeProvider. Each name is listed once.

It is not the full public API. `HStack`, `Grid`, `IconButton`, `DateRangePicker`, and `Link` are real exports and are **not** in the catalog. Progress components in the library are **`LinearProgress`** and **`CircularProgress`**; the catalog entry is named **Progress**.

`ts-morph` is a devDependency used by in-repo tests. Importing `kovax-react/mcp` does not load it. The server reads a static catalog checked into the package.

---

## Smaller fixes that shipped with 0.9.1

**Focus ring.** `useInteractiveState` used to clear `isFocused` on `mouseleave`, so a keyboard focus ring disappeared when the pointer left. Mouse leave now clears hover and active only.

**Input.** Mask, clear button, floating label, character count, and error text live in their own modules. `Input` and `InputGroup` props are unchanged.

**Storybook.** Stories filled in for Tabs, Accordion, Select, Pagination, Table, Menu, overlays, Form, Skeleton, and Date picker, next to the **0.8** Storybook deploy.

---

## What “1.0” means

The supported surface is what the README lists:

```ts
import { Box, Button, Input, ThemeProvider, themeToken } from "kovax-react";
```

Deep imports stay supported when you want a smaller bundle: `kovax-react/layout`, `kovax-react/server` (RSC-safe primitives, no `"use client"`), `kovax-react/tailwind`, `kovax-react/react-hook-form`, `kovax-react/tanstack-form`, `kovax-react/mcp`, and the per-component entries (`/button`, `/input`, `/table`, …).

Named exports are the contract. Do not default-import `Box` or `Stack`.

---

## Still on 0.8?

| You have | You also get in 1.0 |
| --- | --- |
| Tailwind v4 preset, FormField, ColorModeScript, Storybook | Those stay |
| Hardcoded light-palette hex in components | `themeToken` / CSS variables |
| Assistants guessing prop names | MCP tools against the catalog |
| Default-export habits | Named exports only |

Previous post: [kovax-react 0.8](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/blog/dev-to-v0.8.md).

Full history: [CHANGELOG.md](https://github.com/MrKamura/kovax-react-ui/blob/master/CHANGELOG.md).

Issues and PRs on **[GitHub](https://github.com/MrKamura/kovax-react-ui)**.
