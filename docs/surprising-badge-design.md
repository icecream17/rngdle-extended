# Surprising badges and core development checkpoint — 2026-12-24

Design exploration only. The author requested ideas and principles, not new badge predicates, currencies, unlocks, or mode changes. Closed digit-height graph points are the only runtime change in this pass.

## What to optimize

A surprise is a violated reasonable expectation followed by a satisfying explanation. Rarity and spectacle alone are not sufficient. A strong badge feels discoverable in hindsight: the rule has a natural concise statement, the number visibly does something unexpected, the evidence explains why, and the property is worth appreciating even without its EP. Prefer intersections with a mathematical relationship to arbitrary conjunctions of unrelated rare badges. Find the rule before checking its count, not a list of rare numbers and then a bespoke rule that picks them out. Avoid trivial identities or arbitrary exclusions used solely to tune frequency. Surprise can occur in ordinary badges and authored puzzles as well as secret discoveries; secrecy, badge type, scoring, and animation are separate design decisions.

Candidate-generating mechanisms:
- Self-reference or a number reassembling itself from its parts.
- Two genuinely different valid readings of the same object (new witness, not a duplicate operand order).
- One operation commuting with a transformation in an unexpectedly exact way.
- A second representation making a hidden relation visible.
- Surprising robustness under an entire family of transformations or a non-obvious inevitable consequence.
- An apparent contradiction resolved by a proof or a counterexample, which may be better as an authored puzzle/evidence moment than a separate scoring badge.

## Checked candidate rules — proposals, not implementation

The counts below are independent explorations over ordinary integers 0..999999 in the current roll range, not production qualification integrations or score estimates. Split-based cases iterate all decimal split positions, prohibit leading-zero substrings and use positive terms. All candidate names provisional. Existing adjacent badges (Equation, Prime, Reverse Divisible, base families, digit-power sums and others) require a full duplicate/supersession review before any integration. No existing hidden triggers disclosed in the public guide.

| Candidate | Exact exploratory rule | Verified example | Hits |
|---|---|---|---:|
| Square Portrait | Split the decimal number into positive integers a,b with canonical decimal strings and n=a²+b². | 1233 = 12² + 33²; 990100 = 990² + 100² | 5 |
| Double Reading | Two distinct three-term contiguous canonical positive partitions are valid equations under different operators (+, −, ×, ÷); multiplication factors and division divisor/quotient >1. | 32266 → 3×22=66 and 32−26=6 | 32 |
| Radix Reversal | At least two digits, no trailing zero, non-palindrome; some base 2..36 interprets the reversed decimal digit string as n, with valid digits. | 46 = 64 in base 7 | 33 |
| Prime Under Erasure | Prime with at least three decimal digits; every single-position deletion yields a canonical prime, with at least two distinct resulting primes. | 317 → 17,37,31 | 46 |
| Mirror Product | There exist integers a,b≥10 neither palindromic nor ending in zero; n=a×b nonpalindromic and not ending in zero, and reverse(n)=reverse(a)×reverse(b). | 288=12×24, 882=21×42 | 5,588 |

Square Portrait was initially a candidate; the author considers its surprise value low and the arbitrary split unpersuasive. Hold it. Double Reading is directly connected to existing Equation witness exploration, and would need both distinct witnesses displayed. Radix Reversal is a simple cross-representation surprise, Prime Under Erasure is robustness (show all deletions), and Mirror Product shows that non-secret, comparatively common surprises are also valuable. The last may instead be a demonstration or a family badge; it is not intended to be made hidden merely to inflate excitement. Counts: enumerated all n and canonical splits, evaluated integer base representation by monotone base search, used an exact sieve for deletion primes, and enumerated unordered factor pairs a≤b with a×b<1,000,000 for reversal. Distinct qualifying rolls counted once.

## Taste and delivery

- Establish the expectation, then show the surprising witness (or the first ordinary witness before the second). Reveal only enough to let the player see the relation; offer expansion if the proof is longer.
- Reward meaning, not mere scarcity, arbitrary references, or a flood of nearly identical badges. A badge's name, rule, mathematical witness, and reveal should reinforce the same idea. Avoid separate EP for obvious consequences if that duplicates the same witness.
- Rare secrets are most effective as punctuation, not a compulsory collection quota, grind gate or required puzzle prerequisite. Distinguish permanent mathematical discoveries from ephemeral cosmetic jokes and player-achievement events. Do not change Classic odds, grant discovery for inspected partner numbers, fake a rarity reveal, or introduce unexplained EP.
- Test with fresh players: would they guess the rule from the witness? Does the explanation make it feel obvious in retrospect? Would they still care if the EP were zero? Does it transfer to another example, provoke experimentation, or merely reward memorizing a number? Frequency is a constraint, not a surprise metric.
- A surprise may belong in a level, an optional exhibit or a linked witness rather than another badge. E.g. the existing four-hole Deep Void + Complement fixture produces its "aha" through the player's own deduction.

## Actual outstanding non-sideline work (P1)

The highest priority remains mathematical appreciation through meaningful gameplay, not more collection/palette/scoring chores. Missing Digit and Max EP are retained as random activities; the authored first chapter in [level design](level-design.md#revised-opening-chapter--faster-development-2026-12-18) is now playable.

1. The author approved the revised opening progression and it is implemented in v60, including inline rule definitions and optional hints. It has not been human-playtested.
2. Evaluate the intended experience, not just difficulty: observe deductions rather than guesses, comprehension, transfer to a fresh puzzle, curiosity, willingness to continue, and friction. Use the decision record; revise or reject levels based on that.
3. Review badge-by-badge for mathematical affordances (deduce, construct, transform, compare, visually inspect), then expand the strongest proven patterns into coherent chapters. Do not require full inventory review before the first playtest or invent a level for every badge.
4. If the mechanic does not carry sufficient agency/replayability, compare with one focused Draft/Contracts or Forge experiment. Decide the overarching progression, objectives, connected encounters/chapters and possible adventure structure after finding what works. Keep assisted outcomes separate and Classic accessible.
5. P0 correctness/save integrity and release verification remain cross-cutting. P2 layout/accessibility, P3 evidence, P4 supersessions/presentation, P5 Discord ideas and new badge proposals remain secondary. No new game mode, story, unlock gating, economy, or experimental badge is authorized just by this note.


## Follow-up — 1–2–3 and split relationships (2026-12-24)

Author initially favored Double Reading as a direct extension of Equation; the follow-up approval below authorizes implementation. They prefer predicates independent of fixed decimal length, where appropriate.

- For six-digit A|B|C (widths 1,2,3), no solutions to A+B²+C³=N even with padded blocks. A+B²=C³ gives exactly three with B,C>1 (205003, 402002, 411005). It is more naturally a variable-width split equation: allowing all canonical contiguous positive blocks with A,B,C>1 gives 116 qualifying numbers (e.g. 4115 = 4|11|5; 4+11²=5³). This is a candidate, not a scoring badge.
- 473859 = 473|859, each corresponding digit pair sums to 12. Candidate Inverted Echo (now approved, see follow-up): even decimal length >=4, equal sum for every pair of corresponding positions across the two halves. Exactly 615 four-digit and 4,665 six-digit matches, 5,280 total. This is the halfwise analog of Sum Pairs, distinct from its mirrored pairing, and analogous to Pitch-shifted Echo's constant difference rather than constant sum. Exclude two-digit vacuity, not arbitrary further rarities. Examine supersession and overlap before approval.
- Favor size-general operations such as correspondence, reversal, permuting, robust deletion, and existential contiguous partitions, as long as the witness has a mathematically meaningful relationship rather than a tuned count.

## Approved badge and self-reconstruction follow-up (2026-12-24)

The author approved Double Reading and Inverted Echo, asking for appropriate family/supersession, and asked to focus this prompt on anti-concatenation into a self-equal arithmetic expression. See [self-reconstructing expressions](orderly-friedman-design.md) for the exact approved badge audits and recommended family/coverage choices, and the independent strict flat proof. There are 648 orderly Friedman rolls, 91 of which qualify by literal binary operator insertion without parentheses or unary signs. The complete [roll list](orderly-friedman-numbers.json) and [verified witness table](orderly-friedman-witnesses.tsv) are saved for evaluation. The proposed Self-Expression badge and stricter Direct Expression alternative are not approved implementations. The other two are approved and queued for the next calibrated scoring release; no runtime scoring changes were made in this research pass.


## Badge authorization follow-up

Author approved broad Self-Expression only; Direct Expression is not a standalone badge. Exact direct-expression multiplicity analysis identified a unique genuinely distinct dominant-power pair; author permitted a hidden multiple-solution badge, and Alter Ego is the narrowly defined secret candidate selected for implementation. See [proof and design](orderly-friedman-design.md#final-badge-decisions-and-distinct-multiple-solutions). Double Reading and Inverted Echo are included in the same calibrated v61 release. See [exact rank report](rank-release-v61-ce719b83c02f.json). See the updated [badge introduction checklist](badge-introduction-checklist.md).

## Accepted hidden discoveries — 2026-12-25

Author accepted Full Spectrum, Glass Prime and Perfect Portrait (the last three of the six proposed Transcendent candidates). Implemented on the calibrated v64 staging branch; the release pointers identify the exact snapshot. Fraction Quine, Afterimage and Two Wrongs remain unapproved; do not add them or their puzzle witnesses without approval. The optional Afterimage three-digit deduction is useful if revisited, but not a public puzzle while a secret implementation is contemplated.

- **Full Spectrum** (`fullspectrum`): concatenate canonical n² and n³; each of 0–9 must occur equally often and at least once. Exactly 12 hits. E.g. 69 gives 4761 | 328509. The decimal length argument makes odd input lengths impossible: the total is from 5L−3 to 5L, so for even L only 5L is possible. Exact BigInt cube (the square is safe as Number for the roll universe). Both powers and per-digit multiplicities are the evidence. Exact OEIS [A363927](https://oeis.org/A363927), all in-range terms agree.
- **Glass Prime** (`glassprime`): prime and every single canonical-position replacement by a *different* digit, including replacing the first with 0, is composite. 0 and 1 are not composite. Exactly five hits, the same five as [A050249](https://oeis.org/A050249). In particular 929573 fails because 029573 = 29573 is prime. The evidence table gives a genuine prime divisor for all 54 altered numbers of each six-digit witness. Strictly covers Prime; its outgoing strict edges remain active.
- **Perfect Portrait** (`perfectportrait`): the entire numeral is the decimal digit sum concatenated with the strictly positive digit product, in either order. Exactly ten hits (five unordered pairs): 119/911, 1236/3612, 19135/13519, 19144/14419, 261296/129626. For 1236 the sum is 12 and product is 36; the partner has the same multiset. The exact partition and colored sum/product equations use the same witness. Strictly covers Self-Portrait, which already covers Void. OEIS A062237 is related but not equivalent (zero products and only sum-first), so no exact link.

Each standalone hidden ID uses existing Classic-only secret discovery; Lab inspection/Collection do not unlock. Do not expose the triggers through ordinary levels, public rarity guide or achievement quotas. This implementation follows the approved rules with no arbitrary rarity thresholds, no changes to other predicates or existing relative order. Reproducible membership, payout and simulated UI verification: `node tools/test-transcendent-badges.mjs`. The exact release report proves 37 candidates (including cap checks) and 27 changed scores, with 7 patched and 5 unchanged score-cache shards. Existing top percentile cutoff and count stay unchanged; no score changes outside these three disjoint memberships. Human playtesting remains outstanding.

Release validation: rank/score binding and exact fixed histogram rechecked, all 27 changed scores patched against the previous immutable shard values. The rank, adaptive/incremental cache, inventory, records, roll-surprises, percentile, deduction, authored-level, and new Transcendent badge suites passed; exhaustive examples and puzzle seed checks passed; public rarity guide updated and its seven examples rechecked with no secret exposure. Real-browser testing was attempted but the selected environment had no Chromium binary and its Playwright download failed; simulated DOM checks are not visual or human-playtest evidence.
