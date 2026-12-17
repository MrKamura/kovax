# Kovax MCP Server

**MCP (Model Context Protocol) server** for Kovax React library. Enables AI assistants (Cursor, Zed, Claude, Copilot) to query component information, design tokens, and code examples — generating accurate Kovax code without hallucinations.

## 🚀 Quick Start

**There is no separate MCP download.** The server ships inside the same npm package as the UI library: [`kovax-react`](https://www.npmjs.com/package/kovax-react). Install the package (or let `npx -y` fetch it), then run the CLI.

### Installation

```bash
npm install kovax-react
```

Or one-shot without a local install:

```bash
npx -y kovax-react mcp
```

### Run the server

```bash
npx kovax-react mcp
```

(`bin`: **`kovax-react`** → `dist/cli.js`. Runtime deps **`@modelcontextprotocol/sdk`** and **`zod`** come with the package.)

### Configure for AI assistants

Use the server key **`kovax-react`** (not a bare `kovax`) so it does not collide with other tools named Kovax.

#### Cursor

Add to your MCP settings (`~/.cursor/mcp.json`):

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

#### Claude Desktop

Add to your Claude config (`claude_desktop_config.json`):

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

#### Zed

Zed uses **`context_servers`** in settings (not `mcpServers`). Edit via **Settings → AI → MCP Servers**, or open the settings file:

- macOS / Linux: `~/.config/zed/settings.json`
- Windows: `%APPDATA%\Zed\settings.json`
- Per project: `.zed/settings.json`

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

Check **Settings → AI → MCP Servers**: a green indicator means the server is active. Official docs: [MCP in Zed](https://zed.dev/docs/ai/mcp).

### Try it (agent prompt)

> Using the **kovax-react** MCP tools, build a login form: email + password `Input`s inside `FormControl`, primary `Button`, `VStack`, and `themeToken` spacing. Call `search_examples` / `get_component` first — do not invent prop names.

Sister product **[kovax-mcp](https://github.com/MrKamura/kovax-mcp)** is the browser MCP (key **`kovax`**). This catalog uses **`kovax-react`**.

### Directories

- Official registry name: `io.github.MrKamura/kovax-react`
- Glama: https://glama.ai/mcp/servers/MrKamura/kovax

## 📚 Available Tools

### `list_components`

List components in the MCP catalog (31 entries, not every public export) with descriptions and categories.

**Parameters:**
- `category` (optional): Filter by category (e.g., `"Forms"`, `"Overlays"`, `"Layout"`)

**Example:**
```json
{
  "name": "list_components",
  "arguments": {
    "category": "Forms"
  }
}
```

**Response:**
```json
[
  {
    "name": "Input",
    "description": "Input component with validation, masks, and floating labels",
    "category": "Forms",
    "entryPoint": "kovax-react/input"
  }
]
```

### `get_component`

Get detailed information about a specific component including props, types, and examples.

**Parameters:**
- `name` (required): Component name (e.g., `"Button"`, `"Input"`, `"Modal"`)

**Example:**
```json
{
  "name": "get_component",
  "arguments": {
    "name": "Button"
  }
}
```

**Response:**
```json
{
  "name": "Button",
  "description": "Button component with variants, loading states, and icons",
  "category": "Actions",
  "props": [
    {
      "name": "variant",
      "type": "\"solid\" | \"outline\" | \"ghost\" | \"link\" | \"destructive\"",
      "required": false,
      "description": "Visual style variant",
      "defaultValue": "solid"
    }
  ],
  "examples": [...]
}
```

### `list_tokens`

List all design tokens (colors, spacing, typography, etc.).

**Parameters:**
- `category` (optional): Filter by token category (e.g., `"colors"`, `"spacing"`, `"shadows"`)

**Example:**
```json
{
  "name": "list_tokens",
  "arguments": {
    "category": "colors"
  }
}
```

### `get_token`

Get a specific design token by path.

**Parameters:**
- `path` (required): Token path (e.g., `"colors.primary.500"`, `"spacing.md"`)

**Example:**
```json
{
  "name": "get_token",
  "arguments": {
    "path": "colors.primary.500"
  }
}
```

**Response:**
```json
{
  "path": "colors.primary.500",
  "value": "#3b82f6",
  "type": "color",
  "description": "primary color, shade 500"
}
```

### `search_examples`

Search code examples by query, component name, or tags.

**Parameters:**
- `query` (required): Search query (e.g., `"form"`, `"button"`, `"modal"`)

**Example:**
```json
{
  "name": "search_examples",
  "arguments": {
    "query": "login form"
  }
}
```

### `get_example`

Get a specific code example by name.

**Parameters:**
- `name` (required): Example name (e.g., `"login-form"`, `"basic-button"`)

**Example:**
```json
{
  "name": "get_example",
  "arguments": {
    "name": "login-form"
  }
}
```

## 🎯 Usage Examples

### Generating a Button

**User prompt:**
> Create a primary button with a download icon

**AI workflow:**
1. Calls `get_component("Button")`
2. Gets prop information and examples
3. Generates accurate code:

```tsx
import { Button } from "kovax-react";
import { FiDownload } from "react-icons/fi";

<Button 
  variant="solid" 
  color="primary"
  leftIcon={<FiDownload />}
>
  Download
</Button>
```

### Using Design Tokens

**User prompt:**
> Style a card with primary colors

**AI workflow:**
1. Calls `get_token("colors.primary.500")`
2. Calls `get_token("spacing.md")`
3. Generates themed code:

```tsx
import { themeToken } from "kovax-react";

<div style={{
  backgroundColor: themeToken("primary.500"),
  padding: themeToken("spacing.md"),
  borderRadius: themeToken("borderRadius.md"),
}}>
  Card content
</div>
```

### Building a Form

**User prompt:**
> Create a login form with email and password

**AI workflow:**
1. Calls `search_examples("login form")`
2. Gets `login-form` example
3. Adapts it to user's needs

## 📦 Available Data

### Components (31 catalog entries)

`list_components` returns each name once. This is a curated catalog, not the full public API.

| Category | Names |
|----------|-------|
| **Actions** | Button |
| **Forms** | Input, Textarea, Select, Checkbox, Radio, Switch, FormControl |
| **Overlays** | Modal, Dialog, Popover, Tooltip, Toast, Menu |
| **Navigation** | Tabs, Accordion, Collapsible, Pagination |
| **Feedback** | Alert |
| **Data** | Table, DataTable, Avatar, Badge, Progress, Skeleton |
| **Layout** | Box, Stack |
| **Typography** | Text, Heading |
| **Date/Time** | DatePicker |
| **Theme** | ThemeProvider |

Not in the catalog: most other layout and typography primitives (`HStack`, `Grid`, `Link`, `Code`, …), `IconButton`, `DateRangePicker`. Progress indicators in the library are **`LinearProgress`** and **`CircularProgress`**; the catalog name is **Progress**.

### Design Tokens (130+ tokens)

| Category | Count | Examples |
|----------|-------|----------|
| **colors** | 50 | `colors.primary.500`, `colors.error.600` |
| **spacing** | 11 | `spacing.xs`, `spacing.md`, `spacing.xl` |
| **text** | 9 | `text.xs`, `text.base`, `text.2xl` |
| **borderRadius** | 9 | `borderRadius.sm`, `borderRadius.md` |
| **shadows** | 9 | `shadow.sm`, `shadow.md`, `shadow.lg` |
| **fontWeights** | 9 | `fontWeight.regular`, `fontWeight.bold` |
| **lineHeights** | 6 | `lineHeight.tight`, `lineHeight.normal` |
| **letterSpacings** | 6 | `letterSpacing.tight`, `letterSpacing.wide` |
| **motion.duration** | 5 | `duration.fast`, `duration.normal` |
| **motion.easing** | 5 | `easing.standard`, `easing.bounce` |
| **zIndices** | 12 | `zIndex.modal`, `zIndex.tooltip` |
| **breakpoints** | 5 | `breakpoint.sm`, `breakpoint.md` |

### Code Examples (10 examples)

| Example | Category | Components |
|---------|----------|------------|
| **basic-button** | Actions | Button |
| **button-with-icon** | Actions | Button |
| **loading-button** | Actions | Button |
| **basic-input** | Forms | Input, FormControl, FormLabel |
| **input-with-error** | Forms | Input, FormControl, FormError |
| **login-form** | Forms | Button, Input, VStack |
| **modal-dialog** | Overlays | Modal, Button |
| **tooltip** | Overlays | Tooltip |
| **theme-provider** | Theme | ThemeProvider |
| **design-tokens** | Theme | (tokens only) |

## 🔧 Programmatic Usage

```typescript
import { 
  getAllComponents, 
  extractTokens, 
  examples,
  searchExamples,
  getExample 
} from "kovax-react/mcp";

// Get all components
const components = getAllComponents();

// Filter by category
const formComponents = getAllComponents("Forms");

// Get tokens
const tokens = extractTokens();

// Search examples
const results = searchExamples("button");

// Get specific example
const example = getExample("login-form");
```

## 🏗️ Architecture

```
src/mcp/
├── index.ts              # Public API
├── server.ts             # MCP server implementation
├── types.ts              # TypeScript types
├── bin.ts                # CLI entry point
├── data/
│   ├── components.ts     # Component metadata
│   └── examples.ts       # Code examples
└── utils/
    ├── tokenExtractor.ts    # Token extraction (published)
    └── dynamicExtractor.ts  # Repo-local ts-morph helper (not exported)
```

## 📊 Bundle

`kovax-react/mcp` is its own entry point. It is not part of `dist/index.js`, so the component bundles measured by size-limit stay separate. The published entry does not import `ts-morph`.

## 🔒 Dependencies

- `@modelcontextprotocol/sdk` — Official MCP SDK (runtime dependency)
- `zod` — required peer of the MCP SDK (runtime dependency)
- `ts-morph` — devDependency only. `src/mcp/utils/dynamicExtractor.ts` parses this repo in tests. It is not exported from `kovax-react/mcp`, and the published server reads the static catalog in `data/components.ts`.

## 🚧 Future Enhancements

- [ ] Expand the catalog to the rest of the public API (`HStack`, `Grid`, `IconButton`, `DateRangePicker`, `LinearProgress`, `CircularProgress`, …)
- [ ] Dynamic extraction using ts-morph
- [ ] MCP resources for documentation
- [ ] MCP prompts for common tasks
- [ ] Integration with playground

## 🤝 Contributing

To add new components or examples to the MCP server:

1. Edit `src/mcp/data/components.ts` for component metadata
2. Edit `src/mcp/data/examples.ts` for code examples
3. Run tests: `npm test -- src/mcp/__tests__/mcp.test.ts`
4. Build: `npm run build`

## 📄 License

MIT

## 🔗 Links

- [Kovax React on npm](https://www.npmjs.com/package/kovax-react)
- [GitHub Repository](https://github.com/MrKamura/kovax-react-ui)
- [MCP Specification](https://modelcontextprotocol.io)
- [Documentation](./README.md)