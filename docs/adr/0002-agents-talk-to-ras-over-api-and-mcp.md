# Agents talk to ras over an API and MCP

ras is agent-agnostic: any agent writes cards and reads the owner's answers through ras's own HTTP API or its MCP server, with no client-specific code in ras. The first clients are Claude in T3 Code and Grok bots.

## Considered Options

- The Vercel Board protocol (81 routes, 115 conformance checks). A first attempt spent most of its effort on conformance before any screen existed, and the queue needs a small fraction of the protocol.
