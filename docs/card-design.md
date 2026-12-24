# Card design

How every card looks and why. The design is a proposal until the team and an advisor agree on it.

- See it: https://claude.ai/artifact/Jzqhc6buBftTSM5wirRVjx (private until Adrian shares it)
- The design as code: `scripts/card-design.js`
- Print a proof at real size: `node scripts/build-proofs.js barong rangda`, then open `printing/proofs.html` and print at 100 percent

## The idea

Every card is a doorway. The back shows a candi bentar, the split gate, with its reflection below it, so it reads the same either way up and a reversed card cannot be spotted. The front is the view through a stepped temple doorway at the painting.

## Size

The team has not decided the size. This design assumes 70 × 120 mm, the standard tarot size, with 3.5 mm rounded corners, 3 mm bleed and nothing important within 3 mm of the edge.

## What goes on the front

| Part | Rule |
| --- | --- |
| Painting | 60 × 76 mm shows through the doorway |
| Theme emblem | Top left, 7 mm, visible in a fanned hand |
| Number | Top right, set once the final deck is chosen |
| Name | Balinese name, Young Serif, up to 17 pt, always one line |
| Second line | The English name after the colon in the card's `name`, Alegreya Sans italic, 10 pt |
| Essence | One sentence, 9 pt, or 8.5 pt when it is over 105 characters |
| Painter | "Painted by" and the artist's name, 6.5 pt |

Meaning, Guidance and Cultural notes go in the guidebook. They do not fit on the card at a readable size, and the back has to be the same on every card. An essence over about 140 characters is too long.

Every one of the 150 names and essences in the long list on 2026-12-24 was tested and fits.

## What the artist supplies

- A plain rectangle in the proportion 33 wide to 41 tall, with no border, name or lettering. 198 × 246 mm is a good working size and fits on A4 paper.
- A 600 dpi colour scan, TIFF or PNG.
- Faces, hands and the main subject stay in the middle, 12 mm in from the sides, 16 mm from the top and bottom, measured on the 66 × 82 mm print. That is three times as much on the working size.
- The outer 3 mm of the print and the stepped top corners are covered by the frame.

## Colours

| Theme | Card colour | Shadow version | Text |
| --- | --- | --- | --- |
| `nawa-sanga` | `#fffdf8` with all the direction colours | `#1d1512` | dark |
| `water` | `#0f6672` | `#062a31` | light |
| `calendar` | `#2f3787` | `#10133a` | light |
| `ceremony` | `#eba91c` | `#3b2300` | dark |
| `offerings` | `#b7c043` | `#23290a` | dark |
| `deities-and-spirits` | `#bb2d1c` | `#390b07` | light |
| `nature` | `#27683f` | `#0b2817` | light |
| `arts` | `#8a561c` | `#301a05` | light |
| `philosophy` | `#5b2a57` | `#250d24` | light |
| `daily-life` | `#e58aa6` | `#3c0b1c` | dark |
| `places-and-gates` | `#a3a29b` | `#262522` | dark |
| `stories-and-heroes` | `#e2711d` | `#371400` | dark |

Dark text is `#1d1512`, light text is `#fffdf8`. These are screen colours. The printer converts them to print colours and we approve a paper proof.

**Direction cards.** The nine Nawa Sanga cards use their own direction's colour: north black, northeast blue, east white, southeast pink, south red, southwest orange, west yellow, northwest green, centre all colours. One petal of the lotus is lit to show the direction.

**Shadow cards.** Rangda, Bhuta Kala, Sad Ripu and Kajeng Kliwon use the shadow version of their theme. The list is `SHADOW` in `scripts/card-design.js`.

## Open questions for the advisors

1. Bali has a rule on religious symbols, [Pergub Bali 25/2020](https://peraturan.bpk.go.id/Details/148225/pergub-prov-bali-no-25-tahun-2020). As we read it, article 32 counts images of Acintya, the Dewata Nawa Sanga and other gods, sacred script and ceremonial equipment as religious symbols, and article 45 forbids misusing them. We found nothing in it about gates, or about printing images on products. We are not lawyers: ask an advisor, and PHDI if they suggest it, before commissioning any painting of a deity.
2. Is a split gate with a lotus right for a card back, given that cards are laid on tables and floors?
3. The ceremony emblem is a priest's bell, which may count as ceremonial equipment. Is it suitable, or should it change?
4. Are the four shadow cards the right ones, and is a darker card a respectful way to show them?
5. The corner leaves and the gate carvings are first drawings made with AI. We would like a Balinese carver or ornament artist to redraw them.
6. If a card shows its name in Balinese script, a specialist writes it. None has been generated.

The checked black and white poleng cloth is left out of the borders on purpose, because it has a protective ritual use.
