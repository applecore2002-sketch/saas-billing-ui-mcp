# LocaFact SaaS Billing UI MCP

Production-grade **SaaS billing, subscription & payment edge-case UI flows** (React TSX + Tailwind HTML, zero external UI library dependencies) served directly to **Claude Desktop, Cursor, Windsurf, and Codex** via Streamable HTTP MCP.

- **Interactive Live Gallery (10 Free Blocks, Zero Signup):** https://locafact.com/ui?utm_source=github_ui_mcp
- **Streamable HTTP MCP Endpoint:** `https://locafact.com/ui-mcp`
- **Unlock All 24 Pro Blocks + 4 Multi-Step Flows ($29 once, no subscription):** https://locafact.com/ui?utm_source=github_ui_mcp#pricing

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

## MCP Tools

1. **`list_billing_blocks`** — Browse all 24 billing UI blocks by category (`pricing`, `checkout`, `dunning`, `upgrade`, `retention`, `invoices`, `usage`, `license`) and tier (`free` / `pro`).
2. **`get_billing_block`** — Retrieve self-contained React TSX and/or HTML+Tailwind source code + explicit edge states handled.
3. **`get_billing_flow`** — Retrieve multi-step SaaS billing flow recipes with webhook state transitions.
4. **`audit_billing_ux`** — Static UX auditor that flags missing timeout guards, bfcache resets, double-submit locks, dunning banners, and accessible error alerts in your billing code.

## Pricing

- **Free Tier (No Signup):** 10 complete production billing UI blocks + `audit_billing_ux` tool
- **Full Pro Pack:** **$29 once · All 24 blocks + 4 multi-step billing flows · Unlimited commercial projects · No subscription** — https://locafact.com/ui?utm_source=github_ui_mcp#pricing
