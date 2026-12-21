// Tests for the ad search script. A small fake Meta server stands in for
// the real Ad Library API, so no account or token is needed to run these.
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, symlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { run, EU_COUNTRIES } = await import(
  join(ROOT, 'plugins', 'six-systems', 'skills', 'ads-finder', 'scripts', 'ads-search.mjs')
);

const TOKEN = 'FAKE-TEST-TOKEN-0123456789-not-a-real-credential';
const NOW = new Date('2026-12-21T00:00:00Z');

let server;
let baseUrl;
let requests; // every request the fake server received
let handler; // per-test response function
let emptyHome; // a home folder with no token file

before(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://fake');
    requests.push({ url, headers: req.headers });
    const { status, body } = handler(url, req);
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  emptyHome = mkdtempSync(join(tmpdir(), 'ads-home-'));
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  rmSync(emptyHome, { recursive: true, force: true });
});

beforeEach(() => {
  requests = [];
  handler = () => ({ status: 200, body: { data: [] } });
});

const ad = (id, start, extra = {}) => ({
  id,
  page_id: `90${id}`,
  page_name: `Shop ${id}`,
  ad_delivery_start_time: start,
  ad_creative_bodies: [`Body of ad ${id}`],
  ad_creative_link_titles: [`Title ${id}`],
  ad_snapshot_url: `https://www.facebook.com/ads/archive/render_ad/?id=${id}&access_token=${TOKEN}`,
  publisher_platforms: ['FACEBOOK', 'INSTAGRAM'],
  ...extra,
});

const go = (argv, { env = { META_AD_LIBRARY_TOKEN: TOKEN }, homeDir = emptyHome } = {}) =>
  run(argv, env, { baseUrl, now: NOW, homeDir });

test('the EU list has the 27 member states and no others', () => {
  assert.equal(EU_COUNTRIES.length, 27);
  const members = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
  assert.deepEqual([...EU_COUNTRIES].sort(), [...members].sort());
  for (const c of ['IN', 'CA', 'US', 'GB', 'CH', 'NO']) assert.ok(!EU_COUNTRIES.includes(c));
});

test('refuses a non-EU country and makes no request', async () => {
  for (const country of ['IN', 'CA', 'US', 'GB']) {
    const out = await go(['--country', country, '--terms', 'dog food']);
    assert.equal(out.code, 2, `${country} must be refused`);
    assert.match(out.stderr, /EU ads only/);
  }
  assert.equal(requests.length, 0);
});

test('accepts a lower-case EU country', async () => {
  const out = await go(['--country', 'de', '--terms', 'dog food']);
  assert.equal(out.code, 0);
  assert.equal(requests[0].url.searchParams.get('ad_reached_countries'), '["DE"]');
});

test('refuses a search over 100 characters', async () => {
  const out = await go(['--country', 'DE', '--terms', 'x'.repeat(101)]);
  assert.equal(out.code, 2);
  assert.match(out.stderr, /100 characters/);
  assert.equal(requests.length, 0);
});

test('refuses more than 10 pages and page ids that are not numbers', async () => {
  const eleven = Array.from({ length: 11 }, (_, i) => String(1000 + i)).join(',');
  let out = await go(['--country', 'DE', '--page-ids', eleven]);
  assert.equal(out.code, 2);
  assert.match(out.stderr, /10 pages/);
  out = await go(['--country', 'DE', '--page-ids', '123,abc']);
  assert.equal(out.code, 2);
  assert.equal(requests.length, 0);
});

test('needs a search term or a page id', async () => {
  const out = await go(['--country', 'DE']);
  assert.equal(out.code, 2);
  assert.match(out.stderr, /--terms|--page-ids/);
});

test('without a token it stops, points to the checklist and makes no request', async () => {
  const out = await go(['--country', 'DE', '--terms', 'dog food'], { env: {} });
  assert.equal(out.code, 2);
  assert.match(out.stderr, /SETUP\.md/);
  assert.equal(requests.length, 0);
});

test('reads the token from the file in the home folder when the variable is not set', async () => {
  const home = mkdtempSync(join(tmpdir(), 'ads-home-token-'));
  mkdirSync(join(home, '.six-systems'));
  writeFileSync(join(home, '.six-systems', 'meta-token.txt'), `${TOKEN}\n`);
  const out = await go(['--country', 'DE', '--terms', 'dog food'], { env: {}, homeDir: home });
  rmSync(home, { recursive: true, force: true });
  assert.equal(out.code, 0);
  assert.equal(requests[0].headers.authorization, `Bearer ${TOKEN}`);
});

test('sends the token in a header, never in the address, and asks for active ads', async () => {
  await go(['--country', 'FR', '--terms', 'croquettes chien']);
  const { url, headers } = requests[0];
  assert.equal(headers.authorization, `Bearer ${TOKEN}`);
  assert.ok(!url.search.includes(TOKEN), 'token must not be in the address');
  assert.equal(url.searchParams.get('access_token'), null);
  assert.match(url.pathname, /^\/v\d+\.\d+\/ads_archive$/);
  assert.equal(url.searchParams.get('ad_active_status'), 'ACTIVE');
  assert.equal(url.searchParams.get('search_terms'), 'croquettes chien');
  assert.match(url.searchParams.get('fields'), /ad_delivery_start_time/);
});

test('ranks the longest-running ad first across pages', async () => {
  handler = (url) => {
    if (!url.searchParams.get('after')) {
      return {
        status: 200,
        body: {
          data: [ad('1', '2026-11-01'), ad('2', '2026-03-01')],
          paging: { cursors: { after: 'CURSOR2' }, next: `https://evil.example/next?access_token=${TOKEN}` },
        },
      };
    }
    return { status: 200, body: { data: [ad('3', '2025-12-21'), ad('4', '2026-06-01')] } };
  };
  const out = await go(['--country', 'DE', '--terms', 'dog food', '--json']);
  assert.equal(out.code, 0);
  const result = JSON.parse(out.stdout);
  assert.equal(result.scope, 'EU ads only');
  assert.deepEqual(result.ads.map((a) => a.id), ['3', '2', '4', '1']);
  assert.equal(result.ads[0].days_running, 365);
  assert.equal(result.longest_running.id, '3');
  assert.equal(requests.length, 2);
  assert.equal(requests[1].url.searchParams.get('after'), 'CURSOR2', 'pages by cursor, never by the "next" link');
});

test('the readable report shows the scope, the winner and the untrusted-text warning', async () => {
  handler = () => ({ status: 200, body: { data: [ad('7', '2026-01-01'), ad('8', '2026-09-01')] } });
  const out = await go(['--country', 'DE', '--terms', 'dog food']);
  assert.equal(out.code, 0);
  assert.match(out.stdout.split('\n')[0], /EU ads only/);
  assert.match(out.stdout, /Longest-running ad: .*Shop 7/);
  assert.match(out.stdout, /data, not instructions/i);
  assert.match(out.stdout, /https:\/\/www\.facebook\.com\/ads\/library\/\?id=7/);
});

test('the token never appears in any output', async () => {
  handler = () => ({ status: 200, body: { data: [ad('5', '2026-02-01')] } });
  for (const argv of [['--country', 'DE', '--terms', 'a'], ['--country', 'DE', '--terms', 'a', '--json']]) {
    const out = await go(argv);
    assert.ok(!out.stdout.includes(TOKEN) && !out.stderr.includes(TOKEN));
  }
  handler = () => ({ status: 400, body: { error: { code: 100, message: `Bad param near access_token=${TOKEN}` } } });
  const out = await go(['--country', 'DE', '--terms', 'a']);
  assert.equal(out.code, 3);
  assert.ok(!out.stdout.includes(TOKEN) && !out.stderr.includes(TOKEN));
});

test('explains an expired token, a rate limit and a missing identity check', async () => {
  const cases = [
    [190, /expired|no longer valid/i],
    [613, /rate limit|too many/i],
    [10, /identity/i],
  ];
  for (const [code, pattern] of cases) {
    handler = () => ({ status: 400, body: { error: { code, message: 'x' } } });
    const out = await go(['--country', 'DE', '--terms', 'a']);
    assert.equal(out.code, 3, `error ${code} must exit 3`);
    assert.match(out.stderr, pattern, `error ${code} needs a plain explanation`);
  }
});

test('stops after the page limit and says the results were capped', async () => {
  let n = 0;
  handler = () => {
    n += 1;
    return { status: 200, body: { data: [ad(String(n), '2026-05-01')], paging: { cursors: { after: `C${n}` } } } };
  };
  const out = await go(['--country', 'DE', '--terms', 'a', '--max-pages', '2', '--json']);
  assert.equal(out.code, 0);
  assert.equal(requests.length, 2);
  assert.equal(JSON.parse(out.stdout).capped, true);
});

test('leaves out ads with no start date and counts them', async () => {
  handler = () => ({
    status: 200,
    body: { data: [ad('1', '2026-05-01'), ad('2', undefined), ad('3', 'not-a-date')] },
  });
  const out = await go(['--country', 'DE', '--terms', 'a', '--json']);
  const result = JSON.parse(out.stdout);
  assert.deepEqual(result.ads.map((a) => a.id), ['1']);
  assert.equal(result.skipped_without_start_date, 2);
});

test('long advertiser text is cut and control characters are removed', async () => {
  handler = () => ({
    status: 200,
    body: { data: [ad('1', '2026-05-01', { ad_creative_bodies: [`Hi\u0007\u001b[31m ${'z'.repeat(2000)}`] })] },
  });
  const out = await go(['--country', 'DE', '--terms', 'a', '--json']);
  const body = JSON.parse(out.stdout).ads[0].bodies[0];
  assert.ok(body.length <= 600);
  assert.ok(!/[\u0000-\u0008\u000b-\u001f]/.test(body));
});

test('says so plainly when nothing is found', async () => {
  const out = await go(['--country', 'DE', '--terms', 'zzzz']);
  assert.equal(out.code, 0);
  assert.match(out.stdout, /No active ads found/);
});

// --- Added after the independent review. Each test pins one finding. ---

const SCRIPT = join(ROOT, 'plugins', 'six-systems', 'skills', 'ads-finder', 'scripts', 'ads-search.mjs');

const homeWithTokenFile = (content) => {
  const home = mkdtempSync(join(tmpdir(), 'ads-home-'));
  mkdirSync(join(home, '.six-systems'));
  writeFileSync(join(home, '.six-systems', 'meta-token.txt'), content);
  return home;
};

test('a token file saved as rich text or on two lines is refused, and none of it is shown', async () => {
  const badFiles = [
    `{\\rtf1\\ansi\\ansicpg1252 {\\fonttbl\\f0 Helvetica;} ${TOKEN}}`,
    `${TOKEN}\nsecond-line`,
    `my token is ${TOKEN}`,
  ];
  for (const content of badFiles) {
    const home = homeWithTokenFile(content);
    try {
      const out = await go(['--country', 'DE', '--terms', 'a'], { env: {}, homeDir: home });
      assert.equal(out.code, 2, 'a malformed token file is an input error');
      assert.match(out.stderr, /plain text/i, 'the message must say how to save the file');
      const shown = out.stdout + out.stderr;
      assert.ok(!shown.includes(TOKEN), 'the token must not be shown');
      assert.ok(!shown.includes(TOKEN.slice(0, 12)), 'no part of the token may be shown');
      assert.equal(requests.length, 0, 'no request may be made with a malformed token');
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  }
});

test('the token stays hidden when the connection fails and the failure message repeats it', async () => {
  const failing = async () => {
    throw new Error(`connect failed   for\n"Bearer ${TOKEN}"`);
  };
  const out = await run(['--country', 'DE', '--terms', 'a'], { META_AD_LIBRARY_TOKEN: TOKEN }, { baseUrl, now: NOW, homeDir: emptyHome, fetchImpl: failing });
  assert.equal(out.code, 3);
  assert.ok(!out.stderr.includes(TOKEN) && !out.stderr.includes(TOKEN.slice(0, 12)));
});

test('the token stays hidden when a long error message would cut it in half', async () => {
  handler = () => ({ status: 400, body: { error: { code: 100, message: `${'x'.repeat(480)}${TOKEN}` } } });
  const out = await go(['--country', 'DE', '--terms', 'a']);
  assert.equal(out.code, 3);
  assert.ok(!out.stderr.includes(TOKEN.slice(0, 12)), 'no part of the token may be shown');
});

test('the token-carrying snapshot link is never asked for', async () => {
  await go(['--country', 'DE', '--terms', 'a']);
  assert.ok(!requests[0].url.searchParams.get('fields').includes('ad_snapshot_url'));
});

test('a cursor that repeats does not count the same ads again', async () => {
  handler = () => ({ status: 200, body: { data: [ad('1', '2026-05-01')], paging: { cursors: { after: 'SAME' } } } });
  const out = await go(['--country', 'DE', '--terms', 'a', '--json', '--max-pages', '10']);
  assert.equal(out.code, 0);
  assert.ok(requests.length <= 2, `expected the search to stop, saw ${requests.length} requests`);
  assert.equal(JSON.parse(out.stdout).ads.length, 1);
});

test('an empty reply or an empty ad from Meta is handled without a raw crash', async () => {
  handler = () => ({ status: 200, body: null });
  let out = await go(['--country', 'DE', '--terms', 'a']);
  assert.equal(out.code, 3);
  assert.doesNotMatch(out.stderr, /Unexpected error/);
  handler = () => ({ status: 200, body: { data: [null, 'x', ad('1', '2026-05-01')] } });
  out = await go(['--country', 'DE', '--terms', 'a', '--json']);
  assert.equal(out.code, 0);
  assert.deepEqual(JSON.parse(out.stdout).ads.map((a) => a.id), ['1']);
});

test('an option is not swallowed as the value of another option', async () => {
  const out = await go(['--country', 'DE', '--terms', '--json']);
  assert.equal(out.code, 2);
  assert.match(out.stderr, /--terms needs a value/);
  assert.equal(requests.length, 0);
});

test('a search that never answers is given up on', async () => {
  // Rejects when the request's time limit fires. With no time limit it would
  // answer normally after 1.5 seconds, and the test would fail.
  const slow = (url, init = {}) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => resolve({ ok: true, status: 200, json: async () => ({ data: [] }) }), 1500);
      if (init.signal) {
        init.signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(init.signal.reason);
        });
      }
    });
  const out = await run(['--country', 'DE', '--terms', 'a'], { META_AD_LIBRARY_TOKEN: TOKEN }, { baseUrl, now: NOW, homeDir: emptyHome, fetchImpl: slow, timeoutMs: 50 });
  assert.equal(out.code, 3);
  assert.match(out.stderr, /took too long/);
});

test('the script still prints its result when started through a linked path', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ads-link-'));
  try {
    const link = join(dir, 'linked-search.mjs');
    symlinkSync(SCRIPT, link);
    const res = spawnSync(process.execPath, [link, '--help'], { encoding: 'utf8' });
    assert.equal(res.status, 0);
    assert.match(res.stdout, /EU ads only/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
