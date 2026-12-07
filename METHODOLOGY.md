# How the Philly 2050 Scoreboard scores

## Which goals are on the board

Goals the City of Philadelphia has set for itself in its own climate plans and progress reports: the Climate Action Playbook (2021), the Municipal Energy Master Plan and its 2025 update, the 2025 Climate Action Update, the Philly Tree Plan, the Zero Waste and Litter Action Plan, and Vision Zero. A goal goes on the board if it has a deadline. Utility and SEPTA commitments are not included (yet).

## Two readings, side by side

**City says** is the City's own rating, quoted from the source, where the City publishes one. We never infer a City rating.

**Straight-line check** asks: if the City moved at a steady pace from the baseline year to the deadline, how far along should it be in the year of the latest number?

```
needed  = (latest year − baseline year) ÷ (deadline − baseline year)
actual  = progress made ÷ progress promised
On track  if actual ≥ needed
Behind    if actual < needed
```

How "progress" is measured depends on the goal:

| Kind | Example | actual |
| --- | --- | --- |
| `reduction` | 219,306 → 112,057 tons, goal 109,653 | (baseline − latest) ÷ (baseline − target) |
| `reduction_pct` | 31% cut, goal 100% | latest ÷ target |
| `share` | 6% → 30% renewable, goal 100% | (latest − baseline) ÷ (target − baseline) |

A goal with more than one measure (electricity and heating, for example) is **Mixed** when the measures disagree.

## Plain statuses

| Status | Meaning |
| --- | --- |
| Done | Completed, per the City |
| In progress | Not due yet; work under way, no measurable number to check |
| Not reported | No current public number, or the deadline passed without one |
| Can't check | A number exists, but without a year or baseline we can place on the line |

## Limits, stated plainly

- Real progress is rarely a straight line. Big projects (a solar farm, a building retrofit) arrive in steps. Treat Behind as a question, not a verdict.
- "Carbon neutral" means net zero. Treating it as a 100% cut is a rough guide.
- Citywide emissions are measured in periodic inventories, so the latest number can be several years old.
- We only use public sources. The City may have newer data that isn't published yet; if so, we'd like to add it.

## Keeping it current

Each goal has a `checked` date: the day a person last compared it with its sources. When a new City report comes out, update `js/data.js`, run `npm run build` and `npm test`, and log the change in CORRECTIONS.md.
