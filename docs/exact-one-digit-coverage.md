# Exact-one-digit coverage audit (v61 predicates, 2026-12-24)

**Status: selected strict edges implemented in v62.** The audit below records the original v61 predicates, paths, payout and candidate policy; see the author decision and exact release verification first. Other proposals are not approved. See [coverage principles](../RNGDLE-SUPERSESSION-GUIDELINES.md). The ten targets are Ghost (0), Hydrogen through Fluorine (1–9); Ghost has 323,848 qualifying rolls (309 EP); each nonzero exact-one badge has 354,294 (282 EP). Nitrogen already covers Lucky Seven and this was the only strict outgoing implication from any of the ten targets to another ordinary badge.

`node tools/audit-exact-one-digit.mjs --graph` compares every ordinary badge against the ten targets. Deterministic counterexample prefilter followed by every roll from 0–999999; surviving counts must equal PRECALC. The optional graph phase tests active forward and reverse paths and current payout on every strict source membership. No membership changed. Hidden sources excluded from this player-facing review. Baseline source before the spacing-only rebind: `ce719b83c02f756f930ae46af18c4f956403aea942137cf50b5b0c74fc61656a`.

Result: 64 ordinary sources have 141 strict incoming implications; none already has an active path to its indicated target, none has a reverse path, and all indicated targets currently pay EP on those rolls. There are also 668 at-most-one (digit present on some qualifying rolls) and 175 at-least-one (not all exactly one) pairs; many are merely finite-list or incidental properties. At-most-one and at-least-one results are constraints, **not** automatic coverage proposals.

## Author decision and implemented v62 release (2026-12-24)

- Approved: all 17 recommended strict edges in the first table, plus Prime Convention → 1,3; Prime Legion → 7,9 (inherits 1,3); Prime Supreme → 2,4 (inherits 1,3,7,9). The latter six direct edges give the full approved nested Prime family coverage without duplication; Prime Permutations and Prime Assembly gain no new direct edges.
- Approved individually: Pi → 3 and Tau → 6. The author justifies the integer part of these infinitely long decimal constants, not incidental singleton digits in their finite prefixes. Pi → 4 and Tau → 2,3 are deliberately not added, nor the other constant-prefix proposals.
- Not approved: any witness-conditioned edges (including Odd One Out/Firefly, Runway, Perfect Landing, Mountain/Valley), generic distinctness, suffix/reference/power-anagram policies, or other strict candidates. No qualification or family changes.

**Exact result:** 25 new strict edges, 17,222 strict qualification checks; 6,444 roll score changes, all decreases, all 523 qualification counts unchanged. Every changed score plus periodic guards was checked against the reference scorer (14,878 old/new score evaluations). The cap falls by 564 EP because each 2–9 roll loses 282 EP, so twice the maximum decreases by 564. The actual capped score changes for 0 and 1 are −309 and −282 respectively. All 12 score shards patched/read back; no example identity changes. [Exact v62 release report](rank-release-v62-fdb52e871ac7.json), [current manifests](rank-cache-current.json) and [score manifest](score-cache-current.json). `node tools/test-exact-one-digit-coverage.mjs` verifies membership, direct-edge necessity, active nested-family paths, exact policy, and coverage explanations. Rank/cache/incremental, records, prior coverage and new-expression tests, OEIS, puzzle seeds, authored/deduction levels, examples, public info and percentiles passed. Real-browser visual verification remains separate.

## Original audit — recommended strict edges (approved)

| Source | Exact-one digits | Source rolls | Why |
|---|---|---:|---|
| Zero through Nine | Corresponding digit for each | 1 each | Same exact decimal witness; direct stronger form. On 0/1 verify cap-adjusted impact separately. |
| Power of Ten | 1 | 6 | Decimal representation is one 1 followed by zeros. |
| Hello | 0 | 9 | Contains 07734 and needs a nonzero leading digit; precisely one zero in all six-digit rolls. |
| Sequence (6) | 4, 5 | 9 | Every length-six interval of consecutive digits in 0–9 contains 4 and 5 exactly once. |
| 4 Consecutive Numbers (Scrambled) | 0, 8, 9 | 44 | Canonical four-term witness with a multi-digit term must use 7,8,9,10 or 8,9,10,11 at this size. |

These are 17 strict edges. Favor structural implications plus the exact one-digit identities; evaluate the simultaneous graph, example policy, cap, and actual EP histogram before shipping. Another reasonable approach is to cover other singleton occurrences in the last two rows only when they belong to the same whole-number witness, but the strict cases are less arbitrary.

## Original audit — witness-conditioned candidates (not approved)

These are more compelling than blanket distinctness: the source's *defining witness* explicitly identifies the unique position(s). For each digit target, add a condition matching the digit value of the singleton or endpoint; don't suppress other exact-one digits. No unconditional cross-digit edge.

| Source | Covered witness | Qualifying rolls | Currently paying target hits |
|---|---|---:|---:|
| Odd One Out | The sole differing digit | 1,458 | 1,458 |
| Firefly | The one non-repeated digit | 1,215 | 1,215 |
| Runway | The unique minimum and maximum endpoints | 10,452 | 20,904 |
| Perfect Landing | The unique maximum and minimum endpoints | 20,769 | 41,538 |

Firefly and Odd One Out share a family; Firefly is a strict subtype, so add the conditional family-propagated rule only at Odd One Out (recheck actual path on every Firefly roll after addition). The endpoint rules must use the first/last digit equality condition: do not cover unrelated singleton digits in the middle. The corresponding 282 or 309 EP is per target before cap adjustment. All these witness obligations, current payouts, and absence of existing/reverse paths were verified exhaustively via `node tools/audit-exact-one-witnesses.mjs`. For Odd One Out, 126 rolls have 0 as singleton and 148 for each nonzero digit; thus all ten targets are meaningfully represented.

Consider the same narrow idea for Mountain → its unique peak digit (16,992 rolls), Valley → its unique trough digit (23,817). The extreme's uniqueness is a consequence of the strict rise/fall rather than explicitly naming uniqueness, so classify as secondary rather than blanket coverage. All targets presently pay and no current/reverse paths were found. The full combined graph must be checked only if approved.

## Original audit — consider (only selected subset approved)

- **Prime Convention** (6,360) implies 1 and 3; **Prime Legion** (1,440) implies 1,3,7,9; **Prime Supreme** (720) implies 1,2,3,4,7,9. These constraints are a consequence of the highly prime-producing digit multiset within the game universe. They are interesting but more finite-range dependent than the above structural arguments. If approved, only add Convention→1,3, Legion→7,9 and Supreme→2,4 (shared nested family should propagate the rest; independently verify paths after the change). Loss of 564, 1,128 or 1,692 EP per tier, respectively, before considering other simultaneous rules.
- Exact constant-prefix badges: Pi→3,4; Euler's Number→1,7; Tau→2,3,6; Golden Ratio→6,8; Fibonacci→2,3. These are directly readable from all allowed prefixes, but not generally true when extending the prefix length. They are analogous to exact references, not deeper identities.
- Literal Exact References: 25 badges (see complete audit output); their exact value forces the relevant singleton digit counts. A consistent policy would cover *every* singleton for all such references (rather than cherry-pick), or keep them all independent. Because reference achievements reward their meaning, not the digit multiset, prefer independence unless the author wants a generic exact-reference rule.

## Not recommended by default

- Heterogeneous guarantees at most one of every digit, but does **not** guarantee the presence of any particular one. Conditional coverage of all earned exact-one badges would remove 309/282 EP for every present digit, often more than the source's own 593 EP. It would erase a large part of the diversity of ordinary rolls. It is not the same achievement as specifically seeing e.g. a 7 once. 168,571 Heterogeneous rolls have 972,820 total exact-one co-earnings (including 89,362 Ghost and 98,162 of each nonzero badge). Ascension, Decay, Cascade, Waterfall, Scramble, Snake Eyes (except 1), and open keypad shapes have analogous uniqueness constraints. Evaluate those only if choosing a coherent new policy; don't individually add a pile of conditional edges.
- Feather and Perfect Ten put upper bounds on high digits; Heavy and Heavier constrain low digits. This is a secondary sum bound, not a specific digit witness. E.g. Perfect Ten plus 9 occurs on 30 rolls, but Perfect Ten does not entail a 9.
- Suffixes and literal slices guarantee presence, not uniqueness (e.g. Clean→Ghost on 66,430 of 100,000; Semi-Clean→5 on 59,049 of 100,000). Conditional overlap largely checks the target's independent additional information. Keep independent. At-least constraints with zero exact-one overlap (e.g. Deep Void) don't qualify at all.
- Reverse Divisible→1,8, several sums of high powers→particular digits, Base 4 Staircase→8, and power-anagram tiers → particular digits are finite-range enumeration facts; the property is not a direct decimal occurrence construction. Don't infer a generic rule from these.

## Reproduction and next decision

The full machine-readable result (including every strict and at-most/at-least candidate) is produced by the audit command above. The graph phase and the separate witness audit check current paths, not an unapproved combined graph. The audit's original statistics predate v62; rerunning on current source will detect the implemented paths. The combined graph was checked for the author's selected edges.
