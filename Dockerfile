# MCP runtime image for Glama / local Docker introspection.
# Builds from this repo and starts the UI catalog server on stdio.
FROM node:20-alpine

LABEL org.opencontainers.image.source="https://github.com/MrKamura/kovax"
LABEL org.opencontainers.image.description="kovax-react MCP — component/token/example catalog for AI assistants"
LABEL io.modelcontextprotocol.server.name="io.github.MrKamura/kovax-react"

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev \
  && npm cache clean --force

COPY dist ./dist
COPY docs/MCP.md ./docs/MCP.md

ENV NODE_ENV=production

ENTRYPOINT ["node", "dist/cli.js", "mcp"]
