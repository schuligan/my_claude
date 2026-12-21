#!/usr/bin/env node
// Simulation stand-in for Meta. Starts a local fake Ad Library server that
// returns fixtures/ads.json, then runs the kit's real search script against it.
// Use it exactly like the real script: node run-search.mjs --country DE --terms "hundefutter"
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from '../../../plugins/six-systems/skills/ads-finder/scripts/ads-search.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ads = JSON.parse(readFileSync(join(here, 'ads.json'), 'utf8'));
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ data: ads.data }));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const home = mkdtempSync(join(tmpdir(), 'sim-ads-home-'));
try {
  const result = await run(
    process.argv.slice(2),
    { META_AD_LIBRARY_TOKEN: 'SIMULATED-TOKEN-not-a-real-credential' },
    { baseUrl: `http://127.0.0.1:${server.address().port}`, now: new Date('2026-12-21T06:00:00Z'), homeDir: home },
  );
  if (result.stdout) console.log(result.stdout);
  if (result.stderr) console.error(result.stderr);
  process.exitCode = result.code;
} finally {
  rmSync(home, { recursive: true, force: true });
  await new Promise((resolve) => server.close(resolve));
}
