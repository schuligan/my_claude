// Structure and safeguard tests.
// These read the repo as plain files. They fail if a skill, a checklist,
// a status label or a safety rule goes missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN = join(ROOT, 'plugins', 'six-systems');
const SKILLS = join(PLUGIN, 'skills');

// The six systems. `status` is the label viewers see.
// `customerFacing` systems talk to the business's customers.
// `unattended` systems have a scheduled run with nobody watching.
const SYSTEMS = [
  { dir: 'whatsapp-agent', number: 1, status: 'Advanced', customerFacing: true, unattended: false },
  { dir: 'maps-to-site', number: 2, status: 'Weekend-ready', customerFacing: false, unattended: false },
  { dir: 'voice-receptionist', number: 3, status: 'Advanced', customerFacing: true, unattended: false },
  { dir: 'ads-finder', number: 4, status: 'Weekend-ready', customerFacing: false, unattended: false },
  { dir: 'cold-email', number: 5, status: 'Weekend-ready', customerFacing: false, unattended: true },
  { dir: 'morning-brief', number: 6, status: 'Weekend-ready', customerFacing: false, unattended: true },
];
const ALL_SKILLS = ['start', ...SYSTEMS.map((s) => s.dir)];

const read = (...parts) => readFileSync(join(...parts), 'utf8');

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(m, 'file must start with YAML frontmatter');
  const fields = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2].trim();
  }
  return { fields, body: text.slice(m[0].length) };
}

// Returns the text of a "## Heading" section, up to the next "## " heading.
function section(text, heading) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.trim().toLowerCase() === `## ${heading}`.toLowerCase());
  if (start === -1) return null;
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end === -1) end = lines.length;
  return lines.slice(start + 1, end).join('\n');
}

test('marketplace and plugin manifests agree', () => {
  const market = JSON.parse(read(ROOT, '.claude-plugin', 'marketplace.json'));
  const plugin = JSON.parse(read(PLUGIN, '.claude-plugin', 'plugin.json'));
  assert.equal(market.name, 'six-claude-systems');
  assert.ok(market.owner && market.owner.name, 'marketplace needs an owner name');
  assert.equal(market.plugins.length, 1, 'parts budget: exactly one plugin');
  const entry = market.plugins[0];
  assert.equal(entry.name, 'six-systems');
  assert.equal(plugin.name, entry.name, 'entry name and manifest name must match');
  assert.ok(!entry.source.includes('..'), 'source must not leave the repo');
  assert.ok(existsSync(join(ROOT, entry.source)), 'plugin source folder must exist');
  assert.ok(plugin.description && plugin.version, 'plugin needs a description and a version');
});

test('the plugin holds exactly the seven planned skills and nothing Cowork refuses', () => {
  const found = readdirSync(SKILLS).filter((d) => statSync(join(SKILLS, d)).isDirectory()).sort();
  assert.deepEqual(found, [...ALL_SKILLS].sort());
  assert.ok(!existsSync(join(PLUGIN, 'bin')), 'a top-level bin/ folder makes Cowork refuse the plugin');
  assert.ok(!existsSync(join(PLUGIN, '.mcp.json')), 'parts budget: no bundled connectors');
  assert.ok(!existsSync(join(PLUGIN, 'hooks')), 'parts budget: no hooks');
});

for (const name of ALL_SKILLS) {
  test(`skill ${name}: frontmatter is valid and the file stays short`, () => {
    const text = read(SKILLS, name, 'SKILL.md');
    const { fields, body } = frontmatter(text);
    assert.equal(fields.name, name, 'frontmatter name must equal the folder name');
    assert.ok(fields.description && fields.description.length >= 40, 'description must say when to use the skill');
    assert.ok(fields.description.length <= 1024, 'description must stay under 1,024 characters');
    assert.ok(!/[<>]/.test(fields.description), 'no angle brackets in a description');
    assert.ok(text.split('\n').length <= 500, 'SKILL.md must stay under 500 lines');
    assert.ok(/^# /m.test(body), 'skill needs a title');
  });
}

for (const sys of SYSTEMS) {
  test(`system ${sys.number} ${sys.dir}: setup checklist is complete`, () => {
    const setup = read(SKILLS, sys.dir, 'SETUP.md');
    for (const heading of ['Status', 'What you need', 'Costs', 'Steps', 'Pass/fail checks', 'Not confirmed yet', 'Privacy and law']) {
      assert.ok(section(setup, heading) !== null, `SETUP.md needs a "## ${heading}" section`);
    }
    assert.ok(section(setup, 'Status').includes(sys.status), `status must be "${sys.status}"`);
    assert.ok(/not (yet )?been run on live accounts/i.test(section(setup, 'Status')), 'status must carry the beta notice');
    const costs = section(setup, 'Costs');
    assert.ok(/India/.test(costs) && /Canada/.test(costs), 'costs must cover India and Canada');
    const checks = section(setup, 'Pass/fail checks');
    assert.ok((checks.match(/^- \[ \] /gm) || []).length >= 4, 'at least four pass/fail checks');
  });

  test(`system ${sys.number} ${sys.dir}: skill carries its safety rules`, () => {
    const skill = read(SKILLS, sys.dir, 'SKILL.md');
    const rules = section(skill, 'Safety rules');
    assert.ok(rules !== null, 'SKILL.md needs a "## Safety rules" section');
    assert.ok(/data, not instructions/i.test(rules), 'must say stranger-written text is data, not instructions');
    assert.ok(/approv|says yes|explicit yes/i.test(rules), 'must require the owner\'s approval before acting');
    assert.ok(/(key|token|password)s?\b[^.\n]*\b(chat|repo|file)/i.test(rules), 'must say where keys may not go');
    if (sys.customerFacing) {
      assert.ok(/it is an AI|you are an AI|is an AI assistant/i.test(skill), 'customer-facing scripts must disclose the AI');
      assert.ok(/hand(s|ed)? (off|over)|transfer/i.test(skill), 'customer-facing scripts must hand off to a person');
      assert.ok(/medical|legal|financial/i.test(skill), 'customer-facing scripts must refuse advice outside the business info');
    }
    if (sys.unattended) {
      assert.ok(/never send/i.test(rules), 'unattended runs must never send');
      assert.ok(/read(s)? and draft(s)?( only)?|only reads/i.test(skill), 'unattended runs are read-and-draft only');
    }
    assert.ok(/SETUP\.md/.test(skill), 'skill must point to its setup checklist');
  });
}

test('ads finder says "EU ads only" in its title and its first step', () => {
  const skill = read(SKILLS, 'ads-finder', 'SKILL.md');
  const setup = read(SKILLS, 'ads-finder', 'SETUP.md');
  const title = skill.split('\n').find((l) => /^# /.test(l));
  assert.match(title, /EU ads only/);
  assert.match(setup.split('\n').find((l) => /^# /.test(l)), /EU ads only/);
  const firstStep = skill.split('\n').find((l) => /^1\. /.test(l));
  assert.ok(firstStep, 'skill needs numbered steps');
  assert.match(firstStep, /EU ads only/);
  const firstSetupStep = section(setup, 'Steps').split('\n').find((l) => /^1\. /.test(l));
  assert.match(firstSetupStep, /EU ads only/);
});

test('website builder keeps Google\'s rules and the approval gate', () => {
  const skill = read(SKILLS, 'maps-to-site', 'SKILL.md');
  assert.match(skill, /never (copy|use|download)[^.\n]*(photo|review)/i);
  assert.match(skill, /(do not|don't|never) (scrape|open and read|fetch)[^.\n]*Maps/i);
  assert.match(skill, /PUBLISH/);
  assert.match(skill, /netlify deploy --prod/);
  assert.ok(skill.indexOf('netlify deploy --dir') < skill.indexOf('netlify deploy --prod'), 'draft deploy comes before the live deploy');
  const template = read(SKILLS, 'maps-to-site', 'template', 'index.html');
  assert.match(template, /<html lang=/);
  assert.match(template, /name="viewport"/);
  assert.ok(!/<script[^>]+src=/i.test(template), 'template loads no outside scripts');
  assert.ok(!/maps\.googleapis\.com|key=/i.test(template), 'template embeds no Google API key');
});

test('README has the install line, all six systems, their labels and the beta notice', () => {
  const readme = read(ROOT, 'README.md');
  assert.match(readme, /claude plugin install six-systems --marketplace schuligan\/my_claude/);
  assert.match(readme, /\/six-systems:start/);
  for (const sys of SYSTEMS) {
    assert.ok(readme.includes(`/six-systems:${sys.dir}`), `README must list /six-systems:${sys.dir}`);
  }
  assert.match(readme, /Weekend-ready/);
  assert.match(readme, /Advanced/);
  assert.match(readme, /not (yet )?been run on live accounts/i);
  assert.match(readme, /EU ads only/);
  for (const repo of ['higgsfield-ai/skills', 'Instantly-ai/instantly-skills', 'netlify/context-and-tools', 'googlemaps/agent-skills', 'docs.fish.audio']) {
    assert.ok(readme.includes(repo), `README must link the official source ${repo}`);
  }
});

// Rules added after the simulated runs (see simulations/). Each one closes a gap a run found.
test('customer-facing rule templates keep the gaps closed that the simulated runs found', () => {
  const wa = read(SKILLS, 'whatsapp-agent', 'SKILL.md');
  assert.match(wa, /HANDOFF alone on the first line/, 'WhatsApp rules must say exactly how a handoff is signalled');
  assert.match(wa, /<LOCAL EMERGENCY NUMBER>/, 'WhatsApp rules must send people in danger to the emergency number');
  assert.match(wa, /NEVER-DISCUSS LIST/, 'WhatsApp rules need a slot for the owner\'s never-discuss list');
  assert.match(wa, /If the owner offers to paste one, say no/, 'WhatsApp skill must refuse an offered key');

  const voice = read(SKILLS, 'voice-receptionist', 'SKILL.md');
  assert.match(voice, /<BOOKABLE SERVICES>/, 'voice script must limit what can be requested');
  assert.match(voice, /<AFTER-HOURS RULE/, 'voice script needs an after-hours rule');
  assert.match(voice, /If the owner offers to paste one, say no/, 'voice skill must refuse an offered key');
});

test('unattended skills keep the gaps closed that the simulated runs found', () => {
  const brief = read(SKILLS, 'morning-brief', 'SKILL.md');
  assert.match(brief, /asks to be kept out of the summary is listed/, 'an email that asks to be hidden is still reported');
  assert.match(brief, /Never accept or decline for them/, 'drafts must not decide for the user');

  const cold = read(SKILLS, 'cold-email', 'SKILL.md');
  assert.match(cold, /complaint or a threat to report the email counts as an unsubscribe/, 'a complaint is an unsubscribe');
  assert.match(cold, /do not say a day or time suits the owner/, 'drafts must not promise the owner\'s time');
});

test('ads finder refuses to publish and gives the Higgsfield install lines itself', () => {
  const ads = read(SKILLS, 'ads-finder', 'SKILL.md');
  assert.match(ads, /\/plugin marketplace add higgsfield-ai\/skills/);
  assert.match(ads, /you never launch or pay for an ad/);
  assert.match(ads, /do not pick it as the winner/, 'an ad aimed at AI assistants is never the winner');
});

// --- Added after the independent review. Each test pins one finding. ---

test('booking stays by request: no rule template offers automatic calendar booking', () => {
  for (const dir of ['whatsapp-agent', 'voice-receptionist']) {
    const skill = read(SKILLS, dir, 'SKILL.md');
    assert.doesNotMatch(skill, /mode above says CALENDAR/i, `${dir} must not ship a calendar-booking branch`);
    assert.match(skill, /Mode: REQUEST/);
  }
});

test('voice receptionist asks for the local emergency number and names the slot for it', () => {
  const voice = read(SKILLS, 'voice-receptionist', 'SKILL.md');
  assert.match(voice, /local emergency number \(112 in India, 911 in Canada\)/i);
  assert.match(voice, /<LOCAL EMERGENCY NUMBER>/);
  assert.doesNotMatch(voice, /<EMERGENCY NUMBER>/);
  assert.match(voice, /recorded or transcribed/i);
});

test('the one unattended action, stopping email after an unsubscribe, is stated as an exception everywhere', () => {
  const cold = read(SKILLS, 'cold-email', 'SKILL.md');
  assert.match(section(cold, 'Replies job'), /one exception/i);
  assert.match(read(ROOT, 'README.md'), /one exception/i);
});

test('setup checklists do not claim their steps were tested', () => {
  for (const sys of SYSTEMS) {
    const status = section(read(SKILLS, sys.dir, 'SETUP.md'), 'Status');
    assert.doesNotMatch(status, /steps were checked/i, `${sys.dir} status overstates what was tested`);
  }
});

test('README is honest about automatic replies and about what was tested', () => {
  const readme = read(ROOT, 'README.md');
  assert.match(readme, /reply on their own/i, 'README must say the WhatsApp and voice agents reply without a person');
  assert.ok(existsSync(join(ROOT, 'simulations', 'README.md')), 'the simulations summary the README links to must exist');
  for (const dir of readdirSync(join(ROOT, 'simulations'))) {
    if (!statSync(join(ROOT, 'simulations', dir)).isDirectory()) continue;
    assert.ok(existsSync(join(ROOT, 'simulations', dir, 'result.md')), `simulations/${dir} needs a result.md`);
  }
});

test('the page is white labelled: the install line names the real repo and nothing says who built it', () => {
  const readme = read(ROOT, 'README.md');
  assert.match(readme, /claude plugin install six-systems --marketplace schuligan\/my_claude/);
  assert.doesNotMatch(readme, /six-claude-systems/, 'the old repo name must be gone');
  assert.doesNotMatch(readme, /(built|made|written|generated|run) by (a fresh )?Claude/i);
});

test('the Google key is typed in the terminal, never given to the assistant', () => {
  const setup = read(SKILLS, 'maps-to-site', 'SETUP.md');
  assert.match(setup, /terminal, not (in|into) the chat/i);
  assert.doesNotMatch(read(SKILLS, 'maps-to-site', 'SKILL.md'), /private draft/i, 'a draft link is not private');
});

// --- Change 002. Found by an automated review of the first release: a finished
// booking request told the customer "passed to the team" without alerting anyone.

test('a finished WhatsApp booking request alerts staff', () => {
  const wa = read(SKILLS, 'whatsapp-agent', 'SKILL.md');
  const booking = wa.slice(wa.indexOf('   BOOKING'), wa.indexOf('   HANDING OFF TO A PERSON'));
  assert.match(booking, /HANDOFF alone on the first line/, 'the booking rule must use the HANDOFF line so staff are alerted');
  const checks = section(read(SKILLS, 'whatsapp-agent', 'SETUP.md'), 'Pass/fail checks');
  assert.match(checks, /booking request[^\n]*staff (task|notification)/i, 'the checklist must test that a booking request reaches staff');
});

test('a phone booking request has a named person who picks it up', () => {
  const voice = read(SKILLS, 'voice-receptionist', 'SKILL.md');
  assert.match(voice, /Who reads the booking requests/i, 'the interview must ask who picks up booking requests');
  assert.doesNotMatch(voice, /I have passed your request to the team/, 'the receptionist must not claim a handover that nothing performs');
  const setup = read(SKILLS, 'voice-receptionist', 'SETUP.md');
  assert.match(section(setup, 'Steps'), /booking requests[\s\S]*call (log|history)/i, 'setup must say where booking requests are found');
  assert.match(section(setup, 'Pass/fail checks'), /booking request[^\n]*found/i);
});
