// Fails if anything that looks like a real key, token or password is in the repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules']);

// Each pattern is the shape of a real credential. Placeholders such as
// YOUR_API_KEY do not match any of them.
const PATTERNS = [
  ['Anthropic API key', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['Meta access token', /\bEAA[A-Za-z0-9]{30,}/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ['Stripe live key', /\bsk_live_[A-Za-z0-9]{16,}/],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}/],
  ['Private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Instantly connector link with a key in it', /mcp\.instantly\.ai\/mcp\/[A-Za-z0-9_-]{20,}/],
  ['Netlify token', /\bnfp_[A-Za-z0-9]{30,}/],
];

function* files(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* files(full);
    else yield full;
  }
}

test('no keys, tokens or passwords are committed', () => {
  const hits = [];
  for (const file of files(ROOT)) {
    const text = readFileSync(file, 'utf8');
    for (const [label, pattern] of PATTERNS) {
      if (pattern.test(text)) hits.push(`${relative(ROOT, file)}: ${label}`);
    }
  }
  assert.deepEqual(hits, [], 'possible secrets found');
});

test('.gitignore keeps local secret and deploy files out of the repo', () => {
  const ignore = readFileSync(join(ROOT, '.gitignore'), 'utf8');
  for (const line of ['.env', '.netlify', 'meta-token.txt']) {
    assert.ok(ignore.split('\n').some((l) => l.trim() === line || l.trim() === `${line}/`), `.gitignore must list ${line}`);
  }
});

// The repo is public. Links into a private workspace are dead ends for
// readers and say more than the page should.
test('no links into a private workspace are committed', () => {
  const privateLink = new RegExp('claude\\.ai/(artifact|code|chat|project|share)|session_0[0-9A-Za-z]{10,}');
  const hits = [];
  for (const file of files(ROOT)) {
    if (privateLink.test(readFileSync(file, 'utf8'))) hits.push(relative(ROOT, file));
  }
  assert.deepEqual(hits, [], 'private workspace links found');
});
