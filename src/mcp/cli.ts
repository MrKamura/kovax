#!/usr/bin/env node
import { startKovaxMcpServer } from "./server";

const command = process.argv[2];

if (command && command !== "mcp" && command !== "--help" && command !== "-h") {
  console.error(`Unknown command: ${command}`);
  console.error("Usage: kovax-react mcp");
  process.exit(1);
}

if (command === "--help" || command === "-h") {
  console.error("Usage: kovax-react mcp");
  console.error("Starts the Kovax React MCP server on stdio.");
  process.exit(0);
}

startKovaxMcpServer().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
