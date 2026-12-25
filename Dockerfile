# syntax=docker/dockerfile:1
FROM node:22-alpine
ENV NODE_ENV=production
ENV LOCAFACT_UI_MCP_URL=https://locafact.com/ui-mcp
WORKDIR /app
RUN addgroup -S mcp && adduser -S -G mcp mcp
COPY --chown=mcp:mcp package.json index.mjs ./
USER mcp
ENTRYPOINT ["node", "/app/index.mjs"]
