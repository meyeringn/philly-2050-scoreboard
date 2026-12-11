# Philly 2050 Scoreboard

[![Tests](https://github.com/meyeringn/philly-2050-scoreboard/actions/workflows/tests.yml/badge.svg)](https://github.com/meyeringn/philly-2050-scoreboard/actions/workflows/tests.yml) [![Accessibility check](https://github.com/meyeringn/philly-2050-scoreboard/actions/workflows/accessibility.yml/badge.svg)](https://github.com/meyeringn/philly-2050-scoreboard/actions/workflows/accessibility.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/philly-2050-scoreboard/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/philly-2050-scoreboard) [![License](https://img.shields.io/github/license/meyeringn/philly-2050-scoreboard)](LICENSE) [![Latest release](https://img.shields.io/github/v/release/meyeringn/philly-2050-scoreboard?label=release)](https://github.com/meyeringn/philly-2050-scoreboard/releases/latest)

[![A green ballpark-style scoreboard reading Philly 2050 Scoreboard: Climate goals that work for everyone.](img/og-image.png)](https://meyeringn.github.io/philly-2050-scoreboard/)

**Climate goals that work for everyone.** An independent, plain-language scoreboard of every climate promise in the City of Philadelphia's own plans: the goal, the deadline, the latest number, and the source. Every goal also comes with a printable discussion guide that asks who could be left behind.

🌐 **Live:** https://meyeringn.github.io/philly-2050-scoreboard/

**Data last checked:** December 7, 2026 · English and Español

---

## Why it exists

Philadelphia has promised to be carbon neutral by 2050, and has set a dozen smaller goals on the way there. The progress reports are long PDFs, and some goals haven't had a public number in years. This page puts them all on one board, so residents, reporters, Council staff, and workplaces can see the pace at a glance.

It's built Disabled-led and accessibility-first, because climate plans that leave Disabled people out don't work for anyone.

## How it scores

Each goal gets two readings side by side:

- **City says:** the City's own rating, where it publishes one.
- **Straight-line check:** if the City moved at a steady pace from the starting year to the deadline, how far along should it be by the year of the latest number? At or past that point is **On track**; short of it is **Behind**.

Goals without a checkable number get a plain status: **Done**, **In progress** (not due yet), **Not reported** (no current public number), or **Can't check** (the number has no year or baseline). See [METHODOLOGY.md](METHODOLOGY.md).

## Discussion guides

[discuss.html](https://meyeringn.github.io/philly-2050-scoreboard/discuss.html) has a guide for every goal: the numbers, who could be left behind, three possibilities to explore, questions for the group, and one action to take to work. It also has an access checklist and two formats: a 60-minute online chat and a 90-minute in-person Scoreboard Night. Each guide prints on its own page.

The guides bring Disabled people and climate advocates into the same conversation.

## Use the data

Free to reuse under [CC BY 4.0](LICENSE-DATA.md) (credit: Philly 2050 Scoreboard):

- [data/scoreboard.csv](data/scoreboard.csv)
- [data/scoreboard.json](data/scoreboard.json)

## Corrections

Found a newer number or a mistake? [Open an issue](https://github.com/meyeringn/philly-2050-scoreboard/issues/new) or email meyeringn@gmail.com with the source. Every change is checked, dated, and logged in [CORRECTIONS.md](CORRECTIONS.md).

## Privacy

No accounts, no cookies, nothing you choose is sent anywhere. The pages load fonts from Google Fonts and count visits anonymously with GoatCounter (page path only).

## Accessibility

Built to WCAG 2.2 AA, in English and Spanish. See the [accessibility statement](ACCESSIBILITY.md).

## Tech

Plain HTML, CSS, and JavaScript. No framework, no build tools to install, no backend.

```
js/data.js        every goal, number, source, and discussion guide (EN + ES)
js/i18n.js        interface text (EN + ES)
js/core.js        the straight-line check and CSV export (pure, tested)
js/render.js      HTML templates shared by the browser and the build script
scripts/build.mjs writes the English pages and data downloads
```

```
npm run build   # after any change to js/data.js, js/i18n.js or js/render.js
npm test        # unit tests, data checks, and static checks (no install needed)
npm run serve   # http://localhost:8000
```

## Independence

Built by [Nico Meyering](https://meyeringn.github.io/), a Disabled transit rider, civic technologist, and Chair of the Philadelphia Mayor's Commission on People with Disabilities. This is an independent, nonpartisan project. It is not affiliated with or endorsed by the City of Philadelphia.

## License

Code: [MIT](LICENSE). Data and text: [CC BY 4.0](LICENSE-DATA.md).
