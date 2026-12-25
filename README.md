# LocaFact SaaS Billing UI MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-applecore2002-sketch-saas-billing-ui-mcp-82ca5846/badge.svg)](https://www.tensorblock.co/mcp/servers/github-applecore2002-sketch-saas-billing-ui-mcp-82ca5846)

Production-grade **SaaS billing, subscription & payment edge-case UI flows** (React TSX + Tailwind HTML, zero external UI library dependencies) served directly to **Claude Desktop, Cursor, Windsurf, and MCP clients** via Streamable HTTP MCP or local stdio bridge.

- **Interactive Live Gallery (10 Free Blocks, Zero Signup):** https://locafact.com/ui?utm_source=github_ui_mcp
- **Streamable HTTP MCP Endpoint:** `https://locafact.com/ui-mcp`
- **Unlock All 24 Pro Blocks + 4 Multi-Step Flows ($29 once, no subscription):** https://locafact.com/ui?utm_source=github_ui_mcp#pricing

## Quick Install

```bash
npx -y github:applecore2002-sketch/saas-billing-ui-mcp
```

## Why This Exists

Generic component kits give you hero sections and buttons. They skip the messy billing edge cases where real SaaS products lose revenue:
- Checkout button timeout abort + browser Back-button (`pageshow`) reset + double-submit lock
- Payment-failed dunning banner with grace-period countdown and card-update CTA
- Upgrade/downgrade proration preview modal
- Cancel retention flow (pause 1 month / downgrade / exit survey)
- Invoice history table (paid / refunded / failed / empty / loading states)
- Async webhook vs return-URL verification banner
- Usage quota paywall, refund receipt status, and license-key activation/revocation panel

## Option 1: Remote Streamable HTTP (Zero Local Install)

```json
{
  "mcpServers": {
    "saas-billing-ui": {
      "url": "https://locafact.com/ui-mcp"
    }
  }
}
```

## Option 2: Local Stdio Bridge (Node.js 18+)

```json
{
  "mcpServers": {
    "saas-billing-ui": {
      "command": "npx",
      "args": ["-y", "github:applecore2002-sketch/saas-billing-ui-mcp"]
    }
  }
}
```

Optional environment variable for Pro blocks:
- `LOCAFACT_API_KEY` — Pass your `$29` one-time Pro key to unlock all 24 blocks + 4 multi-step flows.

## MCP Tools (TDQS 1.0 Compliant)

All tools are read-only, non-destructive, idempotent, and annotated with MCP tool hints (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`):

1. **`list_billing_blocks`** — List all 24 billing UI blocks with category (`pricing`, `checkout`, `dunning`, `upgrade`, `retention`, `invoices`, `usage`, `license`) and tier (`all`, `free`, `pro`) filters.
2. **`get_billing_block`** — Retrieve self-contained React TSX and/or HTML+Tailwind source code (`format`: `both` | `react` | `html`) plus explicit edge states handled for a specific block `id`.
3. **`get_billing_flow`** — Retrieve all 4 multi-step SaaS billing flow recipes or step-by-step details and webhook state transitions for a specific `flow_id`.
4. **`audit_billing_ux`** — Deterministic static UX auditor that flags missing timeout guards, bfcache `pageshow` resets, double-submit locks, accessible error alerts, and async webhook states in supplied HTML/JSX/TSX/JS billing code.

## Pricing

- **Free Tier (No Signup):** 10 complete production billing UI blocks + `audit_billing_ux` tool
- **Full Pro Pack:** **$29 once · All 24 blocks + 4 multi-step billing flows · Unlimited commercial projects · No subscription** — https://locafact.com/ui?utm_source=github_ui_mcp#pricing

## License

MIT — see [LICENSE](./LICENSE).
