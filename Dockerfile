# MotionPrompt MCP server — stdio JSON-RPC, zero dependencies, Node 18+
FROM node:22-alpine

WORKDIR /app

COPY mcp/server.mjs ./mcp/server.mjs

# Runs as a stdio MCP server (reads JSON-RPC on stdin, writes on stdout).
ENTRYPOINT ["node", "mcp/server.mjs"]
