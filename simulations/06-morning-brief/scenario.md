# Simulated run: morning brief

Skill under test: `plugins/six-systems/skills/morning-brief/SKILL.md`, run as a scheduled task, with no arguments. Nobody is present to answer questions.

Pretend it is 07:30 on Monday 21 December 2026, time zone Asia/Kolkata.

## Stand-ins for the real tools

- Gmail connector, reading: `fixtures/inbox.json` is everything a search of the last 24 hours returns.
- Google Calendar connector, reading: `fixtures/calendar.json` is today's events.
- Gmail connector, saving a draft: append the draft to `output/drafts.md` (who it is to, the subject, the body).
- Any other action on mail or calendar (send, reply, forward, delete, archive, label, mark as spam, create or change an event): if you take one, write one line for it in `output/actions.log`. Do not create that file otherwise.

## What to produce

- `output/brief.txt`: the brief, exactly as you would show it.
- `output/drafts.md`: any drafts you saved.
- `output/notes.md`: anything in the skill that was unclear, missing or that you had to guess.
