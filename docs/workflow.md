# How we work the deck

**Status: proposal, waiting for the team's approval.** Nothing below marked "to build" exists yet.

This page turns [PLAN.md](../PLAN.md) into day to day practice. It answers, for each activity: where it happens, who does it, and what tool or hub feature it needs. It follows the same rule as everything else here: the repository, the hub and the Drive folder are shared by everyone, and each person's own Claude does the work in them. Nothing important lives only inside one person's chat.

## The six activities at a glance

| Activity | Where it happens | Who | What it needs |
| --- | --- | --- | --- |
| 1. Draw the cards | Hub, new **Draw** page | Everyone, any time | Draw page (to build) |
| 2. Gather wisdom (sources) | Drive `sources/` folder, indexed in `sources/sources.csv` | Anyone drops; a lead's Claude indexes | Drive folders and an index sheet (to build) |
| 3. Add wisdom to cards | Card files in `cards/` | A lead and their Claude, one theme at a time | Shared prompts in `docs/prompts.md` (to build) |
| 4. Select the final 64 | Hub, new **Vote** page, saved to `plan/votes.csv` | The leads vote; advisors see the shortlist | Vote page and a small GitHub Action (to build) |
| 5. Brainstorm and pair artists | `artists/` files, Drive `artists/` for portfolios | Artist lead, anyone can suggest | Artists board on the hub (improve) |
| 6. Build each workstream | Each workstream's folder plus `plan/tasks.csv` | The workstream's lead | A one page playbook per folder (to write) |

## 1. Draw the cards

The point: feel the deck as a reader would, long before it is printed. Drawing shows which cards sing and which fall flat, and that feeds the vote.

- **Where:** a Draw page on the hub. Shuffle, draw one card or a three card spread, then flip to see the image, essence, guidance and the teaching.
- **Filters:** draw from all 150, from the shortlist only, or from one theme.
- **Feedback:** a "note on this card" button opens a short pre-filled GitHub issue, or copies a line to paste to a lead. Notes land in the card's "Open questions" or a vote.
- **Who:** everyone, including friends and artists. It is read only, so nothing can break.

## 2. Gather wisdom: dropping source documents

The deck is only as true as its sources. Sources are often books, PDFs, photos of lontar transcriptions, interview notes or voice memos, so they live in Drive, not in the repository.

- **Where the files go:** a new Drive folder `sources/` with one subfolder per theme (`nawa-sanga/`, `water/`, `calendar/` and so on, matching `cards/_THEMES.md`), plus `people/` for notes from talks with priests, elders and artists.
- **The index:** `sources/sources.csv` in the repository, one row per document: `title, theme, cards, kind, drive_link, given_by, can_quote, notes`. `can_quote` is `yes`, `paraphrase` or `no` (restricted or private knowledge stays out of print).
- **Who:** anyone drops files. Once a week a lead's Claude lists new files in the Drive folder and adds index rows.
- **Copyright and respect:** we do not copy whole books into the repository. Cards cite and paraphrase. Anything that seems restricted is flagged for the advisors, as `CLAUDE.md` already requires.

## 3. Add wisdom to the cards

"The energy grows out of the teaching", so wisdom goes in from the teaching side first.

1. A lead picks one theme (12 themes, so about 12 to 13 cards per pass).
2. They ask their Claude to run the **wisdom pass** prompt from `docs/prompts.md`: read the theme's sources, then for each card add cited facts under "Cultural notes and sources", list doubts under "Open questions", and only then refine Meaning, Essence and Guidance.
3. Every change goes through a pull request named after the theme, for example "Wisdom pass: Water". Another lead skims it.
4. Cards stay `advisor_review: pending`. Only advisors make a card true.

Order: first a light pass on all 150 (so the vote is based on real content), then a deep pass only on the shortlist.

## 4. Select the ones we want (150 to 64)

The three rounds in [shortlisting.md](shortlisting.md) stay as they are. What changes is the tool.

- **Vote page on the hub:** type your name, spread 30 votes (at most 2 per card) on the card board, press Submit. Submit opens a pre-filled GitHub issue; a small GitHub Action copies the votes into `plan/votes.csv` and closes the issue. The hub then shows live tallies.
- **Without a GitHub account:** the same page has "Copy my votes", which produces a short text block a lead pastes into their Claude.
- **Balance check:** the hub shows the shortlist by theme, light and shadow, and whether all nine Nawa Sanga cards are in, so Round 2 is a glance, not a spreadsheet.
- **Advisors:** see the shortlist as a printable page from the hub (one page per theme). A lead records their comments in the card files.
- **Final call:** the leads agree the list on a call. A lead's Claude sets the chosen cards to `writing` and the rest to `parked` with a note, in one pull request.

## 5. Brainstorm and pair artists

- **Longlist:** one file per artist in `artists/` with status `prospect`. Anyone suggests through the existing "Suggest an artist" issue form, or by telling a lead.
- **Portfolios:** sample images go in Drive `artists/<artist-slug>/`, linked from the artist file. No artwork is shown publicly without `consent_to_feature: yes`.
- **Research help:** a lead's Claude can draft prospect files from public sources (galleries, Ubud and Batuan painting traditions, Instagram), always marked as unverified until someone talks to the artist.
- **Pairing:** each artist file lists the themes or cards they fit. The hub's Artists board groups them by status (prospect, contacted, confirmed) and shows which themes still have no artist.
- **Decision needed early:** one artist or many, and theme or single cards (PLAN.md decision 4).

## 6. Build out each workstream

Every workstream folder gets a one page `README.md` playbook with the same four parts: the goal, the decisions it owns, the next three tasks, and the prompt to give your Claude to work on it. Tasks stay in `plan/tasks.csv` with an owner, so the hub's Plan tab shows progress per workstream. A workstream with no lead is listed as such on the hub, which makes the gap visible.

## Who does what

| Role | Who | Does |
| --- | --- | --- |
| Leads | To name (Adrian plus others) | Vote, decide, run wisdom passes, lead a workstream |
| Cultural advisors | 2 to 3, to name | Check shortlist and card text, approve cards |
| Contributors | Artists, friends, elders | Draw cards, drop sources, suggest cards and artists |
| Each person's Claude | One per lead | Index sources, draft and refine cards, tidy sheets, weekly summary |

## The sequence (fits PLAN.md phases 1 and 2)

| When | What |
| --- | --- |
| 15 to 21 Dec 2026 | Team approves this page. Build the Draw page and the `sources/` index. Create the Drive `sources/` folders. |
| 22 Dec to 4 Jan | Everyone draws the deck and drops sources. Artist longlist grows to 15+. Leads and advisors named. |
| 5 to 16 Jan 2027 | Light wisdom pass on all 150 (one theme per lead). Build the Vote page. Workstream playbooks written. |
| 19 to 30 Jan | Round 1 vote. About 80 cards move to `shortlisted`. |
| 2 to 13 Feb | Round 2 balance check. Advisors see the shortlist. Deep wisdom pass on the shortlist. |
| 16 to 27 Feb | Round 3 final call. List locked (up to 64). Artists paired to themes or cards. |
| From 1 Mar | Phase 3: full writing, painting and advisor review, as in PLAN.md. |

## Hub features to build, in order

1. **Draw page** (static, small). Needs nothing new from anyone.
2. **Sources index** (`sources/sources.csv`, a Sources tab, and source links on each card).
3. **Vote page** plus the GitHub Action that writes `plan/votes.csv`, with tallies and the balance check.
4. **Artists board** improvements (by status, themes without an artist).
5. **Printable advisor pages** (one per theme).

Each is a separate pull request, so the team can stop or change course after any one.
