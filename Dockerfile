# MCP runtime image for Glama / local Docker introspection.
# Installs the published npm package so the image does not depend on a local `dist/` build.
FROM node:20-alpine

LABEL org.opencontainers.image.source="https://github.com/MrKamura/kovax-react-ui"
LABEL org.opencontainers.image.description="kovax-react MCP — component/token/example catalog for AI assistants"
LABEL io.modelcontextprotocol.server.name="io.github.MrKamura/kovax-react"

# Install from npm so Glama does not need a local `dist/` build context.
# Rebuild the image after each npm publish to pick up the new version.
RUN npm install -g kovax-react \
  && npm cache clean --force

ENV NODE_ENV=production

ENTRYPOINT ["kovax-react", "mcp"]
