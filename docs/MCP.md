# Kovax MCP Server

**MCP (Model Context Protocol) server** for Kovax React library. Enables AI assistants (Cursor, Claude, Copilot) to query component information, design tokens, and code examples — generating accurate Kovax code without hallucinations.

## 🚀 Quick Start

### Installation

```bash
npm install kovax-react
```

### Run the server

```bash
npx kovax-react mcp
```

### Configure for AI assistants

#### Cursor

Add to your MCP settings (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "kovax": {
      "command": "npx",
      "args": ["kovax-react", "mcp"]
    }
  }
}
```

#### Claude Desktop

Add to your Claude config (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "kovax": {
      "command": "npx",
      "args": ["kovax-react", "mcp"]
    }
  }
}
```

## 📚 Available Tools

### `list_components`

List all available Kovax React components with descriptions and categories.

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

### Components (5 core components)

| Component | Category | Props | Description |
|-----------|----------|-------|-------------|
| **Button** | Actions | 10 | Variants, loading states, icons |
| **Input** | Forms | 10 | Validation, masks, floating labels |
| **Modal** | Overlays | 4 | Overlay, focus trap |
| **Tooltip** | Overlays | 2 | Placement options |
| **ThemeProvider** | Theme | 4 | Dark mode, CSS variables |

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

## 📊 Bundle Size

- **ESM:** 21.29 KB
- **CJS:** 21.42 KB
- **Types:** 1.47 KB

The MCP server is a separate entry point and doesn't affect the main bundle size.

## 🔒 Dependencies

- `@modelcontextprotocol/sdk` — Official MCP SDK (runtime dependency)
- `zod` — required peer of the MCP SDK (runtime dependency)
- `ts-morph` — devDependency only. `src/mcp/utils/dynamicExtractor.ts` parses this repo in tests. It is not exported from `kovax-react/mcp`, and the published server reads the static catalog in `data/components.ts`.

## 🚧 Future Enhancements

- [ ] Expand component metadata to all 40+ components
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
- [GitHub Repository](https://github.com/MrKamura/kovax)
- [MCP Specification](https://modelcontextprotocol.io)
- [Documentation](./README.md)