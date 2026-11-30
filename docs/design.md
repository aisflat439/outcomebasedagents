# Design: posters and album covers, 1958–1972

The marketing site looks like a film poster or a jazz record from the late '50s to early '70s. Every element is built from a specific reference, not from memory and not from "a nice landing page."

**References are only film posters and jazz album covers from 1958–1972.** Not telegrams, business forms, rubber stamps, tickets, signage, or other things from the same years. "It's from the '60s" isn't enough; it has to be a poster or a cover. If no poster or cover fits an element, ask a human instead of reaching for something else.

## References

| Reference | Year | What to study |
|---|---|---|
| [The Endless Summer](https://en.wikipedia.org/wiki/The_Endless_Summer) | 1966 | Image square on white paper, thin-ruled press-quote box, condensed title below |
| [Anatomy of a Murder](https://en.wikipedia.org/wiki/Anatomy_of_a_Murder) | 1959 | Two color blocks that don't line up, white paper around them |
| [West Side Story](https://en.wikipedia.org/wiki/West_Side_Story_(1961_film)) | 1961 | Huge stacked type, tiny figures, a big empty red field |
| [The Apartment](https://en.wikipedia.org/wiki/The_Apartment) | 1960 | Warm serif, one word per line, small figures in open space |
| [Guess Who's Coming to Dinner](https://en.wikipedia.org/wiki/Guess_Who%27s_Coming_to_Dinner) | 1967 | Billing split by thin vertical rules, lowercase serif title |
| [Breakfast at Tiffany's](https://en.wikipedia.org/wiki/Breakfast_at_Tiffany%27s_(film)) | 1961 | White field framed by thin red, yellow, and blue strips |
| [Bullitt](https://en.wikipedia.org/wiki/Bullitt) | 1968 | Thin horizontal rules across the sheet |
| [One-Eyed Jacks](https://en.wikipedia.org/wiki/One-Eyed_Jacks) | 1961 | A narrow column of tall, thin type |
| [Charade](https://en.wikipedia.org/wiki/Charade_(1963_film)) | 1963 | A tilted photo, a hand-drawn frame |
| [Hello, Dolly!](https://en.wikipedia.org/wiki/Hello,_Dolly!_(film)) | 1969 | Type set around a circle |
| [Midnight Blue](https://en.wikipedia.org/wiki/Midnight_Blue_(Kenny_Burrell_album)) | 1963 | A giant lowercase word with a smaller word fitted against it |
| [The Sidewinder](https://en.wikipedia.org/wiki/The_Sidewinder) | 1964 | Black type on cream with red as the one accent |
| [Somethin' Else](https://en.wikipedia.org/wiki/Somethin%27_Else_(Cannonball_Adderley_album)) | 1958 | Two-thirds empty black, a narrow column of multicolor type |

## Rules

1. **Paper is the page.** Color blocks sit on cream with real margins. Leave large areas empty. Only the hero runs color edge to edge.
2. **Thin rules for structure.** Lines are 1–2px. Heavy borders are rare and deliberate.
3. **Type is the image.** Mix Anton (condensed) with Fraunces (warm serif). Stack words, go giant and lowercase, set narrow columns.
4. **Asymmetry and offsets.** Blocks don't have to line up. Equal grids only when the content is truly a set.
5. **No two neighbors alike.** Adjacent sections use different layouts.

## Color meaning

Color carries meaning before anyone reads a word. Red reads as stop or error, yellow as caution, blue as trust (and as "this is a link"), green and teal as go, orange as energy and enthusiasm.

| Role | Color | Use it for |
|---|---|---|
| `action` | cobalt | Link hover, focus, the current page, button offsets, recommendations |
| `actionOnDark` | tiffany | The same, on ink or other dark blocks |
| `go` | tangerine | Calls to action and anything that should feel enthusiastic |
| `error` | red | Errors and things that really should stop someone |
| `warning` | sun | Warnings |

Red and sun can still appear as poster color in decorative blocks. They never mean "click here" or "this is good." The roles live in `roles` in `apps/marketing/src/foundations.ts`, and a test fails if a hover, focus, or current-page state uses red or sun.

## Motion and hover

- Nothing moves. No transitions, no animations, no sliding.
- Hover and focus change instantly, in ways a printer could: a color change (links turn cobalt), or a solid block offset behind something (buttons, like a misregistered print, in cobalt).
- Never a highlight block behind text.

## Elements

| Element | Reference |
|---|---|
| Link | The Sidewinder |
| Button | The Endless Summer's quote box, Anatomy of a Murder's offsets |
| Header | Guess Who's Coming to Dinner's billing, Bullitt's rules |
| Hero | The Endless Summer's sun |
| Section heading | Midnight Blue |
| Text block | The Sidewinder |
| Poster frame | The Endless Summer's image square, Charade's tilted photo |
| Feature grid | Anatomy of a Murder's color blocks, as an even set |
| Steps | West Side Story's stacked type |
| Comparison | Anatomy of a Murder |
| Quote | The Endless Summer's press quotes |
| Carousel | Somethin' Else |
| Pricing | 1960s "Admit One" movie tickets |
| FAQ | The Apartment's serif, Bullitt's rules |
| Call-to-action band | West Side Story |
| Footer | Poster billing blocks |
| Status badge | Blue Note's oval label on Midnight Blue |
| Anatomy of an Outcome | Anatomy of a Murder |
| Result card | One-Eyed Jacks |
| Waitlist form | The Apartment's key and tag |
| Works with | Guess Who's Coming to Dinner's billing |
| 404 page | The Endless Summer |

## Checking your work

Before an element is done, screenshot its kitchen-sink section and put it next to its reference. If you can't say what you took from the reference, it isn't done.
