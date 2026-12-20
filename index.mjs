#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for LocaFact SaaS Billing UI MCP.
 * Connects local MCP clients (Claude Desktop, Cursor, Windsurf, Codex) to https://locafact.com/ui-mcp.
 */
import readline from 'node:readline';

const MCP_URL = process.env.LOCAFACT_UI_MCP_URL || 'https://locafact.com/ui-mcp';
const API_KEY = process.env.LOCAFACT_API_KEY || '';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n');
    return;
  }
  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  try {
    const res = await fetch(MCP_URL, { method: 'POST', headers, body: JSON.stringify(req) });
    const text = await res.text();
    if (text && req.id !== undefined) process.stdout.write(text.trim() + '\n');
  } catch (err) {
    if (req.id !== undefined) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: '2.0', id: req.id, error: { code: -32603, message: err.message || 'Upstream MCP error' } }) + '\n'
      );
    }
  }
});
