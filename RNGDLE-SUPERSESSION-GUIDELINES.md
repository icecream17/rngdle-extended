# RNGdle+ supersession guidelines

**Goal:** reward distinct achievements, not every consequence of an achievement. A mathematical implication establishes validity, not automatically desirability.

## When to suppress
- **Same witness or stronger version of the same achievement:** usually sufficient. Double Hop covers Three of a Kind because the very same three positions qualify.
- **Meaningful mathematical consequence:** favor when the construction explains the target, particularly a generic background reward. Twice Squared covers Pythagorean via the integer-triangle construction; Colorless explains divisibility by 3, 7 and 13 through the repeated RGB pair.
- **Game-specific structural proof:** equally legitimate. Five of a Kind guarantees Contiguous Trips within six digits. For number-theoretic properties defined beyond the game, distinguish a proof using the range (Rough→Deficient) from merely observing no counterexamples (Perfect→Even).
- **Independent interest can override any implication.** Keep Power of Ten and Binary Soul, recognizable zero/nine patterns, and distinct divisor-statistics achievements independently rewarding. Elementary incidental properties need not be suppressed: Prime→Odd and Factorial→Even are rejected.
- **Rarity is supporting evidence, not justification.** Consider target EP, its size relative to source EP, and how many rolls lose it. Do not automatically suppress digit length or other background badges just because they are common.

## Conditional supersession
Ask **why do the exceptions exist?**, not just how many there are.
| Exception type | Example | Default |
|---|---|---|
| Insufficient witness length | Zipper→Hopscotch; two-digit rolls lack a third position | Favor |
| Boundary case | Practical→Even; 1 needs no representation of 2 | Consider; not automatic |
| Restricted mathematical identity | Even-length Palindrome→Eleven | Favor |
| Same witness only in part of overlap | Rhyme→Two Pair only if the repeated chunk has distinct digits | Use a precise witness condition |
| Independently meaningful subtype | Zipper→Alternator; Semiprime→Square-Free | Keep independent unless other justification outweighs |
| Conditional equivalence, no intrinsic direction | Neighbor Chain and Gap One on two-digit rolls | Keep independent; global rarity alone is insufficient |

A condition may select a small fraction of the source without being objectionable. Power of Two→Base 16 0/1 is valid for exponents divisible by four. Conversely, even a tiny exception class can represent real additional information. Distinguish logical necessity, independent interest and mathematical extendability; do not use a fixed exception-rate threshold.

## Redundant supersessions

Before adding A → B, remove that edge in a test and trace active paths **from A to B** on every intended witness. For reviewed graph-only releases, the reusable redundancy checker takes pinned base and target HTML, verifies all removed direct edges simultaneously, and identifies newly possible alternative paths for actual witness checking; it is not an automatic delete-all tool. Omit the edge if a path always exists. Recheck after simultaneous removals. Count family priority and covered intermediates, and verify their qualification, EP tie order and witness conditions. A different source that happens to suppress B does not establish redundancy. Preserve attribution when A has no other path, even if the payout delta is zero.

For example, Power of Two reaches Even through Practical. Full Stack needs a separate rule at 64 and 128 because Byte Boundary is absent there. See [v53 examples](docs/power-coverage-v53.md) and run `node tools/test-power-boundaries.mjs` after changing these families or witnesses.

## Implementation and validation
1. Check the actual predicates, relevant witnesses, and all roll-range implications. Do not add a rule based on co-occurrence alone.
2. Higher EP within a family covers weaker members (declaration order breaks ties); explicit and conditional edges propagate through every earned badge, including covered members. Check that the proposed relationship is not already covered by a path on all relevant rolls.
3. Use a shared condition for scoring and coverage attribution. Keep all earned badges discoverable and their evidence expandable. Avoid cycles and accidental suppression of independent witnesses through family paths.
4. Recount changed predicates and recalibrate scores exactly for every authorized scoring change. Use [Calibration change recipes](docs/rank-change-recipes.md) and the complete portable histogram. Defer rarity only on staged source; publish the baked game and verified cache pointer/report together. Main must never display missing or stale roll tiers.
5. Explain surprising mathematical dependencies to players as an evidence improvement, not a reason to reject them. Record exceptions and rejected decisions in the [live backlog](RNGDLE-EVIDENCE-PLAN.md).

These are design guidelines, not an automatic rule generator. Independent gameplay interest is deliberately subjective.

For the 2026-12-26 v64 whole-library review, see [tiered supersession audit](docs/supersession-audit-v64.md). It distinguishes exact implication, active coverage, current payout and Accepted / Very likely / Likely / Possible / Unlikely / Rejected recommendations. The original Accepted tier was a design judgment, not automatic authorization. The author subsequently accepted the other top-tier rows and Very Likely rows scoped all or six digits, and rejected Turtle→Neighbors (homogeneous is a meaningful exception). The audit records the selected subset; all other proposals remain held.
## v31 nested supersession refactor
Fixed-divisor badges use D(fam,id,name,desc,divisor,includeZero=false), sharing predicate metadata, multiplication evidence and automatic strict edges. A covers B when A's divisor is a proper multiple of B's and A's zero policy implies B's. Generate immediate edges only; intermediate badges are guaranteed earned, and all earned badges propagate outgoing edges even when suppressed. Incomparable divisors stack; no blanket family grouping. Never transitively reduce conditional/witness edges through potentially unearned intermediates. Full Circle→Clean remains explicit. Perfect powers, sums of powers (exponents 3–18 only; no square-sum edge), and power anagrams now share the same nested-edge generator; existing sum/anagram edges verified identical. No unrelated mathematical implications automated. Browser cache signature includes divisor metadata; adaptive qualification source changes conservatively invalidate cache. All 19 fixed-divisor counts re-enumerated and matched PRECALC; strict closure completeness, IDs, cycle check and sample scoring passed. This was a pre-calibration snapshot. See the current manifests for release status. Commit 3ff52091a53e3c09eddff41fa4b21f88346d1005fef10207faaf1f58e029575d.
