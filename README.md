# LocaFact SaaS Billing UI MCP

[![Listed in Awesome MCP Servers](https://sagargupta.online/awesome-mcp-servers/badge.svg)](https://github.com/Sagargupta16/awesome-mcp-servers)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-applecore2002-sketch-saas-billing-ui-mcp-82ca5846/badge.svg)](https://www.tensorblock.co/mcp/servers/github-applecore2002-sketch-saas-billing-ui-mcp-82ca5846)

Production-grade **SaaS billing, subscription & payment edge-case UI flows** (React TSX + Tailwind HTML, zero external UI library dependencies) served directly to **Claude Desktop, Claude Code, Cursor, Windsurf, and MCP clients** via Streamable HTTP MCP or local stdio bridge.

- **Interactive Live Gallery (10 Free Blocks, Zero Signup):** https://locafact.com/ui?utm_source=github_ui_mcp&utm_medium=readme&utm_campaign=repo_topfold
- **Streamable HTTP MCP Endpoint:** `https://locafact.com/ui-mcp`
- **Glama MCP Directory Listing:** https://glama.ai/mcp/servers/applecore2002-sketch/saas-billing-ui-mcp
- **Unlock All 24 Pro Blocks + 4 Multi-Step Flows ($29 once, no subscription):** https://locafact.com/ui?utm_source=github_ui_mcp&utm_medium=readme&utm_campaign=repo_topfold#pricing

## Zero-Key `curl` Quickstart (No Account Required)

Inspect all 4 multi-step billing flow recipes (`self-serve-upgrade`, `failed-payment-recovery`, `cancel-and-winback`, `enterprise-procurement`) or fetch the `self-serve-upgrade` flow with zero API key:

```bash
curl -sS -X POST https://locafact.com/ui-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_billing_flow","arguments":{"flow_id":"self-serve-upgrade"}}}'
```

Audit any checkout or pricing JSX/HTML snippet for missing timeout guards, `bfcache` Back-button resets, double-submit locks, or accessible error regions:

```bash
curl -sS -X POST https://locafact.com/ui-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"audit_billing_ux","arguments":{"code":"<button onClick={() => fetch(\"/api/checkout\")}>Subscribe</button>"}}}'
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

### Claude Code

```bash
claude mcp add --transport http saas-billing-ui https://locafact.com/ui-mcp
```

### Claude Desktop, Cursor & Windsurf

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

```bash
npx -y github:applecore2002-sketch/saas-billing-ui-mcp
```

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
3. **`get_billing_flow`** — Retrieve the index of all 4 multi-step SaaS billing flow recipes or step-by-step details and unlocked React TSX / HTML code for `self-serve-upgrade`, `failed-payment-recovery`, `cancel-and-winback`, or `enterprise-procurement`.
4. **`audit_billing_ux`** — Deterministic static UX auditor that flags missing timeout guards, bfcache `pageshow` resets, double-submit locks, accessible error alerts, and async webhook states in supplied HTML/JSX/TSX/JS billing code.

## Pricing & Scope

- **Free Tier (No Signup):** 10 complete production billing UI blocks, free steps inside `get_billing_flow`, and `audit_billing_ux`
- **Full Pro Pack:** **$29 one-time · All 24 blocks + 4 multi-step billing flows · Unlimited commercial projects · No subscription · 14-day refund policy** — https://locafact.com/ui?utm_source=github_ui_mcp#pricing
- **Honest Boundaries:** Provides frontend UI components, state transitions, and static UX audits only; does not process payments, handle tax compliance, or provide legal advice.

## License

MIT — see [LICENSE](./LICENSE).
