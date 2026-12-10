import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { extractTokens, getTokenByPath } from "./utils/tokenExtractor";
import { examples, searchExamples, getExample } from "./data/examples";
import { getAllComponents } from "./data/components";
import { TokenCategory } from "./types";

// Cache extracted data
let tokensCache: TokenCategory[] | null = null;

function getTokens(): TokenCategory[] {
  if (!tokensCache) {
    tokensCache = extractTokens();
  }
  return tokensCache;
}

/** Server version — keep in sync with `package.json`. */
const SERVER_VERSION = "0.9.0";

// Create MCP server
const server = new Server(
  {
    name: "kovax-react",
    version: SERVER_VERSION,
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "list_components",
        description: "List all available Kovax React components with descriptions and categories",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              description: "Filter by category (e.g., 'Forms', 'Overlays', 'Layout')",
            },
          },
        },
      },
      {
        name: "get_component",
        description: "Get detailed information about a specific component including props, types, and examples",
        inputSchema: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Component name (e.g., 'Button', 'Input', 'Modal')",
            },
          },
          required: ["name"],
        },
      },
      {
        name: "list_tokens",
        description: "List all design tokens (colors, spacing, typography, etc.)",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              description: "Filter by token category (e.g., 'colors', 'spacing', 'shadows')",
            },
          },
        },
      },
      {
        name: "get_token",
        description: "Get a specific design token by path (e.g., 'colors.primary.500', 'spacing.md')",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Token path (e.g., 'colors.primary.500')",
            },
          },
          required: ["path"],
        },
      },
      {
        name: "search_examples",
        description: "Search code examples by query, component name, or tags",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Search query (e.g., 'form', 'button', 'modal')",
            },
          },
          required: ["query"],
        },
      },
      {
        name: "get_example",
        description: "Get a specific code example by name",
        inputSchema: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Example name (e.g., 'login-form', 'basic-button')",
            },
          },
          required: ["name"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "list_components": {
        const category = args?.category as string | undefined;
        const filtered = getAllComponents(category);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                filtered.map((c) => ({
                  name: c.name,
                  description: c.description,
                  category: c.category,
                  entryPoint: c.entryPoint,
                })),
                null,
                2
              ),
            },
          ],
        };
      }

      case "get_component": {
        const componentName = args?.name;
        if (typeof componentName !== "string") {
          return {
            content: [
              {
                type: "text",
                text: "Missing required argument: name",
              },
            ],
            isError: true,
          };
        }

        const component = getAllComponents().find(
          (c) => c.name.toLowerCase() === componentName.toLowerCase()
        );

        if (!component) {
          return {
            content: [
              {
                type: "text",
                text: `Component "${componentName}" not found. Use list_components to see available components.`,
              },
            ],
            isError: true,
          };
        }

        // Get related examples
        const relatedExamples = examples.filter((e) =>
          e.components.includes(component.name)
        );

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ...component,
                  examples: relatedExamples,
                },
                null,
                2
              ),
            },
          ],
        };
      }

      case "list_tokens": {
        const tokens = getTokens();
        const category = args?.category as string | undefined;

        const filtered = category
          ? tokens.filter((t) => t.name.toLowerCase() === category.toLowerCase())
          : tokens;

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(filtered, null, 2),
            },
          ],
        };
      }

      case "get_token": {
        const tokenPath = args?.path;
        if (typeof tokenPath !== "string") {
          return {
            content: [
              {
                type: "text",
                text: "Missing required argument: path",
              },
            ],
            isError: true,
          };
        }

        const token = getTokenByPath(tokenPath);
        if (!token) {
          return {
            content: [
              {
                type: "text",
                text: `Token "${tokenPath}" not found. Use list_tokens to see available tokens.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(token, null, 2),
            },
          ],
        };
      }

      case "search_examples": {
        const query = args?.query;
        if (typeof query !== "string") {
          return {
            content: [
              {
                type: "text",
                text: "Missing required argument: query",
              },
            ],
            isError: true,
          };
        }
        const results = searchExamples(query);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                results.map((e) => ({
                  name: e.name,
                  title: e.title,
                  description: e.description,
                  category: e.category,
                  components: e.components,
                  tags: e.tags,
                })),
                null,
                2
              ),
            },
          ],
        };
      }

      case "get_example": {
        const exampleName = args?.name;
        if (typeof exampleName !== "string") {
          return {
            content: [
              {
                type: "text",
                text: "Missing required argument: name",
              },
            ],
            isError: true,
          };
        }

        const example = getExample(exampleName);

        if (!example) {
          return {
            content: [
              {
                type: "text",
                text: `Example "${exampleName}" not found. Use search_examples to find available examples.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(example, null, 2),
            },
          ],
        };
      }

      default:
        return {
          content: [
            {
              type: "text",
              text: `Unknown tool: ${name}`,
            },
          ],
          isError: true,
        };
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

/** Start the MCP server on stdio (used by the `kovax-react mcp` CLI). */
export async function startKovaxMcpServer(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Kovax MCP server running on stdio");
}