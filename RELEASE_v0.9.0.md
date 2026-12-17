# Kovax React v0.9.0 — Release Notes

**Release Date:** 2026-12-10  
**Version:** 0.9.0  
**Previous Version:** 0.8.0

---

## 🎉 Major Feature: MCP Server

Kovax React now includes a **Model Context Protocol (MCP) server** that enables AI assistants to generate accurate Kovax code without hallucinations.

### What is MCP?

MCP is a standard protocol that allows AI assistants (Cursor, Claude, Copilot) to query external data sources. With the Kovax MCP server, AI assistants can:

- Query component metadata (props, types, descriptions)
- Access design tokens (colors, spacing, typography)
- Retrieve code examples
- Generate accurate Kovax code

### Available Tools

| Tool | Description |
|------|-------------|
| `list_components` | List all components with filtering by category |
| `get_component` | Get detailed component info (props, types, examples) |
| `list_tokens` | List all design tokens |
| `get_token` | Get specific token by path |
| `search_examples` | Search code examples |
| `get_example` | Get example by name |

### Quick Start

```bash
# Install
npm install kovax-react

# Run MCP server
npx kovax-react mcp
```

### Configure for AI Assistants

**Cursor** (`~/.cursor/mcp.json`):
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

**Claude Desktop** (`claude_desktop_config.json`):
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

---

## 📦 What's Included

### New Entry Point

- **`kovax-react/mcp`** — MCP server export

### Component Metadata

5 core components with full metadata:

- **Button** — 10 props, 5 variants, icons, loading states
- **Input** — 10 props, validation, masks, floating labels
- **Modal** — 4 props, overlay, focus trap
- **Tooltip** — 2 props, placement options
- **ThemeProvider** — 4 props, dark mode, CSS variables

### Design Tokens

130+ tokens across 12 categories:

- **colors** (50) — primary, secondary, success, warning, error
- **spacing** (11) — xs to 5xl
- **text** (9) — xs to 5xl
- **borderRadius** (9) — none to full
- **shadows** (9) — none to 2xl
- **fontWeights** (9) — thin to black
- **lineHeights** (6) — none to loose
- **letterSpacings** (6) — tighter to widest
- **motion.duration** (5) — instant to slower
- **motion.easing** (5) — linear to bounce
- **zIndices** (12) — hide to tooltip
- **breakpoints** (5) — sm to 2xl

### Code Examples

10 ready-to-use examples:

- basic-button
- button-with-icon
- loading-button
- basic-input
- input-with-error
- login-form
- modal-dialog
- tooltip
- theme-provider
- design-tokens

---

## 🔧 Technical Details

### Dependencies Added

- `@modelcontextprotocol/sdk` — Official MCP SDK for TypeScript
- `ts-morph` — TypeScript AST parsing (for future dynamic extraction)
- `zod` — Runtime type validation

### Bundle Size

- **ESM:** 21.29 KB
- **CJS:** 21.42 KB
- **Types:** 1.47 KB

The MCP server is a separate entry point and doesn't affect the main bundle.

### Architecture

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
    └── tokenExtractor.ts # Token extraction
```

---

## 📚 Documentation

### New Documentation

- **`docs/MCP.md`** — Complete MCP server documentation
- **`MCP_IMPLEMENTATION.md`** — Implementation summary

### Updated Documentation

- **`README.md`** — Added MCP server to features and documentation table
- **`CHANGELOG.md`** — Added v0.9.0 release notes

---

## ✅ Testing

All tests passing:

```bash
npm test -- src/mcp/__tests__/mcp.test.ts
```

**Results:**
- 6 tests passed
- Component metadata extraction ✅
- Token extraction ✅
- Example search ✅
- Example retrieval ✅

---

## 🚀 Usage Examples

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
import { colors, themeToken } from "kovax-react";

<div style={{
  backgroundColor: colors.primary[500],
  padding: themeToken("spacing.md"),
  borderRadius: themeToken("borderRadius.md"),
}}>
  Card content
</div>
```

---

## 🎯 Benefits

1. **AI-Friendly** — Cursor, Claude, Copilot can generate accurate Kovax code
2. **Fewer Hallucinations** — AI gets exact types and props
3. **Competitive Advantage** — Mantine/Chakra don't have quality MCP support
4. **Easy Integration** — Single export, doesn't affect main bundle
5. **Future-Proof** — Standards-based protocol for AI integration

---

## 🔄 Migration from v0.8.0

No breaking changes. Simply update:

```bash
npm install kovax-react@0.9.0
```

The MCP server is optional and doesn't affect existing code.

---

## 🐛 Known Issues

None.

---

## 🔮 What's Next

Future enhancements planned:

- [ ] Expand component metadata to all 40+ components
- [ ] Dynamic extraction using ts-morph
- [ ] MCP resources for documentation
- [ ] MCP prompts for common tasks
- [ ] Integration with playground

---

## 🙏 Acknowledgments

Thanks to the MCP specification team for creating a standard protocol for AI integration.

---

## 📄 License

MIT

---

## 🔗 Links

- [npm Package](https://www.npmjs.com/package/kovax-react)
- [GitHub Repository](https://github.com/MrKamura/kovax-react-ui)
- [MCP Specification](https://modelcontextprotocol.io)
- [Documentation](./docs/MCP.md)
- [Changelog](./CHANGELOG.md)