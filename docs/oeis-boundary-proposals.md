# OEIS boundary decisions and remaining possibilities

**Later decision (v65):** Single Digit → Narcissistic is approved for all ten single digits; it changes the single-digit cap. See [whole-library review](supersession-audit-v64.md).

The active inventory is [oeis-badge-status.md](oeis-badge-status.md). Status and implemented columns are the authority for the live links. This note records the boundary reviews, not a substitute for the pinned rank/score manifests. The earlier all-boundaries thought experiment is preserved in the [previous revision](https://github.com/icecream17/rngdle-extended/blob/a00b0232c5eff4a502f512b499d9f1ef3296107460ee4dd415d8196a8690d4cd/docs/oeis-boundary-proposals.md).

## Approved and implemented in v52

All these extensions make an ordinary mathematical definition include the previously excluded trivial case. The new discoveries remain recorded; their payouts are covered only on the stated trivial witnesses. The EP decrease is the change to that badge's own weight, not the entire roll.

| Badge ID(s) | Added terms | Natural cover | Badge EP impact |
|---|---|---|---|
| hetero | 0–9 | Single Digit: uniqueness is automatic | unchanged (593) |
| asc | 0–9 | Single Digit: no adjacent comparison to fail | −2.15% |
| dec | 0–9 | Single Digit: no adjacent comparison to fail | −1.18% |
| steps, slopes | 0–9 | Single Digit: vacuous monotonicity | <0.21% each |
| zuckerman | 1–9 | Single Digit: n/n=1; zero remains excluded | −1.89% |
| palbase3…palbase9 | 0 through base−1 | Single Digit, only when representation has one digit in that base | <0.4% each |
| hexpal | 0–15 | Single Digit (0–9), All-Letter Hex (10–15) | −0.38% |

Two former strict edges were converted to witness-conditioned rules, Ascension → Runway and Decay → Perfect Landing, with x.L>1. Strict Ascension/Decay → Heterogeneous remains valid because Heterogeneous was also extended. Homogeneous remained unchanged until v53. The new coverage explanations explicitly describe the trivial witnesses. Hex Palindrome uses its existing shared hex family, including family priority; no new base-N-palindrome qualification was introduced.

## Implemented in v53

| Badge | Added rolls | Count | Base EP | Cover |
|---|---|---:|---:|---|
| Homogeneous | 0–9 | 55 | 1,818,182 | Single Digit |
| Square Pyramidal | 0 | 144 | 694,444 | Bit |
| Octahedral | 0, 1 | 115 | 869,565 | Bit |
| Dodecahedral | 0, 1 | 61 | 1,639,344 | Bit |
| Icosahedral | 0, 1 | 75 | 1,333,333 | Bit |

Single Digit now equals the intersection of Homogeneous and Heterogeneous. The 18.18% Homogeneous weight reduction was accepted for this symmetry. Contiguous Pair and Turtle need two digits. Base-N Repdigit still requires a multi-digit decimal witness and no independent nondecimal representation. Every Repunit now reaches Repdigit Factor through Homogeneous.

Bit retains the stable ID `idempotent`, the identity n² = n and the same two rolls. It covers the empty and one-point figures, including existing polygonal and polyhedral badges. Hexagonal reaches Triangular and Dodecahedral reaches Tetrahedral. The square already has power coverage. Centered Square and Star start with one point and have no empty case. Other sequences still require separate decisions.

See [power scoring and verification](power-coverage-v53.md) for the family and coverage changes.

## Undecided extensions

These seven candidates from the earlier reviews are retained for discussion. Figures are individual badge EP weights under the hypothetical extension, calculated from the current counts. No new qualification or edge below is implemented.

| Badge | Missing values | EP before → after | Reason for holding / potential cover |
|---|---|---:|---|
| Consecutive Integer Product | 0 | 1,010,101 → 1,000,000 | Including a zero factor is natural mathematically; Zero could cover the zero product, but changes the intended positive-factor witness. |
| Subfactorial | 0 | 12,500,000 → 11,111,111 | !1=0 is standard; 11.1% weight loss; Zero cover would be a boundary exception. |
| Harmonic Divisor | 1 | 3,333,333 → 3,225,806 | One has exactly one divisor; could use One or Bit for the singleton divisor witness, but no intrinsic existing implication. |
| Kaprekar Number | 1 | 2,040,816 → 2,000,000 | Bit is plausible because 1²=1. Verify fixed-width versus arbitrary-width OEIS definitions first (A006886 uses a broader split convention). |
| Kaprekar Fixed Point | 0 | 25,000,000 → 20,000,000 | 20% EP loss; 0−0=0. Bit/Zero would be boundary-specific. |
| Disarium | 0–9 | 12,500,000 → 5,555,556 | Single Digit naturally covers, but 55.6% weight loss for interesting solutions. |
| Munchausen | 0, 1 | 100,000,000 → 33,333,333 | Bit could cover trivial self-powers; 66.7% EP loss for 3435 is too substantial without a deliberate redesign. |

For 0/1 sequence extensions, prefer a genuine shared witness to an arbitrary cross-family balancing edge. If deliberately adopting a generalized degenerate-boundary policy, explain the actual empty or unit construction in each card, preserve discoverability, and explicitly authorize the larger changes to rare badges. A link can also be implemented later with a boundary note instead of changing qualification; the current exact-only policy leaves it off.

### Additional candidates from the 253-badge review

All 17 remain unchanged. Percentages use unrounded inverse-frequency EP and ignore family precedence and suppression. The [inventory](oeis-badge-status.md) gives sequence IDs and the evidence for each cutoff.

| Badge | Additional rolls | Current count | Extended count | Base EP loss |
|---|---|---:|---:|---:|
| Alternator | 0–9 | 35,145 | 35,155 | 0.03% |
| Cascade | 1–9 | 30 | 39 | 23.08% |
| Waterfall | 0–9 | 35 | 45 | 22.22% |
| Neighbor Chain | 1–9 | 448 | 457 | 1.97% |
| Scramble | 0–9 | 4,401 | 4,411 | 0.23% |
| Mountain | 1–9 | 16,992 | 17,001 | 0.05% |
| 3 Consecutive Numbers | 12 | 97 | 98 | 1.02% |
| Missing E | 19 rolls ≤ 1000 | 380 | 399 | 4.76% |
| Missing I | 175 rolls ≤ 1000 | 30,101 | 30,276 | 0.58% |
| Sum of 4th Powers | 2 | 459 | 460 | 0.22% |
| Sum of 5th Powers | 2 | 114 | 115 | 0.87% |
| Sum of 6th Powers | 2 | 43 | 44 | 2.27% |
| Sum of 7th Powers | 2 | 25 | 26 | 3.85% |
| Sum of 8th Powers | 2 | 14 | 15 | 6.67% |
| Sum of 9th Powers | 2 | 9 | 10 | 10.00% |
| Sum of 10th Powers | 2 | 5 | 6 | 16.67% |
| Sum of 11th Powers | 2 | 5 | 6 | 16.67% |

- Single Digit could cover some one-digit extensions. Cascade, Waterfall and Neighbor Chain describe a step, and Mountain describes a turn. Check the meaning of a missing step or turn and all outgoing implications before extending them.
- The initial OEIS value 12 for three consecutive integers comes from 0, 1, 2. The game cannot show that initial zero. The existing split and evidence both require three visible integers.
- Missing E and Missing I deliberately exclude short names. Consider the same cutoff for Missing Both if that policy changes. The I-free prefix ends before the game starts. Its full published count agrees after subtracting the 175 qualifying names below 1001.
- At 2, every higher sum uses the same unit witness. Extending a sum badge changes its weight even if the boundary is covered. The Power of Two rule currently handles 1³ + 1³ only. Recheck exponent-divisibility paths and the family before changing any of these eight predicates.

## Calibration and reproducibility

- v52 candidate recount: all 1,000,000 rolls scanned; all changed counts checked against v51 counts and explicit added boundaries.
- Candidate compaction: 195,191 ordinary affected candidates, 163,241 proved unchanged, 31,950 independently scored old/new. The compaction tool is [boundary-delta.mjs](../tools/boundary-delta.mjs). It preserves all candidate recount/strict checks; skips only where changed memberships and earned weights, families/order, and changed active edges are identical. The complete recount must confirm the expected counts before scoring.
- Score delta: 31,845 changed rolls, 63,900 old/new reference and cycle checks, 429,870 strict checks; all 12 old score shards patched and decoded, and independent histogram consistency verified.
- See the [current rank pointer](rank-cache-current.json) and [score pointer](score-cache-current.json) for live values. Development checkpoints and the calibrated cache are retained on their separate branches, not merged as raw files into main.

## Collatz Record (v56)

Include 1 as the initial zero-step record. The 44 qualifying starts now match A006877 and the badge links to it. Ties remain excluded.

## Bit and Single Digit coverage (v57)

Bit covers Single Digit, Binary Soul and the 0/1 representations in bases 5, 6, 7, 8, 9 and 16 directly. Base 16 reaches Base 4, and Base 9 reaches Ternary through family priority on both 0 and 1. Power of Two already reaches several targets on 1 but cannot do so on 0. Repunit retains its independent payout on 1.

Single Digit covers Spy Number and Feather. A lone digit equals both its sum and product and never reaches 15. Existing paths already handle the v52–53 digit extensions, including the short base palindrome witnesses. Narcissistic is another automatic case but was outside those extensions and remains a separate design choice. Dark Mode follows the RGB encoding and stays independent. No predicates changed. Only 0–9 change EP.
