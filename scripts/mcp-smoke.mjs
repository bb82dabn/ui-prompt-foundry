#!/usr/bin/env node
// Protocol smoke test for the bundled MCP server.
// Usage: node scripts/mcp-smoke.mjs [path-to-server.js]
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const serverPath = resolve(
  process.argv[2] ?? resolve(here, '..', 'dist-mcp', 'server.js'),
);

if (!existsSync(serverPath)) {
  console.error(`MCP server not found at ${serverPath}. Run "npm run build" first.`);
  process.exit(1);
}

const child = spawn(process.execPath, [serverPath], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env, NO_COLOR: '1' },
});

let buffer = '';
let nextId = 0;
const pending = new Map();
let stderr = '';

child.stderr.on('data', (chunk) => {
  stderr += chunk.toString();
});

child.stdout.on('data', (chunk) => {
  buffer += chunk.toString();
  let newline;
  while ((newline = buffer.indexOf('\n')) >= 0) {
    const line = buffer.slice(0, newline).trim();
    buffer = buffer.slice(newline + 1);
    if (!line) continue;
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      continue;
    }
    if (message.id != null && pending.has(message.id)) {
      const { resolve: done, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else done(message);
    }
  }
});

function request(method, params, timeoutMs = 20000) {
  const id = ++nextId;
  const payload = { jsonrpc: '2.0', id, method, params };
  child.stdin.write(`${JSON.stringify(payload)}\n`);
  return new Promise((done, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Timed out waiting for ${method}`));
    }, timeoutMs);
    pending.set(id, {
      resolve: (value) => {
        clearTimeout(timer);
        done(value);
      },
      reject: (error) => {
        clearTimeout(timer);
        reject(error);
      },
    });
  });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  const init = await request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'ui-prompt-foundry-smoke', version: '1.0.0' },
  });
  assert(init.result?.serverInfo?.name === 'ui-prompt-foundry', 'unexpected server name');
  child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);

  const tools = await request('tools/list', {});
  const names = (tools.result?.tools ?? []).map((tool) => tool.name).sort();
  const expected = ['generate_prompt', 'list_options', 'list_presets', 'recommend_presets'];
  assert(
    JSON.stringify(names) === JSON.stringify(expected),
    `expected tools ${expected.join(', ')}, got ${names.join(', ')}`,
  );

  const generated = await request('tools/call', {
    name: 'generate_prompt',
    arguments: {
      presetId: 'premium-landing-conversion',
      task: 'a landing page for a calm productivity app',
      outputMode: 'paragraph',
    },
  });
  const prompt = generated.result?.content?.[0]?.text ?? '';
  assert(prompt.length > 1000, 'generate_prompt returned an unexpectedly short prompt');

  const recommended = await request('tools/call', {
    name: 'recommend_presets',
    arguments: { task: 'premium real estate landing page', limit: 3 },
  });
  const payload = JSON.parse(recommended.result?.content?.[0]?.text ?? '{}');
  assert(Array.isArray(payload.recommendations), 'recommend_presets did not return recommendations');
  assert(payload.recommendations.length > 0, 'recommend_presets returned no recommendations');

  console.log(`MCP smoke test passed: ${names.length} tools, ${prompt.length} char prompt, ${payload.recommendations.length} recommendations.`);
} catch (error) {
  console.error(`MCP smoke test failed: ${error.message}`);
  if (stderr.trim()) console.error(stderr.trim());
  process.exitCode = 1;
} finally {
  child.kill();
}
