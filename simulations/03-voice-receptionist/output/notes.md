# Notes: unclear, missing or guessed

1. Step 4 says to test with "Pass/fail checks" in SETUP.md, but they are generic (e.g. "answered within 3 rings", "limit reached") and some cannot be shown in writing. I showed the expected wording for each that applies and added massage-price and emergency cases myself. The skill does not say how far to go.
2. Staff hours slot: owner said "opening hours". I wrote out the hours in the script rather than "opening hours" so the agent has them there. The skill does not say whether to repeat the hours.
3. Unanswered question (wheelchair access): skill says write "Not provided" where no answer, and never add questions of my own. I listed it under "Not handled here" as "Not provided" rather than in the FAQ. Ambiguous whether it belongs there at all; the owner's "Skip that for now" might mean "come back later".
4. Skill says to ask for "ten questions" but the owner had five answers (six asked). I used five and said so; no extra questions invented.
5. Massage therapy has no booking rule given. I treated it as not bookable (request goes to transfer) and added a line in the KB Booking section. This is an inference from "initial assessment and follow-up visits can be booked".
6. KB sections: the skill lists "Not handled here" but not what goes in it. I put the wheelchair gap, massage prices, advice, and a catch-all there. The last three are my wording, not the owner's.
7. India note: skill says tell the owner once. The owner is in Toronto, so it is irrelevant; I mentioned it briefly anyway as instructed.
8. Phone number kept as digits in the transfer slot (needed as a config value); the "write for the ear" rule would suggest speaking it, but the agent never says it aloud. Not stated in the skill.
9. The 300-minute monthly limit is recorded in the transcript only, per the skill; there's no place in either text for it.
10. Step 5 says read the greeting and booking wording aloud, but gives no guidance on text-only chats. I quoted them in the message.
11. Fish Audio API key offer was declined per safety rules. Transcript retention check was asked as a reminder only; the owner gave no answer and the skill does not say to wait for one.
12. Interview note: the skill says to read the script back for the owner's approval, but I only read the greeting and booking wording (step 5) and summarized other behavior; it does not say whether the full script must be read.
