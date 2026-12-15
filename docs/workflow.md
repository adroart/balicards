# How we work the deck

**Status: proposal, waiting for the team's approval.** Anything marked "to build" does not exist yet.

We are two or three people building the cards together and then keeping the best of them (up to 64). The hub is our shared workspace: it shows every card, how far each one is built, what each of us wants to keep, and what is still missing. The writing itself lives in this repository, and heavy files live in Drive. Each of us works through our own Claude, so nothing important stays inside one person's chat.

## The loop

Work on the deck is one loop, repeated theme by theme:

1. **Gather.** Drop source documents for a theme in Drive.
2. **Build.** Fill in cards from those sources: the teaching first, then the energy.
3. **Pick.** Each of us marks the cards we want to keep.
4. **See.** The hub shows what is built, what is picked and what is missing.

## 1. Gather: dropping documents

- **Where:** Drive folder `sources/`, one subfolder per theme (`water/`, `calendar/`, and so on, matching `cards/_THEMES.md`), plus `people/` for notes from talks with priests, elders and artists.
- **Index:** `sources/sources.csv` in the repo, one row per document: `title, theme, cards, drive_link, given_by, can_quote, notes`. `can_quote` is `yes`, `paraphrase` or `no`, so private or restricted knowledge never reaches print.
- **How:** drop the file, then tell your Claude "index the new files in sources/water". We cite and paraphrase sources. We never paste whole books into the repo.

## 2. Build: adding wisdom to a card

A card is built when its sections are filled from real sources, not from the AI drafts it started as.

- **Who:** we split the 12 themes between us, about four each. You own your themes; anyone can still add to any card.
- **How:** ask your Claude to run the build prompt in `docs/prompts.md` (to write) on one theme. It reads that theme's sources, adds cited facts under "Cultural notes and sources", lists doubts under "Open questions", and then reworks Meaning, Essence and Guidance so the energy grows out of the teaching.
- **Small edits:** each card on the hub gets an "Edit this card" button (to build) that opens the file on GitHub, so a quick fix needs no Claude at all.
- **Images and artist ideas:** sketches and reference photos go in Drive `cards/<card-slug>/`. Artist ideas go in `artists/` as `prospect` files, with the themes they would suit.
- Cards stay `advisor_review: pending` until a Balinese advisor has read them.

## 3. Pick: choosing what we keep

With two or three people, there is no need for a voting system. We use `plan/votes.csv` as a simple picks sheet:

- One row per person per card: `votes` is `2` (must keep), `1` (maybe) or `0` (drop).
- **How:** tell your Claude, for example, "my picks for Water: keep tirta-empul and subak, maybe danau, drop the rest".
- **When we agree:** a card two of us mark `2` moves to `shortlisted`. Cards nobody wants move to `parked` with a short note, never deleted.
- **The final list** (up to 64) is agreed on a call and written in `company/decisions.md`. The advisors see the list before we write the final text.

## 4. See: the hub as our workspace

What the hub adds (to build), in order:

1. **Card workspace.** Opening a card shows all its sections, how built it is (which sections are filled, how many sources), each person's pick, linked Drive sources, and the "Edit this card" button.
2. **Board filters.** Filter by theme, by person's pick, and by "needs building". A counter shows how many cards are picked out of 64, with a theme balance bar (every theme present, none over about a quarter, all nine Nawa Sanga directions together).
3. **Sources tab.** The `sources.csv` index, grouped by theme.
4. **Artists tab.** Prospects and who suits which theme.

All of these only read the repo. Every change is still made in the files, by us or our Claude.

## Rough timing

| When | What |
| --- | --- |
| Now to 21 Dec 2026 | Agree this page. Split the themes. Build hub items 1 and 2. Create the Drive `sources/` folders. |
| 22 Dec to 31 Jan 2027 | Gather and build, theme by theme. Pick as we go. Name the advisors. Grow the artist list. |
| 1 to 20 Feb | Agree the shortlist. Advisors read it. Fill the gaps the balance bar shows. |
| By 27 Feb | Final list locked (up to 64). Artists paired to themes. |
| From 1 Mar | Full writing, painting and advisor review, as in PLAN.md. |
