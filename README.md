# The Begger of Stable

**From a beggar in AD 1 to your descendant in AD 2000.**

A single-page browser game about lineage. You play a foreigner dumped in a
stable in a random city of the Roman Empire, your *syngraphos* (the document
you need to get home) stolen, unable to speak a word of the local language.
Learn words by listening, survive, work, marry, and raise the next generation —
because when you die, your eldest child becomes the new protagonist. No child,
and the line ends. Roughly thirty generations stand between you and AD 2000.

## Play

- **Online:** open `index.html` from this repository in a browser (or via
  GitHub Pages). No build step, no server, no dependencies — plain HTML, CSS
  and classic `<script>` tags.
- **Offline / phone:** run `python3 build.py` to produce a single
  self-contained HTML file with everything inlined, and open that file.

The UI is in English by default and can be switched to Japanese in the
settings (⚙ button, bottom right). The in-game language your character learns
(Latin first, then Greek, Aramaic, Persian, Sanskrit, Chinese, Egyptian,
Germanic or Old Norse depending on where life takes you) is a separate system from the UI language.

Saves live in the browser's `localStorage`. Family records — snapshots taken
at each marriage, up to five — are stored separately, so a line that dies out
can be restarted as a child of a recorded family.

## What is in the game

- **Language learning** — hear a word three times to learn it; vocabulary is
  kept per language and partially inherited by your children.
- **Generations and traits** — children inherit traits from both parents;
  certain trait combinations found houses (a scholarly house, a hardy line,
  and so on). Daughters inherit on equal terms with sons.
- **A living household economy** — jobs, businesses you can found and staff,
  land, rental property, loans, tax farming, villas, trade journeys with
  price differences between cities, and a senatorial career.
- **Institutions that outlive you** — a knightly order, a religious order,
  and your firm pass to your heirs; slavery, an institution of the early
  centuries, becomes scarcer after AD 800 and is abolished in 1800.
- **A rival house** — once you have standing, another family competes with
  yours in business and fame across generations: scout them, outcompete
  them, slander them, duel them, marry into them, or make peace.
- **Cultures that differentiate** — your house starts Roman, Greek, Germanic
  or Norse depending on origin, and as centuries pass it becomes Frankish,
  then French; Germanic, then German; Norse, then Danish; Roman, then
  Italian, Spanish, English or Byzantine. Culture decides inheritance
  (estate intact, equal division, division among sons, or odal succession
  by the eldest son) and where you climb: the Senate, the folk assembly
  (thing), or a royal court. Names follow the culture too.
- **History happens** — era events from the Battle of the Teutoburg Forest
  (AD 9) to 1939, with effects that depend on where your family lives.
- **Family insurance** — adoption, and the family records described above,
  give a childless generation a way out that Roman families would have
  recognized.

## Content note

This is a historical simulation of the ancient and medieval world and
includes period institutions — including slavery in the early centuries,
which the game's own timeline restricts and then abolishes in 1800.
Relationships are depicted in text only; there is no explicit content, and
no romantic or sexual mechanic involves a minor.

## Development

```
the-begger-of-stable/
├── index.html        page skeleton
├── css/style.css
├── js/
│   ├── langs.js      language packs and the world map
│   ├── i18n.js       string lookup engine (t / glossOf)
│   ├── strings/      per-language strings: ja.js (source), en.js, zh.js
│   ├── logt.js       narrative log translation engine
│   ├── core.js       state, saving, hearing and word learning
│   ├── actions.js    the action list
│   ├── patrons.js    patrons (people you rely on)
│   ├── life.js       beds, food, illness, ageing, death, household ticks
│   ├── people.js     traits, people, children, generations, rivals
│   ├── world.js      districts, love stats, travel and trade goods
│   ├── jobs.js       jobs and local currency names
│   ├── events.js     era events, AD 9 – 1939
│   └── main.js       rendering, the game timer, startup
└── build.py          inlines everything into one HTML file
```

Script load order matters (it is the order above). Everything is vanilla
JavaScript with no build-time dependencies beyond Python for `build.py`.

## Status

In active development. The UI, actions, system text and narrative log are
bilingual (English / Japanese).
