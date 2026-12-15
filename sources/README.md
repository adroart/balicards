# Sources

The documents our card wisdom comes from. The files themselves live in the shared Drive folder `sources/`, one subfolder per theme (named as in `cards/_THEMES.md`), plus `people/` for notes from talks with priests, elders and artists. This folder only holds the index.

## sources.csv

One row per document. Quote any field that contains a comma.

| Column | What to write |
| --- | --- |
| `title` | The document's title, or "Talk with ..." for notes from a person |
| `theme` | One theme id from `cards/_THEMES.md` |
| `cards` | The card file names it informs, without `.md`, separated by spaces, e.g. `tirta-empul melukat` |
| `drive_link` | The Drive share link |
| `given_by` | Who found or gave it |
| `can_quote` | `yes`, `paraphrase` (use the ideas, not the words) or `no` (private or restricted: never printed) |
| `notes` | Anything worth knowing: page numbers, village, date of a talk |

A card that uses a source names it under "Cultural notes and sources". We cite and paraphrase. We never copy whole books into the repository.
