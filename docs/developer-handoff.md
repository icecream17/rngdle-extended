# RNGdle+ developer handoff

Start here. This is the short **current** guide, not a changelog. Record new decisions in one owning document, update this page only when the current priority, decision or routing changes, and archive old checkpoints instead of appending every release here.

## Current focus

1. **P0:** correctness and save integrity as needed.
2. **P1 — main work:** mathematical appreciation through gameplay. Two authored chapters are implemented (ten levels + bonus). Author feedback: the first felt dull, confounded by already knowing the answers. Chapter 2 tests adjacent-swap routes and protected constraints as a different action, with no gating. Compare chapters with expert/new players for voluntary experimentation, comprehension, transfer and curiosity. The author now explicitly welcomes number-manipulation games independent of Classic badges/EP, including visually intuitive competitive weighted-bit grids or pattern formation/disruption. See the [new game direction and prototype candidates](gameplay-depth-ideas.md#number-manipulation-as-play-independent-of-badges--2026-12-26). Prefer testing one stand-alone strategic loop before adding chapter breadth, badge dependencies or wider progression.
3. **P2:** [real browser checks](browser-regression.md) (narrow/wide, both themes, accessibility, actual play and save behavior).
4. **P3–P5:** evidence and visual improvements, coverage proposals, remaining Discord ideas. These are side work, not the main P1 direction.

Approved badge work is implemented through Self-Expression, Double Reading, Inverted Echo and the associated hidden discovery. The stricter Direct Expression standalone badge is rejected; Square Portrait is held. The author-selected strict [exact-one-digit coverage](exact-one-digit-coverage.md) is implemented; the other proposals are not approved. Full Spectrum, Glass Prime and Perfect Portrait are approved hidden discoveries; see [the design decision](surprising-badge-design.md#accepted-hidden-discoveries--2026-12-25). Fraction Quine, Afterimage and Two Wrongs are held. No automatic new puzzle pools or progression gates. Don't infer permission to implement a proposal from a proof or an exploration.

Deferred: badge tree and badge-update changelog (approved backlog); actual historic replay, versioned export/import, cross-tab protection (hold), and wider progression/economy. See [QoL decisions](qol-v57-percentiles-settings.md) and the owning design documents for rationale. Stale Lab results are intentional. Use the current OEIS registry rather than old prose about unchecked row counts.

The author approved noteworthy [rapid-roll performance savings](rapid-roll-performance.md); preserve exact evidence and score/reveal integrity. The later rare-stall follow-up precomputes active display edges and avoids unnecessary DOM/reflow work. The opt-in [EP tie lookup and comparison bars](qol-v57-percentiles-settings.md#2026-12-26-score-comparison-follow-up) use an exact versioned tie asset; preserve the lazy spoiler warning and regenerate only from verified scores after a scoring change.

## Navigation — one owning source per question

| Question | Canonical starting document |
|---|---|
| What is currently deployed/scored? | [Main source](https://github.com/icecream17/rngdle-extended/blob/main/index.html), [rank manifest](rank-cache-current.json), [score manifest](score-cache-current.json). Live: https://icecream17.github.io/rngdle-extended/ (deployment may lag; do not edit old personal-site redirect). |
| How should a badge be added/changed? | [Badge introduction checklist](badge-introduction-checklist.md), [coverage principles](../RNGDLE-SUPERSESSION-GUIDELINES.md), [whole-library tiered supersession audit and author decisions](supersession-audit-v64.md), [OEIS registry](oeis-badge-status.md), [boundary proposals](oeis-boundary-proposals.md), [example policy](badge-examples.md). |
| What is the current gameplay design / level work? | [Level design](level-design.md), [deduction notebook](missing-digit-deductions.md), [mechanics and narrative](mechanics-and-narrative.md), [larger gameplay idea notebook](gameplay-depth-ideas.md). Current focus above resolves old exploratory notes. |
| What badge/evidence ideas are outstanding? | [Evidence and scoring decisions](../RNGDLE-EVIDENCE-PLAN.md), [badge ideas](../RNGDLE-IDEAS.md), [surprising badges](surprising-badge-design.md), [expression research](orderly-friedman-design.md), [exact-one audit](exact-one-digit-coverage.md), [repeated-pattern coverage audit (selected strict subset implemented; other proposals held)](repeated-pattern-coverage.md). |
| How to release scoring or presentation? | [Calibration recipes](rank-change-recipes.md) is the primary entry. [Rank release reference](rank-cache-release.md) and [score shard reference](score-cache-workflow.md) are specialized supporting documents. |
| What changed previously? | [Early historical log](developer-history.md), [archived v54–v61 handoff](developer-history-v54-v61.md), [visual audit](visual-audit-v40.md), [tangential audit](tangential-audit-2026-12-17.md). Immutable release reports, not narrative version numbers, prove scoring. |

## Release invariants

- Keep uniform Classic RNG, discoveries independent of payout (covered badges remain discoverable), stable IDs/save key, and separate Lab, assisted and puzzle progress. Family winner is chosen before outside suppression; every earned badge propagates outgoing edges. Predicate/evidence must use the same witness. Preserve hidden-badge policy and historical records.
- Before any source edit verify the pinned current source, rank and score manifests. Follow the recipe for the actual source diff and captured dependencies; diagnostic flags are not authorization. Scoring changes bump CALC_VERSION; presentation-only changes still require an exact source rebind, retaining version and unchanged shard data. Publish neither deferred rarity nor stale scoring.
- Persist immutable source/baseline and score manifest, stage verified baked index, report and both pointers together, read back and fast-forward with the expected base. Release report filename: `rank-release-v{version}-{first 12 characters of sourceHash}.json`. Generate the public histogram-only percentile asset only as required by the versioned scoring workflow; verify public rarity guide and no secret exposures.
- Run the relevant tests (the [badge checklist](badge-introduction-checklist.md) has the complete test map). Record what was actually verified, and separate simulated DOM coverage from real-browser and human playtesting.

## Handoff discipline

Keep the next conversation able to resume: when something changes, record the decision/hold/rejection in the owning document, last verified branch/commit if staged, exact evidence/proof, tests, unresolved limitations and concrete next action. Checkpoint before long operations/context pressure; keep main calibrated. Don't rely on chat history or scratch files.

Approved Census and Sum of First Cubes: see [the decision and exact-count test](census-and-first-cubes.md). Both are standalone ordinary badges; further Faulhaber badges and rejected Census candidates remain unapproved.

Numeric presentation follows the browser locale for aggregate quantities and probabilities, while roll identities, digit/math evidence and machine formats remain ungrouped. See [the numeric presentation and parsing contract and browser checks](browser-regression.md#locale-sensitive-numeric-presentation-2026-12-31); keep scoring independent of locale.
