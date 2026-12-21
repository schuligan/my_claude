# Change 002: a booking request must reach staff

Fast lane. Small fix to change 001, found by an automated review of the first release.

## Intent

Problem: when a WhatsApp customer finished a booking request, the assistant said "I have passed your request to the team", but nothing alerted the team. The staff alert only fires on the HANDOFF line, and the booking rule did not use it. The phone receptionist had the same gap in another form: it said the request was passed on, while the request only existed in the record of the call.

Done means: a finished booking request alerts staff on WhatsApp, and on the phone a named person picks requests up or bookings are transferred to a person.

## Spec

1. The WhatsApp booking rule puts the HANDOFF line on the reply that reads the request back.
2. The WhatsApp checklist tests that a finished booking request creates the staff task or notification.
3. The voice interview asks who reads booking requests and how often. The script says "I have taken your request" and no longer claims a handover.
4. The voice setup page says where requests are found, names it as not confirmed, and gives the fallback: transfer booking calls to a person.

Acceptance: two new tests in `tests/structure.test.mjs` fail before the fix and pass after. The WhatsApp dry run is repeated and the booking reply starts with HANDOFF.

## Plan

Text changes in two skills and two setup pages. No new parts. Tests first.

## Not verified

Where Fish Audio's console shows the record of a call. The voice change was not dry-run again.
