# Philly 2050 Scoreboard

Independent, nonpartisan static site (GitHub Pages from `main`) tracking City of Philadelphia climate goals, with discussion guides. Plain HTML/CSS/JS, no framework, no backend. Disabled people are primary users.

## Commands
- `npm run build`: after ANY change to `js/data.js`, `js/i18n.js`, or `js/render.js`. Writes the English pages and `data/` downloads.
- `npm test`: unit tests, data rules, static checks (fails if the build is stale). Run after every change.
- `npm run serve`, then check http://localhost:8000 at 375px and 1280px, in English and Spanish.

## Rules
- Every number comes from a linked source in that goal's `sources`. Never add a number from memory. Update the goal's `checked` date and CORRECTIONS.md when you change one.
- Never invent a "City says" rating. Quote the City's own rating or leave `citySays` null.
- Every user-facing string needs English and Spanish (tests enforce it).
- Identity-first language: "Disabled people", "personas discapacitadas". Never "people with disabilities", except in official names such as the Mayor's Commission on People with Disabilities.
- Never carry meaning with color alone; badges keep their word and shape.
- No inline scripts (CSP). Outside hosts allowed: Google Fonts and GoatCounter only. Adding one means updating the CSP in both HTML files and the README Privacy section.
- Nonpartisan: score against the City's own goals; no candidates or parties.
- `meta.pilotsConfirmed` stays false until Net Impact Philadelphia and Disability Pride Pennsylvania agree to be named.

## Workflow
- Small, targeted edits. Don't regenerate whole files.
- Work on a branch and open a pull request.
