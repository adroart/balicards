# Prompts to give your Claude

Copy a prompt, change the words in capitals, and paste it into your own Claude session connected to this repository. Your Claude follows `CLAUDE.md`, so these stay short.

## Index new sources

> Look at the new files in the shared Drive folder sources/THEME (or: here are the files I am attaching). Add one row per document to sources/sources.csv with the theme, the cards it informs, the Drive link, who gave it, and whether we can quote it. If anything looks private or restricted, set can_quote to no and tell me.

## Build the cards of a theme

> Build the THEME cards. Read docs/content-direction.md, then the sources for THEME listed in sources/sources.csv. For each card: first add what the sources say under "Cultural notes and sources", citing each source; put any doubt under "Open questions"; then write Meaning (80 to 150 words), Essence (one sentence) and Guidance (40 to 80 words) so the energy grows out of the teaching. Keep advisor_review: pending. Open one pull request for the theme.

## Record my picks

> My picks, as NAME: keep CARD, CARD; maybe CARD; drop CARD. Add them to plan/votes.csv (2 keep, 1 maybe, 0 drop, round 1, today's date), then run node scripts/build.js.

## Move agreed cards forward

> In plan/votes.csv, find the cards that at least two of us marked 2 (keep). List them for me with their theme. When I confirm, set them to shortlisted.

## Suggest artists for a theme

> Suggest Balinese artists whose work could suit the THEME cards. Use public sources only and give a link for each. Add each one I approve as a prospect in artists/, with consent_to_feature: no, and list the theme under "Cards".
