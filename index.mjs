#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for LocaFact SaaS Billing UI MCP.
 * Connects local MCP clients (Claude Desktop, Cursor, Windsurf, Inspector) to https://locafact.com/ui-mcp.
 */
import readline from 'node:readline';

const MCP_URL = process.env.LOCAFACT_UI_MCP_URL || 'https://locafact.com/ui-mcp';
const API_KEY = process.env.LOCAFACT_API_KEY || '';
let sessionId = null;

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (sessionId) headers['mcp-session-id'] = sessionId;
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  try {
    const res = await fetch(MCP_URL, { method: 'POST', headers, body: JSON.stringify(req) });
    const newSession = res.headers.get('mcp-session-id');
    if (newSession) sessionId = newSession;
    if (res.status === 202 || res.status === 204) return;
    const ct = res.headers.get('content-type') || '';
    const text = await res.text();
    if (!text || req.id === undefined) return;
    if (ct.includes('text/event-stream')) {
      for (const block of text.split(/\r?\n\r?\n/)) {
        const dataLines = block
          .split(/\r?\n/)
          .filter((l) => l.startsWith('data:'))
          .map((l) => l.slice(5).trim());
        if (dataLines.length > 0) {
          const payload = dataLines.join('\n');
          if (payload) process.stdout.write(payload + '\n');
        }
      }
    } else {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (req.id !== undefined) {
      send({
        jsonrpc: '2.0',
        id: req.id,
        error: { code: -32603, message: err?.message || 'Upstream MCP error' },
      });
    }
  }
});
