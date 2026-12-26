# Repeated-pattern and echo supersession audit — 2026-12-25

**Later decision (v65):** [author-selected whole-library review](supersession-audit-v64.md) approves Contiguous Sixes → Balanced Pairs and the six-position Sum Pairs → Divisible by Three consequence. Sequence (6) now inherits Divisible by Three; its previous direct edge is removed. Other previous holds remain unless explicitly promoted in that review.

**Decision: recommended strict subset approved for v63; all other proposals remain held.** The tables below preserve the v62 before-state. Audit on the calibrated v62 predicates, source `fdb52e871ac7771c2c8c287f7d2213cc9fea69eecd654ed53741670f10206da8`. The live main source at the time includes later level-presentation changes, but its scoring sections and CALC_VERSION were compared byte-for-byte against this pinned source and are identical. Review [coverage guidelines](../RNGDLE-SUPERSESSION-GUIDELINES.md) and existing held/rejected decisions before implementing.

Reproduce: `node tools/audit-repeated-pattern-coverage.mjs --review > audit.json` (97 nearby structural badges, every one of 1,000,000 rolls; exact bitsets and pair intersections; 94 detailed source/target/condition checks). `--all-strict` separately checks every strict pair with a potential but not immediate unconditional active path (111). The 97 badges have 273 strict directional implications over the game range. 42 have no potential directed path, and another four have a missing active path on some qualifying rolls (Echo→Pair, Five of a Kind→Rhyme, Rhyme→Pair, Pocket Mirror→Pair). The latter four all already pay zero target EP; don't turn every path gap into a rule. The audit checks actual current forward/reverse paths and whether the target pays; periodically compares the incoming-edge payout model against the production scorer. The selected direct strict edges are implemented and calibrated in v63; the audit numbers below remain the pre-change evidence.

## Requested checks — all four are strict

Two Contiguous Triples is exactly `AAABBB` with A≠B, A≠0 (81 rolls). This is a remarkably productive single witness.

| Source → target | Qualifying source rolls | Target still pays | Reason |
|---|---:|---:|---|
| Two Contiguous Triples → Pitch-shifted Echo | 81 | 81 | The two halves have signed difference B−A in every corresponding position. |
| Two Triples → Duality | 810 | 729 | Two digits occur three times each; covers all 81 contiguous cases after propagation. |
| Two Contiguous Triples → Sum Pairs | 81 | 72 | All reflected pairs are A+B; the nine cases A+B=9 instead pay Complement. Leave Complement independent. |
| Two Contiguous Triples → Paired Bookends | 81 | 81 | Starts with AA and ends with BB, with different digits. |

All lack current active forward and reverse paths. Add Duality at **Two Triples**, not both Two Triples and Two Contiguous Triples, because the latter already strictly covers the former. Inverted Echo also strictly qualifies (halfwise sum A+B), but Pitch-shifted Echo already covers it within their series on every such roll; with the Pitch-shifted edge added, no direct Inverted Echo edge is needed. Two Contiguous Triples already covers the contiguous full house, ordinary Two Triples and their descendants. Source/target discoverability is unchanged.

## Recommend — further strict same-witness / structural rules

| Source → target | Source | Target still pays | Rationale |
|---|---:|---:|---|
| Three Pair → Trinity | 9,720 | 9,720 | Exactly six positions, three distinct digits in pairs. |
| Firefly → Contiguous Pair | 1,215 | 162 | At least three identical digits and only one other digit; some equal digits must be adjacent. |
| Firefly → Hopscotch | 1,215 | 243 | The same repetition guarantees an equal digit two places later (already true in the four-digit minimum). |
| Sequence (6) → Pitch-shifted Echo | 9 | 9 | The second half shifts every digit by exactly ±3. |
| Sequence (6) → Sum Pairs | 9 | 7 | Any mirrored pair in the arithmetic sequence has the same sum. Two cases instead pay Complement. |
| Contiguous Three Pair → Eleven | 729 | 646 | AABBCC = 11 × (10000A+100B+C), including A=C. |
| Balanced Pairs → Divisible by Three | 4,665 | 1,761 | Three adjacent equal sums k give total 3k. Reconfirms earlier unapproved proposal. |
| Interleaved Sequence → Divisible by Three | 240 | 103 | Each consecutive triple has sum divisible by 3. |
| Interleaved Sequence → Neighbors | 240 | 87 | Both interleaved sequences explicitly contain numeric neighbors. |
| Sequence (6) → Divisible by Three | 9 | 4 | Six consecutive digits sum to 6a+15. |
| Double Staircase → Takeoff | 120 | 120 | Identical strictly increasing halves force first digit < last. |

No indicated target has an existing or reverse path. Arithmetic/divisibility and Takeoff are secondary consequences rather than identical named patterns. If the more general Even Spacing rules below are selected, both direct Sequence (6) → half-shift/sum-pairs edges are redundant via existing Even Spacing coverage; choose the least redundant graph after approval.

## Consider — closely related conditional/witness rules

| Source → target | Precise condition | Co-earned | Target pays |
|---|---|---:|---:|
| Paired Bookends → Pitch-shifted Echo | 4 digits (AABB) | 81 | 81 |
| Paired Bookends → Sum Pairs | 4 digits (AABB) | 81 | 72 |
| Paired Bookends → Contiguous Two Pair | 4 digits (AABB) | 81 | 81 |
| Contiguous Three Pair → Paired Bookends | AABBCC, A≠C | 648 | 648 |
| Contiguous Three Pair → Palindrome | AABBAA | 81 | 81 |
| Contiguous Three Pair → Full House | AABBAA | 81 | 81 |
| Contiguous Three Pair → Four of a Kind | AABBAA | 81 | 81 |
| Contiguous Three Pair → Duality | AABBAA | 81 | 81 |
| Contiguous Three Pair → Bookends | AABBAA | 81 | 81 |
| Echo → Three Pair | 6 digits, three distinct digits in repeated half | 648 | 648 |
| Cyclic Shift → Three Pair | 6 digits, three distinct digits in first half | 1,296 | 1,296 |
| Palindrome → Three Pair | 6 digits, three distinct mirrored pairs | 648 | 648 |
| Even Spacing → Sum Pairs | 4+ digits | 71 | 66 |
| Even Spacing → Pitch-shifted Echo | 4/6 digits, nonzero step | 30 | 30 |
| Homogeneous → Echo | Even length | 27 | 27 |
| Homogeneous → Sum Pairs | 4+ digits | 27 | 27 |
| Homogeneous → Bookends | 4+ digits | 27 | 27 |

Only use the indicated same positional witness; do not make generic co-earning rules when the middle digits can add independent information. The 81 six-digit Paired Bookends/Pitch-shifted Echo matches are the Two Contiguous Triples pattern, so keep the four-digit rule distinct if authorizing the direct Two Contiguous Triples edge. Paired Bookends/Contiguous Two Pair can extend to exactly two runs covering the whole roll, but the additional 5/6-digit cases all presently pay 0 for Contiguous Two Pair (Contiguous Full House covers it). Sum Pairs in longer Paired Bookends can depend on unrelated middle digits.

Contiguous Three Pair is a particularly good two-case design: AABBCC with distinct A,C implies Three Pair (already covered) and therefore Trinity when implemented in v63, whereas AABBAA entails the other repeated-pair achievements. The Bookends case matters because it wins the tie with Mirror Bookends in the family; covering Mirror Bookends alone would not suppress the paying Bookends. Do not reopen the prior held **Echo → Bookends** rule just because some related patterns overlap.

A full repeat/rotation/mirror of 3 distinct digits supplies **all three** pairs, unlike a shorter Pocket Mirror or Rhyme with an unrelated third pair. Double Staircase (84 six-digit hits for Three Pair) inherits the Echo edge when implemented in v63. Even Spacing explains the two Sequence (6) implications and would also cover Sum Pairs on Homogeneous via the existing Homogeneous→Even Spacing edge. Prefer the general witness rule if conditional edges are acceptable. No new conditional rule should be inferred merely from these proposed proofs.

## Other strict and secondary possibilities

- **Contiguous Sixes** (9 rolls) strictly implies Balanced Pairs, Echo, Bookends, Sum Pairs, Flush and Square Product; all six targets presently pay on all nine. The first four express repeated positions; prefer the more general Homogeneous rules above where applicable (Balanced Pairs remains a six-digit-only source). Flush and Square Product are secondary consequences of identical digits. Three/Seven/Thirteen divisibility also hold (all nine currently pay zero), so no need to add more divisibility paths merely because the values are multiples of 111111.
- Three Pair→Square Product whenever no zero (7,560/9,720, all pay); Echo→Square Product when no zero (819/999, all pay); Cyclic Shift→Square Product when no zero (1,512/1,863 co-earned, payout not checked separately). Each paired digit contributes its square. Double Staircase→Square Product is strict (120/120, all pay) because its first half strictly increases from a nonzero digit; it would be redundant if the Echo conditional is used. More mathematical than incidental implication, but separate number-product achievement; consider rather than automatically approve.
- Heavy Metal→Flush (20/20 pay), →Divisible by Nine (20 strict, 16 pay): uses only 0/6; digit sum always 18. Secondary fixed-digit constraints, not an automatic direction to all digit-related badges.

## Attribution-only strict gaps (all targets already suppressed by some other source)

| Source → target | Source | Missing directed path | Target pays |
|---|---:|---:|---:|
| Cyclic Shift → Two Pair | 1,863 | 1,863 | 0 |
| Odd One Out → Pair | 1,458 | 1,458 | 0 |
| Equilibrium → Pair | 99,999 | 99,999 | 0 |
| Sequence (6) → Neighbor Chain (would also reach Turtle/Alternator) | 9 | 9 | 0 |
| Echo → Pair | 999 | 9 | 0 |
| Five of a Kind → Rhyme | 504 | 162 | 0 |
| Rhyme → Pair | 53,406 | 4,968 | 0 |
| Pocket Mirror → Pair | 47,088 | 4,239 | 0 |

Cyclic Shift always repeats at least two distinct digits across its two unequal rotated halves. Historical notes correctly observed that it paid no Two Pair EP (zero payout), but there is no active path **from Cyclic Shift** to Two Pair on any hit; distinguish payout from attribution if an explicit edge is desired. Don't separately add Pair, already covered by Two Pair. The last four partial path gaps already have source paths elsewhere; do not introduce new blanket edges by default when payout is unchanged. Other prior held/rejected rules (Repunit→Strobogrammatic, Contiguous Two Pair/Framed Pair and Contiguous Two Pair/Three Pair, etc.) remain held/rejected. Don't infer new policy for exact-one-digit badges from this research.

## v63 decision and reasons to hold the remainder

Approved: the four requested relationships (put Duality at Two Triples), plus all eleven rows of the recommended strict table. Fifteen direct strict edges; no new predicates, families, conditional/witness rules, or attribution-only arrows. Inverted Echo inherits the Pitch-shifted Echo edge. Complement is independent. The exact-one policies remain unchanged.

A strict implication is not an automatic design decision: assess whether the covered badge contributes a new observation, a different useful mathematical representation, or an extra constraint. Conditional edges are not inherently worse when the same witness supplies both properties.

- **Paired Bookends**: four-digit Paired Bookends and Contiguous Two Pair have exactly the same witness, so the direction can be arbitrary. Pitch-shifted Echo and Sum Pairs are valid consequences of AABB, but give a halfwise/arithmetic interpretation that may deserve its own recognition. Longer bookends allow independent middle digits.
- **Contiguous Three Pair**: AABBCC (A≠C) gives different paired bookends and is a strong conditional candidate. AABBAA is different: equality of the outside runs is extra information not required by the source, so Palindrome, Full House, Four of a Kind, Duality and Bookends may deserve credit. Three Pair already has conditional coverage and now reaches Trinity.
- **Echo / Cyclic Shift / Palindrome → Three Pair**: repeating or mirroring three distinct digits supplies the same six positions, but distinctness of the three pairs is an additional restriction. A shorter Rhyme or Pocket Mirror does not even supply the third pair. Do not infer blanket rules.
- **Even Spacing → Sum Pairs / Pitch-shifted Echo**: particularly persuasive conditional candidates; length/zero-step gates are eligibility conditions, not additional arbitrary coincident properties. A plausible reason to retain independent EP is appreciation of centered sums or the half-shift interpretation. If approved later, remove the redundant direct Sequence (6) arrows.
- **Homogeneous**: repeating one digit makes several other patterns automatic, but suppressing all of them could under-reward striking repeated rolls. Consider the whole family/ownership interaction, particularly Bookends. Contiguous Sixes → Balanced Pairs is strict and close; prefer generalized rules for the other repeated-position effects if selected later.
- **Square Product, Flush, Heavy Metal divisibility**: genuine mathematical consequences, but different arithmetic observations, not just restatements of a repeated-position pattern. The extra nonzero condition for Square Product is important. Keep separate unless the design explicitly values suppressing that consequence.
- **Attribution-only gaps**: they pay zero already. A new arrow only changes explicit coverage attribution/graph organization. Prefer a smaller graph unless the explanation would materially improve or prevent fragile dependency on another source.

Release validation: v63 graph-only delta checked 19,224 source/edge hits and changed 12,478 roll scores; all 523 qualification counts and the cap remain unchanged. Exact cutoff and percentile assets regenerated. See the pinned v63 release report for the source and score-cache identities.
